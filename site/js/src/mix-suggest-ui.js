/* Map counter suggestions: candidate ranking, configuration, and request lifecycle. */
(function (root) {
  "use strict";

  const map = root?.AFKJ?.mixMap || require("./mix-map.js");
  const sim = root?.AFKJ?.mixSimUi || require("./mix-sim-ui.js");
  const heroPrefs = root?.AFKJ?.heroPrefs || require("./hero-prefs.js");
  const {
    PREFS_KEY,
    normalizePreference,
    isHeroConfigured,
    readRawPreferences,
    readPreferences,
    writePreferences,
    applyPreferencePatch,
    configureHero,
    resetHeroConfig,
    storedPlacementOverrides,
  } = heroPrefs;
  const DISABLED_TOOLTIP = "Place 5 heroes on the opposing side to suggest a counter";
  const BATCH_SIZE = 12;
  const MAX_ROUNDS = 3;
  const DEFAULT_TIME_BUDGET_MS = 5000;
  const CORE_ROLES = ["tank", "damage_dealer", "support", "specialist"];
  const PVP_TIERS = ["C", "B", "A", "A+", "S", "S+"];
  const DEFAULT_ASC_INDEX = map.ASCENSION_TIERS.findIndex((t) => t.id === map.DEFAULT_ASCENSION);
  const DEFAULT_EX_INDEX = map.EX_TIERS.findIndex((t) => t.id === map.DEFAULT_EX);

  function investmentScore(rawPrefs, slug) {
    if (!rawPrefs || !Object.hasOwn(rawPrefs, slug)) return 0;
    const raw = rawPrefs[slug];
    if (!isHeroConfigured(raw)) return 0;
    const pref = normalizePreference(raw);
    if (pref.excluded) return 0;
    const ascIdx = map.ASCENSION_TIERS.findIndex((t) => t.id === pref.ascension);
    const exIdx = map.EX_TIERS.findIndex((t) => t.id === pref.exTier);
    const ascDelta = ascIdx >= 0 && DEFAULT_ASC_INDEX >= 0 ? ascIdx - DEFAULT_ASC_INDEX : 0;
    const exDelta = exIdx >= 0 && DEFAULT_EX_INDEX >= 0 ? exIdx - DEFAULT_EX_INDEX : 0;
    return ascDelta * 2 + exDelta;
  }

  function canSuggest(mixSides, playerSide) {
    return map.isValidSide(playerSide) &&
      sim.countPlacedHeroes(mixSides, map.oppositeSide(playerSide)) === map.MIX_MAX_PER_SIDE;
  }

  function lockedSlugs(mixSides, playerSide) {
    const slugs = map.getSideSlugs(mixSides, playerSide);
    return slugs.length < map.MIX_MAX_PER_SIDE ? slugs : [];
  }

  function rankCounterCandidates(heroes, mixSides, playerSide, mixSynergyIndex, excludeSlugs = [], rawPrefs = null) {
    const locked = new Set(lockedSlugs(mixSides, playerSide));
    const excluded = new Set([...locked, ...excludeSlugs]);
    const opposing = new Set(map.getSideSlugs(mixSides, map.oppositeSide(playerSide)));
    const counts = map.computeEnemyCounterCounts(mixSides, playerSide, mixSynergyIndex?.suggestedCounters);
    const pairs = mixSynergyIndex?.byReceiver;
    const rankTier = root?.AFKJ?.tiers?.prydwenTierRank || ((tier) => PVP_TIERS.indexOf(tier));
    const pvpTier = (hero) => rankTier(hero.prydwenTiers?.pvp);
    const roster = new Map(heroes.filter((hero) => hero.slug).map((hero) => [hero.slug, hero]));
    const compareEntry = (a, b) =>
      b.counterScore - a.counterScore ||
      Number(b.isMirror) - Number(a.isMirror) ||
      b.investment - a.investment ||
      pvpTier(b.hero) - pvpTier(a.hero) ||
      b.synergy - a.synergy ||
      a.hero.slug.localeCompare(b.hero.slug);
    const ranked = [...roster.values()]
      .filter((hero) => !excluded.has(hero.slug))
      .map((hero) => ({
        hero,
        counterScore: counts[hero.slug] || 0,
        isMirror: opposing.has(hero.slug),
        investment: investmentScore(rawPrefs, hero.slug),
        synergy: [...locked].reduce((sum, slug) => sum +
          (pairs?.[slug]?.[hero.slug] || 0) + (pairs?.[hero.slug]?.[slug] || 0), 0),
      }))
      .sort(compareEntry);

    // Explicit counter mentions always lead. Next prioritize opposing-team mirror
    // heroes and configured high-investment heroes, then cover missing core roles
    // before filling with remaining PvP picks.
    const counters = ranked.filter((candidate) => candidate.counterScore > 0);
    const priority = ranked.filter((candidate) => !candidate.counterScore && (candidate.isMirror || candidate.investment > 0));
    const fallback = ranked.filter((candidate) => !candidate.counterScore && !candidate.isMirror && candidate.investment <= 0)
      .sort((a, b) => pvpTier(b.hero) - pvpTier(a.hero) || b.synergy - a.synergy || a.hero.slug.localeCompare(b.hero.slug));
    const covered = new Set([...locked, ...excludeSlugs].map((slug) => roster.get(slug)?.roleCategory));
    counters.forEach(({ hero }) => covered.add(hero.roleCategory));
    priority.forEach(({ hero }) => covered.add(hero.roleCategory));
    const rolePicks = CORE_ROLES
      .filter((role) => !covered.has(role))
      .map((role) => fallback.find(({ hero }) => hero.roleCategory === role))
      .filter(Boolean);
    const leadCount = counters.length + priority.length;
    const open = BATCH_SIZE - (leadCount % BATCH_SIZE);
    const reserved = rolePicks.slice(0, open).sort((a, b) => fallback.indexOf(a) - fallback.indexOf(b));
    return [...counters, ...priority, ...reserved, ...fallback.filter((candidate) => !reserved.includes(candidate))];
  }

  function eligibleCandidates(batch, prefs, round, getHeroModes = () => []) {
    return batch.flatMap(({ hero, counterScore }) => {
      const choice = normalizePreference(prefs[hero.slug]);
      if (choice.excluded) return [];
      return [{
        slug: sim.resolveCombatHeroSlug(hero.slug),
        ascension: choice.ascension,
        exTier: choice.exTier,
        mode: map.getDefaultModeId(getHeroModes(hero.slug)),
        counterScore,
        round,
      }];
    });
  }

  function buildSuggestInput(mapPreset, mixSides, playerSide, options, candidates, unlock, skipPriorRounds = false) {
    const input = sim.buildSimInput(mapPreset, mixSides, null, { options });
    const player = input[playerSide];
    return {
      mapPreset: input.mapPreset,
      playerSide,
      opposingSide: input[map.oppositeSide(playerSide)],
      lockedHeroes: !unlock && player.heroes.length < map.MIX_MAX_PER_SIDE ? player.heroes : [],
      candidates,
      currentArtifact: player.artifact,
      phantimal: player.phantimal,
      options: input.options,
      timeBudgetMs: DEFAULT_TIME_BUDGET_MS,
      skipPriorRounds: Boolean(skipPriorRounds),
    };
  }

  function resolveWinningBoard(mixSides, playerSide, mapPreset, mode, winningSide, heroBySlug,
    getHeroModes = () => [], phantimals = []) {
    if (!map.isValidSide(playerSide) || !Array.isArray(winningSide?.heroes) ||
      !winningSide.heroes.length || winningSide.heroes.length > map.MIX_MAX_PER_SIDE) return null;

    const validTiles = new Set(map.getDeployableTiles(mapPreset, playerSide).map(({ q, r }) => map.tileKey(q, r)));
    const siteSlugs = new Map(Object.keys(heroBySlug).map((slug) => [sim.resolveCombatHeroSlug(slug), slug]));
    const placements = {};
    const supplementals = [];
    const usedSlugs = new Set();
    const occupied = new Set();
    for (const hero of winningSide.heroes) {
      const slug = Object.hasOwn(heroBySlug, hero?.slug) ? hero.slug : siteSlugs.get(hero?.slug);
      const key = hero?.tileKey;
      if (!slug || usedSlugs.has(slug) || !validTiles.has(key) || occupied.has(key)) return null;
      usedSlugs.add(slug);
      occupied.add(key);
      placements[key] = map.createDefaultPlacement(slug, {
        ascension: map.getAscensionTier(hero.ascension).id,
        ex: map.getExTier(hero.exTier).id,
        mode: hero.mode ?? map.getDefaultModeId(getHeroModes(slug)),
      });
      const kinds = new Set(map.supplementalKinds(slug));
      if (hero.supplementalTiles != null && !Array.isArray(hero.supplementalTiles)) return null;
      for (const extra of hero.supplementalTiles || []) {
        if (!kinds.delete(extra?.kind) || !validTiles.has(extra?.tileKey) || occupied.has(extra.tileKey)) return null;
        occupied.add(extra.tileKey);
        supplementals.push({ owner: slug, kind: extra.kind, tileKey: extra.tileKey });
      }
    }

    const arena = map.normalizeArenaMode(mode);
    const original = mixSides[playerSide];
    const selected = map.setSideArtifact(mixSides, playerSide, winningSide.artifact, arena)[playerSide];
    const artifactField = arena === "seasonal" ? "seasonalArtifactId" : "starterArtifactId";
    if (!winningSide.artifact || selected[artifactField] !== winningSide.artifact) return null;
    const updated = { ...original, [artifactField]: selected[artifactField], placements, supplementals };
    if (arena === "seasonal" && winningSide.phantimal) {
      const { id, tileKey, subTileKey } = winningSide.phantimal;
      const definition = phantimals.find((pet) => pet.id === id);
      if (!definition || !validTiles.has(tileKey) || occupied.has(tileKey)) return null;
      const subId = definition.supplemental?.id;
      if (subTileKey && (!subId || subTileKey === tileKey ||
        !validTiles.has(subTileKey) || occupied.has(subTileKey))) return null;
      updated.phantimal = { id, tileKey };
      updated.phantimalSub = subTileKey ? { id: subId, tileKey: subTileKey } : null;
      updated.phantimalActive = true;
    }
    return {
      ...mixSides,
      [playerSide]: updated,
    };
  }

  function boardKey(state) {
    return state.mixPlayerSide + ":" +
      sim.computeBoardSignature(state.mixMapId, state.mixSides, sim.stateArenaOptions(state));
  }

  let active = null;
  let info = null;
  let anchor = null;
  let button = null;
  let viewObserver = null;
  let preferences;
  let applySuggestedSideFn = null;

  const state = () => root?.AFKJ?.state;
  const escape = (value) => root.AFKJ.utils.escapeHtml(String(value));

  function storage() {
    try { return root.localStorage; } catch (_error) { return null; }
  }

  function current(session) {
    const s = state();
    return active === session && !s.dom.mixView?.classList.contains("hidden") && boardKey(s) === session.key;
  }

  function close(restoreFocus = false) {
    const previous = active;
    active = null;
    info = null;
    previous?.controller?.abort();
    if (previous) {
      root.removeEventListener("resize", fitDialog);
      root.removeEventListener("scroll", fitDialog);
    }
    if (anchor) anchor.replaceChildren();
    button?.setAttribute("aria-expanded", "false");
    if (restoreFocus && !button?.disabled) button?.focus();
  }

  function syncButton() {
    const s = state();
    const host = s?.dom.mixMapActionsLeft;
    if (!host) return;
    const existing = host.querySelector("#mix-suggest-btn");
    if (existing !== button || !button) {
      button = existing || document.createElement("button");
      button.type = "button";
      button.id = "mix-suggest-btn";
      button.className = "mix-simulate-btn mix-suggest-btn";
      button.textContent = "Suggest";
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", open);
      if (!existing) {
        const simulate = host.querySelector("#mix-simulate-btn");
        host.insertBefore(button, simulate ? simulate.nextSibling : host.firstChild);
      }
    }
    button.disabled = !canSuggest(s.mixSides, s.mixPlayerSide);
    button.title = button.disabled ? DISABLED_TOOLTIP : "Find a counter team for the opposing formation";
    button.setAttribute("aria-label", button.disabled ? DISABLED_TOOLTIP : "Suggest a counter team");
    // A view change can hide the map without rendering the board.
    if (!viewObserver && s.dom.mixView) {
      viewObserver = new MutationObserver(handleBoardChange);
      viewObserver.observe(s.dom.mixView, { attributes: true, attributeFilter: ["class"] });
    }
  }

  function handleBoardChange() {
    syncButton();
    const s = state();
    if ((active && !current(active)) ||
      (info && (s.dom.mixView?.classList.contains("hidden") || info !== boardKey(s)))) close();
  }

  function init(options = {}) {
    if (typeof options.applySuggestedSide === "function") {
      applySuggestedSideFn = options.applySuggestedSide;
    }
    if (typeof options.onBoardChange === "function") {
      options.onBoardChange(handleBoardChange);
    }
    handleBoardChange();
  }

  function ensureAnchor() {
    const frame = state().dom.mixMapContainer?.parentElement;
    if (!frame) return null;
    if (!anchor || anchor.parentElement !== frame.parentElement) {
      anchor = document.createElement("div");
      anchor.className = "mix-suggest-anchor";
      frame.before(anchor);
    }
    return anchor;
  }

  function rankForSession(session) {
    const s = state();
    return rankCounterCandidates(s.heroes,
      session.unlock ? { ...s.mixSides, [s.mixPlayerSide]: { placements: {} } } : s.mixSides,
      s.mixPlayerSide, s.mixSynergyIndex, [], readRawPreferences(storage()));
  }

  function open() {
    const s = state();
    if (!canSuggest(s.mixSides, s.mixPlayerSide) || !ensureAnchor()) return;
    if (active) {
      close(true);
      return;
    }
    preferences = readPreferences(storage());
    info = null;
    active = {
      key: boardKey(s), round: 1, unlock: false, retained: [], skipPriorRounds: false,
      teamsTested: 0, simulationsRun: 0, error: "", controller: null,
    };
    active.ranked = rankForSession(active);
    root.addEventListener("resize", fitDialog);
    root.addEventListener("scroll", fitDialog, { passive: true });
    render(active);
    anchor.querySelector("h3").focus();
  }

  function rows(session) {
    const offset = (session.round - 1) * BATCH_SIZE;
    return session.ranked.slice(offset, offset + BATCH_SIZE);
  }

  function newCandidates(session) {
    const targetingData = state()?.mixTargetingData;
    return eligibleCandidates(rows(session), preferences, session.round,
      (slug) => map.getHeroModes(targetingData, slug));
  }

  function optionsHtml(tiers, selected, placeholder = "") {
    return (placeholder ? `<option value="" selected disabled>${placeholder}</option>` : "") +
      tiers.map(({ id, label }) => `<option value="${id}"${id === selected ? " selected" : ""}>${label}</option>`).join("");
  }

  function tierSelectHtml(attrs, tiers, selected, placeholder) {
    return `<span class="mix-chevron-select">
      <select class="mix-select" ${attrs}>${optionsHtml(tiers, selected, placeholder)}</select>
      <span class="mix-picker-chevron" aria-hidden="true"></span>
    </span>`;
  }

  function rowHtml({ hero }) {
    const pref = normalizePreference(preferences[hero.slug]);
    const utils = root.AFKJ.utils;
    const portrait = utils.characterPortraitPath(hero);
    const name = escape(hero.name || hero.slug);
    return `<li class="mix-suggest-row${pref.excluded ? " is-excluded" : ""}" data-suggest-slug="${escape(hero.slug)}">
      <span class="mix-suggest-hero">${portrait ? `<img src="${escape(utils.assetUrl(portrait))}" alt="" loading="lazy">` : ""}
        <span class="mix-suggest-name" title="${name}">${name}</span>
      </span>
      ${tierSelectHtml(`data-pref="ascension" aria-label="${name} ascension" title="Ascension"`, map.ASCENSION_TIERS, pref.ascension)}
      ${tierSelectHtml(`data-pref="exTier" aria-label="${name} EX" title="EX"`, map.EX_TIERS, pref.exTier)}
      <label class="mix-suggest-exclude"><input type="checkbox" data-pref="excluded" aria-label="Exclude ${name}"
        ${pref.excluded ? "checked" : ""}> Exclude</label>
    </li>`;
  }

  function syncValidation(session) {
    const eligible = newCandidates(session).length > 0;
    anchor.querySelector("[data-suggest-run]").disabled = !eligible || !!session.controller;
    anchor.querySelector(".mix-suggest-validation").textContent =
      eligible ? "" : "Include at least one candidate to search.";
  }

  function fitDialog() {
    const dialog = anchor?.querySelector(".mix-suggest-dialog");
    if (!dialog) return;
    const top = Math.max(0, anchor.getBoundingClientRect().top);
    const workspace = anchor.closest(".mix-map-workspace");
    const width = (workspace || anchor).getBoundingClientRect().width;
    dialog.style.setProperty("--mix-suggest-inline-size", `${width}px`);
    dialog.style.setProperty("--mix-suggest-available", `${Math.max(144, root.innerHeight - top - 12)}px`);
  }

  function render(session) {
    const busy = !!session.controller;
    const lockCount = lockedSlugs(state().mixSides, state().mixPlayerSide).length;
    const extraMessage = session.round > 1 ?
      `<p class="mix-suggest-notice">No winning counter found in Round ${session.round - 1} — configure additional candidates to expand the search.
        ${session.retained.length} from previous ${session.round === 2 ? "round" : "rounds"} kept.</p>` : "";
    const lockNotice = lockCount && session.round === 1 ?
      `<label class="mix-suggest-notice"><input type="checkbox" data-suggest-unlock ${session.unlock ? "checked" : ""}>
        Unlock ${lockCount} placed ${lockCount === 1 ? "hero" : "heroes"} to search a new team</label>` :
      (lockCount && !session.unlock ? `<p class="mix-suggest-notice">${lockCount} placed ${lockCount === 1 ? "hero stays" : "heroes stay"} locked.</p>` : "");
    anchor.innerHTML = `<section class="mix-suggest-dialog" role="dialog" aria-labelledby="mix-suggest-title">
      <header class="mix-suggest-header">
        <h3 id="mix-suggest-title" tabindex="-1">Suggest a counter · Round ${session.round}</h3>
        <button type="button" class="mix-sim-close-btn" data-suggest-close aria-label="Close suggestions">×</button>
      </header>
      <div class="mix-suggest-scroll">
        ${extraMessage}
        <fieldset class="mix-suggest-settings" ${busy ? "disabled inert" : ""}>
          ${lockNotice}
          <div class="mix-suggest-row mix-suggest-bulk">
            <strong>Apply to all</strong>
            ${tierSelectHtml('data-bulk="ascension" aria-label="Apply ascension to all candidates"', map.ASCENSION_TIERS, null, "Ascension")}
            ${tierSelectHtml('data-bulk="exTier" aria-label="Apply EX to all candidates"', map.EX_TIERS, null, "EX")}
          </div>
          <ul class="mix-suggest-rows">${rows(session).map(rowHtml).join("")}</ul>
        </fieldset>
      </div>
      <footer class="mix-suggest-footer">
        <span class="mix-suggest-validation" role="status"></span>
        ${session.error ? `<span class="mix-suggest-error" role="alert">${escape(session.error)}</span>` : ""}
        <div class="mix-suggest-actions">
          <button type="button" class="mix-simulate-btn" data-suggest-run>Suggest</button>
        </div>
      </footer>
      ${busy ? `<div class="mix-suggest-progress">
        <span class="mix-suggest-spinner" aria-hidden="true"></span>
        <span role="status">Searching for a winning counter…</span>
        <button type="button" class="mix-map-action-btn" data-suggest-cancel>Cancel</button>
      </div>` : ""}
    </section>`;
    button.setAttribute("aria-expanded", "true");
    fitDialog();
    const dialog = anchor.firstElementChild;
    dialog.querySelector("[data-suggest-close]").addEventListener("click", () => close(true));
    dialog.querySelector("[data-suggest-cancel]")?.addEventListener("click", () => close(true));
    dialog.querySelector("[data-suggest-run]").addEventListener("click", () => submit(session));
    dialog.addEventListener("change", (event) => updateChoice(session, event.target));
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      close(true);
    });
    syncValidation(session);
  }

  function updateChoice(session, target) {
    if (!current(session) || session.controller) return;
    if (target.hasAttribute("data-suggest-unlock")) {
      session.unlock = target.checked;
      session.ranked = rankForSession(session);
      render(session);
      anchor.querySelector("[data-suggest-unlock]").focus();
      return;
    }
    const { bulk, pref } = target.dataset;
    const rawPrefs = readRawPreferences(storage());
    if (bulk) {
      for (const { hero } of rows(session)) {
        const next = applyPreferencePatch(rawPrefs, hero.slug, { configured: true, [bulk]: target.value });
        preferences[hero.slug] = normalizePreference(next);
      }
      anchor.querySelectorAll(`[data-pref="${bulk}"]`).forEach((select) => { select.value = target.value; });
      target.selectedIndex = 0;
    } else if (pref) {
      const row = target.closest("[data-suggest-slug]");
      const slug = row.dataset.suggestSlug;
      const patch = pref === "excluded"
        ? { excluded: target.checked }
        : { configured: true, [pref]: target.value };
      preferences[slug] = normalizePreference(applyPreferencePatch(rawPrefs, slug, patch));
      if (pref === "excluded") row.classList.toggle("is-excluded", target.checked);
    } else {
      return;
    }
    writePreferences(storage(), rawPrefs);
    syncValidation(session);
  }

  function showNoMatch(key) {
    close(true);
    info = key;
    anchor.innerHTML = `<div class="mix-suggest-info">
      <span role="status">No suitable combination found</span>
      <button type="button" class="mix-sim-close-btn" aria-label="Dismiss suggestion message">×</button>
    </div>`;
    anchor.querySelector("button").addEventListener("click", () => close(true));
  }

  async function submit(session) {
    if (!current(session) || session.controller) return;
    const candidates = newCandidates(session);
    if (!candidates.length) return;
    const s = state();
    const mapPreset = map.getMapById(s.mixMapsData, s.mixMapId);
    const payload = buildSuggestInput(mapPreset, s.mixSides, s.mixPlayerSide,
      sim.stateArenaOptions(s), [...session.retained, ...candidates], session.unlock, session.skipPriorRounds);
    const controller = new AbortController();
    session.controller = controller;
    session.error = "";
    render(session);
    anchor.querySelector("[data-suggest-cancel]").focus();
    try {
      const result = await sim.requestSuggestion(payload, {
        signal: controller.signal,
        isCurrent: () => current(session),
      });
      if (!current(session) || controller.signal.aborted) return;
      const roundTeams = Number(result?.stats?.combinationsTried) || 0;
      const roundSims = Number(result?.stats?.simulationsRun) || 0;
      session.teamsTested = (session.teamsTested || 0) + roundTeams;
      session.simulationsRun = (session.simulationsRun || 0) + roundSims;
      if (result?.found === true) {
        const totals = {
          combinationsTried: session.teamsTested,
          simulationsRun: session.simulationsRun,
        };
        if (result.simulation?.winner !== payload.playerSide || result.simulation.valid === false ||
          !result.simulation.sides?.attack || !result.simulation.sides?.defense || result.simulation.emptySide ||
          typeof applySuggestedSideFn !== "function" ||
          !applySuggestedSideFn(payload.playerSide, result.winningSide, result.simulation, resolveWinningBoard, totals)) {
          throw new Error("The simulator returned an invalid counter team.");
        }
        close(true);
        return;
      }
      if (result?.found !== false) throw new Error("The simulator returned an invalid suggestion response.");
      if (session.round < MAX_ROUNDS && session.ranked.length > session.round * BATCH_SIZE) {
        session.retained = [...session.retained, ...candidates];
        session.skipPriorRounds = result.stats?.exhausted === true;
        session.round += 1;
        session.controller = null;
        render(session);
        anchor.querySelector("h3").focus();
      } else {
        showNoMatch(session.key);
      }
    } catch (error) {
      if (!current(session) || controller.signal.aborted || error.name === "AbortError") return;
      session.controller = null;
      session.error = error.message || "Could not search for a counter team.";
      render(session);
      anchor.querySelector("[data-suggest-run]").focus();
    }
  }

  const api = {
    PREFS_KEY, DISABLED_TOOLTIP, MAX_ROUNDS, DEFAULT_TIME_BUDGET_MS,
    canSuggest, rankCounterCandidates,
    isHeroConfigured, readRawPreferences, readPreferences, writePreferences,
    configureHero, resetHeroConfig,
    storedPlacementOverrides, eligibleCandidates, buildSuggestInput, resolveWinningBoard, handleBoardChange, init,
  };
  if (root) root.AFKJ.mixSuggestUi = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : null);
