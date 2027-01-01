window.AFKJ = window.AFKJ || {};

(function () {
  const utils = window.AFKJ.utils;
  const config = window.AFKJ.config;
  const chips = window.AFKJ.chips;
  const tiers = window.AFKJ.tiers;
  const mixMap = window.AFKJ.mixMap;
  const mixTargeting = window.AFKJ.mixTargeting;
  const gridView = window.AFKJ.views.grid;
  const escapeHtml = utils.escapeHtml.bind(utils);

  const MIX_SLOT_COUNT = mixMap ? mixMap.MIX_MAX_PER_SIDE : 5;
  const MIX_CORE_ROLES = ["tank", "damage_dealer", "support", "specialist"];

  const MIX_CROWN_BODY =
    "M3.5 17.5 L2 10.5 Q1.5 7.5 3.5 10 Q6.5 13.5 9 11" +
    " Q12 4 15 11 Q17.5 13.5 20.5 10 Q22.5 7.5 22 10.5 L20.5 17.5Z";
  const MIX_CROWN_BAND = 'x="3.5" y="19" width="17" height="3" rx="1.2"';

  const MIX_CROWN_SVG =
    '<svg class="hero-card-crown" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#d4a017" d="' + MIX_CROWN_BODY + '"/>' +
    '<rect fill="#d4a017" ' + MIX_CROWN_BAND + '/>' +
    '</svg>';

  const MIX_CONTEXT_ICONS = {
    mark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8"><path d="' + MIX_CROWN_BODY + '"/>' +
      '<rect ' + MIX_CROWN_BAND + '/></svg>',
    unmark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8"><path d="' + MIX_CROWN_BODY + '"/>' +
      '<rect ' + MIX_CROWN_BAND + '/>' +
      '<path d="M4 4l16 16"/></svg>',
    highlight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2"><path d="M12 3l2.4 7.4H22l-6 4.6 2.3 7 L12 17.4 ' +
      '5.7 22l2.3-7-6-4.6h7.6z"/></svg>',
    replace:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2"><path d="M16 3h5v5M4 21 20.5 4.5M21 16v5h-5' +
      'M4 21 3 16"/></svg>',
    remove:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
    view:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>' +
      '<circle cx="12" cy="12" r="3"/></svg>',
    add:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  };

  const MIX_TOUCH_DEVICE = window.matchMedia("(hover: none) and (pointer: coarse)");

  let mixHighlightMap = {};
  let mixHighlightSource = null;
  let mixHighlightSourceSide = null;
  let mixGridOrder = [];
  let mixGridFadeTimer = null;
  let mixDragDidMove = false;
  let mixDragGhostEl = null;
  let mixGridPointer = null;
  let mixHexPointer = null;
  let mixHexDragGhostEl = null;
  let mixFeedbackTimer = null;
  let mixContextMenuEl = null;
  let mixContextSlotIndex = -1;
  let mixContextSide = null;
  let mixContextTileKey = null;
  let mixContextMoveKey = null;
  let mixMoveSelection = null;
  let mixContextGridSlug = null;
  let mixArtifactMenuEl = null;
  let mixArtifactMenuSide = null;
  let mixArtifactMenuAnchor = null;
  let mixSuppressNextDocClick = false;
  let mixSlotLastTap = null;
  const mixMarkedBySide = { attack: new Set(), defense: new Set() };
  const mixContextMenuExtensions = [];
  const mixContextListeners = { open: [], change: [], close: [] };

  function emitContextOpen(side, tileKey, placement) {
    mixContextListeners.open.forEach(function (fn) {
      try {
        fn(side, tileKey, placement);
      } catch (err) {
        /* ignore listener error */
      }
    });
  }

  function emitContextChange(side, tileKey, placement) {
    mixContextListeners.change.forEach(function (fn) {
      try {
        fn(side, tileKey, placement);
      } catch (err) {
        /* ignore listener error */
      }
    });
  }

  function emitContextClose() {
    mixContextListeners.close.forEach(function (fn) {
      try {
        fn();
      } catch (err) {
        /* ignore listener error */
      }
    });
  }

  function onContextOpen(fn) {
    if (typeof fn === "function") mixContextListeners.open.push(fn);
  }

  function onContextChange(fn) {
    if (typeof fn === "function") mixContextListeners.change.push(fn);
  }

  function onContextClose(fn) {
    if (typeof fn === "function") mixContextListeners.close.push(fn);
  }

  function getHeroModes(slug) {
    const state = window.AFKJ.state;
    const entry =
      state.mixTargetingData &&
      state.mixTargetingData.bySlug &&
      state.mixTargetingData.bySlug[slug];
    return entry && Array.isArray(entry.modes) ? entry.modes : [];
  }

  function defaultPlacementOverrides(slug, side) {
    const stored =
      window.AFKJ.mixSuggestUi &&
        typeof window.AFKJ.mixSuggestUi.storedPlacementOverrides === "function"
        ? window.AFKJ.mixSuggestUi.storedPlacementOverrides(slug, side)
        : undefined;
    const defaultMode = mixMap.getDefaultModeId(getHeroModes(slug));
    if (!stored && defaultMode === null) return undefined;
    const overrides = stored ? Object.assign({}, stored) : {};
    if (defaultMode !== null) overrides.mode = defaultMode;
    return overrides;
  }

  function activeMarkedSet() {
    const side = window.AFKJ.state.mixPlayerSide || "attack";
    if (!mixMarkedBySide[side]) mixMarkedBySide[side] = new Set();
    return mixMarkedBySide[side];
  }

  function isMarkedOnSide(side, slug) {
    return !!(mixMarkedBySide[side] && mixMarkedBySide[side].has(slug));
  }

  function syncSlotsFromActiveSide() {
    const state = window.AFKJ.state;
    const slugs = mixMap.getActiveSideSlugs(state.mixSides, state.mixPlayerSide);
    state.mixSlots = slugs
      .slice(0, MIX_SLOT_COUNT)
      .concat(Array(Math.max(0, MIX_SLOT_COUNT - slugs.length)).fill(null));
    state.mixMode = "pvp";
  }

  function getActiveMapDef() {
    const state = window.AFKJ.state;
    return mixMap.getMapById(state.mixMapsData, state.mixMapId);
  }

  function showMixFeedback(message, isError) {
    const el = window.AFKJ.state.dom.mixMapFeedback;
    if (!el) return;
    el.textContent = message || "";
    el.classList.toggle("is-error", !!isError);
    el.classList.toggle("is-visible", !!message);
    clearTimeout(mixFeedbackTimer);
    if (message) {
      mixFeedbackTimer = setTimeout(function () {
        el.classList.remove("is-visible");
      }, 2600);
    }
  }

  function mixDataUrl(path) {
    const state = window.AFKJ.state;
    const bust =
      state.heroesMeta && state.heroesMeta.generated
        ? "?v=" + encodeURIComponent(state.heroesMeta.generated)
        : "";
    return utils.assetUrl(path) + bust;
  }

  function normalizeMixConfig(raw) {
    const out = Object.assign({}, raw || {});
    const focusTags = Object.assign({}, out.focusTags || {});
    Object.keys(config.MIX_FOCUS_TAG_DEFAULTS).forEach(function (key) {
      focusTags[key] = Object.assign(
        {},
        config.MIX_FOCUS_TAG_DEFAULTS[key],
        focusTags[key] || {}
      );
    });
    out.focusTags = focusTags;
    return out;
  }

  function loadMixData() {
    const state = window.AFKJ.state;
    if (
      Object.keys(state.mixSynergyIndex).length &&
      state.mixMapsData &&
      state.mixTargetingData &&
      state.mixPhantimals?.length &&
      state.mixArtifacts.length
    ) {
      return Promise.resolve();
    }
    const idxUrl = mixDataUrl("data/mix-synergy-index.json");
    const configUrl = mixDataUrl("data/mix-config.json");
    const promUrl = mixDataUrl("data/mix-role-prominence.json");
    const mapsUrl = mixDataUrl("data/maps.json");
    const targetingUrl = mixDataUrl("data/mix-targeting.json");
    const artifactsUrl = mixDataUrl("data/mix-artifacts.json");

    return Promise.all([
      Object.keys(state.mixSynergyIndex).length
        ? Promise.resolve(state.mixSynergyIndex)
        : fetch(idxUrl).then(function (r) { return r.json(); }),
      Object.keys(state.mixConfig).length
        ? Promise.resolve(state.mixConfig)
        : fetch(configUrl).then(function (r) { return r.json(); }),
      Object.keys(state.mixRoleProminence).length
        ? Promise.resolve(state.mixRoleProminence)
        : fetch(promUrl).then(function (r) { return r.json(); }),
      state.mixMapsData
        ? Promise.resolve(state.mixMapsData)
        : fetch(mapsUrl).then(function (r) { return r.json(); }),
      state.mixArtifacts.length
        ? Promise.resolve({ artifacts: state.mixArtifacts })
        : fetch(artifactsUrl)
          .then(function (r) { return r.ok ? r.json() : { artifacts: [] }; })
          .catch(function () { return { artifacts: [] }; }),
      state.mixTargetingData
        ? Promise.resolve(state.mixTargetingData)
        : fetch(targetingUrl)
          .then(function (r) { return r.ok ? r.json() : { bySlug: {} }; })
          .catch(function () { return { bySlug: {} }; }),
      state.mixPhantimals?.length
        ? Promise.resolve({ phantimals: state.mixPhantimals })
        : fetch(mixDataUrl("data/mix-phantimals.json"))
          .then((r) => r.ok ? r.json() : {}).catch(() => ({})),
    ]).then(function (results) {
      state.mixSynergyIndex = results[0] || {};
      state.mixConfig = normalizeMixConfig(results[1]);
      state.mixRoleProminence = results[2] || {};
      state.mixMapsData = results[3] || { maps: [] };
      const artDoc = results[4] || {};
      state.mixArtifacts = Array.isArray(artDoc.artifacts) ? artDoc.artifacts : [];
      state.mixTargetingData = results[5] || { bySlug: {} };
      state.mixPhantimals = Array.isArray(results[6]?.phantimals) ? results[6].phantimals : [];
      if (state.mixMapsData.maps && state.mixMapsData.maps.length) {
        const chosen = mixMap.getMapById(state.mixMapsData, state.mixMapId);
        if (chosen) state.mixMapId = chosen.id;
      }
      populateMixPresetSelect();
      populateMixArtifactSelects();
    });
  }

  function mixSlottedSlugSet() {
    syncSlotsFromActiveSide();
    const set = {};
    window.AFKJ.state.mixSlots.forEach(function (slug) {
      if (slug) {
        set[slug] = true;
      }
    });
    return set;
  }

  function compactMixSlots() {
    syncSlotsFromActiveSide();
  }

  function mixFirstFreeSlotIndex() {
    syncSlotsFromActiveSide();
    const slots = window.AFKJ.state.mixSlots;
    for (let i = 0; i < MIX_SLOT_COUNT; i++) {
      if (!slots[i]) {
        return i;
      }
    }
    return -1;
  }

  function removeSlugFromMixSlots(slug, side) {
    const state = window.AFKJ.state;
    const targetSide = side || state.mixPlayerSide;
    const key = mixMap.findTileKeyForSlug(state.mixSides, targetSide, slug);
    if (key) {
      const res = mixMap.removeHeroAtTile(state.mixSides, targetSide, key);
      state.mixSides = res.mixSides;
    }
    if (mixMarkedBySide[targetSide]) {
      mixMarkedBySide[targetSide].delete(slug);
    }
    if (mixHighlightSource === slug && (!mixHighlightSourceSide || mixHighlightSourceSide === targetSide)) {
      mixHighlightSource = null;
      mixHighlightSourceSide = null;
      mixHighlightMap = {};
    }
    syncSlotsFromActiveSide();
  }

  function clearMixAlternativeHighlights() {
    mixHighlightSource = null;
    mixHighlightSourceSide = null;
    mixHighlightMap = {};
  }

  function mixSlotIndexForSlug(slug) {
    syncSlotsFromActiveSide();
    const slots = window.AFKJ.state.mixSlots;
    for (let i = 0; i < MIX_SLOT_COUNT; i++) {
      if (slots[i] === slug) {
        return i;
      }
    }
    return -1;
  }

  function tryReplaceHighlightedAlternative(slug) {
    const state = window.AFKJ.state;
    const side = mixHighlightSourceSide || state.mixPlayerSide;
    if (!mixHighlightSource || !mixHighlightMap[slug]) {
      return false;
    }
    if (mixMap.findTileKeyForSlug(state.mixSides, side, slug)) {
      return false;
    }
    const sourceKey = mixMap.findTileKeyForSlug(state.mixSides, side, mixHighlightSource);
    if (!sourceKey) {
      clearMixAlternativeHighlights();
      return false;
    }
    const mapDef = getActiveMapDef();
    const res = mixMap.replaceHeroAtTile(
      state.mixSides,
      mapDef,
      side,
      sourceKey,
      slug,
      defaultPlacementOverrides(slug, side)
    );
    if (!res.ok) {
      return false;
    }
    state.mixSides = res.mixSides;
    if (mixMarkedBySide[side]) mixMarkedBySide[side].delete(mixHighlightSource);
    clearMixAlternativeHighlights();
    syncSlotsFromActiveSide();
    renderMix();
    return true;
  }

  function describeRejectReason(reason, side) {
    const sideLabel = side === "defense" ? "Defense" : "Attack";
    if (reason === "duplicate") return "Already placed on " + sideLabel + " side.";
    if (reason === "cap" || reason === "no_free_tile") return sideLabel + " side is full (5/5).";
    if (reason === "invalid_tile") return "Drop onto a valid " + sideLabel + " tile.";
    if (reason === "occupied") return "Tile is already occupied.";
    return "Cannot place hero here.";
  }

  function addHeroToMixZone(slug, side) {
    const state = window.AFKJ.state;
    const targetSide = side || state.mixPlayerSide;
    const mapDef = getActiveMapDef();
    if (!mapDef) {
      loadMixData().then(function () {
        addHeroToMixZone(slug, targetSide);
      });
      return false;
    }
    const res = mixMap.placeHeroOnSide(
      state.mixSides,
      mapDef,
      targetSide,
      slug,
      null,
      defaultPlacementOverrides(slug, targetSide)
    );
    if (!res.ok) {
      showMixFeedback(describeRejectReason(res.reason, targetSide), true);
      return false;
    }
    state.mixSides = res.mixSides;
    clearMixAlternativeHighlights();
    syncSlotsFromActiveSide();
    showMixFeedback("", false);
    renderMix();
    return true;
  }

  function placeHeroOnMapTile(slug, side, tileKey) {
    const state = window.AFKJ.state;
    const mapDef = getActiveMapDef();
    if (!mapDef) return false;
    const overrides = defaultPlacementOverrides(slug, side);
    const res = mixMap.placeHeroOnSide(
      state.mixSides,
      mapDef,
      side,
      slug,
      tileKey,
      overrides
    );
    if (!res.ok) {
      if (res.reason === "occupied") {
        // Dropping a new hero from grid onto an occupied tile replaces it cleanly if not duplicate
        const rep = mixMap.replaceHeroAtTile(
          state.mixSides,
          mapDef,
          side,
          tileKey,
          slug,
          overrides
        );
        if (!rep.ok) {
          showMixFeedback(describeRejectReason(rep.reason, side), true);
          return false;
        }
        state.mixSides = rep.mixSides;
        if (rep.replaced && mixMarkedBySide[side]) {
          mixMarkedBySide[side].delete(rep.replaced.slug);
        }
        clearMixAlternativeHighlights();
        syncSlotsFromActiveSide();
        showMixFeedback("", false);
        renderMix();
        return true;
      }
      showMixFeedback(describeRejectReason(res.reason, side), true);
      return false;
    }
    state.mixSides = res.mixSides;
    clearMixAlternativeHighlights();
    syncSlotsFromActiveSide();
    showMixFeedback("", false);
    renderMix();
    return true;
  }

  function placeHeroInMixZone(slug, source) {
    if (!slug) {
      return false;
    }
    const state = window.AFKJ.state;
    if (source && source.indexOf("hex:") === 0) {
      return true;
    }
    return addHeroToMixZone(slug, state.mixPlayerSide);
  }

  function getMixCompositionConfig() {
    const state = window.AFKJ.state;
    const cfg =
      state.mixConfig && state.mixConfig.compositionScoring
        ? state.mixConfig.compositionScoring
        : {};
    return {
      baseBonus: cfg.baseBonus != null ? cfg.baseBonus : 10.0,
      urgencyPerFilledSlot:
        cfg.urgencyPerFilledSlot != null ? cfg.urgencyPerFilledSlot : 0.25,
      maxHyperCarryPremium:
        cfg.maxHyperCarryPremium != null ? cfg.maxHyperCarryPremium : 0.5,
    };
  }

  function getMixSlottedCoreRoles() {
    const state = window.AFKJ.state;
    const roles = {};
    MIX_CORE_ROLES.forEach(function (role) {
      roles[role] = false;
    });
    state.mixSlots.forEach(function (slug) {
      if (!slug) {
        return;
      }
      const hero = state.heroBySlug[slug];
      if (!hero || !hero.roleCategory) {
        return;
      }
      if (Object.prototype.hasOwnProperty.call(roles, hero.roleCategory)) {
        roles[hero.roleCategory] = true;
      }
    });
    return roles;
  }

  function getMixMissingCoreRoles() {
    const slotted = getMixSlottedCoreRoles();
    return MIX_CORE_ROLES.filter(function (role) {
      return !slotted[role];
    });
  }

  function mixCompositionUrgencyMultiplier(filledSlots) {
    const cfg = getMixCompositionConfig();
    return 1 + cfg.urgencyPerFilledSlot * filledSlots;
  }

  function computeDamageDealerCarryScores(pool) {
    const damageDealers = pool.filter(function (h) {
      return h.roleCategory === "damage_dealer";
    });
    if (!damageDealers.length) {
      return {};
    }
    const scored = damageDealers.map(function (h) {
      const tierRank = resolvePrydwenTierRank(h);
      const prominence = mixRawRoleProminence(h.slug, "damage_dealer");
      return {
        slug: h.slug,
        tierRank: tierRank < 0 ? -1 : tierRank,
        prominence: prominence,
      };
    });
    let minTier = Infinity;
    let maxTier = -Infinity;
    let minProm = Infinity;
    let maxProm = -Infinity;
    scored.forEach(function (s) {
      if (s.tierRank < minTier) {
        minTier = s.tierRank;
      }
      if (s.tierRank > maxTier) {
        maxTier = s.tierRank;
      }
      if (s.prominence < minProm) {
        minProm = s.prominence;
      }
      if (s.prominence > maxProm) {
        maxProm = s.prominence;
      }
    });
    const out = {};
    scored.forEach(function (s) {
      const tierNorm =
        maxTier === minTier ? 1 : (s.tierRank - minTier) / (maxTier - minTier);
      const promNorm =
        maxProm === minProm
          ? 1
          : (s.prominence - minProm) / (maxProm - minProm);
      out[s.slug] = tierNorm * 1000 + promNorm;
    });
    const composites = Object.keys(out).map(function (slug) {
      return out[slug];
    });
    const cMin = Math.min.apply(null, composites);
    const cMax = Math.max.apply(null, composites);
    Object.keys(out).forEach(function (slug) {
      if (cMax === cMin) {
        out[slug] = 1;
      } else {
        out[slug] = (out[slug] - cMin) / (cMax - cMin);
      }
    });
    return out;
  }

  function computeMixCompositionBonus(slug, missingRoles, filledSlots, carryScores) {
    const state = window.AFKJ.state;
    if (!missingRoles.length) {
      return 0;
    }
    const hero = state.heroBySlug[slug];
    if (!hero || !hero.roleCategory) {
      return 0;
    }
    if (missingRoles.indexOf(hero.roleCategory) === -1) {
      return 0;
    }
    const cfg = getMixCompositionConfig();
    let bonus = cfg.baseBonus * mixCompositionUrgencyMultiplier(filledSlots);
    if (hero.roleCategory === "damage_dealer" && carryScores) {
      const carryNorm = carryScores[slug] || 0;
      bonus *= 1 + cfg.maxHyperCarryPremium * carryNorm;
    }
    return bonus;
  }

  function synergyScoreForPair(providerSlug, receiverSlug) {
    const state = window.AFKJ.state;
    const byReceiver =
      state.mixSynergyIndex && state.mixSynergyIndex.byReceiver;
    if (!byReceiver || !byReceiver[receiverSlug]) {
      return 0;
    }
    return byReceiver[receiverSlug][providerSlug] || 0;
  }

  // Pure helpers for buff-zone grouping and distinct-ally scoring. They take
  // the mix synergy index explicitly so they can be unit-tested in node.

  function mixIndexPair(table, receiverSlug, providerSlug) {
    const row = table && table[receiverSlug];
    return (row && row[providerSlug]) || 0;
  }

  // True when any of the slugs is a hero tagged enemy-grouping.
  function mixHasGrouper(index, slugs) {
    const groupers = (index && index.groupers) || [];
    return slugs.some(function (slug) {
      return groupers.indexOf(slug) !== -1;
    });
  }

  // Extra score when an enemy-backline buff zone reaches a frontline
  // receiver at full weight because a grouper pulls enemies together.
  // Pairs follow the base sum: candidate as provider for each teammate.
  // A grouper candidate also lifts provider/receiver pairs already in
  // the drop zone. A grouper already on the team lifts only the pairs
  // involving the candidate. Marked receivers use the mark multiplier.
  function mixGroupingUplift(index, candidate, team, isMarked, markMult) {
    if (!index || !index.groupingUplift) {
      return 0;
    }
    const candidateGroups = mixHasGrouper(index, [candidate]);
    if (!candidateGroups && !mixHasGrouper(index, team)) {
      return 0;
    }
    const factor = function (receiver) {
      return isMarked(receiver) ? markMult : 1.0;
    };
    let total = 0;
    team.forEach(function (receiver) {
      total +=
        mixIndexPair(index.groupingUplift, receiver, candidate) *
        factor(receiver);
    });
    if (candidateGroups) {
      team.forEach(function (receiver) {
        team.forEach(function (provider) {
          if (provider !== receiver) {
            total +=
              mixIndexPair(index.groupingUplift, receiver, provider) *
              factor(receiver);
          }
        });
      });
    }
    return total;
  }

  // Receivers that need temporary buffs from two different allies get
  // x1.5 on the second distinct provider: add 0.5 * its temp-buff score.
  // Applies when exactly one other team hero already provides one.
  function mixDistinctAlliesBonus(index, candidate, team, isMarked, markMult) {
    if (!index || !index.distinctAllies || !index.tempBuff) {
      return 0;
    }
    let total = 0;
    team.forEach(function (receiver) {
      if (receiver === candidate) {
        return;
      }
      if ((index.distinctAllies[receiver] || 0) < 2) {
        return;
      }
      const own = mixIndexPair(index.tempBuff, receiver, candidate);
      if (own <= 0) {
        return;
      }
      const others = team.filter(function (slug) {
        return (
          slug !== receiver &&
          slug !== candidate &&
          mixIndexPair(index.tempBuff, receiver, slug) > 0
        );
      });
      if (others.length === 1) {
        total += 0.5 * own * (isMarked(receiver) ? markMult : 1.0);
      }
    });
    return total;
  }

  // A protector (invincibility / cheat death) covers one ally, so only the
  // best protected receiver on the team counts. The base sum already added
  // every receiver's protection score; return the (non-positive) amount to
  // remove so just the largest marked-weighted score remains.
  function mixProtectionCorrection(index, candidate, team, isMarked, markMult) {
    if (!index || !index.protection) {
      return 0;
    }
    let sum = 0;
    let best = 0;
    team.forEach(function (receiver) {
      if (receiver === candidate) {
        return;
      }
      const score =
        mixIndexPair(index.protection, receiver, candidate) *
        (isMarked(receiver) ? markMult : 1.0);
      sum += score;
      best = Math.max(best, score);
    });
    return best - sum;
  }

  // A static-tile buffer buffs only the ally placed 1 tile behind it: each
  // buffer reaches one receiver, each receiver stands behind at most one
  // buffer, and no two buffers can stand behind each other. Returns the
  // best marked-weighted tile score over all such placements of `units`.
  function mixBestTileAssignment(index, units, isMarked, markMult) {
    const buffers = units.filter(function (slug) {
      return index.tileBuffers.indexOf(slug) !== -1;
    });
    const behind = {};
    const taken = {};
    function formsCycle(provider, receiver) {
      let cur = receiver;
      while (behind[cur]) {
        cur = behind[cur];
        if (cur === provider) {
          return true;
        }
      }
      return false;
    }
    function search(i) {
      if (i === buffers.length) {
        return 0;
      }
      const provider = buffers[i];
      let best = search(i + 1);
      units.forEach(function (receiver) {
        if (
          receiver === provider ||
          taken[receiver] ||
          formsCycle(provider, receiver)
        ) {
          return;
        }
        const score =
          mixIndexPair(index.tileBuff, receiver, provider) *
          (isMarked(receiver) ? markMult : 1.0);
        if (score <= 0) {
          return;
        }
        taken[receiver] = true;
        behind[provider] = receiver;
        best = Math.max(best, score + search(i + 1));
        delete taken[receiver];
        delete behind[provider];
      });
      return best;
    }
    return search(0);
  }

  // The base sum credits the candidate's tile buff to every teammate.
  // Replace that with the candidate's marginal gain to the best team-wide
  // tile placement, which may move a teammate buffer onto another receiver.
  function mixTileBuffCorrection(index, candidate, team, isMarked, markMult) {
    if (!index || !index.tileBuff || !index.tileBuffers) {
      return 0;
    }
    const withCandidate = team.concat([candidate]);
    const hasBuffer = withCandidate.some(function (slug) {
      return index.tileBuffers.indexOf(slug) !== -1;
    });
    if (!hasBuffer) {
      return 0;
    }
    let counted = 0;
    team.forEach(function (receiver) {
      counted +=
        mixIndexPair(index.tileBuff, receiver, candidate) *
        (isMarked(receiver) ? markMult : 1.0);
    });
    const gain =
      mixBestTileAssignment(index, withCandidate, isMarked, markMult) -
      mixBestTileAssignment(index, team, isMarked, markMult);
    return gain - counted;
  }

  function getQualifyingMixFactions() {
    const state = window.AFKJ.state;
    const count = {};
    state.mixSlots.forEach(function (slug) {
      if (!slug) {
        return;
      }
      const hero = state.heroBySlug[slug];
      if (hero && hero.faction) {
        const key = utils.factionBonusGroupKey(hero.faction);
        count[key] = (count[key] || 0) + 1;
      }
    });
    const qualifying = {};
    Object.keys(count).forEach(function (key) {
      if (count[key] >= 2) {
        qualifying[key] = true;
      }
    });
    return qualifying;
  }

  function mixHeroSkillTags(hero) {
    const state = window.AFKJ.state;
    if (!hero || !hero.sections || !hero.sections.skillCards) {
      return [];
    }
    const list = [];
    hero.sections.skillCards.forEach(function (card) {
      const tags = card.tags || card.effects || [];
      tags.forEach(function (t) {
        const label = window.AFKJ.skills.skillCardTagLabel(t);
        const key = window.AFKJ.skills.skillCardChipKey(label);
        if (key) {
          list.push({ key: key, label: label });
        }
      });
    });
    return list;
  }

  function mixHeroBehaviorTags(hero) {
    const behavior = hero && hero.sections && hero.sections.behavior;
    if (!behavior) {
      return [];
    }
    const match = behavior.match(/\*\*Behavior tags\*\*:\s*([^\n]+)/);
    if (!match) {
      return [];
    }
    const found = [];
    const re = /`([^`]+)`/g;
    let m;
    while ((m = re.exec(match[1])) !== null) {
      found.push(m[1]);
    }
    return found;
  }

  function mixTagBaseLabel(tag) {
    const parts = String(tag).split(/\s+[—–-]\s+/);
    return parts[0].trim();
  }

  function mixFocusTagWeight(map, key) {
    if (!map || !key) {
      return null;
    }
    if (map[key] != null) {
      return map[key];
    }
    const lower = key.toLowerCase();
    const keys = Object.keys(map);
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() === lower) {
        return map[keys[i]];
      }
    }
    return null;
  }

  function mixCcTargetingWeight(tag) {
    const state = window.AFKJ.state;
    const weights = (state.mixConfig && state.mixConfig.ccTargetingWeight) || {};
    const lower = String(tag).toLowerCase();
    if (lower.indexOf("all units") !== -1) {
      return weights["All units"] || 2.0;
    }
    if (lower.indexOf("area") !== -1) {
      return weights.Area || 1.6;
    }
    if (lower.indexOf("arc") !== -1) {
      return weights.Arc || 1.3;
    }
    if (lower.indexOf("multiple targets") !== -1) {
      return weights["Multiple targets"] || 1.3;
    }
    return weights["Single target"] || 1.0;
  }

  function mixTagTargetingWeight(tag) {
    const lower = tag.trim().toLowerCase();
    const isSummons = lower.indexOf("to summons") !== -1 || lower.indexOf("to owned summons") !== -1;
    const isAllies = lower.indexOf("to allies") !== -1;
    if (isSummons || isAllies) {
      return 1.4;
    }
    const re = /\b(?:all\s+enemies|center\s+of\s+the\s+battlefield|all\s+units|area)\b/i;
    if (re.test(tag)) {
      return 1.25;
    }
    return 1.0;
  }

  function mixHeroSkillOverviewSpeeds(hero) {
    if (!hero || !hero.sections || !hero.sections.behavior) {
      return {};
    }
    const md = hero.sections.behavior;
    const overviewLines = md.split("\n").filter(function (line) {
      return line.startsWith("- **Signature skill") || line.startsWith("- **Ultimate") || line.startsWith("- **Non-ultimate");
    });
    const out = {};
    overviewLines.forEach(function (line) {
      const match = line.match(/^\s*-\s*\*\*([^*]+)\*\*:\s*([^\n]+)$/);
      if (!match) return;
      const slot = match[1].replace(/\s*\(ult\)$/, "").trim().toLowerCase();
      const right = match[2];
      const speedMatch = right.match(/`([^`]+)`\s*first\s+cast\s+speed/i) || right.match(/`([^`]+)`\s*speed/i);
      if (speedMatch) {
        out[slot] = speedMatch[1].trim().toLowerCase();
      }
    });
    return out;
  }

  function computeMixSpeedBonus(hero) {
    const state = window.AFKJ.state;
    const weight = (state.mixConfig.mixMode && state.mixConfig.mixMode.role_prominence_tier_weight) ?? 7;
    const scoreMult = weight * 1.5;
    const speeds = mixHeroSkillOverviewSpeeds(hero);
    const signature = speeds.signature || speeds.ultimate || "average";
    const multipliers = { slow: 1.6, average: 1.2, fast: 1.0 };
    const mult = multipliers[signature] || 1.2;

    let energyBuffValue = 0;
    let hasteBuffValue = 0;

    state.mixSlots.forEach(function (slotSlug) {
      if (!slotSlug) {
        return;
      }
      const slotHero = state.heroBySlug[slotSlug];
      if (!slotHero) {
        return;
      }
      const byReceiver =
        state.mixSynergyIndex && state.mixSynergyIndex.byReceiver;
      const row = byReceiver && byReceiver[hero.slug];
      if (!row) {
        return;
      }
      const pairScore = row[slotSlug] || 0;
      if (pairScore === 0) {
        return;
      }

      const recSpeeds = mixHeroSkillOverviewSpeeds(slotHero);
      const recSig = recSpeeds.signature || recSpeeds.ultimate || "average";
      const recMult = multipliers[recSig] || 1.2;

      const providerTags = mixHeroSkillTags(slotHero);
      providerTags.forEach(function (tag) {
        const base = mixTagBaseLabel(tag.label).toLowerCase();
        const polarity = chips.effectLabelPolarity(tag.label) || "buff";
        if (polarity !== "buff") return;
        const tw = mixTagTargetingWeight(tag.label);

        if (base === "energy" || base === "energy recovery" || base === "energy recovery buff") {
          energyBuffValue = Math.max(energyBuffValue, 3.0 * tw * recMult);
        }
        if (base === "haste" || base === "haste buff" || base === "atk spd" || base === "atk spd buff") {
          hasteBuffValue = Math.max(hasteBuffValue, 3.0 * tw * recMult);
        }
      });
    });

    return (energyBuffValue + hasteBuffValue) * mult * scoreMult * 0.05;
  }

  function mixHasActiveFocus() {
    const state = window.AFKJ.state;
    return Object.values(state.mixFocus).some(Boolean);
  }

  function computeMixFocusBonus(hero) {
    const state = window.AFKJ.state;
    if (!state.mixConfig || !state.mixConfig.focusTags) {
      return 0;
    }
    const focusTags = state.mixConfig.focusTags;
    const heroSkillTags = mixHeroSkillTags(hero);
    const heroBehaviorTags = mixHeroBehaviorTags(hero);
    const focusKeys = config.MIX_FOCUS_CONFIG_KEYS;
    let bonus = 0;

    function addFromMap(map, isCc) {
      if (!map) {
        return 0;
      }
      let focusMax = 0;
      heroSkillTags.forEach(function (tag) {
        const base = mixTagBaseLabel(tag.label);
        const weight = mixFocusTagWeight(map, base);
        if (weight != null) {
          const mult = isCc ? mixCcTargetingWeight(tag.label) : 1;
          focusMax = Math.max(focusMax, weight * mult);
        }
      });
      heroBehaviorTags.forEach(function (bt) {
        const weight = mixFocusTagWeight(map, bt);
        if (weight != null) {
          focusMax = Math.max(focusMax, weight);
        }
      });
      return focusMax;
    }

    if (state.mixFocus.ccImmunity) {
      bonus += addFromMap(focusTags[focusKeys.ccImmunity], false);
    }
    if (state.mixFocus.cc) {
      bonus += addFromMap(focusTags[focusKeys.cc], true);
    }
    if (state.mixFocus.sustain) {
      bonus += addFromMap(focusTags[focusKeys.sustain], false);
    }
    if (state.mixFocus.speed) {
      bonus += computeMixSpeedBonus(hero);
    }
    if (state.mixFocus.noUltimate) {
      bonus += addFromMap(focusTags[focusKeys.noUltimate], false);
    }
    return bonus;
  }

  function computeMixScore(slug) {
    const state = window.AFKJ.state;
    const team = state.mixSlots.filter(Boolean);
    const hero = state.heroBySlug[slug];
    if (!team.length) {
      if (!mixHasActiveFocus() || !hero) {
        return 0;
      }
      return computeMixFocusBonus(hero);
    }
    let total = 0;
    const markMult =
      state.mixConfig && state.mixConfig.markSynergyMultiplier != null
        ? state.mixConfig.markSynergyMultiplier
        : 2.0;
    team.forEach(function (receiverSlug) {
      const score = synergyScoreForPair(slug, receiverSlug);
      const mult = activeMarkedSet().has(receiverSlug) ? markMult : 1.0;
      total += score * mult;
    });
    const isMarked = function (s) {
      return activeMarkedSet().has(s);
    };
    total += mixGroupingUplift(
      state.mixSynergyIndex, slug, team, isMarked, markMult
    );
    total += mixDistinctAlliesBonus(
      state.mixSynergyIndex, slug, team, isMarked, markMult
    );
    total += mixProtectionCorrection(
      state.mixSynergyIndex, slug, team, isMarked, markMult
    );
    total += mixTileBuffCorrection(
      state.mixSynergyIndex, slug, team, isMarked, markMult
    );
    if (hero) {
      total += computeMixFocusBonus(hero);
      const qualifying = getQualifyingMixFactions();
      if (
        hero.faction &&
        qualifying[utils.factionBonusGroupKey(hero.faction)]
      ) {
        const factionBonus =
          state.mixConfig && state.mixConfig.factionBonus != null
            ? state.mixConfig.factionBonus
            : 3.0;
        total += factionBonus;
      }
    }
    return total;
  }

  function mixRawRoleProminence(slug, roleKey) {
    const state = window.AFKJ.state;
    const bySlug =
      state.mixRoleProminence && state.mixRoleProminence.bySlug
        ? state.mixRoleProminence.bySlug
        : null;
    if (!bySlug || !roleKey) {
      return 0;
    }
    const row = bySlug[slug];
    if (!row || row[roleKey] == null) {
      return 0;
    }
    return row[roleKey];
  }

  function normalizePrydwenTiersForRoleProminence(tiers) {
    const out = {};
    config.ROLE_FILTER_ORDER.forEach(function (role) {
      const modeKey = role === "damage_dealer" ? "afk_stages" : role === "specialist" ? "pvp" : "dream_realm";
      const raw = tiers[modeKey] || "?";
      out[role] = raw;
    });
    return out;
  }

  function averagePrydwenTierRankFromTiers(tiers) {
    let sum = 0;
    let count = 0;
    tiers.forEach(function (mode) {
      const rank = window.AFKJ.tiers.prydwenTierRank(mode);
      if (rank >= 0) {
        sum += rank;
        count++;
      }
    });
    return count > 0 ? sum / count : -1;
  }

  function resolvePrydwenTierRank(hero) {
    // Mix mode is PVP-only
    const modeTiers = window.AFKJ.tiers.getHeroPrydwenTiers(hero);
    return window.AFKJ.tiers.prydwenTierRank(modeTiers.pvp);
  }

  function roleProminenceTierPoints(hero) {
    const rank = resolvePrydwenTierRank(hero);
    if (rank < 0) {
      return 0;
    }
    return (rank + 1) * 100;
  }

  function mixCombinedRoleProminenceRaw(hero, roleKey) {
    const rawProm = mixRawRoleProminence(hero.slug, roleKey);
    const points = roleProminenceTierPoints(hero);
    return rawProm + points;
  }

  function normalizeScores(pool, scoreFn) {
    const bonuses = {};
    if (!pool || !pool.length) {
      return bonuses;
    }
    let min = Infinity;
    let max = -Infinity;
    pool.forEach(function (h) {
      const raw = scoreFn(h);
      if (raw < min) {
        min = raw;
      }
      if (raw > max) {
        max = raw;
      }
    });
    if (!isFinite(min) || !isFinite(max) || min === max) {
      pool.forEach(function (h) {
        bonuses[h.slug] = 0;
      });
      return bonuses;
    }
    const range = max - min;
    pool.forEach(function (h) {
      const raw = scoreFn(h);
      bonuses[h.slug] = ((raw - min) / range) * 10;
    });
    return bonuses;
  }

  function computeNormalizedRoleBonuses(pool, roleKey) {
    if (!roleKey) {
      return {};
    }
    return normalizeScores(pool, function (h) {
      return mixCombinedRoleProminenceRaw(h, roleKey);
    });
  }

  function computeNormalizedTierBonuses(pool) {
    return normalizeScores(pool, function (h) {
      return roleProminenceTierPoints(h);
    });
  }

  function getHeroPlacedSides(slug) {
    const state = window.AFKJ.state;
    const attack = !!(
      slug &&
      state.mixSides &&
      mixMap.findTileKeyForSlug(state.mixSides, "attack", slug)
    );
    const defense = !!(
      slug &&
      state.mixSides &&
      mixMap.findTileKeyForSlug(state.mixSides, "defense", slug)
    );
    return { attack: attack, defense: defense };
  }

  function mixPoolHeroes() {
    const list = window.AFKJ.router.filteredHeroes();
    return list.filter(function (h) {
      const placed = getHeroPlacedSides(h.slug);
      return !(placed.attack && placed.defense);
    });
  }

  function mixSortedPoolHeroes() {
    const state = window.AFKJ.state;
    syncSlotsFromActiveSide();
    const pool = mixPoolHeroes();
    const candidates = [];
    const filledSlots = state.mixSlots.filter(Boolean).length;
    const missingRoles = getMixMissingCoreRoles();
    const carryScores =
      missingRoles.indexOf("damage_dealer") >= 0
        ? computeDamageDealerCarryScores(pool)
        : null;

    const modeTiers = computeNormalizedTierBonuses(pool);
    const roleTiers = state.activeRole ? computeNormalizedRoleBonuses(pool, state.activeRole) : {};
    const counterCounts = mixMap.computeEnemyCounterCounts(
      state.mixSides, state.mixPlayerSide, state.mixSynergyIndex?.suggestedCounters
    );
    const counterWeight = state.mixConfig?.counterBonusWeight ?? 0;
    const suggestUi = window.AFKJ.mixSuggestUi;
    let prefStorage = null;
    try {
      prefStorage = window.localStorage;
    } catch (_error) {
      prefStorage = null;
    }
    const rawPrefs =
      suggestUi && typeof suggestUi.readRawPreferences === "function"
        ? suggestUi.readRawPreferences(prefStorage)
        : {};
    const defaultAscRank = mixMap.getAscensionRank(mixMap.DEFAULT_ASCENSION);
    const defaultExRank = mixMap.getExRank(mixMap.DEFAULT_EX);

    pool.forEach(function (h) {
      const placed = getHeroPlacedSides(h.slug);
      const isPlacedOnce = (placed.attack || placed.defense) && !(placed.attack && placed.defense);
      const score = computeMixScore(h.slug);
      let promBonus = 0;
      if (state.activeRole) {
        promBonus = roleTiers[h.slug] || 0;
      } else {
        promBonus = modeTiers[h.slug] || 0;
      }
      const compBonus = computeMixCompositionBonus(
        h.slug,
        missingRoles,
        filledSlots,
        carryScores
      );
      const finalScore = score + promBonus + compBonus + (counterCounts[h.slug] || 0) * counterWeight;
      const pref = rawPrefs[h.slug];
      const configured =
        pref &&
        suggestUi &&
        typeof suggestUi.isHeroConfigured === "function" &&
        suggestUi.isHeroConfigured(pref);
      const ascRank = configured ? mixMap.getAscensionRank(pref.ascension) : defaultAscRank;
      const exRank = configured ? mixMap.getExRank(pref.exTier) : defaultExRank;
      candidates.push({
        hero: h,
        score: finalScore,
        placedOnce: isPlacedOnce ? 1 : 0,
        ascRank: ascRank,
        exRank: exRank,
      });
    });

    candidates.sort(function (a, b) {
      if (a.placedOnce !== b.placedOnce) {
        return b.placedOnce - a.placedOnce;
      }
      if (a.ascRank !== b.ascRank) {
        return b.ascRank - a.ascRank;
      }
      if (a.exRank !== b.exRank) {
        return b.exRank - a.exRank;
      }
      if (Math.abs(a.score - b.score) < 0.0001) {
        return a.hero.name.localeCompare(b.hero.name);
      }
      return b.score - a.score;
    });

    return candidates.map(function (c) {
      return c.hero;
    });
  }

  function replacementCategoryIcon(label) {
    return config.REPLACEMENT_CATEGORY_ICONS[label] || "";
  }

  function renderMixHighlightIcons(categories) {
    if (!categories || !categories.length) {
      return "";
    }
    let html = '<div class="mix-highlight-icons">';
    categories.forEach(function (label) {
      const icon = replacementCategoryIcon(label);
      html +=
        '<span class="mix-highlight-icon" title="' +
        escapeHtml(label) +
        '">' +
        escapeHtml(icon) +
        "</span>";
    });
    html += "</div>";
    return html;
  }

  function renderMixHeroCard(h, opts) {
    opts = opts || {};
    const factionKey = utils.factionDataKey(h.faction);
    let extraClass = "";
    const isHighlightSource =
      opts.highlightSource || mixHighlightSource === h.slug;
    if (opts.marked || isHighlightSource) {
      extraClass += " hero-card--mix-marked";
    }
    let highlightCats = [];
    if (!opts.inSlot && mixHighlightMap[h.slug]) {
      highlightCats = mixHighlightMap[h.slug];
      extraClass += " hero-card--mix-highlight";
    }
    let placedSideAttr = "";
    if (opts.mixSource === "grid") {
      const placed = getHeroPlacedSides(h.slug);
      if (placed.attack && !placed.defense) {
        extraClass += " hero-card--placed-attack";
        placedSideAttr = ' data-placed-side="attack"';
      } else if (placed.defense && !placed.attack) {
        extraClass += " hero-card--placed-defense";
        placedSideAttr = ' data-placed-side="defense"';
      }
    }
    const draggable = opts.mixSource === "grid" ? false : opts.draggable !== false;
    const chromeHtml =
      (opts.marked || isHighlightSource ? MIX_CROWN_SVG : "") +
      (highlightCats.length && !opts.inSlot
        ? renderMixHighlightIcons(highlightCats)
        : "");
    const cardHtml =
      '<article class="hero-card afkj-box afkj-box-sm' +
      extraClass +
      '" data-slug="' +
      escapeHtml(h.slug) +
      '" data-faction="' +
      escapeHtml(factionKey) +
      '"' +
      placedSideAttr +
      (draggable ? ' draggable="true"' : "") +
      (opts.mixSource
        ? ' data-mix-source="' + escapeHtml(opts.mixSource) + '"'
        : "") +
      ' tabindex="0" aria-label="' +
      escapeHtml(h.name) +
      '">' +
      gridView.renderHeroPortrait(h) +
      gridView.renderHeroCardWave(h.slug) +
      '<div class="hero-card-info">' +
      '<div class="hero-card-name"><h2>' +
      escapeHtml(h.name) +
      "</h2></div>" +
      '<div class="hero-card-meta">' +
      gridView.renderGridCardRole(h) +
      "</div></div>" +
      gridView.renderGridCardFactionStack(h) +
      "</article>";
    if (!chromeHtml) {
      return '<div class="mix-hero-card-shell">' + cardHtml + "</div>";
    }
    return (
      '<div class="mix-hero-card-shell">' +
      cardHtml +
      '<div class="mix-hero-card-chrome" aria-hidden="true">' +
      chromeHtml +
      "</div></div>"
    );
  }

  function populateMixPresetSelect() {
    const state = window.AFKJ.state;
    const sel = state.dom.mixMapPreset;
    if (!sel || !state.mixMapsData || !state.mixMapsData.maps) {
      return;
    }
    const groups = mixMap.groupMapPresets(state.mixMapsData.maps);
    sel.innerHTML = groups
      .map(function (group) {
        const opts = group.maps
          .map(function (m) {
            return (
              '<option value="' +
              escapeHtml(m.id) +
              '">' +
              escapeHtml(m.name) +
              "</option>"
            );
          })
          .join("");
        return (
          '<optgroup label="' + escapeHtml(group.label) + '">' + opts + "</optgroup>"
        );
      })
      .join("");
    sel.value = state.mixMapId;
  }

  function artifactIconUrl(artId) {
    return utils.assetUrl("assets/icons/artifacts/" + encodeURIComponent(artId) + ".webp");
  }

  function getArtifactMeta(artId) {
    const state = window.AFKJ.state;
    const list = state.mixArtifacts || [];
    for (let i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === artId) return list[i];
    }
    const fallbackId = artId || mixMap.DEFAULT_ARTIFACT_ID;
    return {
      id: fallbackId,
      name: fallbackId.charAt(0).toUpperCase() + fallbackId.slice(1),
    };
  }

  function getArtifactButtonEl(side) {
    return document.getElementById(
      side === "defense" ? "mix-artifact-btn-defense" : "mix-artifact-btn-attack"
    );
  }

  function renderArtifactIcon(art) {
    return '<span class="mix-artifact-icon' + (art.season === 8 ? ' mix-artifact-icon--seasonal' : '') +
      '"><img src="' + escapeHtml(artifactIconUrl(art.id)) + '" alt="" width="20" height="20"></span>';
  }

  function syncArtifactPickerButton(side) {
    const state = window.AFKJ.state;
    const btn = getArtifactButtonEl(side);
    const sideState = state.mixSides && state.mixSides[side];
    const desired = mixMap.activeArtifactId(sideState, state.mixArenaMode);
    const art = getArtifactMeta(desired);
    const sel = side === "defense" ? state.dom.mixArtifactDefense : state.dom.mixArtifactAttack;
    if (sel) {
      sel.value = desired;
      Array.from(sel.options).forEach((option) => {
        option.disabled = option.dataset.season === "8" && state.mixArenaMode !== "seasonal";
      });
    }
    if (!btn) return;
    const sideLabel = side === "defense" ? "Defense" : "Attack";
    const name = art.name || art.id;
    btn.innerHTML =
      '<span class="mix-artifact-btn-content">' +
      renderArtifactIcon(art) +
      '<span class="mix-artifact-name">' +
      escapeHtml(name) +
      "</span></span>" +
      '<span class="mix-picker-chevron" aria-hidden="true"></span>';
    btn.setAttribute("aria-label", sideLabel + " side artifact: " + name);
  }

  function syncAllArtifactPickers() {
    syncArtifactPickerButton("attack");
    syncArtifactPickerButton("defense");
  }

  function closeMixArtifactMenu(restoreFocus) {
    if (mixArtifactMenuEl) {
      mixArtifactMenuEl.hidden = true;
    }
    const prevAnchor = mixArtifactMenuAnchor;
    if (prevAnchor) {
      prevAnchor.setAttribute("aria-expanded", "false");
    }
    mixArtifactMenuSide = null;
    mixArtifactMenuAnchor = null;
    if (restoreFocus && prevAnchor && typeof prevAnchor.focus === "function") {
      prevAnchor.focus();
    }
  }

  function positionMixArtifactMenu(menu, anchorEl) {
    menu.hidden = false;
    menu.style.left = "8px";
    menu.style.top = "8px";
    const anchorRect = anchorEl.getBoundingClientRect();
    const minW = Math.max(anchorRect.width, 196);
    menu.style.minWidth = minW + "px";
    const rect = menu.getBoundingClientRect();
    let left = anchorRect.left;
    let top = anchorRect.bottom + 4;
    if (top + rect.height > window.innerHeight - 8) {
      top = anchorRect.top - rect.height - 4;
    }
    const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
    const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
    menu.style.left = Math.min(Math.max(8, left), maxLeft) + "px";
    menu.style.top = Math.min(Math.max(8, top), maxTop) + "px";
  }

  function selectArtifactForSide(side, artifactId) {
    const state = window.AFKJ.state;
    if (!mixMap.isValidSide(side) || !artifactId) return;
    state.mixSides = mixMap.setSideArtifact(state.mixSides, side, artifactId, state.mixArenaMode);
    syncArtifactPickerButton(side);
    notifyMixBoardChange();
  }

  function ensureMixArtifactMenu() {
    if (mixArtifactMenuEl) {
      return mixArtifactMenuEl;
    }
    mixArtifactMenuEl = document.createElement("div");
    mixArtifactMenuEl.id = "mix-artifact-menu";
    mixArtifactMenuEl.className = "mix-artifact-menu";
    mixArtifactMenuEl.hidden = true;
    mixArtifactMenuEl.setAttribute("role", "listbox");
    document.body.appendChild(mixArtifactMenuEl);

    mixArtifactMenuEl.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });
    mixArtifactMenuEl.addEventListener("click", function (e) {
      const item = e.target.closest(".mix-artifact-menu-item[data-artifact-id]");
      if (!item || item.disabled) return;
      e.preventDefault();
      e.stopPropagation();
      const side = mixArtifactMenuSide;
      const artId = item.dataset.artifactId;
      closeMixArtifactMenu(true);
      if (side && artId) {
        selectArtifactForSide(side, artId);
      }
    });
    mixArtifactMenuEl.addEventListener("keydown", function (e) {
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Tab"].includes(e.key)) return;
      if (e.key === "Tab") {
        closeMixArtifactMenu(true);
        return;
      }
      e.preventDefault();
      const options = Array.from(mixArtifactMenuEl.querySelectorAll("button:not(:disabled)"));
      const index = options.indexOf(document.activeElement);
      const next = e.key === "Home" ? 0 : e.key === "End" ? options.length - 1
        : Math.max(0, Math.min(options.length - 1, index + (e.key === "ArrowDown" ? 1 : -1)));
      options[next]?.focus();
    });
    document.addEventListener("click", function (e) {
      if (
        !mixArtifactMenuEl ||
        mixArtifactMenuEl.hidden ||
        mixArtifactMenuEl.contains(e.target)
      ) {
        return;
      }
      if (mixArtifactMenuAnchor && mixArtifactMenuAnchor.contains(e.target)) {
        return;
      }
      closeMixArtifactMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mixArtifactMenuEl && !mixArtifactMenuEl.hidden) {
        e.preventDefault();
        closeMixArtifactMenu(true);
      }
    });
    return mixArtifactMenuEl;
  }

  function openMixArtifactMenu(side, anchorEl) {
    const state = window.AFKJ.state;
    const artifacts = state.mixArtifacts || [];
    if (!artifacts.length || !anchorEl) return;
    if (mixArtifactMenuEl && !mixArtifactMenuEl.hidden && mixArtifactMenuSide === side) {
      closeMixArtifactMenu(false);
      return;
    }
    closeMixContextMenu();
    if (mixArtifactMenuAnchor) {
      mixArtifactMenuAnchor.setAttribute("aria-expanded", "false");
    }
    const menu = ensureMixArtifactMenu();
    const sideState = state.mixSides && state.mixSides[side];
    const currentId = mixMap.activeArtifactId(sideState, state.mixArenaMode);
    const sideLabel = side === "defense" ? "Defense" : "Attack";
    menu.setAttribute("aria-label", sideLabel + " side artifact");
    function renderOptions(list) {
      return list
        .map(function (art) {
          const label = art.name || art.id;
          const selected = art.id === currentId;
          const disabled = art.season === 8 && state.mixArenaMode !== "seasonal";
          return (
            '<button type="button" class="mix-artifact-menu-item' +
            (selected ? " is-selected" : "") +
            '" role="option" data-artifact-id="' +
            escapeHtml(art.id) +
            '" aria-selected="' +
            (selected ? "true" : "false") +
            '" tabindex="-1"' + (disabled ? ' disabled aria-disabled="true"' : "") + ">" +
            renderArtifactIcon(art) +
            '<span class="mix-artifact-name">' +
            escapeHtml(label) +
            "</span></button>"
          );
        })
        .join("");
    }
    menu.innerHTML =
      '<div role="group" aria-label="Starter Story"><div class="mix-artifact-menu-label" aria-hidden="true">Starter Story</div>' +
      renderOptions(artifacts.filter((art) => art.season !== 8)) + "</div>" +
      '<div class="mix-artifact-season" role="group" aria-label="Season 8"><div class="mix-artifact-menu-label" aria-hidden="true">Season 8</div>' +
      renderOptions(artifacts.filter((art) => art.season === 8)) + "</div>";
    mixArtifactMenuSide = side;
    mixArtifactMenuAnchor = anchorEl;
    anchorEl.setAttribute("aria-expanded", "true");
    positionMixArtifactMenu(menu, anchorEl);
    const option = menu.querySelector(".is-selected") || menu.querySelector("button:not(:disabled)");
    option?.focus();
  }

  function populateMixArtifactSelects() {
    const state = window.AFKJ.state;
    const artifacts = state.mixArtifacts || [];
    const optionsHtml = artifacts
      .map(function (art) {
        const label = art.name || art.id;
        return (
          '<option value="' +
          escapeHtml(art.id) +
          '" data-season="' + (art.season === 8 ? "8" : "0") + '">' +
          escapeHtml(label) +
          "</option>"
        );
      })
      .join("");

    [
      { el: state.dom.mixArtifactAttack, side: "attack" },
      { el: state.dom.mixArtifactDefense, side: "defense" },
    ].forEach(function (pair) {
      if (!pair.el) return;
      pair.el.innerHTML = optionsHtml;
    });
    syncAllArtifactPickers();
  }

  const supplementalNames = {
    illusion: ["Phraesto Illusion", "Illusion"],
    lailah: ["Lailah", "Lailah"],
    "laser-turret-1": ["Zanie Laser Turret 1", "Turret 1"],
    "laser-turret-2": ["Zanie Laser Turret 2", "Turret 2"],
  };

  function getExtraUnitDisplay(occupant, state) {
    if (!occupant || occupant.type === "hero") return null;
    const unit = occupant.unit;
    if (occupant.type === "phantimal") {
      const pet = (state.mixPhantimals || []).flatMap((p) => [p, p.supplemental]).find((p) => p?.id === unit.id);
      return pet && { name: pet.name, badge: "Phantimal", kind: "phantimal", portrait: pet.boardIcon || pet.portrait, isBoardIcon: !!pet.boardIcon };
    }
    const [name, badge] = supplementalNames[unit.kind];
    const isBoardIcon = unit.kind.startsWith("laser-turret");
    return {
      name, badge, kind: unit.kind, isBoardIcon,
      portrait: isBoardIcon
        ? "assets/icons/laser-turret.webp"
        : utils.characterPortraitPath(state.heroBySlug[unit.owner]),
    };
  }

  function renderFormationLinks(links, layout) {
    return '<g class="mix-formation-links" aria-hidden="true">' + links.map((link) => {
      const from = layout.tileByKey[link.from];
      const to = layout.tileByKey[link.to];
      if (!from || !to) return "";
      return `<line class="mix-formation-link mix-formation-link--${link.kind}" x1="${from.cx}" y1="${from.cy}" x2="${to.cx}" y2="${to.cy}"/>`;
    }).join("") + "</g>";
  }

  function renderDirectionPip(marker, tile, size) {
    const delta = mixMap.axialToPixel(marker.offset.dq, marker.offset.dr, size);
    const x = tile.cx + delta.x * 0.39;
    const y = tile.cy + delta.y * 0.39;
    const angle = Math.atan2(delta.y, delta.x) * 180 / Math.PI;
    return `<g class="mix-direction-pip${marker.active ? " is-active" : ""}" transform="translate(${x} ${y}) rotate(${angle})">
      <title>${escapeHtml(marker.label + " · " + marker.direction + (marker.active ? " · ally in position" : " · no ally"))}</title>
      <path d="M-5-5 5 0-5 5Z"/>
    </g>`;
  }

  function renderMixHexMap(opts) {
    const state = window.AFKJ.state;
    const container = state.dom.mixMapContainer;
    if (!container) return;
    const mapDef = getActiveMapDef();
    if (!mapDef) {
      container.innerHTML =
        '<div class="mix-map-loading">Loading arena map…</div>';
      return;
    }

    const size = 38;
    const layout = mixMap.computeMapLayout(mapDef, size, 5);
    const playerSide = state.mixPlayerSide || "attack";
    const defsParts = [];
    const tileParts = [];
    const formation = mixTargeting.resolveFormationOverlay(state.mixSides, state.mixPhantimals);

    layout.tiles.forEach(function (tile) {
      const side = mixMap.sideForTileType(tile.type);
      const occupant = side ? mixMap.getTileOccupant(state.mixSides[side], tile.key) : null;
      const isPlayerSide = side && side === playerSide;
      const placement = occupant?.type === "hero" ? occupant.unit : null;
      const hero = placement && state.heroBySlug[placement.slug];
      const extra = getExtraUnitDisplay(occupant, state);
      const isElijah = hero && (hero.slug === "twins" || hero.slug === "elijah-and-lailah");
      const moveTarget = !!(mixMoveSelection && side === mixMoveSelection.side);
      const isSpecial = !!(tile.special && tile.special.label);
      const isMarked = !!(hero && isMarkedOnSide(side, hero.slug));
      const isHighlightSrc = !!(
        hero &&
        mixHighlightSource === hero.slug &&
        (!mixHighlightSourceSide || mixHighlightSourceSide === side)
      );

      const isSelected = !!(
        occupant &&
        mixContextMenuEl &&
        !mixContextMenuEl.hidden &&
        mixContextSide === side &&
        mixContextTileKey === tile.key
      );
      const classes = ["mix-hex-tile", "mix-hex-tile--" + tile.type];
      if (tile.type === "wall" && tile.breakable) classes.push("is-breakable");
      if (isPlayerSide) classes.push("is-player-side");
      if (isSpecial) classes.push("has-special");
      if (occupant) classes.push("is-occupied");
      if (extra || isElijah) classes.push("mix-hex-unit--" + (extra ? extra.kind : "elijah"));
      if (formation.linkedTiles.has(tile.key)) classes.push("is-stellar-linked");
      if (moveTarget) classes.push("is-move-target");
      if (isMarked || isHighlightSrc) classes.push("is-marked");
      if (isSelected) classes.push("is-selected");

      const tooltipLines = [];
      if (tile.type === "attacker") tooltipLines.push("Attack tile (" + tile.q + ", " + tile.r + ")");
      else if (tile.type === "defender") tooltipLines.push("Defense tile (" + tile.q + ", " + tile.r + ")");
      else if (tile.type === "wall") tooltipLines.push(tile.breakable ? "Breakable wall obstacle" : "Wall obstacle");
      else tooltipLines.push("Walkable tile (" + tile.q + ", " + tile.r + ")");
      if (isSpecial) tooltipLines.push("Special: " + tile.special.label);
      if (hero) {
        const badge = mixMap.formatPlacementBadge(placement, getHeroModes(hero.slug));
        const badgeTip = badge.combined + (badge.modeLabel ? " · " + badge.modeLabel : "");
        tooltipLines.push((isElijah ? "Elijah" : hero.name) + " · " + badgeTip +
          " (click/tap for options, double-click to remove, drag to move/swap)");
      }
      if (extra) tooltipLines.push(extra.name + " (click/tap for options, drag to move/swap)");
      const markers = formation.directions.filter((marker) => marker.source === tile.key);
      markers.forEach((marker) => tooltipLines.push(marker.label + " " + marker.direction));

      const safeId = "hex-clip-" + tile.key.replace(/[^a-zA-Z0-9_-]/g, "_");
      let inner =
        "<title>" +
        escapeHtml(tooltipLines.join(" · ")) +
        "</title>" +
        '<polygon class="mix-hex-poly" points="' +
        tile.points +
        '"/>';

      if (isSpecial && !occupant) {
        inner +=
          '<circle class="mix-hex-special-dot" cx="' +
          tile.cx.toFixed(1) +
          '" cy="' +
          tile.cy.toFixed(1) +
          '" r="7"/>' +
          '<text class="mix-hex-special-text" x="' +
          tile.cx.toFixed(1) +
          '" y="' +
          (tile.cy + 1).toFixed(1) +
          '" text-anchor="middle" dominant-baseline="central">✦</text>';
      }

      if (hero || extra) {
        const portraitPath = hero ? utils.characterPortraitPath(hero) : extra.portrait;
        const icon = extra?.isBoardIcon;
        const imgW = size * 1.72;
        const imgH = size * (icon ? 2 : 2.35);
        const x = tile.cx - imgW / 2;
        const y = tile.cy - size * (icon ? 1 : 1.25);
        defsParts.push(
          '<clipPath id="' +
          safeId +
          '"><polygon points="' +
          tile.points +
          '"/></clipPath>'
        );
        if (portraitPath) {
          inner +=
            '<image class="mix-hex-portrait" href="' +
            escapeHtml(utils.assetUrl(portraitPath)) +
            '" x="' +
            x.toFixed(1) +
            '" y="' +
            y.toFixed(1) +
            '" width="' +
            imgW.toFixed(1) +
            '" height="' +
            imgH.toFixed(1) +
            '" preserveAspectRatio="' + (icon ? "xMidYMid meet" : "xMidYMin slice") + '" clip-path="url(#' +
            safeId +
            ')"/>';
        }
        if (isElijah || extra?.kind === "illusion" || extra?.kind === "lailah") {
          inner += '<polygon class="mix-hex-unit-tint" points="' + tile.points + '"/>';
        }
        inner +=
          '<polygon class="mix-hex-select-outer" points="' +
          tile.points +
          '" pointer-events="none"/>' +
          '<polygon class="mix-hex-ring" points="' +
          tile.points +
          '"/>';
        if (isSpecial) {
          const dotCx = tile.cx - size * 0.48;
          const dotCy = tile.cy - size * 0.48;
          inner +=
            '<circle class="mix-hex-special-dot" cx="' +
            dotCx.toFixed(1) +
            '" cy="' +
            dotCy.toFixed(1) +
            '" r="5" pointer-events="none"/>';
        }
        const badge = extra ? { combined: extra.badge, isDefault: true } :
          mixMap.formatPlacementBadge(placement, getHeroModes(hero.slug));
        if (isElijah) badge.combined = "Elijah · " + badge.combined;
        const badgeY = tile.cy + size * 0.48;
        const badgeW = Math.max(32, badge.combined.length * 5.2 + 8);
        inner +=
          '<g class="mix-hex-badge' +
          (badge.isDefault ? "" : " is-non-default") +
          '" pointer-events="none">' +
          '<rect class="mix-hex-badge-bg" x="' +
          (tile.cx - badgeW / 2).toFixed(1) +
          '" y="' +
          (badgeY - 6.5).toFixed(1) +
          '" width="' +
          badgeW.toFixed(1) +
          '" height="13" rx="6.5"/>' +
          '<text class="mix-hex-badge-text" x="' +
          tile.cx.toFixed(1) +
          '" y="' +
          (badgeY + 0.5).toFixed(1) +
          '" text-anchor="middle" dominant-baseline="central">' +
          escapeHtml(badge.combined) +
          "</text></g>";
        if (badge.mode) {
          const modeX = tile.cx + size * 0.5;
          const modeY = tile.cy - size * 0.42;
          inner +=
            '<g class="mix-hex-mode-badge" pointer-events="none">' +
            "<title>" +
            escapeHtml(badge.modeLabel) +
            "</title>" +
            '<circle class="mix-hex-mode-bg" cx="' +
            modeX.toFixed(1) +
            '" cy="' +
            modeY.toFixed(1) +
            '" r="7.5"/>' +
            '<text class="mix-hex-mode-text" x="' +
            modeX.toFixed(1) +
            '" y="' +
            (modeY + 0.5).toFixed(1) +
            '" text-anchor="middle" dominant-baseline="central">' +
            escapeHtml(badge.mode) +
            "</text></g>";
        }
        if (isMarked || isHighlightSrc) {
          inner +=
            '<g class="mix-hex-crown" transform="translate(' +
            (tile.cx - 10).toFixed(1) +
            "," +
            (tile.cy - size * 0.92).toFixed(1) +
            ') scale(0.83)">' +
            '<path fill="#d4a017" stroke="#1f2937" stroke-width="1" d="' +
            MIX_CROWN_BODY +
            '"/>' +
            '<rect fill="#d4a017" ' +
            MIX_CROWN_BAND +
            "/></g>";
        }
      } else if (tile.type === "wall") {
        inner +=
          '<text class="mix-hex-wall-icon" x="' +
          tile.cx.toFixed(1) +
          '" y="' +
          (tile.cy + 1).toFixed(1) +
          '" text-anchor="middle" dominant-baseline="central">' +
          (tile.breakable ? "◇" : "✕") +
          "</text>";
      }
      markers.forEach((marker) => { inner += renderDirectionPip(marker, tile, size); });

      tileParts.push(
        '<g class="' +
        classes.join(" ") +
        '" data-tile-key="' +
        escapeHtml(tile.key) +
        '" data-tile-type="' +
        escapeHtml(tile.type) +
        '"' +
        (side ? ' data-side="' + escapeHtml(side) + '"' : "") +
        (hero ? ' data-slug="' + escapeHtml(hero.slug) + '"' : "") +
        ' tabindex="' +
        (occupant || moveTarget ? "0" : "-1") +
        '" role="' +
        (occupant || moveTarget ? "button" : "presentation") +
        '" aria-label="' +
        escapeHtml(tooltipLines.join(" · ")) +
        '">' +
        inner +
        "</g>"
      );
    });

    container.innerHTML =
      '<svg class="mix-hex-svg" viewBox="' +
      layout.viewBox +
      '" preserveAspectRatio="xMidYMid meet" role="group" aria-label="' +
      escapeHtml(mapDef.name + " PVP arena hex map") +
      '">' +
      (defsParts.length ? "<defs>" + defsParts.join("") + "</defs>" : "") +
      tileParts.join("") +
      renderFormationLinks(formation.links, layout) +
      "</svg>";

    if (!(opts && opts.skipSobOverlay)) {
      refreshMixSobOverlay();
    }
  }

  function clearMixSobOverlay() {
    if (!mixTargeting) return;
    const container = window.AFKJ.state.dom.mixMapContainer;
    const svg = container && container.querySelector(".mix-hex-svg");
    if (svg) mixTargeting.clearOverlay(svg);
  }

  function refreshMixSobOverlay() {
    if (!mixTargeting) return;
    const state = window.AFKJ.state;
    const container = state.dom.mixMapContainer;
    const svg = container && container.querySelector(".mix-hex-svg");
    if (!svg) return;
    if (!mixContextSide || !mixContextTileKey || !mixContextMenuEl || mixContextMenuEl.hidden) {
      mixTargeting.clearOverlay(svg);
      return;
    }
    const mapDef = getActiveMapDef();
    if (!mapDef) {
      mixTargeting.clearOverlay(svg);
      return;
    }
    mixTargeting.renderOverlay(
      svg,
      mapDef,
      state.mixSides,
      mixContextSide,
      mixContextTileKey,
      state.mixTargetingData,
      state.mixPhantimals
    );
  }

  onContextOpen(function () {
    refreshMixSobOverlay();
  });
  onContextChange(function () {
    refreshMixSobOverlay();
  });
  onContextClose(function () {
    clearMixSobOverlay();
  });

  function renderMixSidebar() {
    const state = window.AFKJ.state;
    const dom = state.dom;

    if (dom.mixMapPreset && state.mixMapId) {
      dom.mixMapPreset.value = state.mixMapId;
    }

    ["attack", "defense"].forEach(function (side) {
      const sideState = state.mixSides[side] || { placements: {} };
      const count = mixMap.getSideSlugCount(state.mixSides, side);
      const countEl = side === "attack" ? dom.mixSideCountAttack : dom.mixSideCountDefense;
      if (countEl) {
        countEl.textContent = count + "/" + MIX_SLOT_COUNT;
      }
      const bonusEl = side === "attack" ? dom.mixFactionBonusAttack : dom.mixFactionBonusDefense;
      if (bonusEl) {
        const bonus = mixMap.computeFactionBonus(sideState.placements, state.heroBySlug);
        bonusEl.textContent =
          bonus.pct > 0
            ? "Faction bonus: " + bonus.label + " ATK/HP (" + bonus.topGroup + ")"
            : "Faction bonus: 0%";
        bonusEl.classList.toggle("has-bonus", bonus.pct > 0);
      }
      syncArtifactPickerButton(side);
    });
  }

  function renderMixSlots() {
    const state = window.AFKJ.state;
    state.mixSides = mixMap.reconcileBoardUnits(
      state.mixSides, getActiveMapDef(), state.mixArenaMode, state.heroBySlug, state.mixPhantimals || []
    );
    renderMixHexMap();
    renderMixSidebar();
    syncArenaControls();
  }

  const MIX_GRID_FADE_MS = 200;

  function animateMixGridFadeIn() {
    const grid = window.AFKJ.state.dom.mixHeroGrid;
    if (!grid) {
      return;
    }
    requestAnimationFrame(function () {
      const shells = grid.querySelectorAll(".mix-hero-card-shell");
      shells.forEach(function (shell) {
        shell.style.opacity = "0";
      });
      requestAnimationFrame(function () {
        shells.forEach(function (shell) {
          shell.classList.add("mix-sort-anim");
          shell.style.opacity = "1";
        });
        setTimeout(function () {
          shells.forEach(function (shell) {
            shell.classList.remove("mix-sort-anim");
            shell.style.opacity = "";
          });
        }, MIX_GRID_FADE_MS);
      });
    });
  }

  function fadeOutMixGridThen(run) {
    const grid = window.AFKJ.state.dom.mixHeroGrid;
    if (!grid) {
      run();
      return;
    }
    const shells = grid.querySelectorAll(".mix-hero-card-shell");
    if (!shells.length) {
      run();
      return;
    }
    shells.forEach(function (shell) {
      shell.classList.add("mix-sort-anim");
    });
    requestAnimationFrame(function () {
      shells.forEach(function (shell) {
        shell.style.opacity = "0";
      });
      clearTimeout(mixGridFadeTimer);
      mixGridFadeTimer = setTimeout(function () {
        mixGridFadeTimer = null;
        run();
      }, MIX_GRID_FADE_MS);
    });
  }

  function renderMixGrid() {
    const state = window.AFKJ.state;
    const dom = state.dom;
    if (!dom.mixHeroGrid) {
      return;
    }
    const list = mixSortedPoolHeroes();
    const newOrder = list.map(function (h) {
      return h.slug;
    });
    const orderChanged = mixGridOrder.join(",") !== newOrder.join(",");
    const hadShells =
      dom.mixHeroGrid.querySelectorAll(".mix-hero-card-shell").length > 0;

    function applyMixGrid(fadeIn) {
      mixGridOrder = newOrder;
      dom.mixHeroGrid.innerHTML = list
        .map(function (h) {
          return renderMixHeroCard(h, { mixSource: "grid" });
        })
        .join("");
      if (dom.mixEmptyState) {
        dom.mixEmptyState.classList.toggle("hidden", list.length > 0);
      }
      if (fadeIn) {
        animateMixGridFadeIn();
      }
      gridView.scheduleFitHeroCardNames();
    }

    if (orderChanged && hadShells) {
      clearTimeout(mixGridFadeTimer);
      fadeOutMixGridThen(function () {
        applyMixGrid(true);
      });
      return;
    }

    applyMixGrid(false);
  }

  function notifyMixBoardChange() {
    window.AFKJ.mixSimUi?.handleBoardChange();
    window.AFKJ.mixSuggestUi?.handleBoardChange();
  }

  function applySuggestedSide(side, winningSide, simulation) {
    const state = window.AFKJ.state;
    if (side !== state.mixPlayerSide) return false;
    const options = window.AFKJ.mixSimUi.stateArenaOptions(state);
    const next = window.AFKJ.mixSuggestUi.resolveWinningBoard(
      state.mixSides, side, getActiveMapDef(), options.mode, winningSide, state.heroBySlug, getHeroModes,
      state.mixPhantimals
    );
    if (!next) return false;

    state.mixSides = next;
    closeMixContextMenu();
    closeMixArtifactMenu(false);
    clearMixAlternativeHighlights();
    const placed = new Set(mixMap.getSideSlugs(next, side));
    for (const slug of mixMarkedBySide[side]) {
      if (!placed.has(slug)) mixMarkedBySide[side].delete(slug);
    }
    renderMix();
    const signature = window.AFKJ.mixSimUi.computeBoardSignature(state.mixMapId, state.mixSides, options);
    window.AFKJ.mixSimUi.renderResultPanel(simulation, signature, options, state.mixSides);
    return true;
  }

  function renderMix() {
    mixMoveSelection = null;
    syncSlotsFromActiveSide();
    renderMixSlots();
    renderMixGrid();
    syncMixFocusButtons();
    syncMixModeButtons();
    notifyMixBoardChange();
  }

  function syncMixFocusButtons() {
    const state = window.AFKJ.state;
    const toolbar = document.querySelector(".mix-focus-selector");
    if (!toolbar) {
      return;
    }
    toolbar.querySelectorAll(".mix-focus-btn").forEach(function (btn) {
      const fKey = btn.dataset.focus;
      const active = !!state.mixFocus[fKey];
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function syncMixModeButtons() {
    // PVP-only mode: force mixMode to "pvp"
    window.AFKJ.state.mixMode = "pvp";
  }

  function buildMixHighlightMap(sourceSlug) {
    const state = window.AFKJ.state;
    const hero = state.heroBySlug[sourceSlug];
    const map = {};
    if (!hero || !hero.sections || !hero.sections.replacements) {
      return map;
    }
    hero.sections.replacements.forEach(function (cat) {
      (cat.entries || []).forEach(function (entry) {
        if (!entry.slug) {
          return;
        }
        if (!map[entry.slug]) {
          map[entry.slug] = [];
        }
        if (map[entry.slug].indexOf(cat.category) === -1) {
          map[entry.slug].push(cat.category);
        }
      });
    });
    return map;
  }

  function getMixOverallReplacement(sourceSlug) {
    const state = window.AFKJ.state;
    const hero = state.heroBySlug[sourceSlug];
    if (!hero || !hero.sections || !hero.sections.replacements) {
      return null;
    }
    const overall = hero.sections.replacements.find(function (cat) {
      return cat.category === "Best overall replacement";
    });
    if (!overall || !overall.entries || !overall.entries.length) {
      return null;
    }
    return overall.entries[0];
  }

  function ensureMixContextMenu() {
    if (mixContextMenuEl) {
      return mixContextMenuEl;
    }
    mixContextMenuEl = document.createElement("div");
    mixContextMenuEl.className = "mix-context-menu";
    mixContextMenuEl.hidden = true;
    mixContextMenuEl.setAttribute("role", "menu");
    document.body.appendChild(mixContextMenuEl);
    mixContextMenuEl.addEventListener("change", function (e) {
      const sel = e.target.closest(".mix-context-menu-select[data-config-field]");
      if (!sel || !mixContextSide || !mixContextTileKey) {
        return;
      }
      e.stopPropagation();
      const field = sel.dataset.configField;
      const value = sel.value;
      const patch = {};
      if (field === "ascension") patch.ascension = value;
      else if (field === "ex") patch.ex = value;
      else if (field === "mode") patch.mode = value;
      else return;
      const state = window.AFKJ.state;
      const res = mixMap.updatePlacementConfig(
        state.mixSides,
        mixContextSide,
        mixContextTileKey,
        patch
      );
      if (!res.ok) {
        return;
      }
      state.mixSides = res.mixSides;
      renderMixHexMap({ skipSobOverlay: true });
      notifyMixBoardChange();
      emitContextChange(mixContextSide, mixContextTileKey, res.placement);
    });
    mixContextMenuEl.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });
    mixContextMenuEl.addEventListener("click", function (e) {
      const menuBtn = e.target.closest(".mix-context-menu-item");
      if (!menuBtn || menuBtn.disabled) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      if (mixContextGridSlug) {
        handleMixGridContextAction(menuBtn.dataset.action);
      } else {
        handleMixContextAction(menuBtn.dataset.action);
      }
    });
    document.addEventListener("click", function (e) {
      if (mixSuppressNextDocClick) {
        mixSuppressNextDocClick = false;
        return;
      }
      if (
        mixContextMenuEl &&
        !mixContextMenuEl.hidden &&
        !mixContextMenuEl.contains(e.target)
      ) {
        closeMixContextMenu();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMixContextMenu();
      }
    });
    return mixContextMenuEl;
  }

  function syncSelectedHexTileClass() {
    const state = window.AFKJ.state;
    const dom = state.dom;
    const activeOpen = !!(mixContextMenuEl && !mixContextMenuEl.hidden && mixContextSide && mixContextTileKey);
    let selectedSlug = null;
    if (activeOpen) {
      const placement =
        state.mixSides &&
        state.mixSides[mixContextSide] &&
        state.mixSides[mixContextSide].placements &&
        state.mixSides[mixContextSide].placements[mixContextTileKey];
      selectedSlug = placement ? placement.slug : null;
    }

    if (dom && dom.mixMapContainer) {
      dom.mixMapContainer.querySelectorAll(".mix-hex-tile.is-selected").forEach(function (el) {
        el.classList.remove("is-selected");
      });
      if (activeOpen) {
        const sel = dom.mixMapContainer.querySelector(
          '.mix-hex-tile[data-side="' + mixContextSide + '"][data-tile-key="' + mixContextTileKey + '"]'
        );
        if (sel) {
          sel.classList.add("is-selected");
          const links = sel.parentNode?.querySelector(".mix-formation-links");
          if (links) {
            sel.parentNode.insertBefore(sel, links);
          }
        }
      }
    }

    if (dom && dom.mixHeroGrid) {
      dom.mixHeroGrid.querySelectorAll(".hero-card.hero-card--selected").forEach(function (el) {
        el.classList.remove("hero-card--selected");
      });
      if (selectedSlug) {
        const card = dom.mixHeroGrid.querySelector(
          '.hero-card[data-slug="' + selectedSlug + '"]'
        );
        if (card) {
          card.classList.add("hero-card--selected");
        }
      }
    }
  }

  function closeMixContextMenu() {
    const wasOpen = !!(mixContextMenuEl && !mixContextMenuEl.hidden);
    if (mixContextMenuEl) {
      mixContextMenuEl.hidden = true;
    }
    mixContextSlotIndex = -1;
    mixContextSide = null;
    mixContextTileKey = null;
    mixContextMoveKey = null;
    mixContextGridSlug = null;
    syncSelectedHexTileClass();
    if (wasOpen) {
      emitContextClose();
    }
  }

  function getContextTarget() {
    const state = window.AFKJ.state;
    if (!mixContextSide || !mixContextTileKey) return null;
    const placement =
      state.mixSides[mixContextSide] &&
      state.mixSides[mixContextSide].placements[mixContextTileKey];
    if (!placement) return null;
    return { side: mixContextSide, tileKey: mixContextTileKey, placement: placement };
  }

  function registerContextMenuExtension(fn) {
    if (typeof fn === "function") {
      mixContextMenuExtensions.push(fn);
    }
  }

  function positionMixContextMenuLeftOfMap(menu) {
    const dom = window.AFKJ.state.dom;
    menu.hidden = false;
    menu.style.left = "8px";
    menu.style.top = "8px";
    const rect = menu.getBoundingClientRect();
    const container = dom && dom.mixMapContainer;
    if (!container) {
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const inset = 10;
    const minLeft = containerRect.left + inset;
    const maxContainerLeft = Math.max(minLeft, containerRect.right - rect.width - inset);
    const left = Math.min(minLeft, maxContainerLeft);
    let top = containerRect.top + inset;
    if (top + rect.height > containerRect.bottom - inset) {
      top = Math.max(containerRect.top + inset, containerRect.bottom - rect.height - inset);
    }
    const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
    const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
    menu.style.left = Math.min(Math.max(8, left), maxLeft) + "px";
    menu.style.top = Math.min(Math.max(8, top), maxTop) + "px";
  }

  function positionMixContextMenu(menu, clientX, clientY) {
    menu.hidden = false;
    menu.style.left = clientX + "px";
    menu.style.top = clientY + "px";
    const rect = menu.getBoundingClientRect();
    let left = clientX;
    let top = clientY;
    if (rect.right > window.innerWidth - 8) {
      left = clientX - rect.width;
    }
    if (rect.bottom > window.innerHeight - 8) {
      top = clientY - rect.height;
    }
    const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
    const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
    menu.style.left = Math.min(Math.max(8, left), maxLeft) + "px";
    menu.style.top = Math.min(Math.max(8, top), maxTop) + "px";
  }

  function mixContextMenuItem(label, iconKey, action, disabled) {
    const isDisabled = !!disabled;
    return (
      '<button type="button" class="mix-context-menu-item' +
      (isDisabled ? " mix-context-menu-item--disabled" : "") +
      '" data-action="' +
      escapeHtml(action) +
      '"' +
      (isDisabled ? " disabled" : "") +
      ">" +
      '<span class="mix-context-menu-icon">' +
      (MIX_CONTEXT_ICONS[iconKey] || "") +
      "</span>" +
      escapeHtml(label) +
      "</button>"
    );
  }

  function openMixHexContextMenu(side, tileKey, clientX, clientY) {
    const state = window.AFKJ.state;
    const occupant = mixMap.getTileOccupant(state.mixSides[side], tileKey);
    if (!occupant) return;
    const moveKey = tileKey;
    if (occupant.type === "supplemental") {
      tileKey = mixMap.findTileKeyForSlug(state.mixSides, side, occupant.unit.owner);
    }
    if (occupant.type === "phantimal") {
      const pet = getExtraUnitDisplay(occupant, state);
      if (!pet) return;
      closeMixArtifactMenu(false);
      closeMixContextMenu();
      const menu = ensureMixContextMenu();
      mixContextSide = side;
      mixContextTileKey = tileKey;
      mixContextMoveKey = moveKey;
      menu.innerHTML =
        '<div class="mix-context-menu-title">' + escapeHtml(pet.name) + " · Phantimal</div>" +
        mixContextMenuItem("Move on board", "replace", "move");
      positionMixContextMenu(menu, clientX, clientY);
      syncSelectedHexTileClass();
      refreshMixSobOverlay();
      return;
    }
    const placement =
      state.mixSides[side] &&
      state.mixSides[side].placements &&
      state.mixSides[side].placements[tileKey];
    if (!placement || !placement.slug) {
      return;
    }
    const slug = placement.slug;
    closeMixArtifactMenu(false);
    const menu = ensureMixContextMenu();
    mixContextSlotIndex = -1;
    mixContextSide = side;
    mixContextTileKey = tileKey;
    mixContextMoveKey = moveKey;
    mixContextGridSlug = null;
    const hero = state.heroBySlug[slug];
    const heroModes = getHeroModes(slug);
    const currentAsc = placement.ascension != null ? placement.ascension : mixMap.DEFAULT_ASCENSION;
    const currentEx = placement.ex != null ? String(placement.ex) : mixMap.DEFAULT_EX;
    const currentMode = placement.mode != null ? placement.mode : mixMap.getDefaultModeId(heroModes);
    const sideLabel = side === "defense" ? "Defense" : "Attack";
    const ascOptions = mixMap.ASCENSION_TIERS.map(function (t) {
      return (
        '<option value="' +
        escapeHtml(t.id) +
        '"' +
        (t.id === currentAsc ? " selected" : "") +
        ">" +
        escapeHtml(t.label) +
        "</option>"
      );
    }).join("");
    const exOptions = mixMap.EX_TIERS.map(function (t) {
      return (
        '<option value="' +
        escapeHtml(t.id) +
        '"' +
        (t.id === currentEx ? " selected" : "") +
        ">" +
        escapeHtml(t.label) +
        "</option>"
      );
    }).join("");
    let controlsHtml =
      '<div class="mix-context-menu-controls">' +
      '<label class="mix-context-menu-field">' +
      '<span class="mix-context-menu-field-label">Ascension</span>' +
      '<select class="mix-context-menu-select" data-config-field="ascension" aria-label="Ascension">' +
      ascOptions +
      "</select></label>" +
      '<label class="mix-context-menu-field">' +
      '<span class="mix-context-menu-field-label">EX / Ref.</span>' +
      '<select class="mix-context-menu-select" data-config-field="ex" aria-label="EX weapon or refinement">' +
      exOptions +
      "</select></label>";
    if (mixMap.hasModes(heroModes)) {
      const modeOptions = heroModes
        .map(function (m) {
          return (
            '<option value="' +
            escapeHtml(m.id) +
            '"' +
            (m.id === currentMode ? " selected" : "") +
            ">" +
            escapeHtml(m.label || m.id) +
            "</option>"
          );
        })
        .join("");
      controlsHtml +=
        '<label class="mix-context-menu-field">' +
        '<span class="mix-context-menu-field-label">Mode</span>' +
        '<select class="mix-context-menu-select" data-config-field="mode" aria-label="Prep mode">' +
        modeOptions +
        "</select></label>";
    }
    controlsHtml += "</div>";
    let html =
      '<div class="mix-context-menu-header">' +
      escapeHtml((hero ? hero.name : slug) + " · " + sideLabel) +
      "</div>" +
      controlsHtml;
    if (isMarkedOnSide(side, slug)) {
      html += mixContextMenuItem("Unmark", "unmark", "unmark");
    } else {
      html += mixContextMenuItem("Mark", "mark", "mark");
    }
    html += mixContextMenuItem(
      mixHighlightSource === slug && (!mixHighlightSourceSide || mixHighlightSourceSide === side)
        ? "Unmark alternatives"
        : "Highlight alternatives",
      "highlight",
      "highlight"
    );
    if (getMixOverallReplacement(slug)) {
      html += mixContextMenuItem("Replace", "replace", "replace");
    }
    html += mixContextMenuItem("View character", "view", "view");
    html += mixContextMenuItem("Move on board", "replace", "move");
    html += mixContextMenuItem("Remove", "remove", "remove");
    menu.innerHTML = html;
    mixContextMenuExtensions.forEach(function (ext) {
      try {
        ext(menu, { side: side, tileKey: tileKey, placement: placement, hero: hero });
      } catch (err) {
        /* ignore extension error */
      }
    });
    positionMixContextMenuLeftOfMap(menu);
    syncSelectedHexTileClass();
    emitContextOpen(side, tileKey, placement);
  }

  function openMixContextMenu(slotIndex, clientX, clientY) {
    const state = window.AFKJ.state;
    syncSlotsFromActiveSide();
    const slug = state.mixSlots[slotIndex];
    if (!slug) {
      return;
    }
    const side = state.mixPlayerSide || "attack";
    const key = mixMap.findTileKeyForSlug(state.mixSides, side, slug);
    if (key) {
      openMixHexContextMenu(side, key, clientX, clientY);
    }
  }

  function openMixGridContextMenu(slug, clientX, clientY) {
    if (!slug) {
      return;
    }
    const state = window.AFKJ.state;
    const onActiveSide = !!mixSlottedSlugSet()[slug];
    if (
      mixContextSide &&
      mixContextTileKey &&
      mixContextMenuEl &&
      !mixContextMenuEl.hidden
    ) {
      emitContextClose();
    }
    const menu = ensureMixContextMenu();
    mixContextSlotIndex = -1;
    mixContextSide = null;
    mixContextTileKey = null;
    mixContextGridSlug = slug;
    syncSelectedHexTileClass();
    const isReplacement =
      mixHighlightSource && mixHighlightMap[slug];
    const zoneFull = mixMap.getSideSlugCount(state.mixSides, state.mixPlayerSide) >= MIX_SLOT_COUNT;
    const addDisabled = onActiveSide || (!isReplacement && zoneFull);
    let html = mixContextMenuItem("View character", "view", "grid-view");
    html += mixContextMenuItem(
      isReplacement ? "Replace" : "Add",
      isReplacement ? "replace" : "add",
      isReplacement ? "grid-replace" : "grid-add",
      addDisabled
    );
    menu.innerHTML = html;
    positionMixContextMenu(menu, clientX, clientY);
  }

  function removeHeroFromMixSlot(slotIndex) {
    const state = window.AFKJ.state;
    syncSlotsFromActiveSide();
    const slug = state.mixSlots[slotIndex];
    if (!slug) {
      return;
    }
    closeMixContextMenu();
    removeSlugFromMixSlots(slug, state.mixPlayerSide);
    renderMix();
  }

  function removePlacedMixHero(side, tileKey) {
    const slug = window.AFKJ.state.mixSides[side]?.placements[tileKey]?.slug;
    if (!slug) return;
    closeMixContextMenu();
    removeSlugFromMixSlots(slug, side);
    renderMix();
    focusMixTile(side, tileKey);
  }

  function handleMixGridContextAction(action) {
    const slug = mixContextGridSlug;
    closeMixContextMenu();
    if (!slug) {
      return;
    }
    if (action === "grid-view") {
      window.AFKJ.router.navigateTo(utils.heroUrl(slug));
      return;
    }
    if (action === "grid-replace") {
      tryReplaceHighlightedAlternative(slug);
      return;
    }
    if (action === "grid-add") {
      addHeroToMixZone(slug);
    }
  }

  function handleMixContextAction(action) {
    if (action === "move" && mixContextSide && mixContextMoveKey) {
      mixMoveSelection = { side: mixContextSide, tileKey: mixContextMoveKey };
      closeMixContextMenu();
      renderMixHexMap();
      focusMixTile(mixMoveSelection.side, mixMoveSelection.tileKey);
      showMixFeedback("Choose a tile on this side to move or swap. Use the arrow keys to browse tiles or Escape to cancel.", false);
      return;
    }
    const state = window.AFKJ.state;
    const side = mixContextSide || state.mixPlayerSide || "attack";
    const key = mixContextTileKey;
    const placement =
      key && state.mixSides[side] && state.mixSides[side].placements[key];
    const slug = placement ? placement.slug : null;
    closeMixContextMenu();
    if (!slug || !key) {
      return;
    }
    if (action === "view") {
      window.AFKJ.router.navigateTo(utils.heroUrl(slug));
      return;
    }
    if (action === "mark") {
      if (!mixMarkedBySide[side]) mixMarkedBySide[side] = new Set();
      mixMarkedBySide[side].add(slug);
      renderMix();
      return;
    }
    if (action === "unmark") {
      if (mixMarkedBySide[side]) mixMarkedBySide[side].delete(slug);
      renderMix();
      return;
    }
    if (action === "highlight") {
      if (mixHighlightSource === slug && (!mixHighlightSourceSide || mixHighlightSourceSide === side)) {
        clearMixAlternativeHighlights();
      } else {
        mixHighlightSource = slug;
        mixHighlightSourceSide = side;
        mixHighlightMap = buildMixHighlightMap(slug);
      }
      renderMix();
      return;
    }
    if (action === "replace") {
      const rep = getMixOverallReplacement(slug);
      if (!rep || !rep.slug) {
        return;
      }
      const mapDef = getActiveMapDef();
      const res = mixMap.replaceHeroAtTile(
        state.mixSides,
        mapDef,
        side,
        key,
        rep.slug,
        defaultPlacementOverrides(rep.slug, side)
      );
      if (!res.ok) {
        showMixFeedback(describeRejectReason(res.reason, side), true);
        return;
      }
      state.mixSides = res.mixSides;
      if (mixMarkedBySide[side]) mixMarkedBySide[side].delete(slug);
      if (mixHighlightSource === slug && (!mixHighlightSourceSide || mixHighlightSourceSide === side)) {
        clearMixAlternativeHighlights();
      }
      syncSlotsFromActiveSide();
      renderMix();
      return;
    }
    if (action === "remove") {
      removePlacedMixHero(side, key);
    }
  }

  function clearMixDragGhost() {
    if (mixDragGhostEl && mixDragGhostEl.parentNode) {
      mixDragGhostEl.parentNode.removeChild(mixDragGhostEl);
    }
    mixDragGhostEl = null;
  }

  function setMixDragImage(e, card) {
    clearMixDragGhost();
    const rect = card.getBoundingClientRect();
    const clone = card.cloneNode(true);
    clone.classList.add("mix-drag-ghost");
    clone.setAttribute("aria-hidden", "true");
    clone.style.position = "fixed";
    clone.style.top = "-10000px";
    clone.style.left = "0";
    clone.style.width = rect.width + "px";
    clone.style.height = rect.height + "px";
    clone.style.margin = "0";
    clone.style.pointerEvents = "none";
    clone.style.transform = "none";
    clone.style.opacity = "1";
    const nameH2 = card.querySelector(".hero-card-name h2");
    const cloneH2 = clone.querySelector(".hero-card-name h2");
    if (nameH2 && cloneH2 && nameH2.style.fontSize) {
      cloneH2.style.fontSize = nameH2.style.fontSize;
    }
    document.body.appendChild(clone);
    mixDragGhostEl = clone;
    e.dataTransfer.setDragImage(
      clone,
      e.clientX - rect.left,
      e.clientY - rect.top
    );
  }

  function mixDragSourceFromEvent(e) {
    const card = e.target.closest(".hero-card[data-mix-source]");
    return card ? card.dataset.mixSource : "";
  }

  function clearHexDragGhost() {
    if (mixHexDragGhostEl && mixHexDragGhostEl.parentNode) {
      mixHexDragGhostEl.parentNode.removeChild(mixHexDragGhostEl);
    }
    mixHexDragGhostEl = null;
  }

  function isPointOverMixMap(x, y) {
    const dom = window.AFKJ.state.dom;
    if (!dom || !dom.mixMapContainer) return false;
    const rect = dom.mixMapContainer.getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }

  function showHexDragGhost(hero, x, y, initialMode, sourceCardEl, extra) {
    clearHexDragGhost();
    if (!hero) return;
    const el = document.createElement("div");
    el.className = "mix-hex-drag-ghost";
    el.dataset.ghostMode = initialMode || "hex";
    el.setAttribute("aria-hidden", "true");

    // Hex-tile preview (pointy-top SVG matching board hex framing)
    const hexWrap = document.createElement("div");
    hexWrap.className = "mix-drag-ghost-hex";
    const portrait = extra ? extra.portrait : utils.characterPortraitPath(hero);
    const clipId = "mix-drag-hex-clip";
    const hexPts = "36,2 68,20 68,56 36,74 4,56 4,20";
    let svgHtml =
      '<svg viewBox="0 0 72 76" width="72" height="76">' +
      '<defs><clipPath id="' + clipId + '"><polygon points="' + hexPts + '"/></clipPath></defs>' +
      '<polygon class="mix-drag-ghost-hex-bg" points="' + hexPts + '"/>';
    if (portrait) {
      svgHtml +=
        '<image href="' +
        escapeHtml(utils.assetUrl(portrait)) +
        '" x="4" y="-10" width="64" height="88" preserveAspectRatio="xMidYMin slice" clip-path="url(#' +
        clipId +
        ')"/>';
    } else {
      svgHtml +=
        '<text x="36" y="39" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="700" fill="currentColor">' +
        escapeHtml(hero.name.slice(0, 2)) +
        "</text>";
    }
    svgHtml += '<polygon class="mix-drag-ghost-hex-ring" points="' + hexPts + '"/></svg>';
    hexWrap.innerHTML = svgHtml;
    el.appendChild(hexWrap);

    // Card preview (compact hero card shown when cursor is over/near the grid)
    const cardWrap = document.createElement("div");
    cardWrap.className = "mix-drag-ghost-card";
    if (sourceCardEl) {
      const clone = sourceCardEl.cloneNode(true);
      clone.removeAttribute("tabindex");
      clone.style.margin = "0";
      cardWrap.appendChild(clone);
    } else if (!extra) {
      cardWrap.innerHTML = renderMixHeroCard(hero, { mixSource: "ghost", draggable: false });
    }
    el.appendChild(cardWrap);

    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    mixHexDragGhostEl = el;
  }

  function updateDragGhostPositionAndMode(x, y, hexOnly = false) {
    if (!mixHexDragGhostEl) return;
    mixHexDragGhostEl.style.left = x + "px";
    mixHexDragGhostEl.style.top = y + "px";
    mixHexDragGhostEl.dataset.ghostMode = hexOnly || isPointOverMixMap(x, y) ? "hex" : "card";
  }

  function clearHexDragHighlights(rootEl) {
    if (!rootEl) return;
    rootEl
      .querySelectorAll(".mix-hex-tile.is-drop-valid, .mix-hex-tile.is-drop-invalid, .mix-hex-tile.is-dragging")
      .forEach(function (el) {
        el.classList.remove("is-drop-valid", "is-drop-invalid", "is-dragging");
      });
  }

  function syncArenaControls(preserveNumericInput) {
    const state = window.AFKJ.state;
    const equipment = document.getElementById("mix-equipment");
    if (!equipment) return;
    const seasonal = state.mixArenaMode === "seasonal";
    document.getElementById("mix-arena-switch")?.setAttribute("aria-checked", String(seasonal));
    equipment.disabled = !seasonal;
    const level = state.mixEquipmentLevel;
    document.getElementById("mix-equipment-slider").value = level;
    const numeric = document.getElementById("mix-equipment-number");
    numeric.disabled = !seasonal;
    if (!preserveNumericInput) numeric.value = level;
    const phase = mixMap.equipmentPhase(level);
    const output = document.getElementById("mix-equipment-phase");
    const message = phase.label + " · Artifact +" + phase.artifact + " · Phantimal Lv. " + phase.phantimal;
    if (output.textContent !== message) output.textContent = message;
  }

  function focusMixTile(side, key) {
    window.AFKJ.state.dom.mixMapContainer?.querySelector(
      `.mix-hex-tile[data-side="${side}"][data-tile-key="${key}"]`
    )?.focus();
  }

  function finishMixMove(targetKey) {
    const state = window.AFKJ.state;
    const source = mixMoveSelection;
    mixMoveSelection = null;
    if (targetKey) {
      const result = mixMap.moveOrSwapHero(state.mixSides, getActiveMapDef(), source.side, source.tileKey, targetKey);
      if (result.ok) state.mixSides = result.mixSides;
      syncSlotsFromActiveSide();
      showMixFeedback(result.ok ? "Position updated." : describeRejectReason(result.reason, source.side), !result.ok);
    } else {
      showMixFeedback("", false);
    }
    renderMix();
    focusMixTile(source.side, targetKey || source.tileKey);
  }

  function initArenaControls() {
    const state = window.AFKJ.state;
    const equipment = document.getElementById("mix-equipment");
    const arenaSwitch = document.getElementById("mix-arena-switch");
    if (!equipment || !arenaSwitch) return;
    function setLevel(value, preserveNumericInput = false) {
      if (state.mixArenaMode !== "seasonal") return;
      state.mixEquipmentLevel = mixMap.clampEquipmentLevel(value);
      syncArenaControls(preserveNumericInput);
      notifyMixBoardChange();
    }
    arenaSwitch.addEventListener("click", () => {
      state.mixArenaMode = state.mixArenaMode === "seasonal" ? "classic" : "seasonal";
      closeMixContextMenu();
      closeMixArtifactMenu(false);
      renderMix();
    });
    equipment.addEventListener("click", (e) => {
      const tick = e.target.closest("[data-equipment-level]");
      if (tick) setLevel(tick.dataset.equipmentLevel);
    });
    const slider = document.getElementById("mix-equipment-slider");
    const numeric = document.getElementById("mix-equipment-number");
    slider.addEventListener("input", () => setLevel(slider.value));
    numeric.addEventListener("input", () => {
      if (numeric.value !== "") setLevel(numeric.value, true);
    });
    numeric.addEventListener("change", () => setLevel(numeric.value || state.mixEquipmentLevel));
    numeric.addEventListener("blur", () => syncArenaControls());
    syncArenaControls();
  }

  function initMixInteractions() {
    const state = window.AFKJ.state;
    const dom = state.dom;
    if (!dom.mixView) {
      return;
    }
    initArenaControls();

    const mixFocusSelector = dom.mixView.querySelector(".mix-focus-selector");
    if (mixFocusSelector) {
      mixFocusSelector.addEventListener("click", function (e) {
        const btn = e.target.closest(".mix-focus-btn");
        if (!btn) {
          return;
        }
        const key = btn.dataset.focus;
        if (key && Object.prototype.hasOwnProperty.call(state.mixFocus, key)) {
          state.mixFocus[key] = !state.mixFocus[key];
        }
        syncMixFocusButtons();
        loadMixData().then(renderMix);
      });
    }

    // Map preset selector (remaps heroes on both sides preserving config)
    if (dom.mixMapPreset) {
      dom.mixMapPreset.addEventListener("change", function () {
        const nextId = dom.mixMapPreset.value;
        if (!nextId || nextId === state.mixMapId) return;
        const nextMap = mixMap.getMapById(state.mixMapsData, nextId);
        if (!nextMap) return;
        state.mixMapId = nextMap.id;
        state.mixSides = mixMap.remapSidesToMap(state.mixSides, nextMap);
        closeMixContextMenu();
        closeMixArtifactMenu(false);
        syncSlotsFromActiveSide();
        showMixFeedback("Switched to " + nextMap.name + ".", false);
        renderMix();
      });
    }

    // Per-side Starter Story Artifact pickers (hidden <select> + custom icon popover button)
    [
      { el: dom.mixArtifactAttack, side: "attack" },
      { el: dom.mixArtifactDefense, side: "defense" },
    ].forEach(function (pair) {
      if (pair.el) {
        pair.el.addEventListener("change", function () {
          selectArtifactForSide(pair.side, pair.el.value);
        });
      }
      const btn = getArtifactButtonEl(pair.side);
      if (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          openMixArtifactMenu(pair.side, btn);
        });
      }
    });
    syncAllArtifactPickers();

    // Save / Load PVP setup JSON buttons
    const saveSetupBtn = document.getElementById("mix-save-setup-btn");
    const loadSetupBtn = document.getElementById("mix-load-setup-btn");
    const loadSetupInput = document.getElementById("mix-load-setup-input");

    if (saveSetupBtn) {
      saveSetupBtn.addEventListener("click", function () {
        const mapId = state.mixMapId || mixMap.DEFAULT_MAP_ID;
        const payload = mixMap.serializeMapSetup(
          mapId,
          state.mixPlayerSide,
          state.mixSides,
          { mode: state.mixArenaMode, equipmentLevel: state.mixEquipmentLevel }
        );
        const json = JSON.stringify(payload, null, 2);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "afkj-pvp-setup-" + mapId + ".json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 1000);
        showMixFeedback("Saved setup to " + a.download + ".", false);
      });
    }

    if (loadSetupBtn && loadSetupInput) {
      loadSetupBtn.addEventListener("click", function () {
        loadSetupInput.click();
      });
      loadSetupInput.addEventListener("change", function () {
        const file = loadSetupInput.files && loadSetupInput.files[0];
        if (!file) return;
        loadMixData()
          .then(function () {
            return file.text();
          })
          .then(function (text) {
            const knownSlugs =
              state.heroBySlug && Object.keys(state.heroBySlug).length
                ? Object.keys(state.heroBySlug)
                : null;
            const parsed = mixMap.parseMapSetup(text, state.mixMapsData, knownSlugs);
            if (!parsed.ok) {
              showMixFeedback(parsed.error || "Could not load setup file.", true);
              return;
            }
            state.mixMapId = parsed.mapId;
            // Legacy saves may select Defense; keep both teams on their saved tiles.
            state.mixSides = parsed.mixSides;
            state.mixArenaMode = parsed.mode;
            state.mixEquipmentLevel = parsed.equipmentLevel;
            mixMarkedBySide.attack.clear();
            mixMarkedBySide.defense.clear();
            clearMixAlternativeHighlights();
            closeMixContextMenu();
            closeMixArtifactMenu(false);
            syncSlotsFromActiveSide();
            renderMix();
            const loadedMap = getActiveMapDef();
            showMixFeedback(
              "Loaded setup" + (loadedMap ? " (" + loadedMap.name + ")" : "") + ".",
              false
            );
          })
          .catch(function () {
            showMixFeedback("Failed to read setup file.", true);
          })
          .finally(function () {
            loadSetupInput.value = "";
          });
      });
    }

    // Clear attack / Clear all
    if (dom.mixClearSideBtn) {
      dom.mixClearSideBtn.addEventListener("click", function () {
        const side = state.mixPlayerSide || "attack";
        state.mixSides = mixMap.clearSide(state.mixSides, side);
        if (mixMarkedBySide[side]) mixMarkedBySide[side].clear();
        if (mixHighlightSourceSide === side) clearMixAlternativeHighlights();
        closeMixContextMenu();
        syncSlotsFromActiveSide();
        showMixFeedback("Cleared Attack side.", false);
        renderMix();
      });
    }

    if (dom.mixClearAllBtn) {
      dom.mixClearAllBtn.addEventListener("click", function () {
        state.mixSides = mixMap.clearAllSides(state.mixSides);
        mixMarkedBySide.attack.clear();
        mixMarkedBySide.defense.clear();
        clearMixAlternativeHighlights();
        closeMixContextMenu();
        syncSlotsFromActiveSide();
        showMixFeedback("Cleared both sides.", false);
        renderMix();
      });
    }

    // Prevent native HTML5 image/card drag inside hero grid so pointer-based morphing drag never cancels
    dom.mixView.addEventListener("dragstart", function (e) {
      if (state.viewMode !== "map") {
        return;
      }
      if (e.target && e.target.closest && e.target.closest("#mix-hero-grid")) {
        e.preventDefault();
        return;
      }
      const card = e.target.closest("#mix-hero-grid .hero-card[data-slug]");
      const slug = card ? card.dataset.slug : "";
      if (!slug) {
        return;
      }
      mixDragDidMove = false;
      e.dataTransfer.setData("text/plain", slug);
      e.dataTransfer.setData(
        "application/x-afkj-mix-source",
        mixDragSourceFromEvent(e) || "grid"
      );
      e.dataTransfer.effectAllowed = "move";
      setMixDragImage(e, card);
    });

    dom.mixView.addEventListener("drag", function () {
      mixDragDidMove = true;
    });

    dom.mixView.addEventListener("dragend", function () {
      clearMixDragGhost();
      clearHexDragHighlights(dom.mixView);
      setTimeout(function () {
        mixDragDidMove = false;
      }, 0);
    });

    dom.mixView.addEventListener("dragover", function (e) {
      if (state.viewMode !== "map") {
        return;
      }
      const hexTile = e.target.closest(".mix-hex-tile");
      clearHexDragHighlights(dom.mixView);
      if (hexTile) {
        const side = hexTile.dataset.side;
        if (side) {
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          hexTile.classList.add("is-drop-valid");
        } else {
          hexTile.classList.add("is-drop-invalid");
        }
      }
    });

    dom.mixView.addEventListener("dragleave", function (e) {
      const related = e.relatedTarget;
      if (related && dom.mixView.contains(related)) {
        return;
      }
      clearHexDragHighlights(dom.mixView);
    });

    dom.mixView.addEventListener("drop", function (e) {
      if (state.viewMode !== "map") {
        return;
      }
      e.preventDefault();
      clearHexDragHighlights(dom.mixView);
      const slug = e.dataTransfer.getData("text/plain");
      if (!slug) {
        return;
      }
      const hexTile = e.target.closest(".mix-hex-tile");
      if (hexTile) {
        const side = hexTile.dataset.side;
        const tileKey = hexTile.dataset.tileKey;
        if (side && tileKey) {
          placeHeroOnMapTile(slug, side, tileKey);
        } else {
          showMixFeedback("Drop onto an Attack or Defense tile.", true);
        }
      }
    });

    dom.mixMapContainer?.addEventListener("dblclick", function (e) {
      if (state.viewMode !== "map" || mixMoveSelection) return;
      const tile = e.target.closest(".mix-hex-tile[data-slug]");
      if (!tile) return;
      e.preventDefault();
      removePlacedMixHero(tile.dataset.side, tile.dataset.tileKey);
    });

    // Click / tap-to-add from hero grid
    dom.mixView.addEventListener("pointerdown", function (e) {
      if (state.viewMode !== "map" || e.button !== 0) {
        return;
      }
      const hexTile = e.target.closest(".mix-hex-tile.is-occupied");
      if (mixMoveSelection && e.target.closest(".mix-hex-tile")) {
        const target = e.target.closest(".mix-hex-tile");
        e.preventDefault();
        if (target.dataset.side === mixMoveSelection.side) finishMixMove(target.dataset.tileKey);
        return;
      }
      if (hexTile && hexTile.dataset.side && hexTile.dataset.tileKey) {
        mixHexPointer = {
          side: hexTile.dataset.side,
          tileKey: hexTile.dataset.tileKey,
          slug: hexTile.dataset.slug,
          startX: e.clientX,
          startY: e.clientY,
          dragging: false,
          el: hexTile,
        };
        if (hexTile.setPointerCapture) {
          try {
            hexTile.setPointerCapture(e.pointerId);
          } catch (err) {
            /* ignore */
          }
        }
        return;
      }

      const card = e.target.closest("#mix-hero-grid .hero-card");
      if (!card) {
        mixGridPointer = null;
        return;
      }
      e.preventDefault();
      mixGridPointer = {
        slug: card.dataset.slug,
        el: card,
        x: e.clientX,
        y: e.clientY,
        dragging: false,
      };
    });

    window.addEventListener("pointermove", function (e) {
      if (state.viewMode !== "map") {
        return;
      }
      if (mixHexPointer) {
        const dx = e.clientX - mixHexPointer.startX;
        const dy = e.clientY - mixHexPointer.startY;
        if (!mixHexPointer.dragging && dx * dx + dy * dy > 36) {
          closeMixContextMenu();
          mixHexPointer.dragging = true;
          mixHexPointer.el.classList.add("is-dragging");
          const occupant = mixMap.getTileOccupant(state.mixSides[mixHexPointer.side], mixHexPointer.tileKey);
          const extra = getExtraUnitDisplay(occupant, state);
          showHexDragGhost(
            extra || state.heroBySlug[mixHexPointer.slug],
            e.clientX,
            e.clientY,
            isPointOverMixMap(e.clientX, e.clientY) ? "hex" : "card",
            null,
            extra
          );
        }
        if (mixHexPointer.dragging) {
          updateDragGhostPositionAndMode(e.clientX, e.clientY, !mixHexPointer.slug);
          clearHexDragHighlights(dom.mixMapContainer);
          mixHexPointer.el.classList.add("is-dragging");
          const under = document.elementFromPoint(e.clientX, e.clientY);
          const destTile = under && under.closest ? under.closest(".mix-hex-tile") : null;
          if (destTile && destTile !== mixHexPointer.el) {
            const isValid = destTile.dataset.side === mixHexPointer.side;
            destTile.classList.add(isValid ? "is-drop-valid" : "is-drop-invalid");
          }
        }
        return;
      }

      if (mixGridPointer) {
        const gdx = e.clientX - mixGridPointer.x;
        const gdy = e.clientY - mixGridPointer.y;
        if (!mixGridPointer.dragging && gdx * gdx + gdy * gdy > 36) {
          closeMixContextMenu();
          mixGridPointer.dragging = true;
          if (mixGridPointer.el) {
            mixGridPointer.el.classList.add("is-dragging");
          }
          showHexDragGhost(
            state.heroBySlug[mixGridPointer.slug],
            e.clientX,
            e.clientY,
            isPointOverMixMap(e.clientX, e.clientY) ? "hex" : "card",
            mixGridPointer.el
          );
        }
        if (mixGridPointer.dragging) {
          updateDragGhostPositionAndMode(e.clientX, e.clientY);
          clearHexDragHighlights(dom.mixMapContainer);
          const under = document.elementFromPoint(e.clientX, e.clientY);
          const destTile = under && under.closest ? under.closest(".mix-hex-tile") : null;
          if (destTile) {
            const side = destTile.dataset.side;
            destTile.classList.add(side ? "is-drop-valid" : "is-drop-invalid");
          }
        }
      }
    });

    window.addEventListener("pointerup", function (e) {
      if (state.viewMode !== "map") {
        mixHexPointer = null;
        mixGridPointer = null;
        clearHexDragGhost();
        return;
      }

      if (mixHexPointer) {
        const drag = mixHexPointer;
        mixHexPointer = null;
        clearHexDragGhost();
        clearHexDragHighlights(dom.mixMapContainer);

        if (drag.dragging) {
          const under = document.elementFromPoint(e.clientX, e.clientY);
          const destTile = under && under.closest ? under.closest(".mix-hex-tile") : null;
          if (!destTile) {
            return;
          }
          const toKey = destTile.dataset.tileKey;
          const destSide = destTile.dataset.side;
          if (!destSide || destSide !== drag.side) {
            showMixFeedback("Can only move or swap on the same side.", true);
            return;
          }
          const mapDef = getActiveMapDef();
          const res = mixMap.moveOrSwapHero(state.mixSides, mapDef, drag.side, drag.tileKey, toKey);
          if (!res.ok) {
            showMixFeedback(describeRejectReason(res.reason, drag.side), true);
            return;
          }
          state.mixSides = res.mixSides;
          syncSlotsFromActiveSide();
          showMixFeedback("", false);
          renderMix();
          return;
        }

        // Click/tap without dragging opens the hero context menu; double-tap removes on touch
        e.preventDefault();
        e.stopPropagation();
        if (e.pointerType === "touch") {
          const now = Date.now();
          const lastTap = state.mixSlotLastTap;
          const threshold = window.AFKJ.config?.MIX_SLOT_DOUBLE_TAP_MS || 400;
          if (
            lastTap &&
            lastTap.side === drag.side &&
            lastTap.tileKey === drag.tileKey &&
            now - lastTap.time <= threshold
          ) {
            state.mixSlotLastTap = null;
            removePlacedMixHero(drag.side, drag.tileKey);
            return;
          }
          state.mixSlotLastTap = { side: drag.side, tileKey: drag.tileKey, time: now };
        }
        mixSuppressNextDocClick = true;
        setTimeout(function () {
          mixSuppressNextDocClick = false;
        }, 0);
        openMixHexContextMenu(drag.side, drag.tileKey, e.clientX, e.clientY);
        return;
      }

      if (!mixGridPointer) {
        return;
      }
      const pointer = mixGridPointer;
      mixGridPointer = null;
      if (pointer.el) {
        pointer.el.classList.remove("is-dragging");
      }
      clearHexDragGhost();
      clearHexDragHighlights(dom.mixMapContainer);

      if (pointer.dragging) {
        const under = document.elementFromPoint(e.clientX, e.clientY);
        const destTile = under && under.closest ? under.closest(".mix-hex-tile") : null;
        if (destTile) {
          const side = destTile.dataset.side;
          const tileKey = destTile.dataset.tileKey;
          if (side && tileKey) {
            placeHeroOnMapTile(pointer.slug, side, tileKey);
          } else {
            showMixFeedback("Drop onto an Attack or Defense tile.", true);
          }
        }
        return;
      }

      const card = e.target && e.target.closest ? e.target.closest("#mix-hero-grid .hero-card") : null;
      if (!card || card.dataset.slug !== pointer.slug) {
        return;
      }
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      if (dx * dx + dy * dy > 36) {
        return;
      }
      e.preventDefault();
      if (!tryReplaceHighlightedAlternative(pointer.slug)) {
        addHeroToMixZone(pointer.slug);
      }
    });

    window.addEventListener("pointercancel", function () {
      if (mixGridPointer && mixGridPointer.el) {
        mixGridPointer.el.classList.remove("is-dragging");
      }
      mixHexPointer = null;
      mixGridPointer = null;
      clearHexDragGhost();
      clearHexDragHighlights(dom.mixMapContainer);
    });

    dom.mixView.addEventListener("contextmenu", function (e) {
      if (state.viewMode !== "map") {
        return;
      }
      const hexTile = e.target.closest(".mix-hex-tile.is-occupied");
      if (hexTile && hexTile.dataset.side && hexTile.dataset.tileKey) {
        e.preventDefault();
        e.stopPropagation();
        openMixHexContextMenu(hexTile.dataset.side, hexTile.dataset.tileKey, e.clientX, e.clientY);
        return;
      }
      const gridCard = e.target.closest("#mix-hero-grid .hero-card");
      if (gridCard && gridCard.dataset.slug) {
        e.preventDefault();
        e.stopPropagation();
        openMixGridContextMenu(gridCard.dataset.slug, e.clientX, e.clientY);
      }
    });

    dom.mixView.addEventListener("keydown", function (e) {
      if (state.viewMode !== "map") {
        return;
      }
      if (e.key === "Escape" && mixMoveSelection) {
        e.preventDefault();
        finishMixMove(null);
        return;
      }
      if (mixMoveSelection && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        const tiles = Array.from(dom.mixMapContainer.querySelectorAll(".mix-hex-tile.is-move-target"));
        const index = tiles.indexOf(e.target);
        if (index >= 0) {
          e.preventDefault();
          const direction = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 1;
          tiles[(index + direction + tiles.length) % tiles.length].focus();
        }
        return;
      }
      if (e.key !== "Enter" && e.key !== " ") {
        return;
      }
      if (mixMoveSelection) {
        const dest = e.target.closest(".mix-hex-tile.is-move-target");
        if (dest?.dataset.side === mixMoveSelection.side) {
          e.preventDefault();
          finishMixMove(dest.dataset.tileKey);
        }
        return;
      }
      const hexTile = e.target.closest(".mix-hex-tile.is-occupied");
      if (!hexTile || !hexTile.dataset.side || !hexTile.dataset.tileKey) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const rect = hexTile.getBoundingClientRect();
      openMixHexContextMenu(
        hexTile.dataset.side,
        hexTile.dataset.tileKey,
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
      );
      mixContextMenuEl?.querySelector('[data-action="move"]')?.focus();
    });

    ensureMixContextMenu();
    if (window.AFKJ.mixSimUi) {
      window.AFKJ.mixSimUi.init();
    }
    window.AFKJ.mixSuggestUi?.handleBoardChange();
  }

  // Export module API to window.AFKJ.views.mix
  window.AFKJ.views.mix = {
    loadMixData: loadMixData,
    mixSlottedSlugSet: mixSlottedSlugSet,
    compactMixSlots: compactMixSlots,
    mixFirstFreeSlotIndex: mixFirstFreeSlotIndex,
    removeSlugFromMixSlots: removeSlugFromMixSlots,
    clearMixAlternativeHighlights: clearMixAlternativeHighlights,
    mixSlotIndexForSlug: mixSlotIndexForSlug,
    tryReplaceHighlightedAlternative: tryReplaceHighlightedAlternative,
    addHeroToMixZone: addHeroToMixZone,
    placeHeroInMixZone: placeHeroInMixZone,
    placeHeroOnMapTile: placeHeroOnMapTile,
    synergyScoreForPair: synergyScoreForPair,
    mixHasGrouper: mixHasGrouper,
    mixGroupingUplift: mixGroupingUplift,
    mixDistinctAlliesBonus: mixDistinctAlliesBonus,
    mixProtectionCorrection: mixProtectionCorrection,
    mixBestTileAssignment: mixBestTileAssignment,
    mixTileBuffCorrection: mixTileBuffCorrection,
    getQualifyingMixFactions: getQualifyingMixFactions,
    mixHeroSkillTags: mixHeroSkillTags,
    mixHeroBehaviorTags: mixHeroBehaviorTags,
    computeMixSpeedBonus: computeMixSpeedBonus,
    computeMixFocusBonus: computeMixFocusBonus,
    computeMixScore: computeMixScore,
    getMixCompositionConfig: getMixCompositionConfig,
    getMixSlottedCoreRoles: getMixSlottedCoreRoles,
    getMixMissingCoreRoles: getMixMissingCoreRoles,
    mixCompositionUrgencyMultiplier: mixCompositionUrgencyMultiplier,
    computeDamageDealerCarryScores: computeDamageDealerCarryScores,
    computeMixCompositionBonus: computeMixCompositionBonus,
    mixRawRoleProminence: mixRawRoleProminence,
    resolvePrydwenTierRank: resolvePrydwenTierRank,
    roleProminenceTierPoints: roleProminenceTierPoints,
    mixCombinedRoleProminenceRaw: mixCombinedRoleProminenceRaw,
    normalizeScores: normalizeScores,
    computeNormalizedRoleBonuses: computeNormalizedRoleBonuses,
    computeNormalizedTierBonuses: computeNormalizedTierBonuses,
    mixPoolHeroes: mixPoolHeroes,
    mixSortedPoolHeroes: mixSortedPoolHeroes,
    renderMixHeroCard: renderMixHeroCard,
    renderMixSlots: renderMixSlots,
    renderMixHexMap: renderMixHexMap,
    renderMixSidebar: renderMixSidebar,
    renderMixGrid: renderMixGrid,
    renderMix: renderMix,
    applySuggestedSide: applySuggestedSide,
    syncMixFocusButtons: syncMixFocusButtons,
    syncMixModeButtons: syncMixModeButtons,
    buildMixHighlightMap: buildMixHighlightMap,
    getMixOverallReplacement: getMixOverallReplacement,
    closeMixContextMenu: closeMixContextMenu,
    openMixContextMenu: openMixContextMenu,
    openMixHexContextMenu: openMixHexContextMenu,
    openMixGridContextMenu: openMixGridContextMenu,
    getContextTarget: getContextTarget,
    getHeroModes: getHeroModes,
    onContextOpen: onContextOpen,
    onContextChange: onContextChange,
    onContextClose: onContextClose,
    registerContextMenuExtension: registerContextMenuExtension,
    removeHeroFromMixSlot: removeHeroFromMixSlot,
    initMixInteractions: initMixInteractions,
  };
})();
