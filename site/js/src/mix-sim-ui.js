/* PVP Mix mode Simulate button & Battle Result Summary Panel UI.
 *
 * Dual-export:
 * - Browser: attaches to window.AFKJ.mixSimUi
 * - Node:    exports pure helpers via module.exports
 */
(function (root) {
  "use strict";

  var DISABLED_TOOLTIP = "Place at least 1 hero on each side to simulate";
  var ENABLED_TOOLTIP = "Run a fast 90s PVP simulation for the current board";
  var STALE_BANNER_TEXT = "Board changed since this simulation — click Simulate to refresh.";
  var STALE_BANNER_DISABLED_TEXT = "Board changed — place at least 1 hero on each side to simulate again.";
  var EMPTY_SIDE_ERROR_TEXT = "Simulation could not run because one side has no simulatable heroes.";

  var FACTION_BONUS_LABELS = {
    faction_5: "+22%",
    faction_4: "+18%",
    faction_3_2: "+14%",
    faction_3: "+10%",
  };

  var EVENT_TYPE_LABELS = {
    start_of_battle: "Start",
    artifact: "Artifact",
    ultimate: "Ult",
    death: "KO",
    cheat_death: "Save",
    interrupt: "Interrupt",
  };

  var lastResultSignature = null;
  var lastSimResult = null;
  var lastSimError = null;
  var isSimulating = false;
  var boundButton = null;

  /* ---------------- Pure, unit-testable helpers ---------------- */

  function getSidePlacementsSafe(mixSides, side) {
    if (!mixSides || !mixSides[side] || !mixSides[side].placements) {
      return {};
    }
    return mixSides[side].placements;
  }

  function countPlacedHeroes(mixSides, side) {
    var placements = getSidePlacementsSafe(mixSides, side);
    var keys = Object.keys(placements);
    var count = 0;
    for (var i = 0; i < keys.length; i++) {
      var p = placements[keys[i]];
      if (p && p.slug) {
        count += 1;
      }
    }
    return count;
  }

  function canSimulate(mixSides) {
    return (
      countPlacedHeroes(mixSides, "attack") >= 1 &&
      countPlacedHeroes(mixSides, "defense") >= 1
    );
  }

  function resolveCombatHeroSlug(slug, combatBundle) {
    if (!slug || !combatBundle || !combatBundle.heroes) {
      return slug;
    }
    if (Object.prototype.hasOwnProperty.call(combatBundle.heroes, slug)) {
      return slug;
    }
    var normalized = String(slug).replace(/-and-/g, "-");
    if (
      normalized !== slug &&
      Object.prototype.hasOwnProperty.call(combatBundle.heroes, normalized)
    ) {
      return normalized;
    }
    return slug;
  }

  function normalizeSideInput(mixSides, side, baselineAsc, baselineEx, combatBundle) {
    var sideObj = (mixSides && mixSides[side]) || {};
    var placements = sideObj.placements || {};
    var tileKeys = Object.keys(placements).sort();
    var heroes = [];

    for (var i = 0; i < tileKeys.length; i++) {
      var tk = tileKeys[i];
      var p = placements[tk];
      if (!p || !p.slug) continue;
      var exVal = p.ex != null ? String(p.ex) : baselineEx;
      var entry = {
        slug: resolveCombatHeroSlug(p.slug, combatBundle),
        tileKey: tk,
        ascension: p.ascension != null ? p.ascension : baselineAsc,
        exTier: exVal,
      };
      if (p.mode != null && p.mode !== "") {
        entry.mode = p.mode;
      }
      heroes.push(entry);
    }

    return {
      artifact: sideObj.artifactId || "awakening",
      heroes: heroes,
    };
  }

  function buildSimInput(mapPreset, mixSides, combatBundle, opts) {
    var bundle = combatBundle || null;
    var baselineAsc =
      (bundle && bundle.baseline && bundle.baseline.ascension_tier) ||
      "supreme_plus";
    var baselineEx =
      (bundle && bundle.baseline && bundle.baseline.ex_tier) || "10";

    var input = {
      bundle: bundle,
      mapPreset: mapPreset || null,
      attack: normalizeSideInput(mixSides, "attack", baselineAsc, baselineEx, bundle),
      defense: normalizeSideInput(mixSides, "defense", baselineAsc, baselineEx, bundle),
    };

    if (opts && opts.mixTargeting) {
      input.mixTargeting = opts.mixTargeting;
    }
    if (opts && opts.options) {
      input.options = opts.options;
    }
    return input;
  }

  function computeBarWidthPct(value, maxValue) {
    var v = typeof value === "number" ? value : Number(value);
    var m = typeof maxValue === "number" ? maxValue : Number(maxValue);
    if (!Number.isFinite(v) || !Number.isFinite(m) || m <= 0 || v <= 0) {
      return 0;
    }
    var pct = (v / m) * 100;
    if (!Number.isFinite(pct) || pct <= 0) return 0;
    if (pct >= 100) return 100;
    return Math.round(pct * 10) / 10;
  }

  function formatCompactNumber(n) {
    var v = typeof n === "number" ? n : Number(n);
    if (!Number.isFinite(v)) return "0";
    var abs = Math.abs(v);
    var sign = v < 0 ? "-" : "";
    if (abs >= 1e9) {
      return sign + trimTrailingZero((abs / 1e9).toFixed(1)) + "B";
    }
    if (abs >= 1e6) {
      return sign + trimTrailingZero((abs / 1e6).toFixed(1)) + "M";
    }
    if (abs >= 1e3) {
      return sign + trimTrailingZero((abs / 1e3).toFixed(abs >= 1e5 ? 0 : 1)) + "K";
    }
    return sign + String(Math.round(abs));
  }

  function trimTrailingZero(str) {
    return str.replace(/\.0$/, "");
  }

  function formatDuration(seconds) {
    var s = typeof seconds === "number" ? seconds : Number(seconds);
    if (!Number.isFinite(s) || s < 0) return "0.0s";
    return s.toFixed(1) + "s";
  }

  function formatFactionBonusLabel(bonusId) {
    if (!bonusId || bonusId === "none") return "";
    return FACTION_BONUS_LABELS[bonusId] || "";
  }

  function sideSignature(mixSides, side) {
    var sideObj = (mixSides && mixSides[side]) || {};
    var art = sideObj.artifactId || "";
    var placements = sideObj.placements || {};
    var keys = Object.keys(placements).sort();
    var parts = [];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var p = placements[k];
      if (!p || !p.slug) continue;
      parts.push(
        k +
          ":" +
          p.slug +
          ":" +
          (p.ascension != null ? p.ascension : "") +
          ":" +
          (p.ex != null ? String(p.ex) : "") +
          ":" +
          (p.mode != null ? String(p.mode) : "")
      );
    }
    return side + "[" + art + "]{" + parts.join(";") + "}";
  }

  function computeBoardSignature(mixMapId, mixSides) {
    return (
      String(mixMapId || "") +
      "|" +
      sideSignature(mixSides, "attack") +
      "|" +
      sideSignature(mixSides, "defense")
    );
  }

  function isResultStale(previousSignature, mixMapId, mixSides) {
    if (previousSignature == null || previousSignature === "") {
      return false;
    }
    return previousSignature !== computeBoardSignature(mixMapId, mixSides);
  }

  /* ---------------- Browser DOM wiring & rendering ---------------- */

  function escHtml(str) {
    if (root && root.AFKJ && root.AFKJ.utils && root.AFKJ.utils.escapeHtml) {
      return root.AFKJ.utils.escapeHtml(str);
    }
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getState() {
    return (root && root.AFKJ && root.AFKJ.state) || null;
  }

  function getMixMap() {
    return (root && root.AFKJ && root.AFKJ.mixMap) || null;
  }

  function getCombatSim() {
    return (root && root.AFKJ && root.AFKJ.combatSim) || null;
  }

  function getResultPanelEl() {
    var state = getState();
    if (state && state.dom && state.dom.mixSimResultPanel) {
      return state.dom.mixSimResultPanel;
    }
    return typeof document !== "undefined"
      ? document.getElementById("mix-sim-result-panel")
      : null;
  }

  function getMixViewEl() {
    var state = getState();
    if (state && state.dom && state.dom.mixView) {
      return state.dom.mixView;
    }
    return typeof document !== "undefined"
      ? document.getElementById("mix-view")
      : null;
  }

  function setResultsOpenClass(isOpen) {
    var mixView = getMixViewEl();
    if (mixView && mixView.classList) {
      mixView.classList.toggle("mix-sim-results-open", !!isOpen);
    }
  }

  function getActionsLeftEl() {
    var state = getState();
    if (state && state.dom && state.dom.mixMapActionsLeft) {
      return state.dom.mixMapActionsLeft;
    }
    return typeof document !== "undefined"
      ? document.getElementById("mix-map-actions-left")
      : null;
  }

  function getArtifactDisplayName(artifactId) {
    if (!artifactId) return "";
    var state = getState();
    var list = (state && state.mixArtifacts) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === artifactId) {
        return list[i].name || artifactId;
      }
    }
    return artifactId.charAt(0).toUpperCase() + artifactId.slice(1);
  }

  function getHeroModesSafe(slug) {
    var state = getState();
    var entry =
      state &&
      state.mixTargetingData &&
      state.mixTargetingData.bySlug &&
      state.mixTargetingData.bySlug[slug];
    return entry && Array.isArray(entry.modes) ? entry.modes : [];
  }

  function formatHeroBadgeText(side, heroResult) {
    var state = getState();
    var mixMap = getMixMap();
    var placements = getSidePlacementsSafe(state && state.mixSides, side);
    var placement = placements[heroResult.tileKey] || null;
    if (mixMap && mixMap.formatPlacementBadge) {
      var badge = mixMap.formatPlacementBadge(
        placement,
        getHeroModesSafe(heroResult.slug)
      );
      return {
        combined: badge.combined,
        modeLabel: badge.modeLabel || "",
        isDefault: !!badge.isDefault,
      };
    }
    return { combined: "S+ +10", modeLabel: "", isDefault: true };
  }

  function heroDisplayInfo(slug) {
    var state = getState();
    var utils = root && root.AFKJ && root.AFKJ.utils;
    var hero = state && state.heroBySlug && state.heroBySlug[slug];
    var name = (hero && hero.name) || slug;
    var portrait = "";
    if (hero && utils && utils.characterPortraitPath) {
      var rel = utils.characterPortraitPath(hero);
      if (rel) {
        portrait = utils.assetUrl ? utils.assetUrl(rel) : rel;
      }
    }
    return { name: name, portrait: portrait };
  }

  function ensureSimulateButton() {
    var host = getActionsLeftEl();
    if (!host) return null;
    var btn = host.querySelector("#mix-simulate-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "mix-simulate-btn";
      btn.className = "mix-simulate-btn";
      btn.innerHTML =
        '<svg class="mix-simulate-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' +
        '<path fill="currentColor" d="M6 4l14 8-14 8V4z"/>' +
        "</svg>" +
        '<span class="mix-simulate-label">Simulate</span>';
      host.insertBefore(btn, host.firstChild);
    }
    if (boundButton !== btn) {
      btn.addEventListener("click", function () {
        runSimulation();
      });
      boundButton = btn;
    }
    return btn;
  }

  function syncSimulateButton() {
    var btn = ensureSimulateButton();
    if (!btn) return;
    var state = getState();
    var ready = canSimulate(state && state.mixSides);
    var disabled = !ready || isSimulating;
    btn.disabled = disabled;
    btn.setAttribute("aria-disabled", disabled ? "true" : "false");
    var tip = ready ? ENABLED_TOOLTIP : DISABLED_TOOLTIP;
    if (isSimulating) {
      tip = "Running simulation…";
    }
    btn.title = tip;
    btn.setAttribute("aria-label", isSimulating ? "Simulating battle" : ready ? "Simulate battle" : DISABLED_TOOLTIP);
    var labelEl = btn.querySelector(".mix-simulate-label");
    if (labelEl) {
      labelEl.textContent = isSimulating ? "Simulating…" : "Simulate";
    }
    btn.classList.toggle("is-busy", isSimulating);
  }

  function updateStaleState() {
    var panel = getResultPanelEl();
    if (!panel || panel.classList.contains("hidden") || !lastSimResult) {
      return;
    }
    var state = getState();
    var stale = isResultStale(
      lastResultSignature,
      state && state.mixMapId,
      state && state.mixSides
    );
    panel.classList.toggle("is-stale", stale);
    var staleBanner = panel.querySelector(".mix-sim-stale-banner");
    if (staleBanner) {
      staleBanner.classList.toggle("hidden", !stale);
      if (stale) {
        staleBanner.textContent = canSimulate(state && state.mixSides)
          ? STALE_BANNER_TEXT
          : STALE_BANNER_DISABLED_TEXT;
      }
    }
  }

  function handleBoardChange() {
    syncSimulateButton();
    updateStaleState();
  }

  function clearResultPanel() {
    var panel = getResultPanelEl();
    lastResultSignature = null;
    lastSimResult = null;
    lastSimError = null;
    setResultsOpenClass(false);
    if (panel) {
      panel.classList.add("hidden");
      panel.classList.remove("is-stale", "is-error");
      panel.innerHTML = "";
    }
  }

  function renderErrorPanel(message) {
    var panel = getResultPanelEl();
    if (!panel) return;
    lastSimResult = null;
    lastResultSignature = null;
    lastSimError = message;
    panel.classList.remove("hidden", "is-stale");
    panel.classList.add("is-error");
    setResultsOpenClass(true);
    panel.innerHTML =
      '<div class="mix-sim-header mix-sim-header--error">' +
      '<div class="mix-sim-winner-group">' +
      '<span class="mix-sim-winner-badge mix-sim-winner-badge--error">Simulation Unavailable</span>' +
      '<span class="mix-sim-error-text">' +
      escHtml(message) +
      "</span>" +
      "</div>" +
      '<button type="button" class="mix-sim-close-btn" id="mix-sim-close-btn" aria-label="Close simulation result">×</button>' +
      "</div>";
    bindCloseButton(panel);
  }

  function bindCloseButton(panel) {
    var closeBtn = panel.querySelector("#mix-sim-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        clearResultPanel();
      });
    }
  }

  function renderStatBar(label, value, maxValue, barClass) {
    var pct = computeBarWidthPct(value, maxValue);
    return (
      '<div class="mix-sim-stat-row">' +
      '<span class="mix-sim-stat-label">' +
      escHtml(label) +
      "</span>" +
      '<div class="mix-sim-bar-track" aria-hidden="true">' +
      '<div class="mix-sim-bar-fill ' +
      barClass +
      '" style="width:' +
      pct +
      '%"></div>' +
      "</div>" +
      '<span class="mix-sim-stat-value">' +
      escHtml(formatCompactNumber(value)) +
      "</span>" +
      "</div>"
    );
  }

  function renderHeroRow(side, heroRes, maxValues) {
    var state = getState();
    var placements = getSidePlacementsSafe(state && state.mixSides, side);
    var placement = placements[heroRes.tileKey] || null;
    var displaySlug = (placement && placement.slug) || heroRes.slug;
    var info = heroDisplayInfo(displaySlug);
    var badge = formatHeroBadgeText(side, heroRes);
    var hpPct = computeBarWidthPct(heroRes.hp_remaining, heroRes.hp_max);
    var alive = !!heroRes.alive;
    var statusText = alive
      ? "HP " + formatCompactNumber(heroRes.hp_remaining) + " / " + formatCompactNumber(heroRes.hp_max)
      : "Defeated @ " + formatDuration(heroRes.death_time_s);

    var portraitHtml = info.portrait
      ? '<img class="mix-sim-hero-portrait" src="' +
        escHtml(info.portrait) +
        '" alt="" loading="lazy">'
      : '<span class="mix-sim-hero-portrait mix-sim-hero-portrait--fallback" aria-hidden="true">' +
        escHtml(info.name.slice(0, 2)) +
        "</span>";

    var modeHtml = badge.modeLabel
      ? '<span class="mix-sim-upgrade-badge mix-sim-upgrade-badge--mode" title="Mode">' +
        escHtml(badge.modeLabel) +
        "</span>"
      : "";

    var ultsCount = Number.isFinite(heroRes.ults_cast) ? heroRes.ults_cast : 0;

    return (
      '<div class="mix-sim-hero-card' +
      (alive ? "" : " is-defeated") +
      '">' +
      '<div class="mix-sim-hero-head">' +
      portraitHtml +
      '<div class="mix-sim-hero-meta">' +
      '<div class="mix-sim-hero-title-row">' +
      '<span class="mix-sim-hero-name">' +
      escHtml(info.name) +
      "</span>" +
      '<span class="mix-sim-ult-pill" title="Ultimates cast">Ults: ' +
      escHtml(String(ultsCount)) +
      "</span>" +
      "</div>" +
      '<div class="mix-sim-hero-badges">' +
      '<span class="mix-sim-upgrade-badge' +
      (badge.isDefault ? "" : " is-non-default") +
      '">' +
      escHtml(badge.combined) +
      "</span>" +
      modeHtml +
      "</div>" +
      '<div class="mix-sim-hp-row">' +
      '<div class="mix-sim-hp-track" aria-hidden="true">' +
      '<div class="mix-sim-hp-fill' +
      (alive ? "" : " is-empty") +
      '" style="width:' +
      (alive ? hpPct : 0) +
      '%"></div>' +
      "</div>" +
      '<span class="mix-sim-hp-text' +
      (alive ? "" : " is-defeated") +
      '">' +
      escHtml(statusText) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="mix-sim-stats">' +
      renderStatBar("DMG", heroRes.damage_dealt, maxValues.damageDealt, "mix-sim-bar-fill--dmg") +
      renderStatBar("HEAL", heroRes.healing_done, maxValues.healingDone, "mix-sim-bar-fill--heal") +
      renderStatBar("TANK", heroRes.damage_taken, maxValues.damageTaken, "mix-sim-bar-fill--tank") +
      "</div>" +
      "</div>"
    );
  }

  function renderSideColumn(side, sideResult, isWinner, maxValues) {
    var sideLabel = side === "defense" ? "Defense" : "Attack";
    var bonusLabel = formatFactionBonusLabel(sideResult.faction_bonus);
    var artName = getArtifactDisplayName(sideResult.artifact);
    var heroes = Array.isArray(sideResult.heroes) ? sideResult.heroes : [];

    var metaPills = [];
    if (artName) {
      metaPills.push(
        '<span class="mix-sim-meta-pill">' + escHtml(artName) + "</span>"
      );
    }
    if (bonusLabel) {
      metaPills.push(
        '<span class="mix-sim-meta-pill mix-sim-meta-pill--bonus">Faction ' +
          escHtml(bonusLabel) +
          "</span>"
      );
    }

    var rowsHtml = heroes
      .map(function (h) {
        return renderHeroRow(side, h, maxValues);
      })
      .join("");

    return (
      '<div class="mix-sim-side-col mix-sim-side-col--' +
      side +
      (isWinner ? " is-winner" : "") +
      '">' +
      '<div class="mix-sim-side-head">' +
      '<div class="mix-sim-side-title-row">' +
      '<span class="mix-sim-side-title">' +
      escHtml(sideLabel) +
      "</span>" +
      (isWinner ? '<span class="mix-sim-win-tag">Winner</span>' : "") +
      '<span class="mix-sim-alive-count">' +
      escHtml(String(sideResult.alive_count || 0) + "/" + String(heroes.length) + " alive") +
      "</span>" +
      "</div>" +
      '<div class="mix-sim-side-totals">' +
      '<span>DMG ' +
      escHtml(formatCompactNumber(sideResult.total_damage)) +
      "</span>" +
      '<span>HEAL ' +
      escHtml(formatCompactNumber(sideResult.total_healing)) +
      "</span>" +
      metaPills.join("") +
      "</div>" +
      "</div>" +
      '<div class="mix-sim-hero-list">' +
      rowsHtml +
      "</div>" +
      "</div>"
    );
  }

  function renderEventsTimeline(events) {
    var list = Array.isArray(events) ? events : [];
    var itemsHtml = list
      .map(function (ev) {
        var side = ev.side === "defense" ? "defense" : "attack";
        var typeKey = String(ev.type || "event").toLowerCase();
        var typeLabel = EVENT_TYPE_LABELS[typeKey] || typeKey;
        return (
          '<li class="mix-sim-event mix-sim-event--' +
          side +
          " mix-sim-event-type--" +
          escHtml(typeKey) +
          '">' +
          '<span class="mix-sim-event-time">' +
          escHtml(formatDuration(ev.time_s)) +
          "</span>" +
          '<span class="mix-sim-event-type">' +
          escHtml(typeLabel) +
          "</span>" +
          '<span class="mix-sim-event-side">' +
          escHtml(side === "defense" ? "DEF" : "ATK") +
          "</span>" +
          '<span class="mix-sim-event-summary">' +
          escHtml(ev.summary || "") +
          "</span>" +
          "</li>"
        );
      })
      .join("");

    var body = list.length
      ? '<ol class="mix-sim-event-list">' + itemsHtml + "</ol>"
      : '<p class="mix-sim-events-empty">No key events recorded.</p>';

    return (
      '<details class="mix-sim-events">' +
      '<summary class="mix-sim-events-summary">Key Events (' +
      escHtml(String(list.length)) +
      ")</summary>" +
      body +
      "</details>"
    );
  }

  function renderResultPanel(result, signature) {
    var panel = getResultPanelEl();
    if (!panel || !result) return;
    if (result.valid === false || result.emptySide === true) {
      renderErrorPanel(EMPTY_SIDE_ERROR_TEXT);
      return;
    }
    if (!result.sides) return;

    lastSimResult = result;
    lastResultSignature = signature;
    lastSimError = null;

    var attack = result.sides.attack || { heroes: [], total_damage: 0, total_healing: 0, alive_count: 0 };
    var defense = result.sides.defense || { heroes: [], total_damage: 0, total_healing: 0, alive_count: 0 };

    var allHeroes = (attack.heroes || []).concat(defense.heroes || []);
    var maxValues = {
      damageDealt: 0,
      healingDone: 0,
      damageTaken: 0,
    };
    for (var i = 0; i < allHeroes.length; i++) {
      var h = allHeroes[i];
      if (h.damage_dealt > maxValues.damageDealt) maxValues.damageDealt = h.damage_dealt;
      if (h.healing_done > maxValues.healingDone) maxValues.healingDone = h.healing_done;
      if (h.damage_taken > maxValues.damageTaken) maxValues.damageTaken = h.damage_taken;
    }

    var winner = result.winner === "attack" ? "attack" : "defense";
    var winnerLabel = winner === "attack" ? "Attack Wins" : "Defense Wins";
    var reasonLabel = result.reason === "timeout" ? "90s Timeout" : "Elimination";
    var durationLabel = formatDuration(result.duration_s);

    panel.classList.remove("hidden", "is-stale", "is-error");
    setResultsOpenClass(true);
    panel.innerHTML =
      '<div class="mix-sim-header mix-sim-header--' +
      winner +
      '">' +
      '<div class="mix-sim-winner-group">' +
      '<span class="mix-sim-winner-badge mix-sim-winner-badge--' +
      winner +
      '">' +
      escHtml(winnerLabel) +
      "</span>" +
      '<span class="mix-sim-reason-pill">' +
      escHtml(reasonLabel) +
      "</span>" +
      '<span class="mix-sim-duration-pill">' +
      escHtml(durationLabel) +
      "</span>" +
      "</div>" +
      '<button type="button" class="mix-sim-close-btn" id="mix-sim-close-btn" aria-label="Close simulation result">×</button>' +
      "</div>" +
      '<div class="mix-sim-stale-banner hidden" role="status">' +
      escHtml(STALE_BANNER_TEXT) +
      "</div>" +
      '<div class="mix-sim-sides">' +
      renderSideColumn("attack", attack, winner === "attack", maxValues) +
      renderSideColumn("defense", defense, winner === "defense", maxValues) +
      "</div>" +
      renderEventsTimeline(result.events) +
      '<p class="mix-sim-disclaimer">Fast PVP approximation (Level 240, Starter Story, no seasonal charms/phantimals).</p>';

    bindCloseButton(panel);
  }

  function combatBundleUrl() {
    var state = getState();
    var utils = root && root.AFKJ && root.AFKJ.utils;
    var base = utils && utils.assetUrl ? utils.assetUrl("data/combat-sim.json") : "data/combat-sim.json";
    var bust =
      state && state.heroesMeta && state.heroesMeta.generated
        ? "?v=" + encodeURIComponent(state.heroesMeta.generated)
        : "";
    return base + bust;
  }

  function ensureCombatBundle() {
    var state = getState();
    if (state && state.mixCombatBundle && state.mixCombatBundle.heroes) {
      return Promise.resolve(state.mixCombatBundle);
    }
    return fetch(combatBundleUrl()).then(function (r) {
      if (!r.ok) {
        throw new Error("Could not load combat-sim.json (HTTP " + r.status + ").");
      }
      return r.json();
    }).then(function (data) {
      if (!data || !data.heroes) {
        throw new Error("Invalid combat-sim.json data.");
      }
      if (state) {
        state.mixCombatBundle = data;
        if ((!state.mixArtifacts || !state.mixArtifacts.length) && Array.isArray(data.artifacts)) {
          state.mixArtifacts = data.artifacts;
        }
      }
      return data;
    });
  }

  function runSimulation() {
    var state = getState();
    if (!state || isSimulating) return Promise.resolve(null);
    if (!canSimulate(state.mixSides)) {
      syncSimulateButton();
      return Promise.resolve(null);
    }

    var sim = getCombatSim();
    if (!sim || typeof sim.simulate !== "function") {
      renderErrorPanel("Combat simulator module is not loaded.");
      return Promise.resolve(null);
    }

    isSimulating = true;
    syncSimulateButton();

    return new Promise(function (resolve) {
      var schedule =
        typeof requestAnimationFrame === "function"
          ? requestAnimationFrame
          : function (fn) {
              return setTimeout(fn, 0);
            };
      schedule(function () {
        ensureCombatBundle()
          .then(function (bundle) {
            var mixMap = getMixMap();
            var mapPreset =
              mixMap && state.mixMapsData
                ? mixMap.getMapById(state.mixMapsData, state.mixMapId)
                : null;
            var signature = computeBoardSignature(state.mixMapId, state.mixSides);
            var input = buildSimInput(mapPreset, state.mixSides, bundle, {
              mixTargeting: state.mixTargetingData || null,
            });
            var result = sim.simulate(input);
            if (!result || result.valid === false || result.emptySide === true) {
              renderErrorPanel(EMPTY_SIDE_ERROR_TEXT);
            } else {
              renderResultPanel(result, signature);
            }
            resolve(result);
          })
          .catch(function (err) {
            var msg =
              err && err.message
                ? err.message
                : "Failed to run combat simulation.";
            renderErrorPanel(msg);
            resolve(null);
          })
          .finally(function () {
            isSimulating = false;
            syncSimulateButton();
          });
      });
    });
  }

  function init() {
    ensureSimulateButton();
    syncSimulateButton();
  }

  var api = {
    DISABLED_TOOLTIP: DISABLED_TOOLTIP,
    canSimulate: canSimulate,
    buildSimInput: buildSimInput,
    computeBarWidthPct: computeBarWidthPct,
    formatCompactNumber: formatCompactNumber,
    formatDuration: formatDuration,
    formatFactionBonusLabel: formatFactionBonusLabel,
    computeBoardSignature: computeBoardSignature,
    isResultStale: isResultStale,
    init: init,
    syncSimulateButton: syncSimulateButton,
    handleBoardChange: handleBoardChange,
    runSimulation: runSimulation,
    clearResultPanel: clearResultPanel,
    renderResultPanel: renderResultPanel,
    renderErrorPanel: renderErrorPanel,
  };

  if (root) {
    root.AFKJ = root.AFKJ || {};
    root.AFKJ.mixSimUi = api;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : null);
