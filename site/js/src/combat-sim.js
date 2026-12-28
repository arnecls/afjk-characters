/* AFK Journey Client-Side 90s PVP Combat Simulator Engine (combat-sim:v1)
 *
 * Pure, zero-DOM JavaScript module:
 * - Browser: attaches to window.AFKJ.combatSim
 * - Node:    exports via module.exports
 *
 * Deterministic 0.25s-tick simulation over 90.0s (max 360 ticks).
 */
(function (root) {
  'use strict';

  var VERSION = '1.0.0';

  var HEX_DIRS = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1]
  ];

  var DEFAULT_OPTIONS = {
    maxDurationS: 90,
    tickS: 0.25,
    enableFactionBonus: true,
    enableOvertime: true,
    timeoutWinner: 'defense',
    recordAllEvents: true
  };

  var CC_HARD_TYPES = {
    stun: true,
    freeze: true,
    imprison: true,
    suppress: true,
    superstun: true,
    charm: true,
    sleep: true,
    knock_down: true,
    knock_up: true,
    frighten: true,
    interrupt: true
  };

  var CC_NO_MOVE_TYPES = {
    stun: true,
    freeze: true,
    imprison: true,
    suppress: true,
    superstun: true,
    root: true,
    bind: true
  };

  var CC_SILENCE_TYPES = {
    silence: true,
    supersilence: true,
    suppress: true
  };

  var PIERCE_CC_TYPES = {
    suppress: true,
    superstun: true,
    supersilence: true
  };

  var CELE_HYPO_FACTIONS = {
    celestial: true,
    hypogean: true
  };

  var MAP_CACHE = Object.create(null);

  /* ---------------- Numeric & coordinate helpers ---------------- */

  function finite(val, fallback) {
    return typeof val === 'number' && Number.isFinite(val) ? val : (fallback === undefined ? 0 : fallback);
  }

  function pickDefined() {
    for (var i = 0; i < arguments.length; i++) {
      var v = arguments[i];
      if (v !== undefined && v !== null && v !== '') return v;
    }
    return undefined;
  }

  function clamp(val, lo, hi) {
    var n = finite(val, lo);
    if (n < lo) return lo;
    if (n > hi) return hi;
    return n;
  }

  function roundTo(val, decimals) {
    var n = finite(val, 0);
    var p = Math.pow(10, decimals);
    return Math.round(n * p) / p;
  }

  function tileKeyOf(q, r) {
    return String(q) + ',' + String(r);
  }

  function parseTileKey(key) {
    if (typeof key !== 'string') return null;
    var parts = key.split(',');
    if (parts.length !== 2) return null;
    var q = Number(parts[0]);
    var r = Number(parts[1]);
    if (!Number.isFinite(q) || !Number.isFinite(r)) return null;
    return { q: q, r: r };
  }

  function hexDistance(q1, r1, q2, r2) {
    var dq = q1 - q2;
    var dr = r1 - r2;
    var ds = (-q1 - r1) - (-q2 - r2);
    return (Math.abs(dq) + Math.abs(dr) + Math.abs(ds)) / 2;
  }

  function normalizeFaction(faction) {
    return String(faction || '').trim().toLowerCase();
  }

  function isCeleHypo(faction) {
    return Boolean(CELE_HYPO_FACTIONS[normalizeFaction(faction)]);
  }

  /* ---------------- Precomputed map distance / next-step cache ---------------- */

  function buildMapCache(mapPreset) {
    var id = (mapPreset && mapPreset.id) ? String(mapPreset.id) : '__default__';
    var tiles = (mapPreset && Array.isArray(mapPreset.tiles)) ? mapPreset.tiles : [];
    var tileMap = Object.create(null);
    var passableKeys = [];

    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      if (!t || !Number.isFinite(t.q) || !Number.isFinite(t.r)) continue;
      var k = tileKeyOf(t.q, t.r);
      tileMap[k] = t;
      if (t.type !== 'wall') {
        passableKeys.push(k);
      }
    }

    passableKeys.sort();

    // Build deterministic neighbor adjacency list
    var neighbors = Object.create(null);
    for (var a = 0; a < passableKeys.length; a++) {
      var key = passableKeys[a];
      var tile = tileMap[key];
      var nbs = [];
      for (var d = 0; d < HEX_DIRS.length; d++) {
        var nk = tileKeyOf(tile.q + HEX_DIRS[d][0], tile.r + HEX_DIRS[d][1]);
        if (tileMap[nk] && tileMap[nk].type !== 'wall') {
          nbs.push(nk);
        }
      }
      nbs.sort();
      neighbors[key] = nbs;
    }

    // All-pairs shortest paths via BFS over passable tiles
    var dist = Object.create(null);
    var nextStep = Object.create(null);

    for (var s = 0; s < passableKeys.length; s++) {
      var src = passableKeys[s];
      var dMap = Object.create(null);
      var fMap = Object.create(null);
      dMap[src] = 0;
      fMap[src] = src;

      var queue = [src];
      var head = 0;
      while (head < queue.length) {
        var cur = queue[head++];
        var curD = dMap[cur];
        var nList = neighbors[cur];
        for (var j = 0; j < nList.length; j++) {
          var nb = nList[j];
          if (dMap[nb] === undefined) {
            dMap[nb] = curD + 1;
            fMap[nb] = cur === src ? nb : fMap[cur];
            queue.push(nb);
          }
        }
      }

      dist[src] = dMap;
      nextStep[src] = fMap;
    }

    return {
      mapId: id,
      tileMap: tileMap,
      passableKeys: passableKeys,
      neighbors: neighbors,
      dist: dist,
      nextStep: nextStep
    };
  }

  function getMapCache(mapPreset) {
    if (!mapPreset) {
      return buildMapCache(null);
    }
    var id = mapPreset.id ? String(mapPreset.id) : null;
    if (id && MAP_CACHE[id]) {
      return MAP_CACHE[id];
    }
    var cache = buildMapCache(mapPreset);
    if (id) {
      MAP_CACHE[id] = cache;
    }
    return cache;
  }

  function clearMapCache() {
    var keys = Object.keys(MAP_CACHE);
    for (var i = 0; i < keys.length; i++) {
      delete MAP_CACHE[keys[i]];
    }
  }

  function getDistance(mapCache, keyA, qA, rA, keyB, qB, rB) {
    if (keyA === keyB) return 0;
    var row = mapCache && mapCache.dist ? mapCache.dist[keyA] : null;
    if (row) {
      var d = row[keyB];
      if (d !== undefined) return d;
      // Both tiles are in mapCache, disconnected by walls
      if (mapCache.tileMap[keyB]) return Infinity;
    }
    return hexDistance(qA, rA, qB, rB);
  }

  function getNextStep(mapCache, srcKey, dstKey) {
    if (!mapCache || !mapCache.nextStep) return null;
    var row = mapCache.nextStep[srcKey];
    if (!row) return null;
    var ns = row[dstKey];
    return ns === undefined ? null : ns;
  }

  /* ---------------- Faction bonus & stat computation ---------------- */

  function computeFactionBonus(heroDefs, bundle) {
    var counts = Object.create(null);
    for (var i = 0; i < heroDefs.length; i++) {
      var h = heroDefs[i];
      if (!h) continue;
      var fac = normalizeFaction(h.faction);
      if (!fac) continue;
      var bucket = CELE_HYPO_FACTIONS[fac] ? 'celestial_hypogean' : fac;
      counts[bucket] = (counts[bucket] || 0) + 1;
    }

    var sorted = Object.keys(counts).map(function (k) { return counts[k]; }).sort(function (a, b) { return b - a; });
    var top1 = sorted[0] || 0;
    var top2 = sorted[1] || 0;

    var tiers = (bundle && bundle.mechanics && bundle.mechanics.faction_bonus && bundle.mechanics.faction_bonus.tiers) || [];
    function tierBonus(id, defPct) {
      for (var t = 0; t < tiers.length; t++) {
        if (tiers[t].id === id) {
          return {
            id: id,
            atk_bonus_pct: finite(tiers[t].atk_bonus_pct, defPct),
            hp_bonus_pct: finite(tiers[t].hp_bonus_pct, defPct),
            counts: counts
          };
        }
      }
      return { id: id, atk_bonus_pct: defPct, hp_bonus_pct: defPct, counts: counts };
    }

    if (top1 >= 5) return tierBonus('faction_5', 0.22);
    if (top1 >= 4) return tierBonus('faction_4', 0.18);
    if (top1 >= 3 && top2 >= 2) return tierBonus('faction_3_2', 0.14);
    if (top1 >= 3) return tierBonus('faction_3', 0.10);
    return { id: 'none', atk_bonus_pct: 0, hp_bonus_pct: 0, counts: counts };
  }

  function findArtifactDef(artifactId, bundle) {
    if (!artifactId || !bundle || !Array.isArray(bundle.artifacts)) return null;
    var target = String(artifactId).toLowerCase();
    for (var i = 0; i < bundle.artifacts.length; i++) {
      if (bundle.artifacts[i] && String(bundle.artifacts[i].id).toLowerCase() === target) {
        return bundle.artifacts[i];
      }
    }
    return null;
  }

  function computeUnitStats(heroDef, ascensionKey, exTierKey, factionBonus, artifactDef, bundle) {
    var base = heroDef.stats || {};
    var ascTiers = (bundle && bundle.upgrade_tiers && bundle.upgrade_tiers.ascension_tiers) || {};
    var exTiers = (bundle && bundle.upgrade_tiers && bundle.upgrade_tiers.ex_refinement_tiers) || {};

    var baselineAsc = (bundle && bundle.baseline && bundle.baseline.ascension_tier) || 'supreme_plus';
    var baselineEx = (bundle && bundle.baseline && bundle.baseline.ex_tier) || '10';

    var asc = ascTiers[ascensionKey] || ascTiers[baselineAsc] || null;
    var ex = exTiers[exTierKey] || exTiers[baselineEx] || null;

    var ascMult = asc ? finite(asc.relative_to_supreme_plus, 1) : 1;
    var exRel = (ex && ex.relative_to_ex10) ? ex.relative_to_ex10 : {};
    var exHp = finite(exRel.hp_pr, 1);
    var exAtk = finite(exRel.atk_pr, 1);
    var exArm = finite(exRel.arm_pr, 1);
    var exMr = finite(exRel.mr_pr, 1);

    var fAtk = 1 + (factionBonus ? finite(factionBonus.atk_bonus_pct, 0) : 0);
    var fHp = 1 + (factionBonus ? finite(factionBonus.hp_bonus_pct, 0) : 0);

    var hp = Math.max(1, finite(base.hp, 1000000) * ascMult * exHp * fHp);
    var atk = Math.max(1, finite(base.atk, 100000) * ascMult * exAtk * fAtk);
    var phys_def = Math.max(0, finite(base.phys_def, 50000) * ascMult * exArm);
    var magic_def = Math.max(0, finite(base.magic_def, 50000) * ascMult * exMr);

    // Base hero crit in combat-sim.json is in permille (130-165 -> 13.0%-16.5%)
    var rawCrit = finite(base.crit, 0);
    var crit = rawCrit > 100 ? rawCrit / 10 : rawCrit;
    var crit_dmg = finite(base.crit_dmg, 0);
    var haste = finite(base.haste, 0);
    var atk_spd = finite(base.atk_spd, 0);
    var phys_pen = finite(base.phys_pen, 0);
    var magic_pen = finite(base.magic_pen, 0);
    var life_drain = finite(base.life_drain, 0);
    var proficiency = finite(base.proficiency, 0);
    var vitality = finite(base.vitality, 0);
    var cure = 0;
    var mp_p = 0;
    var mp_d = 0;

    // Ascension & Paragon PVP stats
    var ascPvp = null;
    if (asc) {
      ascPvp = isCeleHypo(heroDef.faction) ? asc.pvp_stats_cele_hypo : asc.pvp_stats_standard;
    }
    var exPvp = ex ? ex.pvp_stats : null;

    var pvp_dmg_p = (ascPvp ? finite(ascPvp.pvp_dmg_p, 0) : 0) + (exPvp ? finite(exPvp.pvp_dmg_p, 0) : 0);
    var pvp_dmg_d = (ascPvp ? finite(ascPvp.pvp_dmg_d, 0) : 0) + (exPvp ? finite(exPvp.pvp_dmg_d, 0) : 0);
    var pvp_mp_p = (ascPvp ? finite(ascPvp.pvp_mp_p, 0) : 0) + (exPvp ? finite(exPvp.pvp_mp_p, 0) : 0);
    var pvp_mp_d = (ascPvp ? finite(ascPvp.pvp_mp_d, 0) : 0) + (exPvp ? finite(exPvp.pvp_mp_d, 0) : 0);
    var pvp_debuff_p = ascPvp ? finite(ascPvp.pvp_debuff_p, 0) : 0;
    var pvp_debuff_d = ascPvp ? finite(ascPvp.pvp_debuff_d, 0) : 0;
    var pvp_coop_b = ascPvp ? finite(ascPvp.pvp_coop_b, 0) : 0;
    var pvp_coop_n = ascPvp ? finite(ascPvp.pvp_coop_n, 0) : 0;

    // Artifact Lv.10 passive_stats
    if (artifactDef && artifactDef.passive_stats) {
      var ps = artifactDef.passive_stats;
      var pKeys = Object.keys(ps);
      for (var p = 0; p < pKeys.length; p++) {
        var pk = pKeys[p];
        var pv = finite(ps[pk], 0);
        if (pk === 'HP_PR') hp *= (1 + pv / 100);
        else if (pk === 'ATK_PR') atk *= (1 + pv / 100);
        else if (pk === 'ARM_PR') phys_def *= (1 + pv / 100);
        else if (pk === 'MR_PR') magic_def *= (1 + pv / 100);
        else if (pk === 'HAST') haste += pv;
        else if (pk === 'ATKHAST') atk_spd += pv;
        else if (pk === 'PT') { phys_pen += pv; magic_pen += pv; }
        else if (pk === 'HEAL') vitality += pv;
        else if (pk === 'CURE') cure += pv;
        else if (pk === 'MpP') mp_p += pv;
        else if (pk === 'CRIT') crit += pv;
        else if (pk === 'LFS') life_drain += pv;
      }
    }

    return {
      hp: Math.max(1, hp),
      atk: Math.max(1, atk),
      phys_def: Math.max(0, phys_def),
      magic_def: Math.max(0, magic_def),
      crit: crit,
      crit_dmg: crit_dmg,
      haste: haste,
      atk_spd: atk_spd,
      phys_pen: phys_pen,
      magic_pen: magic_pen,
      life_drain: life_drain,
      proficiency: proficiency,
      vitality: vitality,
      cure: cure,
      mp_p: mp_p,
      mp_d: mp_d,
      dmg_p: 0,
      dmg_d: 0,
      block: 0,
      half_hp: 0,
      pvp_dmg_p: pvp_dmg_p,
      pvp_dmg_d: pvp_dmg_d,
      pvp_mp_p: pvp_mp_p,
      pvp_mp_d: pvp_mp_d,
      pvp_debuff_p: pvp_debuff_p,
      pvp_debuff_d: pvp_debuff_d,
      pvp_coop_b: pvp_coop_b,
      pvp_coop_n: pvp_coop_n
    };
  }

  /* ---------------- Effective stat cache (dirty flag) ---------------- */

  function getEffectiveStats(unit) {
    if (!unit.statsDirty && unit.effStats) {
      return unit.effStats;
    }
    var b = unit.baseStats;
    var e = {
      hp: b.hp,
      atk: b.atk,
      phys_def: b.phys_def,
      magic_def: b.magic_def,
      crit: b.crit,
      crit_dmg: b.crit_dmg,
      haste: b.haste,
      atk_spd: b.atk_spd,
      phys_pen: b.phys_pen,
      magic_pen: b.magic_pen,
      life_drain: b.life_drain,
      proficiency: b.proficiency,
      vitality: b.vitality,
      cure: b.cure,
      mp_p: b.mp_p,
      mp_d: b.mp_d,
      dmg_p: b.dmg_p,
      dmg_d: b.dmg_d,
      block: b.block,
      half_hp: b.half_hp,
      pvp_dmg_p: b.pvp_dmg_p,
      pvp_dmg_d: b.pvp_dmg_d,
      pvp_mp_p: b.pvp_mp_p,
      pvp_mp_d: b.pvp_mp_d,
      pvp_debuff_p: b.pvp_debuff_p,
      pvp_debuff_d: b.pvp_debuff_d,
      pvp_coop_b: b.pvp_coop_b,
      pvp_coop_n: b.pvp_coop_n
    };

    var pctAtk = 0;
    var pctArm = 0;
    var pctMr = 0;

    var mods = unit.statMods;
    for (var i = 0; i < mods.length; i++) {
      var m = mods[i];
      if (m.scaling === 'percent') {
        if (m.stat === 'ATK') pctAtk += m.value;
        else if (m.stat === 'ARM') pctArm += m.value;
        else if (m.stat === 'MR') pctMr += m.value;
        else if (m.stat === 'DEF') { pctArm += m.value; pctMr += m.value; }
      } else {
        if (m.stat === 'ATK') e.atk += m.value;
        else if (m.stat === 'ARM') e.phys_def += m.value;
        else if (m.stat === 'MR') e.magic_def += m.value;
        else if (m.stat === 'HAST') e.haste += m.value;
        else if (m.stat === 'ATKHAST') e.atk_spd += m.value;
        else if (m.stat === 'CRIT') e.crit += m.value;
        else if (m.stat === 'PT') { e.phys_pen += m.value; e.magic_pen += m.value; }
        else if (m.stat === 'MpP') e.mp_p += m.value;
        else if (m.stat === 'HEAL') e.vitality += m.value;
        else if (m.stat === 'CURE') e.cure += m.value;
        else if (m.stat === 'DmgP') e.dmg_p += m.value;
        else if (m.stat === 'DmgD') e.dmg_d += m.value;
        else if (m.stat === 'LFS') e.life_drain += m.value;
      }
    }

    e.atk = Math.max(1, e.atk * Math.max(0.1, 1 + pctAtk));
    e.phys_def = Math.max(0, e.phys_def * Math.max(0.05, 1 + pctArm));
    e.magic_def = Math.max(0, e.magic_def * Math.max(0.05, 1 + pctMr));

    unit.effStats = e;
    unit.statsDirty = false;
    return e;
  }

  function addStatMod(unit, mod) {
    unit.statMods.push({
      stat: mod.stat,
      scaling: mod.scaling || 'flat',
      value: finite(mod.value, 0),
      expiresAt: mod.permanent ? Infinity : finite(mod.expiresAt, Infinity),
      undispellable: Boolean(mod.undispellable),
      source: mod.source || ''
    });
    unit.statsDirty = true;
  }

  function addShield(unit, amount, expiresAt, source) {
    var amt = finite(amount, 0);
    if (amt <= 0) return 0;
    unit.shields.push({
      amount: amt,
      expiresAt: expiresAt === null || expiresAt === undefined ? Infinity : finite(expiresAt, Infinity),
      source: source || ''
    });
    return amt;
  }

  function getTotalShield(unit) {
    var total = 0;
    for (var i = 0; i < unit.shields.length; i++) {
      total += unit.shields[i].amount;
    }
    return total;
  }

  /* ---------------- Core combat simulation helpers ---------------- */

  function addEvent(state, type, side, actor, summary) {
    state.events.push({
      time_s: roundTo(state.time_s, 2),
      type: type,
      side: side,
      actor: actor,
      summary: summary
    });
  }

  function getAliveUnits(state, side, includeSummons) {
    var list = state.units;
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var u = list[i];
      if (!u.alive) continue;
      if (side && u.side !== side) continue;
      if (!includeSummons && u.isSummon) continue;
      out.push(u);
    }
    return out;
  }

  function unitSortDeterministic(a, b) {
    if (a.side !== b.side) return a.side === 'attack' ? -1 : 1;
    var sign = a.side === 'attack' ? 1 : -1;
    var aq = sign * a.q;
    var bq = sign * b.q;
    if (aq !== bq) return aq - bq;
    var ar = sign * a.r;
    var br = sign * b.r;
    if (ar !== br) return ar - br;
    return a.unitId < b.unitId ? -1 : (a.unitId > b.unitId ? 1 : 0);
  }

  function sortByFrontmost(units, side) {
    // Attacker starts at higher r (+2/+3), frontmost has smaller r;
    // Defender starts at lower r (-2/-3), frontmost has larger r.
    return units.slice().sort(function (a, b) {
      var diff = side === 'attack' ? (a.r - b.r) : (b.r - a.r);
      if (diff !== 0) return diff;
      return unitSortDeterministic(a, b);
    });
  }

  function sortByRearmost(units, side) {
    return units.slice().sort(function (a, b) {
      var diff = side === 'attack' ? (b.r - a.r) : (a.r - b.r);
      if (diff !== 0) return diff;
      return unitSortDeterministic(a, b);
    });
  }

  function sortByWeakest(units) {
    return units.slice().sort(function (a, b) {
      var ra = a.hp / Math.max(1, a.hpMax);
      var rb = b.hp / Math.max(1, b.hpMax);
      if (ra !== rb) return ra - rb;
      return unitSortDeterministic(a, b);
    });
  }

  function getTeamAtk(state, side) {
    var total = 0;
    var list = state.units;
    for (var i = 0; i < list.length; i++) {
      var u = list[i];
      if (!u.alive || u.side !== side || u.isSummon) continue;
      total += getEffectiveStats(u).atk;
    }
    return total;
  }

  function getEnemySide(side) {
    return side === 'attack' ? 'defense' : 'attack';
  }

  function isSpellboundForUnit(state, unit) {
    var enemySide = getEnemySide(unit.side);
    var aura = state.auras[enemySide];
    if (!aura || !aura.spellbindSourceId) return false;
    var src = state.unitById[aura.spellbindSourceId];
    return Boolean(src && src.alive);
  }

  function isCurelockedForHeal(state, healer, target) {
    if (!healer || healer.unitId === target.unitId) return false;
    var enemySide = getEnemySide(target.side);
    var aura = state.auras[enemySide];
    if (!aura || !aura.curelockSourceId) return false;
    var src = state.unitById[aura.curelockSourceId];
    return Boolean(src && src.alive);
  }

  function hasCc(unit, map) {
    for (var i = 0; i < unit.ccEffects.length; i++) {
      if (map[unit.ccEffects[i].type]) return true;
    }
    return false;
  }

  function applyCc(state, source, target, ccType, durationS) {
    if (!target || !target.alive || !ccType || durationS <= 0) return false;
    var type = String(ccType).toLowerCase();
    var isPierce = Boolean(PIERCE_CC_TYPES[type]);

    if (!isPierce && target.ccImmunityUntil > state.time_s) {
      return false;
    }

    var durMult = 1;
    if (source) {
      var atkEff = getEffectiveStats(source);
      var defEff = getEffectiveStats(target);
      var debuffDelta = (atkEff.pvp_debuff_p - defEff.pvp_debuff_d) / 100;
      durMult *= (1 + clamp(debuffDelta, -0.75, 1.5));
      var prfcDelta = (atkEff.proficiency - defEff.proficiency) / 1000;
      durMult *= clamp(1 + prfcDelta, 0.25, 1.5);
    }

    var finalDur = Math.max(0.25, durationS * durMult);
    target.ccEffects.push({
      type: type,
      expiresAt: state.time_s + finalDur,
      sourceId: source ? source.unitId : null
    });
    if (type === 'taunt' && source) {
      target.tauntSourceId = source.unitId;
    }
    return true;
  }

  function grantEnergy(unit, amount, maxEnergy) {
    if (!unit || !unit.alive) return 0;
    var cap = finite(maxEnergy, finite(unit.maxEnergy, 1000));
    var gain = finite(amount, 0);
    if (gain <= 0) return 0;
    var before = unit.energy;
    unit.energy = clamp(unit.energy + gain, 0, cap);
    return unit.energy - before;
  }

  function findFreeAdjacentTile(state, q, r) {
    var cache = state.mapCache;
    var occupied = Object.create(null);
    for (var i = 0; i < state.units.length; i++) {
      if (state.units[i].alive) {
        occupied[state.units[i].tileKey] = true;
      }
    }
    var srcKey = tileKeyOf(q, r);
    var nbs = cache.neighbors[srcKey] || [];
    for (var j = 0; j < nbs.length; j++) {
      if (!occupied[nbs[j]]) {
        var parsed = parseTileKey(nbs[j]);
        if (parsed) return { key: nbs[j], q: parsed.q, r: parsed.r };
      }
    }
    return { key: srcKey, q: q, r: r };
  }

  function spawnSummon(state, owner, name, hpRatio, atkRatio, durationS) {
    var pos = findFreeAdjacentTile(state, owner.q, owner.r);
    var ownerEff = getEffectiveStats(owner);
    var summonId = owner.side + '-s' + String(state.nextSummonIdx++);
    var hpMax = Math.max(1, Math.round(owner.hpMax * finite(hpRatio, 0.55)));
    var baseStats = {
      hp: hpMax,
      atk: Math.max(1, ownerEff.atk * finite(atkRatio, 0.5)),
      phys_def: Math.max(0, ownerEff.phys_def * 0.7),
      magic_def: Math.max(0, ownerEff.magic_def * 0.7),
      crit: ownerEff.crit * 0.7,
      crit_dmg: ownerEff.crit_dmg,
      haste: ownerEff.haste,
      atk_spd: ownerEff.atk_spd,
      phys_pen: ownerEff.phys_pen,
      magic_pen: ownerEff.magic_pen,
      life_drain: 0,
      proficiency: ownerEff.proficiency,
      vitality: 0,
      cure: 0,
      mp_p: 0,
      mp_d: 0,
      dmg_p: 0,
      dmg_d: 0,
      block: 0,
      half_hp: 0,
      pvp_dmg_p: ownerEff.pvp_dmg_p,
      pvp_dmg_d: ownerEff.pvp_dmg_d,
      pvp_mp_p: 0,
      pvp_mp_d: 0,
      pvp_debuff_p: 0,
      pvp_debuff_d: 0,
      pvp_coop_b: 0,
      pvp_coop_n: 0
    };
    var summon = {
      unitId: summonId,
      slug: owner.slug + '-summon',
      displayName: name || (owner.displayName + ' Summon'),
      side: owner.side,
      faction: owner.faction,
      isSummon: true,
      ownerId: owner.unitId,
      tileKey: pos.key,
      startTileKey: pos.key,
      q: pos.q,
      r: pos.r,
      hp: hpMax,
      hpMax: hpMax,
      alive: true,
      deathTimeS: null,
      energy: 0,
      maxEnergy: 1000,
      ultCost: 1000,
      energyFromHitThisTick: 0,
      walkSpeed: Math.max(2, owner.walkSpeed),
      attackRange: owner.isMelee ? 1 : Math.min(3, owner.attackRange),
      isMelee: owner.isMelee,
      damageType: owner.damageType,
      mode: null,
      moveProgress: 0,
      basicCdRemaining: 0.25,
      ultCdRemaining: 0,
      baseStats: baseStats,
      effStats: null,
      statsDirty: true,
      statMods: [],
      shields: [],
      ccEffects: [],
      dots: [],
      hots: [],
      ccImmunityUntil: 0,
      invulnUntil: 0,
      cheatDeathUsed: true,
      markedTargetId: null,
      tauntSourceId: null,
      basicSkill: { damage_mult: 0.85, damage_type: owner.damageType, energy_gain: 0 },
      ultSkill: null,
      activeSkills: [],
      damageDealt: 0,
      healingDone: 0,
      damageTaken: 0,
      ultsCast: 0,
      expiresAt: durationS ? (state.time_s + durationS) : Infinity
    };
    state.units.push(summon);
    state.unitById[summonId] = summon;
    return summon;
  }

  function applyHeal(state, healer, target, rawAmount, sourceLabel) {
    if (!target || !target.alive) return 0;
    var amt = finite(rawAmount, 0);
    if (amt <= 0) return 0;

    // Dunlingr Curelock suppresses healing from OTHER units
    if (healer && isCurelockedForHeal(state, healer, target)) {
      return 0;
    }

    var healerCure = healer ? getEffectiveStats(healer).cure : 0;
    var targetVit = getEffectiveStats(target).vitality;
    var supportMult = clamp(1 + (healerCure + targetVit) / 100, 0, 2.5);
    var finalHeal = amt * supportMult * state.overtimeHealShieldMult;

    if (state.seasonalModifiers && typeof state.seasonalModifiers.onHeal === 'function') {
      finalHeal = finite(state.seasonalModifiers.onHeal(healer, target, finalHeal, state), finalHeal);
    }

    finalHeal = Math.max(0, finalHeal);
    var actual = Math.min(target.hpMax - target.hp, finalHeal);
    if (actual <= 0) return 0;

    target.hp = clamp(target.hp + actual, 0, target.hpMax);
    if (healer) healer.healingDone += actual;
    else if (sourceLabel === 'artifact') state.artifactHealing[target.side] = (state.artifactHealing[target.side] || 0) + actual;
    return actual;
  }

  function handleDeathOrCheatDeath(state, target, attacker) {
    if (!target.alive || target.hp > 0) return;

    // Signature cheat-death overrides
    if (!target.cheatDeathUsed && !target.isSummon) {
      if (target.slug === 'thoran') {
        target.cheatDeathUsed = true;
        target.hp = Math.max(1, Math.round(target.hpMax * 0.4));
        target.invulnUntil = state.time_s + 1.5;
        addEvent(state, 'cheat_death', target.side, target.slug, 'Thoran resurrected at 40% HP');
        return;
      }
      if (target.slug === 'brutus') {
        target.cheatDeathUsed = true;
        target.hp = 1;
        target.invulnUntil = state.time_s + 4.0;
        addEvent(state, 'cheat_death', target.side, target.slug, 'Brutus triggered 4s invincibility');
        return;
      }
      if (target.slug === 'talene') {
        target.cheatDeathUsed = true;
        target.hp = Math.max(1, Math.round(target.hpMax * 0.5));
        target.invulnUntil = state.time_s + 1.0;
        addEvent(state, 'cheat_death', target.side, target.slug, 'Talene reborn at 50% HP');
        return;
      }
    }

    target.hp = 0;
    target.alive = false;
    target.deathTimeS = roundTo(state.time_s, 2);

    if (!target.isSummon) {
      addEvent(state, 'death', target.side, target.slug, target.displayName + ' defeated');
    }

    // Ironwall 1x death transfer
    var iw = state.ironwallState[target.side];
    if (iw && iw.holderId === target.unitId && !iw.transferred && !target.isSummon) {
      var candidates = sortByFrontmost(getAliveUnits(state, target.side, false), target.side);
      if (candidates.length > 0) {
        var nextHolder = candidates[0];
        iw.holderId = nextHolder.unitId;
        iw.transferred = true;
        addStatMod(nextHolder, { stat: 'ARM', scaling: 'percent', value: 0.2, permanent: true, undispellable: true, source: 'ironwall' });
        addStatMod(nextHolder, { stat: 'MR', scaling: 'percent', value: 0.2, permanent: true, undispellable: true, source: 'ironwall' });
        addStatMod(nextHolder, { stat: 'MpP', scaling: 'flat', value: 20, permanent: true, undispellable: true, source: 'ironwall' });
        addShield(nextHolder, nextHolder.hpMax * 0.2 * state.overtimeHealShieldMult, state.time_s + 6, 'ironwall');
        addEvent(state, 'artifact', target.side, 'ironwall', 'Ironwall transferred to ' + nextHolder.displayName);
      }
    }

    // Kill energy grant
    if (attacker && attacker.alive && !target.isSummon) {
      var killGain = finite(state.energyCfg.kill_gain && state.energyCfg.kill_gain.base_energy, 200);
      grantEnergy(attacker, killGain, attacker.maxEnergy);
    }
  }

  function applyDamage(state, attacker, target, rawDamage, damageType, opts) {
    if (!target || !target.alive) return 0;
    if (target.invulnUntil > state.time_s) return 0;

    var options = opts || {};
    var dmgType = damageType || 'physical';
    var isTrue = dmgType === 'true';
    var baseRaw = Math.max(0, finite(rawDamage, 0));
    if (baseRaw <= 0) return 0;

    var dmg = baseRaw;
    var atkEff = attacker ? getEffectiveStats(attacker) : null;
    var defEff = getEffectiveStats(target);

    if (!isTrue) {
      var defStat = dmgType === 'magic' ? defEff.magic_def : defEff.phys_def;
      var penStat = atkEff ? (dmgType === 'magic' ? atkEff.magic_pen : atkEff.phys_pen) : 0;
      var effDef = Math.max(0, defStat * (1 - clamp(penStat / 100, 0, 0.95)));
      var defCoef = finite(state.damageCfg.def_formula_coef, 3);
      var mitigation = baseRaw / (baseRaw + effDef * defCoef + 1);
      dmg = baseRaw * mitigation;

      // Expected-value crit (deterministic)
      if (atkEff && !options.noCrit) {
        var critRate = clamp(atkEff.crit / 100, 0, 1);
        var critMult = clamp(1.5 + atkEff.crit_dmg / 100, 1.2, 3.0);
        dmg *= (1 + critRate * (critMult - 1));
      }

      // Ranged DEF
      if (attacker && !options.isArtifact) {
        var dist = getDistance(state.mapCache, attacker.tileKey, attacker.q, attacker.r, target.tileKey, target.q, target.r);
        if (dist > 1 && defEff.block > 0) {
          dmg *= clamp(1 - defEff.block / 100, 0.1, 1.0);
        }
      }
    }

    // Execution bonus (< 50% HP)
    if (atkEff && (target.hp / Math.max(1, target.hpMax)) < 0.5 && atkEff.half_hp > 0) {
      dmg *= (1 + atkEff.half_hp / 100);
    }

    // Paragon / DmgP rivalry multiplier
    if (atkEff) {
      var dmgDiff = (atkEff.dmg_p + atkEff.pvp_dmg_p) - (defEff.dmg_d + defEff.pvp_dmg_d);
      var rivalryMult = clamp(1 + dmgDiff / 100, 0.1, 3.0);
      dmg *= rivalryMult;

      // Inspiration / Intimidation slight modifier
      var coopDiff = (atkEff.pvp_coop_b - defEff.pvp_coop_n) / 100;
      dmg *= (1 + clamp(coopDiff, -0.5, 0.5) * 0.25);
    }

    // Overtime damage escalation
    dmg *= state.overtimeDmgMult;

    if (state.seasonalModifiers && typeof state.seasonalModifiers.onDamage === 'function') {
      dmg = finite(state.seasonalModifiers.onDamage(attacker, target, dmg, dmgType, state), dmg);
    }

    if (options.cap !== undefined && Number.isFinite(options.cap)) {
      dmg = Math.min(dmg, Math.max(0, options.cap));
    }

    dmg = Math.max(0, dmg);
    if (dmg <= 0) return 0;

    // Absorb by shields unless true damage (Holy bypasses shield)
    var remaining = dmg;
    if (!isTrue && target.shields.length > 0) {
      for (var s = 0; s < target.shields.length && remaining > 0; s++) {
        var sh = target.shields[s];
        var absorbed = Math.min(sh.amount, remaining);
        sh.amount -= absorbed;
        remaining -= absorbed;
      }
      target.shields = target.shields.filter(function (x) { return x.amount > 0.01; });
    }

    var hpLost = Math.min(target.hp, remaining);
    target.hp = clamp(target.hp - hpLost, 0, target.hpMax);
    target.damageTaken += dmg;
    if (attacker) {
      attacker.damageDealt += dmg;
    }

    // Energy gained on HP lost
    if (hpLost > 0 && target.alive && !target.isSummon) {
      var dtCfg = state.energyCfg.damage_taken_gain || {};
      var perFull = finite(dtCfg.energy_per_full_max_hp_lost, 500);
      var perHitCap = finite(dtCfg.per_hit_cap, 250);
      var perTickCap = finite(dtCfg.per_tick_cap, 300);

      var mpP = clamp(1 + (defEff.mp_p + defEff.pvp_mp_p) / 100, 0, 3.0);
      var mpDRed = atkEff ? clamp(atkEff.pvp_mp_d / 100, 0, 0.9) : 0;
      var mpDFactor = 1 - mpDRed;

      var eGain = (hpLost / Math.max(1, target.hpMax)) * perFull * mpP * mpDFactor;
      eGain = Math.min(eGain, perHitCap, Math.max(0, perTickCap - target.energyFromHitThisTick));
      if (eGain > 0) {
        target.energyFromHitThisTick += eGain;
        grantEnergy(target, eGain, target.maxEnergy);
      }
    }

    // Life drain
    if (attacker && attacker.alive && hpLost > 0 && atkEff && atkEff.life_drain > 0) {
      applyHeal(state, attacker, attacker, hpLost * (atkEff.life_drain / 100), 'life_drain');
    }

    if (target.hp <= 0) {
      handleDeathOrCheatDeath(state, target, attacker);
    }

    return dmg;
  }

  /* ---------------- Artifact execution ---------------- */

  function triggerArtifact(state, side, reason) {
    var art = state.teamArtifacts[side];
    if (!art) return;
    var enemySide = getEnemySide(side);
    var targeting = art.targeting || {};
    var targets = [];

    if (targeting.type === 'weakest_allies') {
      targets = sortByWeakest(getAliveUnits(state, side, false)).slice(0, targeting.count || 4);
    } else if (targeting.type === 'all_enemies') {
      targets = getAliveUnits(state, enemySide, true);
    } else if (targeting.type === 'rearmost_ally') {
      targets = sortByRearmost(getAliveUnits(state, side, false), side).slice(0, targeting.count || 1);
    } else if (targeting.type === 'weakest_enemy') {
      targets = sortByWeakest(getAliveUnits(state, enemySide, true)).slice(0, targeting.count || 1);
    } else if (targeting.type === 'rearmost_enemies') {
      targets = sortByRearmost(getAliveUnits(state, enemySide, false), enemySide).slice(0, targeting.count || 2);
    } else if (targeting.type === 'frontmost_ally') {
      var iw = state.ironwallState[side];
      if (iw && iw.holderId && state.unitById[iw.holderId] && state.unitById[iw.holderId].alive) {
        targets = [state.unitById[iw.holderId]];
      } else {
        targets = sortByFrontmost(getAliveUnits(state, side, false), side).slice(0, targeting.count || 1);
      }
    }

    if (targets.length === 0) return;

    var teamAtk = getTeamAtk(state, side);
    var effects = Array.isArray(art.effects) ? art.effects : [];

    for (var ti = 0; ti < targets.length; ti++) {
      var tgt = targets[ti];
      if (!tgt.alive) continue;

      for (var ei = 0; ei < effects.length; ei++) {
        var ef = effects[ei];
        if (ef.kind === 'heal') {
          var healAmt = ef.scaling === 'target_max_hp' ? tgt.hpMax * finite(ef.value, 0) : teamAtk * finite(ef.value, 0);
          applyHeal(state, null, tgt, healAmt, 'artifact');
        } else if (ef.kind === 'damage') {
          var rawD = 0;
          if (ef.scaling === 'target_current_hp') {
            rawD = tgt.hp * finite(ef.value, 0);
          } else if (ef.scaling === 'target_lost_hp') {
            rawD = (tgt.hpMax - tgt.hp) * finite(ef.value, 0);
          } else {
            rawD = teamAtk * finite(ef.value, 0);
          }
          var cap = (ef.cap_scaling === 'team_atk' && ef.cap_value) ? teamAtk * finite(ef.cap_value, 1) : undefined;
          applyDamage(state, null, tgt, rawD, ef.damage_type || 'magic', { cap: cap, isArtifact: true, noCrit: true });
        } else if (ef.kind === 'stat_debuff' || ef.kind === 'stat_buff') {
          // On Ironwall recurring ticks, permanent buffs are already applied at battle start
          if (reason === 'interval' && ef.permanent) continue;
          addStatMod(tgt, {
            stat: ef.stat,
            scaling: ef.scaling || 'flat',
            value: finite(ef.value, 0),
            permanent: Boolean(ef.permanent),
            expiresAt: ef.duration_s ? state.time_s + finite(ef.duration_s, 0) : Infinity,
            undispellable: Boolean(ef.undispellable),
            source: art.id
          });
        } else if (ef.kind === 'cc_immunity') {
          tgt.ccImmunityUntil = Math.max(tgt.ccImmunityUntil, state.time_s + finite(ef.duration_s, 0));
        } else if (ef.kind === 'cc') {
          applyCc(state, null, tgt, ef.cc_type, finite(ef.duration_s, 0));
        } else if (ef.kind === 'shield') {
          var shAmt = tgt.hpMax * finite(ef.value, 0) * state.overtimeHealShieldMult;
          addShield(tgt, shAmt, ef.duration_s ? state.time_s + finite(ef.duration_s, 6) : Infinity, art.id);
        }
      }
    }

    if (art.id === 'ironwall' && reason === 'battle_start') {
      state.ironwallState[side] = { holderId: targets[0].unitId, transferred: false };
    }

    addEvent(state, 'artifact', side, art.id, (art.name || art.id) + ' triggered (' + reason + ')');
  }

  /* ---------------- Start-of-battle hooks ---------------- */

  function runStartOfBattleHooks(state, mixTargeting) {
    // 1. Artifact battle-start hooks
    var sides = ['attack', 'defense'];
    for (var s = 0; s < sides.length; s++) {
      var side = sides[s];
      var art = state.teamArtifacts[side];
      if (!art) continue;
      if (art.trigger === 'on_battle_start' || art.trigger === 'on_battle_start_and_interval') {
        triggerArtifact(state, side, 'battle_start');
      }
    }

    // 2. Hero signature SOB overrides (deterministic order)
    var units = state.units.slice().sort(unitSortDeterministic);
    var reinierSwapped = Object.create(null);
    for (var i = 0; i < units.length; i++) {
      var u = units[i];
      if (!u.alive || u.isSummon) continue;
      var enemySide = getEnemySide(u.side);
      var enemies = getAliveUnits(state, enemySide, false);

      if (u.slug === 'dunlingr') {
        var mode = (u.mode || 'spellbind').toLowerCase();
        if (mode === 'curelock') {
          state.auras[u.side].curelockSourceId = u.unitId;
          addEvent(state, 'start_of_battle', u.side, u.slug, 'Bell of Order: Curelock active (blocks healing others)');
        } else {
          state.auras[u.side].spellbindSourceId = u.unitId;
          addEvent(state, 'start_of_battle', u.side, u.slug, 'Bell of Order: Spellbind active (suppresses enemy ultimates)');
        }
      } else if (u.slug === 'reinier') {
        // Mirrored tile swap with enemy on mirrored coordinates (-q, -r) if present
        if (reinierSwapped[u.unitId]) {
          continue;
        }
        var mirrorKey = tileKeyOf(-u.q, -u.r);
        var mirrored = null;
        for (var e = 0; e < enemies.length; e++) {
          if (enemies[e].tileKey === mirrorKey) {
            mirrored = enemies[e];
            break;
          }
        }
        if (mirrored && !reinierSwapped[mirrored.unitId]) {
          reinierSwapped[u.unitId] = true;
          reinierSwapped[mirrored.unitId] = true;
          var tmpKey = u.tileKey, tmpQ = u.q, tmpR = u.r;
          u.tileKey = mirrored.tileKey; u.q = mirrored.q; u.r = mirrored.r;
          mirrored.tileKey = tmpKey; mirrored.q = tmpQ; mirrored.r = tmpR;
          addStatMod(mirrored, { stat: 'DmgD', scaling: 'flat', value: -15, permanent: true, source: 'reinier' });
          addEvent(state, 'start_of_battle', u.side, u.slug, 'Reinier swapped with ' + mirrored.displayName);
        } else {
          addEvent(state, 'start_of_battle', u.side, u.slug, 'Reinier armed dimensional link');
        }
      } else if (u.slug === 'vala' && enemies.length > 0) {
        var farthest = enemies.slice().sort(function (a, b) {
          var da = getDistance(state.mapCache, u.tileKey, u.q, u.r, a.tileKey, a.q, a.r);
          var db = getDistance(state.mapCache, u.tileKey, u.q, u.r, b.tileKey, b.q, b.r);
          if (db !== da) return db - da;
          return unitSortDeterministic(a, b);
        })[0];
        u.markedTargetId = farthest.unitId;
        addStatMod(u, { stat: 'CRIT', scaling: 'flat', value: 15, permanent: false, expiresAt: 15, source: 'vala_mark' });
        addEvent(state, 'start_of_battle', u.side, u.slug, 'Vala marked ' + farthest.displayName);
      } else if (u.slug === 'silvina' && enemies.length > 0) {
        var target = sortByRearmost(enemies, enemySide)[0];
        u.markedTargetId = target.unitId;
        var adj = findFreeAdjacentTile(state, target.q, target.r);
        u.tileKey = adj.key; u.q = adj.q; u.r = adj.r;
        applyDamage(state, u, target, getEffectiveStats(u).atk * 1.4, u.damageType, {});
        applyCc(state, u, target, 'stun', 1.25);
        addEvent(state, 'start_of_battle', u.side, u.slug, 'Silvina ambushed ' + target.displayName);
      } else if (u.slug === 'phraesto') {
        spawnSummon(state, u, 'Phraesto Illusion', 0.8, 0.7, Infinity);
        addEvent(state, 'start_of_battle', u.side, u.slug, 'Phraesto summoned Illusion clone');
      } else if (u.slug === 'lily-may') {
        state.auras[u.side].lilyMayInterrupts.push(u.unitId);
        addEvent(state, 'start_of_battle', u.side, u.slug, 'Lily May readied opening ult interrupt');
      } else if (mixTargeting && mixTargeting.bySlug && mixTargeting.bySlug[u.slug] && mixTargeting.bySlug[u.slug].start_of_battle) {
        var entries = mixTargeting.bySlug[u.slug].start_of_battle;
        if (entries.length > 0) {
          addEvent(state, 'start_of_battle', u.side, u.slug, entries[0].skill_name + ' (' + entries[0].effect_badge + ')');
        }
      }
    }
  }

  /* ---------------- Targeting, movement, and skill execution ---------------- */

  function selectTarget(state, unit) {
    var enemySide = getEnemySide(unit.side);
    var enemies = getAliveUnits(state, enemySide, true);
    if (enemies.length === 0) return null;

    if (unit.tauntSourceId) {
      var taunter = state.unitById[unit.tauntSourceId];
      var stillTaunted = false;
      for (var ti = 0; ti < unit.ccEffects.length; ti++) {
        if (unit.ccEffects[ti].type === 'taunt' && unit.ccEffects[ti].sourceId === unit.tauntSourceId) {
          stillTaunted = true;
          break;
        }
      }
      if (taunter && taunter.alive && stillTaunted) return taunter;
      unit.tauntSourceId = null;
    }

    if (unit.markedTargetId) {
      var marked = state.unitById[unit.markedTargetId];
      if (marked && marked.alive) return marked;
      unit.markedTargetId = null;
    }

    var best = null;
    var bestDist = Infinity;
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      var d = getDistance(state.mapCache, unit.tileKey, unit.q, unit.r, e.tileKey, e.q, e.r);
      if (d < bestDist || (d === bestDist && best && unitSortDeterministic(e, best) < 0)) {
        bestDist = d;
        best = e;
      }
    }
    return best;
  }

  function stepTowardTarget(state, unit, target, tickS) {
    if (!target || hasCc(unit, CC_NO_MOVE_TYPES)) return;
    unit.moveProgress += Math.max(0, unit.walkSpeed) * tickS;
    if (unit.moveProgress < 1) return;

    var ns = getNextStep(state.mapCache, unit.tileKey, target.tileKey);
    if (!ns || ns === unit.tileKey) {
      // Unreachable or already adjacent; cap moveProgress to avoid unbounded accumulation
      unit.moveProgress = 0;
      return;
    }

    var parsed = parseTileKey(ns);
    if (!parsed) {
      unit.moveProgress = 0;
      return;
    }

    unit.tileKey = ns;
    unit.q = parsed.q;
    unit.r = parsed.r;
    unit.moveProgress -= 1;
  }

  function executeSkill(state, unit, skill, target, isUlt) {
    var enemySide = getEnemySide(unit.side);
    var atkEff = getEffectiveStats(unit);
    var tgtType = skill.target || 'enemy';
    var area = skill.area || 'single';
    var targets = [];

    if (tgtType === 'self') {
      targets = [unit];
    } else if (tgtType === 'ally') {
      var allies = getAliveUnits(state, unit.side, true);
      if (area === 'aoe' || area === 'global') {
        targets = allies.slice(0, skill.target_count || allies.length);
      } else {
        targets = sortByWeakest(allies).slice(0, skill.target_count || 1);
      }
    } else {
      var enemies = getAliveUnits(state, enemySide, true);
      if (area === 'aoe' || area === 'global') {
        targets = enemies.slice(0, skill.target_count || enemies.length);
      } else if (area === 'line' || area === 'cone') {
        targets = enemies.sort(function (a, b) {
          var da = getDistance(state.mapCache, unit.tileKey, unit.q, unit.r, a.tileKey, a.q, a.r);
          var db = getDistance(state.mapCache, unit.tileKey, unit.q, unit.r, b.tileKey, b.q, b.r);
          if (da !== db) return da - db;
          return unitSortDeterministic(a, b);
        }).slice(0, skill.target_count || 2);
      } else {
        targets = target ? [target] : enemies.slice(0, 1);
      }
    }

    if (skill.is_summon && !unit.isSummon) {
      spawnSummon(state, unit, skill.name + ' Summon', 0.45, 0.4, 15);
    }

    for (var i = 0; i < targets.length; i++) {
      var t = targets[i];
      if (!t.alive) continue;

      if (skill.damage_mult > 0 && tgtType === 'enemy') {
        var dmgType = (skill.damage_type && skill.damage_type !== 'none') ? skill.damage_type : unit.damageType;
        applyDamage(state, unit, t, atkEff.atk * skill.damage_mult, dmgType, {});
      }

      if (skill.heal_mult > 0 && (tgtType === 'ally' || tgtType === 'self')) {
        applyHeal(state, unit, t, atkEff.atk * skill.heal_mult, isUlt ? 'ult' : 'skill');
      }

      if (skill.shield_mult > 0 && (tgtType === 'ally' || tgtType === 'self')) {
        addShield(t, atkEff.atk * skill.shield_mult * state.overtimeHealShieldMult, state.time_s + 8, skill.name);
      }

      if (skill.cc_type && skill.cc_duration_s > 0 && tgtType === 'enemy' && t.alive) {
        applyCc(state, unit, t, skill.cc_type, skill.cc_duration_s);
      }
    }
  }

  function tryLilyMayInterrupt(state, caster) {
    var enemySide = getEnemySide(caster.side);
    var queue = state.auras[enemySide].lilyMayInterrupts;
    for (var i = 0; i < queue.length; ) {
      var lmId = queue[i];
      var lm = state.unitById[lmId];
      if (!lm || !lm.alive) {
        queue.splice(i, 1);
        continue;
      }
      if (hasCc(lm, CC_HARD_TYPES)) {
        i += 1;
        continue;
      }
      queue.splice(i, 1);
      caster.energy = Math.floor(caster.energy * 0.5);
      applyDamage(state, lm, caster, getEffectiveStats(lm).atk * 1.6, lm.damageType, {});
      addEvent(state, 'interrupt', lm.side, lm.slug, 'Lily May interrupted ' + caster.displayName + ' ultimate');
      return true;
    }
    return false;
  }

  /* ---------------- Main simulation entry point ---------------- */

  function buildUnit(rawHero, idx, side, heroDef, ascKey, exKey, factionBonus, artifactDef, mapCache, bundle) {
    var parsed = null;
    var key = rawHero.tileKey;
    if (key) {
      parsed = parseTileKey(key);
    }
    if (!parsed && Number.isFinite(rawHero.q) && Number.isFinite(rawHero.r)) {
      parsed = { q: rawHero.q, r: rawHero.r };
      key = tileKeyOf(rawHero.q, rawHero.r);
    }
    if (!parsed) {
      var defaultQ = idx - 2;
      var defaultR = side === 'attack' ? 2 : -2;
      parsed = { q: defaultQ, r: defaultR };
      key = tileKeyOf(defaultQ, defaultR);
    }

    var stats = computeUnitStats(heroDef, ascKey, exKey, factionBonus, artifactDef, bundle);
    var basicSkill = null;
    var ultSkill = null;
    var activeSkills = [];

    var skills = Array.isArray(heroDef.skills) ? heroDef.skills : [];
    for (var s = 0; s < skills.length; s++) {
      var sk = skills[s];
      if (!sk) continue;
      if (sk.type === 'basic') {
        basicSkill = sk;
      } else if (sk.type === 'ultimate') {
        ultSkill = sk;
      } else if (sk.type === 'active') {
        activeSkills.push({
          slot: sk.slot,
          name: sk.name,
          type: sk.type,
          cooldown_s: finite(sk.cooldown_s, 8),
          cdRemaining: finite(sk.initial_cooldown_s, 2),
          energy_gain: finite(sk.energy_gain, 0),
          range: finite(sk.range, heroDef.attack_range),
          target: sk.target || 'enemy',
          area: sk.area || 'single',
          target_count: sk.target_count || 1,
          damage_mult: finite(sk.damage_mult, 0),
          damage_type: sk.damage_type || heroDef.damage_type,
          heal_mult: finite(sk.heal_mult, 0),
          shield_mult: finite(sk.shield_mult, 0),
          cc_type: sk.cc_type || null,
          cc_duration_s: finite(sk.cc_duration_s, 0),
          is_summon: Boolean(sk.is_summon)
        });
      }
    }

    var defaultMode = null;
    if (Array.isArray(heroDef.modes) && heroDef.modes.length > 0) {
      for (var m = 0; m < heroDef.modes.length; m++) {
        if (heroDef.modes[m].default) {
          defaultMode = heroDef.modes[m].id;
          break;
        }
      }
      if (!defaultMode) defaultMode = heroDef.modes[0].id;
    }

    var maxEnergy = Math.max(1, finite(heroDef.max_energy, 1000));
    var initEnergy = clamp(finite(rawHero.initialEnergy, finite(heroDef.initial_energy, 0)), 0, maxEnergy);
    var ultCost = ultSkill ? clamp(finite(ultSkill.energy_cost, maxEnergy), 0, maxEnergy) : maxEnergy;

    var unit = {
      unitId: side + '-' + String(idx),
      slug: rawHero.slug,
      displayName: heroDef.display_name || rawHero.slug,
      side: side,
      faction: normalizeFaction(heroDef.faction),
      isSummon: false,
      ownerId: null,
      tileKey: key,
      startTileKey: key,
      q: parsed.q,
      r: parsed.r,
      hp: stats.hp,
      hpMax: stats.hp,
      alive: true,
      deathTimeS: null,
      energy: initEnergy,
      maxEnergy: maxEnergy,
      ultCost: ultCost,
      energyFromHitThisTick: 0,
      walkSpeed: Math.max(0.5, finite(heroDef.walk_speed, 3)),
      attackRange: Math.max(1, finite(heroDef.attack_range, heroDef.is_melee ? 1 : 4)),
      isMelee: Boolean(heroDef.is_melee),
      damageType: heroDef.damage_type || 'physical',
      mode: rawHero.mode || defaultMode,
      moveProgress: 0,
      basicCdRemaining: 0,
      ultCdRemaining: ultSkill ? Math.max(0, finite(ultSkill.initial_cooldown_s, 0)) : 0,
      baseStats: stats,
      effStats: null,
      statsDirty: true,
      statMods: [],
      shields: [],
      ccEffects: [],
      dots: [],
      hots: [],
      ccImmunityUntil: 0,
      invulnUntil: 0,
      cheatDeathUsed: false,
      markedTargetId: null,
      tauntSourceId: null,
      basicSkill: basicSkill || { damage_mult: 1.0, damage_type: heroDef.damage_type || 'physical', energy_gain: 0 },
      ultSkill: ultSkill,
      activeSkills: activeSkills,
      damageDealt: 0,
      healingDone: 0,
      damageTaken: 0,
      ultsCast: 0,
      expiresAt: Infinity
    };

    // Apply Special Arena / Supreme Arena tile buffs
    var tile = mapCache && mapCache.tileMap ? mapCache.tileMap[key] : null;
    if (tile && tile.special && Array.isArray(tile.special.effects)) {
      for (var te = 0; te < tile.special.effects.length; te++) {
        var eff = tile.special.effects[te];
        if (!eff) continue;
        if (eff.stat === 'energy') {
          unit.energy = clamp(unit.energy + finite(eff.value, 0), 0, unit.maxEnergy);
        } else if (eff.stat === 'atk' && eff.unit === 'percent') {
          addStatMod(unit, { stat: 'ATK', scaling: 'percent', value: finite(eff.value, 0) / 100, permanent: true, undispellable: true, source: 'tile' });
        } else if (eff.stat === 'haste') {
          addStatMod(unit, { stat: 'HAST', scaling: 'flat', value: finite(eff.value, 0), permanent: true, undispellable: true, source: 'tile' });
        } else if (eff.stat === 'def' && eff.unit === 'percent') {
          addStatMod(unit, { stat: 'ARM', scaling: 'percent', value: finite(eff.value, 0) / 100, permanent: true, undispellable: true, source: 'tile' });
        } else if (eff.stat === 'mdef' && eff.unit === 'percent') {
          addStatMod(unit, { stat: 'MR', scaling: 'percent', value: finite(eff.value, 0) / 100, permanent: true, undispellable: true, source: 'tile' });
        } else if (eff.stat === 'shield_max_hp' && eff.unit === 'percent') {
          addShield(unit, unit.hpMax * (finite(eff.value, 0) / 100), Infinity, 'tile_sanctuary');
        }
      }
    }

    return unit;
  }

  function summarizeSide(state, side, factionBonus) {
    var heroes = [];
    var totalDmg = 0;
    var totalHeal = 0;
    var aliveCount = 0;
    for (var i = 0; i < state.units.length; i++) {
      var u = state.units[i];
      if (u.side !== side || u.isSummon) continue;
      if (u.alive) aliveCount += 1;
      totalDmg += u.damageDealt;
      totalHeal += u.healingDone;
      heroes.push({
        unitId: u.unitId,
        slug: u.slug,
        tileKey: u.startTileKey,
        alive: u.alive,
        hp_remaining: roundTo(Math.max(0, u.hp), 0),
        hp_max: roundTo(Math.max(1, u.hpMax), 0),
        damage_dealt: roundTo(Math.max(0, u.damageDealt), 0),
        healing_done: roundTo(Math.max(0, u.healingDone), 0),
        damage_taken: roundTo(Math.max(0, u.damageTaken), 0),
        ults_cast: u.ultsCast,
        death_time_s: u.deathTimeS
      });
    }
    return {
      alive_count: aliveCount,
      total_damage: roundTo(totalDmg, 0),
      total_healing: roundTo(totalHeal + (state.artifactHealing[side] || 0), 0),
      faction_bonus: factionBonus ? factionBonus.id : 'none',
      artifact: state.teamArtifacts[side] ? state.teamArtifacts[side].id : null,
      heroes: heroes
    };
  }

  function simulate(input) {
    var cfg = input || {};
    var bundle = cfg.bundle;
    if (!bundle || !bundle.heroes) {
      throw new Error('combatSim.simulate requires a valid combat-sim.json bundle');
    }

    var opts = Object.assign({}, DEFAULT_OPTIONS, cfg.options || {});
    var tickS = Math.max(0.05, finite(opts.tickS, 0.25));
    var maxDurationS = Math.max(0, finite(opts.maxDurationS, 90));
    var maxTicks = Math.ceil(maxDurationS / tickS);

    var mapCache = getMapCache(cfg.mapPreset || null);
    var mechanics = bundle.mechanics || {};
    var energyCfg = mechanics.energy || {};
    var damageCfg = mechanics.damage || {};
    var supportCfg = mechanics.support_and_sustain || {};
    var overtimeCfg = supportCfg.pvp_overtime_dampening || {};
    var hasteCfg = mechanics.haste_and_atk_spd || {};
    var basicIntervalBase = finite(hasteCfg.default_base_attack_interval_s, 1.25);
    var minBasicInterval = finite(hasteCfg.min_attack_interval_s, 0.25);
    var basicEnergyGain = finite(energyCfg.basic_attack_gain && energyCfg.basic_attack_gain.base_energy, 80);

    var attackInput = cfg.attack || { heroes: [] };
    var defenseInput = cfg.defense || { heroes: [] };

    var baselineAsc = (bundle.baseline && bundle.baseline.ascension_tier) || 'supreme_plus';
    var baselineEx = (bundle.baseline && bundle.baseline.ex_tier) || '10';

    var atkArt = findArtifactDef(attackInput.artifact, bundle);
    var defArt = findArtifactDef(defenseInput.artifact, bundle);

    var atkRaw = Array.isArray(attackInput.heroes) ? attackInput.heroes : [];
    var defRaw = Array.isArray(defenseInput.heroes) ? defenseInput.heroes : [];

    var atkDefs = [];
    for (var ai = 0; ai < atkRaw.length; ai++) {
      if (atkRaw[ai] && bundle.heroes[atkRaw[ai].slug]) atkDefs.push(bundle.heroes[atkRaw[ai].slug]);
    }
    var defDefs = [];
    for (var di = 0; di < defRaw.length; di++) {
      if (defRaw[di] && bundle.heroes[defRaw[di].slug]) defDefs.push(bundle.heroes[defRaw[di].slug]);
    }

    var atkFaction = opts.enableFactionBonus ? computeFactionBonus(atkDefs, bundle) : { id: 'none', atk_bonus_pct: 0, hp_bonus_pct: 0 };
    var defFaction = opts.enableFactionBonus ? computeFactionBonus(defDefs, bundle) : { id: 'none', atk_bonus_pct: 0, hp_bonus_pct: 0 };

    var state = {
      time_s: 0,
      mapCache: mapCache,
      energyCfg: energyCfg,
      damageCfg: damageCfg,
      seasonalModifiers: cfg.seasonalModifiers || null,
      teamArtifacts: { attack: atkArt, defense: defArt },
      artifactHealing: { attack: 0, defense: 0 },
      artifactNextTick: { attack: Infinity, defense: Infinity },
      starshardUltCounter: { attack: 0, defense: 0 },
      ironwallState: { attack: null, defense: null },
      auras: {
        attack: { spellbindSourceId: null, curelockSourceId: null, lilyMayInterrupts: [] },
        defense: { spellbindSourceId: null, curelockSourceId: null, lilyMayInterrupts: [] }
      },
      units: [],
      unitById: Object.create(null),
      nextSummonIdx: 0,
      events: [],
      overtimeHealShieldMult: 1,
      overtimeDmgMult: 1
    };

    // Build attack units
    for (var a = 0; a < atkRaw.length; a++) {
      var rh = atkRaw[a];
      var hd = rh && bundle.heroes[rh.slug];
      if (!hd) continue;
      var asc = pickDefined(rh.ascension, rh.ascension_tier, attackInput.ascension, attackInput.ascension_tier, baselineAsc);
      var ex = pickDefined(rh.exTier, rh.ex_tier, attackInput.exTier, attackInput.ex_tier, baselineEx);
      var u = buildUnit(rh, a, 'attack', hd, asc, String(ex), atkFaction, atkArt, mapCache, bundle);
      state.units.push(u);
      state.unitById[u.unitId] = u;
    }

    // Build defense units
    for (var d = 0; d < defRaw.length; d++) {
      var dh = defRaw[d];
      var dhd = dh && bundle.heroes[dh.slug];
      if (!dhd) continue;
      var dasc = pickDefined(dh.ascension, dh.ascension_tier, defenseInput.ascension, defenseInput.ascension_tier, baselineAsc);
      var dex = pickDefined(dh.exTier, dh.ex_tier, defenseInput.exTier, defenseInput.ex_tier, baselineEx);
      var du = buildUnit(dh, d, 'defense', dhd, dasc, String(dex), defFaction, defArt, mapCache, bundle);
      state.units.push(du);
      state.unitById[du.unitId] = du;
    }

    // Handle empty side immediately
    var atkInitAlive = getAliveUnits(state, 'attack', false).length;
    var defInitAlive = getAliveUnits(state, 'defense', false).length;
    if (atkInitAlive === 0 || defInitAlive === 0) {
      var emptyWinner = atkInitAlive === 0 && defInitAlive === 0 ? opts.timeoutWinner : (defInitAlive === 0 ? 'attack' : 'defense');
      return {
        valid: false,
        emptySide: true,
        winner: emptyWinner,
        reason: 'elimination',
        duration_s: 0,
        sides: {
          attack: summarizeSide(state, 'attack', atkFaction),
          defense: summarizeSide(state, 'defense', defFaction)
        },
        events: state.events
      };
    }

    // Schedule interval artifacts
    var sides = ['attack', 'defense'];
    for (var si = 0; si < sides.length; si++) {
      var sKey = sides[si];
      var art = state.teamArtifacts[sKey];
      if (!art) continue;
      if (art.trigger === 'interval') {
        state.artifactNextTick[sKey] = finite(art.initial_delay_s, 0);
      } else if (art.trigger === 'on_battle_start_and_interval') {
        state.artifactNextTick[sKey] = finite(art.cooldown_s, 12);
      }
    }

    // Optional Phase 2 seasonal init hooks
    if (state.seasonalModifiers) {
      if (typeof state.seasonalModifiers.onInit === 'function') {
        state.seasonalModifiers.onInit(state, cfg);
      }
      if (typeof state.seasonalModifiers.onUnitInit === 'function') {
        for (var ui = 0; ui < state.units.length; ui++) {
          state.seasonalModifiers.onUnitInit(state.units[ui], state, cfg);
        }
      }
    }

    runStartOfBattleHooks(state, cfg.mixTargeting || null);

    var winner = null;
    var reason = 'timeout';

    // Main deterministic combat loop
    for (var tick = 1; tick <= maxTicks; tick++) {
      state.time_s = tick * tickS;

      // Overtime dampening (>= 45s)
      if (opts.enableOvertime && overtimeCfg.enabled !== false && state.time_s >= finite(overtimeCfg.start_time_s, 45)) {
        var stepInterval = Math.max(1, finite(overtimeCfg.step_interval_s, 10));
        var steps = Math.floor((state.time_s - finite(overtimeCfg.start_time_s, 45)) / stepInterval) + 1;
        state.overtimeHealShieldMult = Math.max(
          finite(overtimeCfg.min_heal_shield_mult, 0.25),
          Math.pow(finite(overtimeCfg.heal_shield_mult_per_step, 0.85), steps)
        );
        state.overtimeDmgMult = Math.min(
          finite(overtimeCfg.max_dmg_dealt_mult, 1.6),
          1 + finite(overtimeCfg.dmg_dealt_bonus_per_step, 0.1) * steps
        );
      }

      // Expire timed mods, shields, CC, summons, and reset per-tick energy cap
      for (var i = 0; i < state.units.length; i++) {
        var unit = state.units[i];
        if (!unit.alive) continue;

        if (state.time_s >= unit.expiresAt) {
          unit.alive = false;
          unit.hp = 0;
          unit.deathTimeS = roundTo(state.time_s, 2);
          continue;
        }

        unit.energyFromHitThisTick = 0;

        var modChanged = false;
        if (unit.statMods.length > 0) {
          var nextMods = [];
          for (var mi = 0; mi < unit.statMods.length; mi++) {
            if (unit.statMods[mi].expiresAt > state.time_s) {
              nextMods.push(unit.statMods[mi]);
            } else {
              modChanged = true;
            }
          }
          if (modChanged) {
            unit.statMods = nextMods;
            unit.statsDirty = true;
          }
        }

        if (unit.shields.length > 0) {
          unit.shields = unit.shields.filter(function (sh) {
            return sh.expiresAt > state.time_s && sh.amount > 0.01;
          });
        }

        if (unit.ccEffects.length > 0) {
          unit.ccEffects = unit.ccEffects.filter(function (cc) {
            return cc.expiresAt > state.time_s;
          });
        }
      }

      if (state.seasonalModifiers && typeof state.seasonalModifiers.onTick === 'function') {
        state.seasonalModifiers.onTick(state.time_s, state, cfg);
      }

      // Trigger interval artifacts
      for (var asi = 0; asi < sides.length; asi++) {
        var aSide = sides[asi];
        var aDef = state.teamArtifacts[aSide];
        if (!aDef) continue;
        if (state.time_s + 1e-9 >= state.artifactNextTick[aSide]) {
          triggerArtifact(state, aSide, 'interval');
          var cd = finite(aDef.cooldown_s, 0);
          state.artifactNextTick[aSide] = cd > 0 ? (state.time_s + cd) : Infinity;
        }
      }

      // Deterministic action order: attack then defense, sorted by tileKey then unitId
      var activeUnits = state.units.filter(function (u) { return u.alive; }).sort(unitSortDeterministic);

      for (var k = 0; k < activeUnits.length; k++) {
        var actor = activeUnits[k];
        if (!actor.alive) continue;

        var eff = getEffectiveStats(actor);
        var hasteCdMult = clamp(1 + eff.haste / 100, 0.25, 4.0);

        // Cooldowns tick regardless of CC
        actor.basicCdRemaining = Math.max(0, actor.basicCdRemaining - tickS);
        actor.ultCdRemaining = Math.max(0, actor.ultCdRemaining - tickS * hasteCdMult);
        for (var skIdx = 0; skIdx < actor.activeSkills.length; skIdx++) {
          actor.activeSkills[skIdx].cdRemaining = Math.max(0, actor.activeSkills[skIdx].cdRemaining - tickS * hasteCdMult);
        }

        if (hasCc(actor, CC_HARD_TYPES)) continue;

        var target = selectTarget(state, actor);
        if (!target) continue;

        var dist = getDistance(state.mapCache, actor.tileKey, actor.q, actor.r, target.tileKey, target.q, target.r);
        var effRange = actor.attackRange >= 20 ? 999 : actor.attackRange;

        if (dist > effRange) {
          stepTowardTarget(state, actor, target, tickS);
          dist = getDistance(state.mapCache, actor.tileKey, actor.q, actor.r, target.tileKey, target.q, target.r);
        }

        // Ultimate
        if (
          actor.ultSkill &&
          actor.ultCdRemaining <= 0 &&
          actor.energy >= actor.ultCost &&
          !hasCc(actor, CC_SILENCE_TYPES) &&
          !isSpellboundForUnit(state, actor)
        ) {
          if (tryLilyMayInterrupt(state, actor)) {
            continue;
          }
          actor.energy = clamp(actor.energy - actor.ultCost, 0, actor.maxEnergy);
          var ultCd = finite(actor.ultSkill.cooldown_s, 0);
          if (ultCd > 0) {
            actor.ultCdRemaining = ultCd;
          } else if (actor.ultCost === 0) {
            actor.ultCdRemaining = 6.0;
          }
          actor.ultsCast += 1;
          addEvent(state, 'ultimate', actor.side, actor.slug, actor.displayName + ' cast ' + (actor.ultSkill.name || 'Ultimate'));
          executeSkill(state, actor, actor.ultSkill, target, true);

          // Starshard triggers every 3rd non-summon ally ultimate
          var teamArt = state.teamArtifacts[actor.side];
          if (teamArt && teamArt.id === 'starshard' && !actor.isSummon) {
            state.starshardUltCounter[actor.side] += 1;
            var need = finite(teamArt.trigger_params && teamArt.trigger_params.ult_count, 3);
            if (state.starshardUltCounter[actor.side] >= need) {
              state.starshardUltCounter[actor.side] = 0;
              triggerArtifact(state, actor.side, 'on_ally_ult');
            }
          }
          continue;
        }

        // Active cooldown skills
        var castActive = false;
        for (var ai2 = 0; ai2 < actor.activeSkills.length; ai2++) {
          var ask = actor.activeSkills[ai2];
          if (ask.cdRemaining > 0) continue;
          var askRange = ask.range >= 20 ? 999 : Math.max(effRange, ask.range);
          if (ask.target === 'enemy' && dist > askRange) continue;
          ask.cdRemaining = Math.max(0.5, ask.cooldown_s);
          if (ask.energy_gain > 0) grantEnergy(actor, ask.energy_gain, actor.maxEnergy);
          executeSkill(state, actor, ask, target, false);
          castActive = true;
          break;
        }
        if (castActive) continue;

        // Basic attack
        if (actor.basicCdRemaining <= 0 && dist <= effRange) {
          var atkSpeedMult = clamp(1 + (eff.haste + eff.atk_spd) / 100, 0.25, 4.0);
          actor.basicCdRemaining = Math.max(minBasicInterval, basicIntervalBase / atkSpeedMult);
          var bMult = finite(actor.basicSkill.damage_mult, 1.0);
          var bType = (actor.basicSkill.damage_type && actor.basicSkill.damage_type !== 'none') ? actor.basicSkill.damage_type : actor.damageType;
          applyDamage(state, actor, target, eff.atk * bMult, bType, {});
          if (!actor.isSummon) {
            var bEnergy = (actor.basicSkill && typeof actor.basicSkill.energy_gain === 'number' && Number.isFinite(actor.basicSkill.energy_gain) && actor.basicSkill.energy_gain > 0)
              ? actor.basicSkill.energy_gain
              : basicEnergyGain;
            grantEnergy(actor, bEnergy, actor.maxEnergy);
          }
        }
      }

      // Check elimination victory (non-summon heroes)
      var atkAlive = getAliveUnits(state, 'attack', false).length;
      var defAlive = getAliveUnits(state, 'defense', false).length;
      if (defAlive === 0) {
        winner = 'attack';
        reason = 'elimination';
        break;
      }
      if (atkAlive === 0) {
        winner = 'defense';
        reason = 'elimination';
        break;
      }
    }

    if (!winner) {
      winner = opts.timeoutWinner === 'attack' ? 'attack' : 'defense';
      reason = 'timeout';
    }

    var result = {
      winner: winner,
      reason: reason,
      duration_s: roundTo(state.time_s, 2),
      sides: {
        attack: summarizeSide(state, 'attack', atkFaction),
        defense: summarizeSide(state, 'defense', defFaction)
      },
      events: state.events
    };

    if (state.seasonalModifiers && typeof state.seasonalModifiers.onEnd === 'function') {
      state.seasonalModifiers.onEnd(result, state, cfg);
    }

    return result;
  }

  var api = {
    VERSION: VERSION,
    simulate: simulate,
    computeFactionBonus: computeFactionBonus,
    computeUnitStats: computeUnitStats,
    getMapCache: getMapCache,
    clearMapCache: clearMapCache,
    hexDistance: hexDistance,
    tileKeyOf: tileKeyOf,
    parseTileKey: parseTileKey
  };

  if (typeof window !== 'undefined') {
    window.AFKJ = window.AFKJ || {};
    window.AFKJ.combatSim = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : this);
