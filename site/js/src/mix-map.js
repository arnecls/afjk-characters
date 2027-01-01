/* Pure state, axial hex geometry, remapping, and faction-bonus helpers for PVP Mix mode.
 * Zero DOM dependencies so Node can unit-test directly via require().
 */
(function (root) {
  "use strict";

  const MIX_MAX_PER_SIDE = 5;
  const DEFAULT_MAP_ID = "arena-1";
  const DEFAULT_PLAYER_SIDE = "attack";
  const DEFAULT_ARTIFACT_ID = "awakening";
  const DEFAULT_ASCENSION = "supreme_plus";
  const DEFAULT_EX = "10";
  const SETUP_FORMAT = "afkj-pvp-setup:v2";
  const LEGACY_SETUP_FORMAT = "afkj-pvp-setup:v1";
  const DEFAULT_EQUIPMENT_LEVEL = 900;
  const SEASONAL_ARTIFACT_IDS = [
    "candleflame", "tidesurge", "soulshock", "meteorfall", "healwind", "thundermight",
    "bladesummon", "soulbound", "bladestorm", "hurricane", "synergy", "coreforge",
  ];
  const SUPPLEMENTAL_KINDS = {
    phraesto: ["illusion"],
    twins: ["lailah"],
    zanie: ["laser-turret-1", "laser-turret-2"],
  };
  const VALID_ARTIFACT_IDS = [
    "awakening",
    "starshard",
    "enlightening",
    "blazing",
    "confining",
    "ironwall",
  ];
  const SIDES = ["attack", "defense"];
  const CELESTIAL_HYPOGEAN_KEY = "celestialhypogean";

  function normalizeArenaMode(mode) {
    return mode === "seasonal" ? "seasonal" : "classic";
  }

  function clampEquipmentLevel(value) {
    if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) {
      return DEFAULT_EQUIPMENT_LEVEL;
    }
    const level = Number(value);
    return Number.isFinite(level) ? Math.max(0, Math.min(1200, Math.round(level))) : DEFAULT_EQUIPMENT_LEVEL;
  }

  const EQUIPMENT_SNAP_POINTS = [600, 900];
  const EQUIPMENT_SNAP_THRESHOLD = 30;

  function snapEquipmentLevel(value, threshold = EQUIPMENT_SNAP_THRESHOLD) {
    const level = clampEquipmentLevel(value);
    let best = level;
    let bestDist = Infinity;
    for (const point of EQUIPMENT_SNAP_POINTS) {
      const dist = Math.abs(level - point);
      if (dist <= threshold && dist < bestDist) {
        best = point;
        bestDist = dist;
      }
    }
    return best;
  }

  // Keep in sync with sim-service `seasonal_tiers`: linear between phase ends.
  // 0→(1,1), 600→(20,60), 900→(25,90), 1200→(30,120).
  function seasonalTiers(level) {
    const points = [
      [0, 1, 1],
      [600, 20, 60],
      [900, 25, 90],
      [1200, 30, 120],
    ];
    const clamped = clampEquipmentLevel(level);
    for (let i = 0; i < points.length - 1; i++) {
      const [l0, a0, p0] = points[i];
      const [l1, a1, p1] = points[i + 1];
      if (clamped <= l1) {
        const t = (clamped - l0) / (l1 - l0);
        return [
          Math.round(a0 + (a1 - a0) * t),
          Math.round(p0 + (p1 - p0) * t),
        ];
      }
    }
    return [30, 120];
  }

  // Keep in sync with sim-service `charm_quality`: discrete steps per phase.
  function charmQuality(level) {
    const clamped = clampEquipmentLevel(level);
    if (clamped === 0) return "None";
    if (clamped <= 200) return "Rare";
    if (clamped <= 400) return "Elite";
    if (clamped <= 600) return "Elite+";
    if (clamped <= 700) return "Epic";
    if (clamped <= 800) return "Legendary";
    if (clamped <= 900) return "Legendary+";
    if (clamped <= 1050) return "Mythic";
    return "Mythic+";
  }

  function equipmentPhase(value) {
    const level = clampEquipmentLevel(value);
    const [artifact, phantimal] = seasonalTiers(level);
    const label = level <= 600 ? "Phase 1" : level <= 900 ? "Phase 2" : "Phase 3";
    return { label: label, artifact: artifact, phantimal: phantimal, charm: charmQuality(level) };
  }

  function supplementalKinds(slug) {
    const id = slug === "elijah-and-lailah" ? "twins" : slug;
    return Object.hasOwn(SUPPLEMENTAL_KINDS, id) ? SUPPLEMENTAL_KINDS[id] : [];
  }

  function activeArtifactId(sideState, mode) {
    const s = sideState || {};
    return (mode === "seasonal" && s.seasonalArtifactId) ||
      s.starterArtifactId || s.artifactId || DEFAULT_ARTIFACT_ID;
  }

  const ASCENSION_TIERS = [
    { id: "epic", label: "Epic", short: "E" },
    { id: "epic_plus", label: "Epic+", short: "E+" },
    { id: "legendary", label: "Legendary", short: "L" },
    { id: "legendary_plus", label: "Legendary+", short: "L+" },
    { id: "mythic", label: "Mythic", short: "M" },
    { id: "mythic_plus", label: "Mythic+", short: "M+" },
    { id: "supreme", label: "Supreme", short: "S" },
    { id: "supreme_plus", label: "Supreme+", short: "S+" },
    { id: "paragon_1", label: "Paragon 1", short: "P1" },
    { id: "paragon_2", label: "Paragon 2", short: "P2" },
    { id: "paragon_3", label: "Paragon 3", short: "P3" },
    { id: "paragon_4", label: "Paragon 4", short: "P4" },
  ];

  const EX_TIERS = [
    { id: "0", label: "EX 0", short: "+0" },
    { id: "5", label: "+5", short: "+5" },
    { id: "10", label: "+10", short: "+10" },
    { id: "15", label: "+15", short: "+15" },
    { id: "20", label: "+20", short: "+20" },
    { id: "25", label: "+25", short: "+25" },
    { id: "r1", label: "R1", short: "R1" },
    { id: "r2", label: "R2", short: "R2" },
    { id: "r3", label: "R3", short: "R3" },
    { id: "r4", label: "R4", short: "R4" },
  ];

  const FACTION_BONUS_TIERS = [
    { id: "faction_5", pattern: [5], pct: 0.22, label: "+22%" },
    { id: "faction_4", pattern: [4], pct: 0.18, label: "+18%" },
    { id: "faction_3_2", pattern: [3, 2], pct: 0.14, label: "+14%" },
    { id: "faction_3", pattern: [3], pct: 0.1, label: "+10%" },
  ];

  const MAP_CATEGORY_LABELS = {
    arena: "Arena",
    special_arena: "Special Arena",
    supreme_arena: "Supreme Arena",
  };

  function tileKey(q, r) {
    return String(q) + "," + String(r);
  }

  function parseTileKey(key) {
    const parts = String(key).split(",");
    return {
      q: parseInt(parts[0], 10),
      r: parseInt(parts[1], 10),
    };
  }

  function isValidSide(side) {
    return side === "attack" || side === "defense";
  }

  function tileTypeForSide(side) {
    if (side === "attack") return "attacker";
    if (side === "defense") return "defender";
    return null;
  }

  function sideForTileType(tileType) {
    if (tileType === "attacker") return "attack";
    if (tileType === "defender") return "defense";
    return null;
  }

  function oppositeSide(side) {
    return side === "attack" ? "defense" : "attack";
  }

  function axialToPixel(q, r, size) {
    const x = size * Math.sqrt(3) * (q + r / 2);
    const y = size * 1.5 * r;
    return { x: x, y: y };
  }

  function hexCornerPoints(cx, cy, size) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angleRad = ((60 * i - 30) * Math.PI) / 180;
      pts.push({
        x: cx + size * Math.cos(angleRad),
        y: cy + size * Math.sin(angleRad),
      });
    }
    return pts;
  }

  function hexPointsAttr(cx, cy, size) {
    return hexCornerPoints(cx, cy, size)
      .map(function (p) {
        return p.x.toFixed(2) + "," + p.y.toFixed(2);
      })
      .join(" ");
  }

  function axialDistance(q1, r1, q2, r2) {
    const dq = q1 - q2;
    const dr = r1 - r2;
    return (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
  }

  function computeMapLayout(mapDef, size, padding) {
    const hexSize = size || 38;
    const pad = padding != null ? padding : 18;
    const rawTiles = (mapDef && mapDef.tiles) || [];
    if (!rawTiles.length) {
      return {
        tiles: [],
        tileByKey: {},
        bounds: { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 100, height: 100 },
        viewBox: "0 0 100 100",
        size: hexSize,
      };
    }

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    const halfW = (Math.sqrt(3) / 2) * hexSize;
    const tileByKey = {};

    const tiles = rawTiles.map(function (t) {
      const key = tileKey(t.q, t.r);
      const pos = axialToPixel(t.q, t.r, hexSize);
      if (pos.x - halfW < minX) minX = pos.x - halfW;
      if (pos.x + halfW > maxX) maxX = pos.x + halfW;
      if (pos.y - hexSize < minY) minY = pos.y - hexSize;
      if (pos.y + hexSize > maxY) maxY = pos.y + hexSize;
      const entry = Object.assign({}, t, {
        key: key,
        cx: pos.x,
        cy: pos.y,
        points: hexPointsAttr(pos.x, pos.y, hexSize - 1.8),
      });
      tileByKey[key] = entry;
      return entry;
    });

    minX -= pad;
    minY -= pad;
    maxX += pad;
    maxY += pad;
    const width = maxX - minX;
    const height = maxY - minY;

    return {
      tiles: tiles,
      tileByKey: tileByKey,
      bounds: { minX: minX, minY: minY, maxX: maxX, maxY: maxY, width: width, height: height },
      viewBox:
        minX.toFixed(1) +
        " " +
        minY.toFixed(1) +
        " " +
        width.toFixed(1) +
        " " +
        height.toFixed(1),
      size: hexSize,
    };
  }

  function getAscensionTier(id) {
    for (let i = 0; i < ASCENSION_TIERS.length; i++) {
      if (ASCENSION_TIERS[i].id === id) return ASCENSION_TIERS[i];
    }
    return ASCENSION_TIERS.find(function (t) { return t.id === DEFAULT_ASCENSION; }) || ASCENSION_TIERS[0];
  }

  function getExTier(id) {
    const key = String(id != null ? id : DEFAULT_EX);
    for (let i = 0; i < EX_TIERS.length; i++) {
      if (EX_TIERS[i].id === key) return EX_TIERS[i];
    }
    return EX_TIERS.find(function (t) { return t.id === DEFAULT_EX; }) || EX_TIERS[0];
  }

  function getAscensionRank(id) {
    const tier = getAscensionTier(id);
    return ASCENSION_TIERS.indexOf(tier);
  }

  function getExRank(id) {
    const tier = getExTier(id);
    return EX_TIERS.indexOf(tier);
  }

  function ascensionShortLabel(id) {
    return getAscensionTier(id).short;
  }

  function exShortLabel(id) {
    return getExTier(id).short;
  }

  function getHeroModes(targetingData, slug) {
    const entry = targetingData && targetingData.bySlug && targetingData.bySlug[slug];
    return entry && Array.isArray(entry.modes) ? entry.modes : [];
  }

  function hasModes(heroModes) {
    return Array.isArray(heroModes) && heroModes.length > 0;
  }

  function getDefaultModeId(heroModes) {
    if (!hasModes(heroModes)) return null;
    for (let i = 0; i < heroModes.length; i++) {
      if (heroModes[i] && heroModes[i].default && heroModes[i].id) {
        return heroModes[i].id;
      }
    }
    return heroModes[0] && heroModes[0].id ? heroModes[0].id : null;
  }

  function getModeLabel(heroModes, modeId) {
    if (!hasModes(heroModes) || !modeId) return "";
    for (let i = 0; i < heroModes.length; i++) {
      if (heroModes[i] && heroModes[i].id === modeId) {
        return heroModes[i].label || heroModes[i].id;
      }
    }
    return "";
  }

  function formatPlacementBadge(placement, heroModes) {
    const p = placement || {};
    const ascId = p.ascension != null ? p.ascension : DEFAULT_ASCENSION;
    const exId = p.ex != null ? String(p.ex) : DEFAULT_EX;
    const ascShort = ascensionShortLabel(ascId);
    const exShort = exShortLabel(exId);
    const defaultMode = getDefaultModeId(heroModes);
    const effectiveMode =
      hasModes(heroModes) && !p.mode ? defaultMode : p.mode;
    const modeLabel = getModeLabel(heroModes, effectiveMode);
    const modeShort = modeLabel ? modeLabel.charAt(0).toUpperCase() : "";
    const isDefault =
      ascId === DEFAULT_ASCENSION &&
      exId === DEFAULT_EX &&
      (!hasModes(heroModes) || effectiveMode === defaultMode);
    return {
      ascension: ascShort,
      ex: exShort,
      combined: ascShort + " " + exShort,
      mode: modeShort,
      modeLabel: modeLabel,
      isDefault: isDefault,
    };
  }

  function createPlacement(slug, heroModes) {
    return {
      slug: slug,
      ascension: DEFAULT_ASCENSION,
      ex: DEFAULT_EX,
      mode: getDefaultModeId(heroModes),
    };
  }

  function createDefaultPlacement(slug, overrides) {
    const base = {
      slug: slug,
      ascension: DEFAULT_ASCENSION,
      ex: DEFAULT_EX,
      mode: null,
    };
    if (overrides && typeof overrides === "object") {
      if (overrides.ascension != null) base.ascension = overrides.ascension;
      if (overrides.ex != null) base.ex = overrides.ex;
      if (overrides.mode !== undefined) base.mode = overrides.mode;
    }
    return base;
  }

  function clonePlacement(p) {
    if (!p) return null;
    return {
      slug: p.slug,
      ascension: p.ascension != null ? p.ascension : DEFAULT_ASCENSION,
      ex: p.ex != null ? p.ex : DEFAULT_EX,
      mode: p.mode !== undefined ? p.mode : null,
    };
  }

  function createDefaultMixSides() {
    return {
      attack: createSide(),
      defense: createSide(),
    };
  }

  function createSide() {
    return {
      placements: {}, starterArtifactId: DEFAULT_ARTIFACT_ID, seasonalArtifactId: null,
      supplementals: [], phantimal: null, phantimalSub: null, phantimalActive: false,
    };
  }

  function cloneMixSides(mixSides) {
    const src = mixSides || createDefaultMixSides();
    const out = createDefaultMixSides();
    SIDES.forEach(function (side) {
      const s = src[side] || {};
      out[side].starterArtifactId = activeArtifactId(s, "classic");
      out[side].seasonalArtifactId = s.seasonalArtifactId || null;
      out[side].supplementals = (s.supplementals || []).map((unit) => ({ ...unit }));
      out[side].phantimal = s.phantimal ? { ...s.phantimal } : null;
      out[side].phantimalSub = s.phantimalSub ? { ...s.phantimalSub } : null;
      out[side].phantimalActive = !!s.phantimalActive;
      const placements = s.placements || {};
      Object.keys(placements).forEach(function (k) {
        if (placements[k] && placements[k].slug) {
          out[side].placements[k] = clonePlacement(placements[k]);
        }
      });
    });
    return out;
  }

  function getMapById(mapsData, mapId) {
    const list = (mapsData && mapsData.maps) || [];
    if (!list.length) return null;
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === mapId) return list[i];
    }
    return list[0];
  }

  function getTileByKey(mapDef, key) {
    const tiles = (mapDef && mapDef.tiles) || [];
    for (let i = 0; i < tiles.length; i++) {
      if (tileKey(tiles[i].q, tiles[i].r) === key) {
        return tiles[i];
      }
    }
    return null;
  }

  function getDeployableTiles(mapDef, side) {
    const expected = tileTypeForSide(side);
    if (!expected || !mapDef || !mapDef.tiles) return [];
    const list = mapDef.tiles.filter(function (t) {
      return t.type === expected;
    });
    list.sort(function (a, b) {
      if (a.r !== b.r) {
        return side === "attack" ? a.r - b.r : b.r - a.r;
      }
      return a.q - b.q;
    });
    return list;
  }

  function getSidePlacements(mixSides, side) {
    if (!mixSides || !mixSides[side] || !mixSides[side].placements) {
      return {};
    }
    return mixSides[side].placements;
  }

  function getTileOccupant(sideState, key) {
    if (!sideState) return null;
    const hero = (sideState.placements || {})[key];
    if (hero) return { type: "hero", unit: hero };
    const extra = (sideState.supplementals || []).find((unit) => unit.tileKey === key);
    if (extra) return { type: "supplemental", unit: extra };
    if (sideState.phantimalActive) {
      for (const unit of [sideState.phantimal, sideState.phantimalSub]) {
        if (unit && unit.tileKey === key) return { type: "phantimal", unit: unit };
      }
    }
    return null;
  }

  function findNearestFreeDeployableTile(mapDef, side, originTileKey, occupiedSet) {
    const origin = parseTileKey(originTileKey);
    let bestKey = null;
    let bestDistance = Infinity;
    for (const tile of getDeployableTiles(mapDef, side)) {
      const key = tileKey(tile.q, tile.r);
      if (occupiedSet.has(key)) continue;
      // Distance on an unbounded axial grid is the breadth-first search depth.
      const distance = originTileKey ? axialDistance(origin.q, origin.r, tile.q, tile.r) : 0;
      if (distance < bestDistance) {
        bestDistance = distance;
        bestKey = key;
      }
    }
    return bestKey;
  }

  function occupiedTiles(sideState) {
    const keys = new Set(Object.keys(sideState.placements || {}));
    for (const unit of sideState.supplementals || []) keys.add(unit.tileKey);
    if (sideState.phantimalActive) {
      for (const unit of [sideState.phantimal, sideState.phantimalSub]) {
        if (unit && unit.tileKey) keys.add(unit.tileKey);
      }
    }
    return keys;
  }

  function reconcileSupplementals(sideState, mapDef, side) {
    const valid = new Set(getDeployableTiles(mapDef, side).map((tile) => tileKey(tile.q, tile.r)));
    const previous = sideState.supplementals;
    sideState.supplementals = [];
    const used = occupiedTiles(sideState);
    const pending = [];
    for (const [origin, hero] of Object.entries(sideState.placements)) {
      for (const kind of supplementalKinds(hero.slug)) {
        const saved = previous.find((unit) => unit.owner === hero.slug && unit.kind === kind);
        const key = saved && saved.tileKey;
        if (valid.has(key) && !used.has(key)) {
          used.add(key);
          sideState.supplementals.push(saved);
        } else {
          pending.push({ owner: hero.slug, kind, origin: key || origin });
        }
      }
    }
    for (const { owner, kind, origin } of pending) {
      const key = findNearestFreeDeployableTile(mapDef, side, origin, used);
      if (!key) continue;
      used.add(key);
      sideState.supplementals.push({ owner, kind, tileKey: key });
    }
  }

  function reconcileBoardUnits(mixSides, mapDef, mode, heroBySlug = {}, phantimals = []) {
    const next = cloneMixSides(mixSides);
    if (!mapDef) return next;
    for (const side of SIDES) {
      const s = next[side];
      const heroes = Object.entries(s.placements);
      const factionOf = (hero) => factionBonusGroupKey(heroBySlug[hero.slug]?.faction);
      const bonus = computeFactionBonus(s.placements, heroBySlug);
      const pet = phantimals.find((entry) => bonus.counts[entry.faction] >= 3);
      if (!pet || s.phantimal?.id !== pet.id) {
        s.phantimal = null;
        s.phantimalSub = null;
      }
      s.phantimalActive = false;
      reconcileSupplementals(s, mapDef, side);
      if (!pet || mode !== "seasonal") continue;
      const occupied = occupiedTiles(s);
      const anchor = getDeployableTiles(mapDef, side)
        .map((tile) => tileKey(tile.q, tile.r))
        .find((key) => s.placements[key] && factionOf(s.placements[key]) === pet.faction) || heroes[0]?.[0];
      const resolveTile = (saved, origin) => {
        const key = saved?.tileKey;
        if (key && !occupied.has(key) && getTileByKey(mapDef, key)?.type === tileTypeForSide(side)) return key;
        return findNearestFreeDeployableTile(mapDef, side, key || origin, occupied);
      };
      const petKey = resolveTile(s.phantimal, anchor);
      if (!petKey) continue;
      s.phantimal = { id: pet.id, tileKey: petKey };
      s.phantimalActive = true;
      if (pet.supplemental) {
        occupied.add(petKey);
        const subKey = resolveTile(s.phantimalSub, petKey);
        s.phantimalSub = subKey ? { id: pet.supplemental.id, tileKey: subKey } : null;
      } else {
        s.phantimalSub = null;
      }
    }
    return next;
  }

  function getSideSlugs(mixSides, side) {
    const placements = getSidePlacements(mixSides, side);
    return Object.keys(placements)
      .map(function (k) {
        return placements[k] && placements[k].slug;
      })
      .filter(Boolean);
  }

  function getActiveSideSlugs(mixSides, playerSide) {
    const side = isValidSide(playerSide) ? playerSide : DEFAULT_PLAYER_SIDE;
    return getSideSlugs(mixSides, side);
  }

  function computeEnemyCounterCounts(mixSides, playerSide, suggestedCountersBySlug) {
    const side = isValidSide(playerSide) ? playerSide : DEFAULT_PLAYER_SIDE;
    const counts = Object.create(null);
    for (const enemy of new Set(getSideSlugs(mixSides, oppositeSide(side)))) {
      if (!suggestedCountersBySlug || !Object.hasOwn(suggestedCountersBySlug, enemy)) continue;
      const suggestions = suggestedCountersBySlug[enemy];
      if (!Array.isArray(suggestions)) continue;
      for (const slug of new Set(suggestions)) {
        counts[slug] = (counts[slug] || 0) + 1;
      }
    }
    return counts;
  }

  function getSideSlugCount(mixSides, side) {
    return getSideSlugs(mixSides, side).length;
  }

  function findTileKeyForSlug(mixSides, side, slug) {
    const placements = getSidePlacements(mixSides, side);
    const keys = Object.keys(placements);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (placements[k] && placements[k].slug === slug) {
        return k;
      }
    }
    return null;
  }

  function firstFreeDeployableTile(mapDef, mixSides, side) {
    const tiles = getDeployableTiles(mapDef, side);
    for (let i = 0; i < tiles.length; i++) {
      const key = tileKey(tiles[i].q, tiles[i].r);
      if (!getTileOccupant(mixSides?.[side], key)) {
        return key;
      }
    }
    return null;
  }

  function placeHeroOnSide(mixSides, mapDef, side, slug, targetKey, overrides) {
    const next = cloneMixSides(mixSides);
    if (!isValidSide(side) || !slug || !mapDef) {
      return { ok: false, reason: "invalid_args", mixSides: next };
    }
    if (findTileKeyForSlug(next, side, slug) !== null) {
      return { ok: false, reason: "duplicate", mixSides: next };
    }

    const placements = next[side].placements;
    const expectedType = tileTypeForSide(side);
    let key = targetKey;

    if (key != null) {
      const tile = getTileByKey(mapDef, key);
      if (!tile || tile.type !== expectedType) {
        return { ok: false, reason: "invalid_tile", mixSides: next };
      }
      if (getTileOccupant(next[side], key)) {
        return { ok: false, reason: "occupied", mixSides: next };
      }
    } else {
      if (Object.keys(placements).length >= MIX_MAX_PER_SIDE) {
        return { ok: false, reason: "cap", mixSides: next };
      }
      key = firstFreeDeployableTile(mapDef, next, side);
      if (!key) {
        return { ok: false, reason: "no_free_tile", mixSides: next };
      }
    }

    if (Object.keys(placements).length >= MIX_MAX_PER_SIDE) {
      return { ok: false, reason: "cap", mixSides: next };
    }

    placements[key] = createDefaultPlacement(slug, overrides);
    reconcileSupplementals(next[side], mapDef, side);
    return { ok: true, tileKey: key, side: side, mixSides: next };
  }

  function addHeroToActiveSide(mixSides, mapDef, playerSide, slug, overrides) {
    const side = isValidSide(playerSide) ? playerSide : DEFAULT_PLAYER_SIDE;
    return placeHeroOnSide(mixSides, mapDef, side, slug, null, overrides);
  }

  function moveOrSwapHero(mixSides, mapDef, side, fromKey, toKey) {
    const next = cloneMixSides(mixSides);
    if (!isValidSide(side) || !mapDef || !fromKey || !toKey) {
      return { ok: false, reason: "invalid_args", mixSides: next };
    }
    const placements = next[side].placements;
    const moving = getTileOccupant(next[side], fromKey);
    if (!moving) {
      return { ok: false, reason: "empty_source", mixSides: next };
    }
    const expectedType = tileTypeForSide(side);
    const destTile = getTileByKey(mapDef, toKey);
    if (!destTile || destTile.type !== expectedType) {
      return { ok: false, reason: "invalid_tile", mixSides: next };
    }
    if (fromKey === toKey) {
      return { ok: true, action: "noop", mixSides: next };
    }
    const target = getTileOccupant(next[side], toKey);
    delete placements[fromKey];
    delete placements[toKey];
    function assign(occupant, key) {
      if (!occupant) return;
      if (occupant.type === "hero") placements[key] = occupant.unit;
      else occupant.unit.tileKey = key;
    }
    assign(moving, toKey);
    assign(target, fromKey);
    return { ok: true, action: target ? "swap" : "move", mixSides: next };
  }

  function removeHeroAtTile(mixSides, side, key) {
    const next = cloneMixSides(mixSides);
    if (!isValidSide(side) || !key) {
      return { ok: false, removed: null, mixSides: next };
    }
    const existing = next[side].placements[key];
    if (!existing) {
      return { ok: false, removed: null, mixSides: next };
    }
    delete next[side].placements[key];
    next[side].supplementals = next[side].supplementals.filter((unit) => unit.owner !== existing.slug);
    return { ok: true, removed: existing, mixSides: next };
  }

  function replaceHeroAtTile(mixSides, mapDef, side, key, newSlug, overrides) {
    const next = cloneMixSides(mixSides);
    if (!isValidSide(side) || !key || !newSlug || !mapDef) {
      return { ok: false, reason: "invalid_args", mixSides: next };
    }
    const tile = getTileByKey(mapDef, key);
    if (!tile || tile.type !== tileTypeForSide(side)) {
      return { ok: false, reason: "invalid_tile", mixSides: next };
    }
    const existingKey = findTileKeyForSlug(next, side, newSlug);
    if (existingKey !== null && existingKey !== key) {
      return { ok: false, reason: "duplicate", mixSides: next };
    }
    const prev = next[side].placements[key];
    if (!prev && getTileOccupant(next[side], key)) {
      return { ok: false, reason: "occupied", mixSides: next };
    }
    if (!prev && Object.keys(next[side].placements).length >= MIX_MAX_PER_SIDE) {
      return { ok: false, reason: "cap", mixSides: next };
    }
    next[side].placements[key] = createDefaultPlacement(newSlug, overrides);
    reconcileSupplementals(next[side], mapDef, side);
    return { ok: true, replaced: prev || null, mixSides: next };
  }

  function updatePlacementConfig(mixSides, side, key, patch) {
    const next = cloneMixSides(mixSides);
    if (!isValidSide(side) || !key || !next[side].placements[key] || !patch) {
      return { ok: false, mixSides: next };
    }
    const entry = next[side].placements[key];
    if (patch.ascension != null) entry.ascension = patch.ascension;
    if (patch.ex != null) entry.ex = String(patch.ex);
    if (patch.mode !== undefined) entry.mode = patch.mode;
    return { ok: true, placement: entry, mixSides: next };
  }

  function remapSidesToMap(mixSides, newMapDef) {
    const src = cloneMixSides(mixSides);
    const out = createDefaultMixSides();
    if (!newMapDef) return src;

    SIDES.forEach(function (side) {
      Object.assign(out[side], src[side], { placements: {}, phantimalActive: false });
      const validTiles = getDeployableTiles(newMapDef, side);
      const validByKey = {};
      validTiles.forEach(function (t) {
        validByKey[tileKey(t.q, t.r)] = t;
      });

      const used = {};
      const displaced = [];
      const placements = src[side].placements;
      Object.keys(placements).forEach(function (key) {
        const entry = placements[key];
        if (!entry || !entry.slug) return;
        if (validByKey[key] && !used[key]) {
          out[side].placements[key] = clonePlacement(entry);
          used[key] = true;
        } else {
          displaced.push({ key: key, entry: entry });
        }
      });

      displaced.forEach(function (item) {
        const origin = parseTileKey(item.key);
        let bestTile = null;
        let bestDist = Infinity;
        for (let i = 0; i < validTiles.length; i++) {
          const candidate = validTiles[i];
          const cKey = tileKey(candidate.q, candidate.r);
          if (used[cKey]) continue;
          const dist = axialDistance(origin.q, origin.r, candidate.q, candidate.r);
          if (dist < bestDist) {
            bestDist = dist;
            bestTile = candidate;
          }
        }
        if (bestTile) {
          const targetKey = tileKey(bestTile.q, bestTile.r);
          out[side].placements[targetKey] = clonePlacement(item.entry);
          used[targetKey] = true;
        }
      });
      reconcileSupplementals(out[side], newMapDef, side);
    });

    return out;
  }

  function clearSide(mixSides, side) {
    const next = cloneMixSides(mixSides);
    if (isValidSide(side)) {
      next[side].placements = {};
      next[side].supplementals = [];
      next[side].phantimal = next[side].phantimalSub = null;
      next[side].phantimalActive = false;
    }
    return next;
  }

  function clearAllSides(mixSides) {
    return clearSide(clearSide(mixSides, "attack"), "defense");
  }

  function setSideArtifact(mixSides, side, artifactId, mode) {
    const next = cloneMixSides(mixSides);
    if (isValidSide(side) && VALID_ARTIFACT_IDS.includes(artifactId)) {
      next[side].starterArtifactId = artifactId;
      if (mode === "seasonal") next[side].seasonalArtifactId = null;
    } else if (isValidSide(side) && mode === "seasonal" && SEASONAL_ARTIFACT_IDS.includes(artifactId)) {
      next[side].seasonalArtifactId = artifactId;
    }
    return next;
  }

  function factionBonusGroupKey(faction) {
    if (!faction) return "";
    const key = String(faction).toLowerCase().replace(/\s+/g, "");
    if (key === "celestial" || key === "hypogean") {
      return CELESTIAL_HYPOGEAN_KEY;
    }
    return key;
  }

  function factionBonusDisplayLabel(groupKey) {
    if (groupKey === CELESTIAL_HYPOGEAN_KEY) return "Celestial+Hypogean";
    if (!groupKey) return "";
    return groupKey.charAt(0).toUpperCase() + groupKey.slice(1);
  }

  function computeFactionBonus(placements, heroBySlug) {
    const counts = {};
    const map = placements || {};
    Object.keys(map).forEach(function (key) {
      const entry = map[key];
      if (!entry || !entry.slug) return;
      const hero = heroBySlug && heroBySlug[entry.slug];
      if (!hero || !hero.faction) return;
      const group = factionBonusGroupKey(hero.faction);
      if (!group) return;
      counts[group] = (counts[group] || 0) + 1;
    });

    const entries = Object.keys(counts)
      .map(function (group) {
        return { group: group, count: counts[group] };
      })
      .sort(function (a, b) {
        if (b.count !== a.count) return b.count - a.count;
        return a.group.localeCompare(b.group);
      });

    const sortedCounts = entries.map(function (e) {
      return e.count;
    });
    const topGroup = entries.length ? factionBonusDisplayLabel(entries[0].group) : "";

    let matched = null;
    for (let i = 0; i < FACTION_BONUS_TIERS.length; i++) {
      const tier = FACTION_BONUS_TIERS[i];
      const fits = tier.pattern.every(function (needed, idx) {
        return (sortedCounts[idx] || 0) >= needed;
      });
      if (fits) {
        matched = tier;
        break;
      }
    }

    if (!matched) {
      return {
        id: null,
        pct: 0,
        label: "0%",
        pattern: [],
        counts: counts,
        topGroup: topGroup,
      };
    }

    return {
      id: matched.id,
      pct: matched.pct,
      label: matched.label,
      pattern: matched.pattern.slice(),
      counts: counts,
      topGroup: topGroup,
    };
  }

  function groupMapPresets(maps) {
    const order = ["arena", "special_arena", "supreme_arena"];
    const buckets = {};
    (maps || []).forEach(function (m) {
      const cat = m.category || "arena";
      if (!buckets[cat]) buckets[cat] = [];
      buckets[cat].push(m);
    });
    const groups = [];
    order.forEach(function (cat) {
      if (buckets[cat] && buckets[cat].length) {
        groups.push({
          category: cat,
          label: MAP_CATEGORY_LABELS[cat] || cat,
          maps: buckets[cat],
        });
        delete buckets[cat];
      }
    });
    Object.keys(buckets).forEach(function (cat) {
      groups.push({
        category: cat,
        label: MAP_CATEGORY_LABELS[cat] || cat,
        maps: buckets[cat],
      });
    });
    return groups;
  }

  function serializeMapSetup(mapId, playerSide, mixSides, options = {}) {
    const src = cloneMixSides(mixSides);
    const resolvedSide = isValidSide(playerSide) ? playerSide : DEFAULT_PLAYER_SIDE;
    return {
      format: SETUP_FORMAT,
      mapId: mapId || DEFAULT_MAP_ID,
      playerSide: resolvedSide,
      mode: normalizeArenaMode(options.mode),
      equipmentLevel: clampEquipmentLevel(options.equipmentLevel),
      sides: Object.fromEntries(SIDES.map((side) => {
        const s = src[side];
        return [side, {
          artifactId: s.starterArtifactId,
          seasonalArtifact: s.seasonalArtifactId,
          placements: s.placements,
          supplementals: s.supplementals,
          phantimal: s.phantimal ? {
            ...s.phantimal,
            ...(s.phantimalSub ? { subTileKey: s.phantimalSub.tileKey } : {}),
          } : null,
        }];
      })),
    };
  }

  function isValidAscensionId(id) {
    return ASCENSION_TIERS.some(function (t) {
      return t.id === id;
    });
  }

  function isValidExId(id) {
    const key = String(id);
    return EX_TIERS.some(function (t) {
      return t.id === key;
    });
  }

  function toKnownSlugSet(knownHeroSlugs) {
    if (!knownHeroSlugs) return null;
    if (knownHeroSlugs instanceof Set) return knownHeroSlugs;
    if (Array.isArray(knownHeroSlugs)) return new Set(knownHeroSlugs);
    if (typeof knownHeroSlugs === "object") {
      return new Set(Object.keys(knownHeroSlugs));
    }
    return null;
  }

  function findExactMapById(mapsData, mapId) {
    const list = (mapsData && mapsData.maps) || [];
    if (!mapId || typeof mapId !== "string") return null;
    for (let i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === mapId) return list[i];
    }
    return null;
  }

  function parseMapSetup(raw, mapsData, knownHeroSlugs) {
    let data = raw;
    if (typeof data === "string") {
      try {
        data = JSON.parse(data);
      } catch (err) {
        return { ok: false, error: "Invalid JSON file." };
      }
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { ok: false, error: "Setup file must contain a JSON object." };
    }
    const isLegacy = data.format === LEGACY_SETUP_FORMAT;
    if (data.format !== SETUP_FORMAT && !isLegacy) {
      return {
        ok: false,
        error: "Unsupported setup format. Expected " + SETUP_FORMAT + ".",
      };
    }

    const mapDef = findExactMapById(mapsData, data.mapId);
    if (!mapDef) {
      return {
        ok: false,
        error: "Unknown map preset: " + String(data.mapId || "(missing)") + ".",
      };
    }

    if (!isValidSide(data.playerSide)) {
      return {
        ok: false,
        error: "Invalid player side: " + String(data.playerSide || "(missing)") + ".",
      };
    }

    if (!data.sides || typeof data.sides !== "object" || Array.isArray(data.sides)) {
      return { ok: false, error: "Missing or invalid sides object." };
    }

    const knownSet = toKnownSlugSet(knownHeroSlugs);
    const out = createDefaultMixSides();

    for (let sIdx = 0; sIdx < SIDES.length; sIdx++) {
      const side = SIDES[sIdx];
      const sideLabel = side === "defense" ? "Defense" : "Attack";
      const rawSide = data.sides[side];
      if (rawSide == null) continue;
      if (typeof rawSide !== "object" || Array.isArray(rawSide)) {
        return { ok: false, error: "Invalid " + sideLabel + " side data." };
      }

      if (
        typeof rawSide.artifactId === "string" &&
        VALID_ARTIFACT_IDS.indexOf(rawSide.artifactId) !== -1
      ) {
        out[side].starterArtifactId = rawSide.artifactId;
      }
      if (!isLegacy && SEASONAL_ARTIFACT_IDS.includes(rawSide.seasonalArtifact)) {
        out[side].seasonalArtifactId = rawSide.seasonalArtifact;
      }

      const rawPlacements = rawSide.placements;
      if (rawPlacements == null) continue;
      if (typeof rawPlacements !== "object" || Array.isArray(rawPlacements)) {
        return { ok: false, error: "Invalid " + sideLabel + " placements data." };
      }

      const expectedType = tileTypeForSide(side);
      const seenSlugs = new Set();
      const keys = Object.keys(rawPlacements);
      let placedCount = 0;

      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const tile = getTileByKey(mapDef, key);
        if (!tile || tile.type !== expectedType) {
          return {
            ok: false,
            error: "Invalid " + sideLabel + " tile key: " + key + ".",
          };
        }

        const entry = rawPlacements[key];
        if (!entry || typeof entry !== "object" || typeof entry.slug !== "string" || !entry.slug.trim()) {
          return {
            ok: false,
            error: "Invalid hero placement on " + sideLabel + " tile " + key + ".",
          };
        }

        const slug = entry.slug.trim();
        if (seenSlugs.has(slug)) {
          return {
            ok: false,
            error: "Duplicate hero \"" + slug + "\" on " + sideLabel + " side.",
          };
        }
        seenSlugs.add(slug);

        if (knownSet && !knownSet.has(slug)) {
          continue;
        }

        placedCount += 1;
        if (placedCount > MIX_MAX_PER_SIDE) {
          return {
            ok: false,
            error: sideLabel + " side exceeds max " + MIX_MAX_PER_SIDE + " heroes.",
          };
        }

        const asc =
          typeof entry.ascension === "string" && isValidAscensionId(entry.ascension)
            ? entry.ascension
            : DEFAULT_ASCENSION;
        const ex =
          entry.ex != null && isValidExId(entry.ex)
            ? String(entry.ex)
            : DEFAULT_EX;
        const mode =
          typeof entry.mode === "string" && entry.mode.trim()
            ? entry.mode.trim()
            : null;

        out[side].placements[key] = {
          slug: slug,
          ascension: asc,
          ex: ex,
          mode: mode,
        };
      }
      if (!isLegacy) {
        const s = out[side];
        const valid = (key) => getTileByKey(mapDef, key)?.type === expectedType;
        const owners = new Set(getSideSlugs(out, side));
        if (Array.isArray(rawSide.supplementals)) {
          s.supplementals = rawSide.supplementals.filter((unit) =>
            unit && owners.has(unit.owner) && supplementalKinds(unit.owner).includes(unit.kind) && valid(unit.tileKey)
          ).map(({ owner, kind, tileKey }) => ({ owner, kind, tileKey }));
        }
        const pet = rawSide.phantimal;
        if (pet && typeof pet.id === "string" && valid(pet.tileKey)) {
          s.phantimal = { id: pet.id, tileKey: pet.tileKey };
          if (pet.id === "wedge-of-matter" && valid(pet.subTileKey)) {
            s.phantimalSub = { id: "wedge-of-power", tileKey: pet.subTileKey };
          }
        }
      }
      reconcileSupplementals(out[side], mapDef, side);
    }

    return {
      ok: true,
      mapId: mapDef.id,
      playerSide: data.playerSide,
      mode: isLegacy ? "classic" : normalizeArenaMode(data.mode),
      equipmentLevel: isLegacy ? DEFAULT_EQUIPMENT_LEVEL : clampEquipmentLevel(data.equipmentLevel),
      mixSides: out,
    };
  }

  const api = {
    MIX_MAX_PER_SIDE: MIX_MAX_PER_SIDE,
    DEFAULT_MAP_ID: DEFAULT_MAP_ID,
    DEFAULT_PLAYER_SIDE: DEFAULT_PLAYER_SIDE,
    DEFAULT_ARTIFACT_ID: DEFAULT_ARTIFACT_ID,
    DEFAULT_ASCENSION: DEFAULT_ASCENSION,
    DEFAULT_EX: DEFAULT_EX,
    SETUP_FORMAT: SETUP_FORMAT,
    DEFAULT_EQUIPMENT_LEVEL: DEFAULT_EQUIPMENT_LEVEL,
    normalizeArenaMode: normalizeArenaMode,
    clampEquipmentLevel: clampEquipmentLevel,
    snapEquipmentLevel: snapEquipmentLevel,
    EQUIPMENT_SNAP_POINTS: EQUIPMENT_SNAP_POINTS,
    charmQuality: charmQuality,
    equipmentPhase: equipmentPhase,
    supplementalKinds: supplementalKinds,
    activeArtifactId: activeArtifactId,
    VALID_ARTIFACT_IDS: VALID_ARTIFACT_IDS,
    ASCENSION_TIERS: ASCENSION_TIERS,
    EX_TIERS: EX_TIERS,
    SIDES: SIDES,
    FACTION_BONUS_TIERS: FACTION_BONUS_TIERS,
    tileKey: tileKey,
    parseTileKey: parseTileKey,
    isValidSide: isValidSide,
    tileTypeForSide: tileTypeForSide,
    sideForTileType: sideForTileType,
    oppositeSide: oppositeSide,
    axialToPixel: axialToPixel,
    hexCornerPoints: hexCornerPoints,
    hexPointsAttr: hexPointsAttr,
    axialDistance: axialDistance,
    computeMapLayout: computeMapLayout,
    getAscensionTier: getAscensionTier,
    getExTier: getExTier,
    getAscensionRank: getAscensionRank,
    getExRank: getExRank,
    ascensionShortLabel: ascensionShortLabel,
    exShortLabel: exShortLabel,
    getHeroModes: getHeroModes,
    hasModes: hasModes,
    getDefaultModeId: getDefaultModeId,
    getModeLabel: getModeLabel,
    formatPlacementBadge: formatPlacementBadge,
    createPlacement: createPlacement,
    createDefaultPlacement: createDefaultPlacement,
    clonePlacement: clonePlacement,
    createDefaultMixSides: createDefaultMixSides,
    cloneMixSides: cloneMixSides,
    getMapById: getMapById,
    getTileByKey: getTileByKey,
    getDeployableTiles: getDeployableTiles,
    getSidePlacements: getSidePlacements,
    getTileOccupant: getTileOccupant,
    findNearestFreeDeployableTile: findNearestFreeDeployableTile,
    reconcileBoardUnits: reconcileBoardUnits,
    getSideSlugs: getSideSlugs,
    getActiveSideSlugs: getActiveSideSlugs,
    computeEnemyCounterCounts: computeEnemyCounterCounts,
    getSideSlugCount: getSideSlugCount,
    findTileKeyForSlug: findTileKeyForSlug,
    firstFreeDeployableTile: firstFreeDeployableTile,
    placeHeroOnSide: placeHeroOnSide,
    addHeroToActiveSide: addHeroToActiveSide,
    moveOrSwapHero: moveOrSwapHero,
    removeHeroAtTile: removeHeroAtTile,
    replaceHeroAtTile: replaceHeroAtTile,
    updatePlacementConfig: updatePlacementConfig,
    remapSidesToMap: remapSidesToMap,
    clearSide: clearSide,
    clearAllSides: clearAllSides,
    setSideArtifact: setSideArtifact,
    factionBonusGroupKey: factionBonusGroupKey,
    computeFactionBonus: computeFactionBonus,
    groupMapPresets: groupMapPresets,
    serializeMapSetup: serializeMapSetup,
    parseMapSetup: parseMapSetup,
  };

  if (root) {
    root.AFKJ = root.AFKJ || {};
    root.AFKJ.mixMap = api;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : null);
