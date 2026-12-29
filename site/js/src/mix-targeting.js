/* Pure start-of-battle targeting & tile-zone resolver and SVG overlay renderer for PVP Mix mode.
 * Pure resolution functions have zero DOM dependencies so Node can unit-test via require().
 */
(function (root) {
  "use strict";

  var mixMap =
    (root && root.AFKJ && root.AFKJ.mixMap) ||
    (typeof require === "function" ? require("./mix-map.js") : null);

  var SVG_NS = "http://www.w3.org/2000/svg";
  var HEX_SIZE = 38;
  var HEX_PAD = 16;

  var BADGE_LABELS = {
    swap: "Swap",
    cc: "CC",
    debuff: "Debuff",
    buff: "Buff",
    shield: "Shield",
    damage: "Damage",
    heal: "Heal",
    mark: "Mark",
    link: "Link",
    summon: "Summon",
    immunity: "Immunity",
  };

  var TONE_PRIORITY = {
    special: 3,
    enemy: 2,
    ally: 1,
  };

  function makeTileKey(q, r) {
    if (mixMap && mixMap.tileKey) return mixMap.tileKey(q, r);
    return String(q) + "," + String(r);
  }

  function parseKey(key) {
    if (mixMap && mixMap.parseTileKey) return mixMap.parseTileKey(key);
    var parts = String(key).split(",");
    return { q: parseInt(parts[0], 10), r: parseInt(parts[1], 10) };
  }

  function hexDist(q1, r1, q2, r2) {
    if (mixMap && mixMap.axialDistance) return mixMap.axialDistance(q1, r1, q2, r2);
    var dq = q1 - q2;
    var dr = r1 - r2;
    return (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
  }

  function getOppositeSide(side) {
    if (mixMap && mixMap.oppositeSide) return mixMap.oppositeSide(side);
    return side === "attack" ? "defense" : "attack";
  }

  function getDefaultMode(heroModes) {
    if (mixMap && mixMap.getDefaultModeId) return mixMap.getDefaultModeId(heroModes);
    if (!Array.isArray(heroModes) || !heroModes.length) return null;
    for (var i = 0; i < heroModes.length; i++) {
      if (heroModes[i] && heroModes[i].default && heroModes[i].id) {
        return heroModes[i].id;
      }
    }
    return heroModes[0] && heroModes[0].id ? heroModes[0].id : null;
  }

  function formatBadgeLabel(badge) {
    var key = String(badge || "").toLowerCase();
    if (BADGE_LABELS[key]) return BADGE_LABELS[key];
    if (!key) return "Effect";
    return key.charAt(0).toUpperCase() + key.slice(1);
  }

  function normalizeTone(tone) {
    if (tone === "ally" || tone === "enemy" || tone === "special") return tone;
    return "special";
  }

  function getMirroredCoord(q, r, mirrorAxis) {
    var axis = mirrorAxis || {};
    var qc = typeof axis.q_center === "number" ? axis.q_center : 0;
    var rc = typeof axis.r_center === "number" ? axis.r_center : 0;
    if (axis.type === "q_axis") {
      return { q: 2 * qc - q, r: r };
    }
    if (axis.type === "r_axis") {
      return { q: q, r: 2 * rc - r };
    }
    // Default: axial_point reflection around (q_center, r_center)
    return {
      q: 2 * qc - q,
      r: 2 * rc - r,
    };
  }

  function buildTileMap(mapPreset) {
    var map = Object.create(null);
    var tiles = (mapPreset && mapPreset.tiles) || [];
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      if (!t || typeof t.q !== "number" || typeof t.r !== "number") continue;
      map[makeTileKey(t.q, t.r)] = t;
    }
    return map;
  }

  function isTileUsable(tile, includeWalls) {
    if (!tile) return false;
    if (!includeWalls && tile.type === "wall") return false;
    return true;
  }

  function buildUnits(sidesState, side) {
    var out = [];
    var sideObj = sidesState && sidesState[side];
    var placements = (sideObj && sideObj.placements) || {};
    var keys = Object.keys(placements);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var p = placements[k];
      if (!p || !p.slug) continue;
      var coord = parseKey(k);
      if (isNaN(coord.q) || isNaN(coord.r)) continue;
      out.push({
        side: side,
        tileKey: k,
        q: coord.q,
        r: coord.r,
        slug: p.slug,
        placement: p,
      });
    }
    return out;
  }

  // Deterministic symmetric axial ordering matching the combat simulator
  function sortDeterministic(a, b) {
    if (a.side !== b.side) return a.side === "attack" ? -1 : 1;
    var sign = a.side === "attack" ? 1 : -1;
    var aq = sign * a.q;
    var bq = sign * b.q;
    if (aq !== bq) return aq - bq;
    var ar = sign * a.r;
    var br = sign * b.r;
    if (ar !== br) return ar - br;
    return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
  }

  function sortByFrontmost(units, side) {
    // Attacker starts at higher r (+2/+3), frontmost has smaller r;
    // Defender starts at lower r (-2/-3), frontmost has larger r.
    return units.slice().sort(function (a, b) {
      var diff = side === "attack" ? a.r - b.r : b.r - a.r;
      if (diff !== 0) return diff;
      return sortDeterministic(a, b);
    });
  }

  function sortByRearmost(units, side) {
    return units.slice().sort(function (a, b) {
      var diff = side === "attack" ? b.r - a.r : a.r - b.r;
      if (diff !== 0) return diff;
      return sortDeterministic(a, b);
    });
  }

  function sortByDistance(units, q, r, descending) {
    return units.slice().sort(function (a, b) {
      var da = hexDist(q, r, a.q, a.r);
      var db = hexDist(q, r, b.q, b.r);
      var diff = descending ? db - da : da - db;
      if (diff !== 0) return diff;
      return sortDeterministic(a, b);
    });
  }

  function forwardDeltaForSide(side) {
    return side === "attack" ? -1 : 1;
  }

  function getAdjacentDirectionalOffsets(side, isBehind) {
    var fwd = forwardDeltaForSide(side);
    var dr = isBehind ? -fwd : fwd;
    // On AFK Journey's diagonal hex battlefield (Attack bottom-left -> Defense top-right):
    // attack (fwd=-1): 1 tile in front = (+1,-1); 1 tile directly behind = (-1,+1)
    // defense (fwd=+1): 1 tile in front = (-1,+1); 1 tile directly behind = (+1,-1)
    return [{ dq: -dr, dr: dr }];
  }

  function findDirectionalAlly(origin, allies, side, isBehind) {
    var others = allies.filter(function (u) {
      return u.tileKey !== origin.tileKey;
    });
    if (!others.length) return [];

    var byKey = Object.create(null);
    for (var i = 0; i < others.length; i++) {
      byKey[others[i].tileKey] = others[i];
    }

    var offsets = getAdjacentDirectionalOffsets(side, isBehind);
    var immediate = [];
    for (var j = 0; j < offsets.length; j++) {
      var nk = makeTileKey(origin.q + offsets[j].dq, origin.r + offsets[j].dr);
      if (byKey[nk]) immediate.push(byKey[nk]);
    }
    if (immediate.length) {
      immediate.sort(sortDeterministic);
      return [immediate[0]];
    }

    var dirSign = isBehind ? -forwardDeltaForSide(side) : forwardDeltaForSide(side);
    var inDirection = others.filter(function (u) {
      return (u.r - origin.r) * dirSign > 0;
    });
    if (inDirection.length) {
      return [sortByDistance(inDirection, origin.q, origin.r, false)[0]];
    }

    // Fallback to nearest ally when none strictly behind/in front
    return [sortByDistance(others, origin.q, origin.r, false)[0]];
  }

  function resolveEnemyCluster(enemies) {
    if (!enemies.length) return [];
    var bestUnit = null;
    var bestCount = -1;
    var sorted = enemies.slice().sort(sortDeterministic);

    for (var i = 0; i < sorted.length; i++) {
      var candidate = sorted[i];
      var count = 0;
      for (var j = 0; j < sorted.length; j++) {
        if (hexDist(candidate.q, candidate.r, sorted[j].q, sorted[j].r) <= 2) {
          count++;
        }
      }
      if (count > bestCount) {
        bestCount = count;
        bestUnit = candidate;
      }
    }
    if (!bestUnit) return [];
    return sorted.filter(function (u) {
      return hexDist(bestUnit.q, bestUnit.r, u.q, u.r) <= 2;
    });
  }

  function resolveMirroredEnemy(origin, enemies, mirrorAxis, entry, originSlug) {
    if (!enemies.length) return [];
    var mc = getMirroredCoord(origin.q, origin.r, mirrorAxis);
    var mirrorKey = makeTileKey(mc.q, mc.r);
    for (var i = 0; i < enemies.length; i++) {
      if (enemies[i].tileKey === mirrorKey) {
        return [enemies[i]];
      }
    }
    var slug = originSlug || (origin && origin.slug) || "";
    var skillName = (entry && entry.skill_name) || "";
    // Reinier (and swap / Dynamic Balance / Tuned Art) require an enemy directly on the mirrored tile
    if (
      slug === "reinier" ||
      (entry && entry.effect_badge === "swap") ||
      skillName === "Dynamic Balance" ||
      skillName === "Tuned Art"
    ) {
      return [];
    }
    return [sortByDistance(enemies, mc.q, mc.r, false)[0]];
  }

  function resolveSelectorUnits(selector, entry, origin, allies, enemies, mapPreset) {
    var side = origin.side;
    var enemySide = getOppositeSide(side);
    var count = typeof entry.count === "number" && entry.count > 0 ? entry.count : 1;

    switch (selector) {
      case "self":
        return [origin];
      case "all_allies":
        return allies.slice().sort(sortDeterministic);
      case "all_enemies":
        return enemies.slice().sort(sortDeterministic);
      case "all_units":
        return allies.concat(enemies).sort(sortDeterministic);
      case "rearmost_enemy": {
        var rearPool = enemies;
        if (entry && entry.tile_zone === "column") {
          var colKeys = resolveTileZoneKeys("column", mapPreset, origin, entry);
          if (colKeys.length) {
            var colKeySet = Object.create(null);
            for (var ck = 0; ck < colKeys.length; ck++) {
              colKeySet[colKeys[ck]] = true;
            }
            rearPool = enemies.filter(function (u) {
              return Boolean(colKeySet[u.tileKey]);
            });
          } else {
            var originColX = origin.q + origin.r / 2;
            rearPool = enemies.filter(function (u) {
              return Math.abs(u.q + u.r / 2 - originColX) <= 0.51;
            });
          }
          if (!rearPool.length) return [];
        }
        return sortByRearmost(rearPool, enemySide).slice(0, count);
      }
      case "frontmost_enemy":
        return sortByFrontmost(enemies, enemySide).slice(0, count);
      case "nearest_enemy":
        return sortByDistance(enemies, origin.q, origin.r, false).slice(0, count);
      case "farthest_enemy":
        return sortByDistance(enemies, origin.q, origin.r, true).slice(0, count);
      case "mirrored_enemy":
        return resolveMirroredEnemy(
          origin,
          enemies,
          mapPreset && mapPreset.mirror_axis,
          entry,
          origin.slug
        );
      case "enemy_cluster":
        return resolveEnemyCluster(enemies);
      case "frontmost_ally": {
        var pool = allies.filter(function (u) {
          return entry.tile_zone === "adjacent_ring"
            ? u.tileKey !== origin.tileKey && hexDist(origin.q, origin.r, u.q, u.r) <= 1
            : true;
        });
        if (!pool.length) return [];
        return sortByFrontmost(pool, side).slice(0, count);
      }
      case "rearmost_ally":
        return sortByRearmost(allies, side).slice(0, count);
      case "farthest_ally": {
        var others = allies.filter(function (u) {
          return u.tileKey !== origin.tileKey;
        });
        if (!others.length) return [];
        return sortByDistance(others, origin.q, origin.r, true).slice(0, count);
      }
      case "adjacent_allies": {
        var otherAllies = allies.filter(function (u) {
          return u.tileKey !== origin.tileKey;
        });
        if (typeof entry.count === "number" && entry.count > 0) {
          var adj1 = otherAllies.filter(function (u) {
            return hexDist(origin.q, origin.r, u.q, u.r) === 1;
          });
          if (adj1.length) {
            return sortByFrontmost(adj1, side).slice(0, entry.count);
          }
          return sortByDistance(otherAllies, origin.q, origin.r, false).slice(0, entry.count);
        }
        return otherAllies
          .filter(function (u) {
            return hexDist(origin.q, origin.r, u.q, u.r) <= 2;
          })
          .sort(sortDeterministic);
      }
      case "ally_behind":
        return findDirectionalAlly(origin, allies, side, true);
      case "ally_in_front":
        return findDirectionalAlly(origin, allies, side, false);
      case "linked_ally": {
        var linkOthers = allies.filter(function (u) {
          return u.tileKey !== origin.tileKey;
        });
        if (!linkOthers.length) return [];
        var sameBattlefieldRow = linkOthers.filter(function (u) {
          return u.q - u.r === origin.q - origin.r;
        });
        if (sameBattlefieldRow.length) {
          return sortByDistance(sameBattlefieldRow, origin.q, origin.r, false);
        }
        var sameRow = linkOthers.filter(function (u) {
          return u.r === origin.r;
        });
        if (sameRow.length) return sortByDistance(sameRow, origin.q, origin.r, false);
        var sameCol = linkOthers.filter(function (u) {
          return Math.abs(u.q + u.r / 2 - (origin.q + origin.r / 2)) <= 0.51;
        });
        if (sameCol.length) return sortByDistance(sameCol, origin.q, origin.r, false);
        return [sortByDistance(linkOthers, origin.q, origin.r, false)[0]];
      }
      default:
        return [];
    }
  }

  function resolveTileZoneKeys(zone, mapPreset, origin, entry) {
    if (!zone || !mapPreset || !Array.isArray(mapPreset.tiles)) return [];
    var tileByKey = buildTileMap(mapPreset);
    var includeWalls = Boolean(entry && entry.includeWalls);
    var keys = [];
    var side = origin.side;
    var fwd = forwardDeltaForSide(side);

    function addIfUsable(q, r) {
      var k = makeTileKey(q, r);
      if (isTileUsable(tileByKey[k], includeWalls)) {
        keys.push(k);
      }
    }

    switch (zone) {
      case "mirrored_tile": {
        var mc = getMirroredCoord(origin.q, origin.r, mapPreset.mirror_axis);
        addIfUsable(mc.q, mc.r);
        break;
      }
      case "adjacent_ring": {
        var tiles = mapPreset.tiles;
        for (var i = 0; i < tiles.length; i++) {
          var t = tiles[i];
          if (!isTileUsable(t, includeWalls)) continue;
          if (hexDist(origin.q, origin.r, t.q, t.r) === 1) {
            keys.push(makeTileKey(t.q, t.r));
          }
        }
        break;
      }
      case "behind_tiles": {
        var behindOffsets = getAdjacentDirectionalOffsets(side, true);
        for (var b = 0; b < behindOffsets.length; b++) {
          addIfUsable(origin.q + behindOffsets[b].dq, origin.r + behindOffsets[b].dr);
        }
        break;
      }
      case "front_cone": {
        var originX = origin.q + origin.r / 2;
        var coneTiles = mapPreset.tiles;
        for (var c = 0; c < coneTiles.length; c++) {
          var ct = coneTiles[c];
          if (!isTileUsable(ct, includeWalls)) continue;
          var steps = (ct.r - origin.r) * fwd;
          if (steps >= 1 && steps <= 4) {
            var cx = ct.q + ct.r / 2;
            if (Math.abs(cx - originX) <= steps * 0.55 + 1.05) {
              keys.push(makeTileKey(ct.q, ct.r));
            }
          }
        }
        break;
      }
      case "row": {
        var rowTiles = mapPreset.tiles;
        for (var rIdx = 0; rIdx < rowTiles.length; rIdx++) {
          var rt = rowTiles[rIdx];
          if (!isTileUsable(rt, includeWalls)) continue;
          if (rt.q - rt.r === origin.q - origin.r) {
            keys.push(makeTileKey(rt.q, rt.r));
          }
        }
        break;
      }
      case "column": {
        var colOriginX = origin.q + origin.r / 2;
        var colTiles = mapPreset.tiles;
        for (var colIdx = 0; colIdx < colTiles.length; colIdx++) {
          var colT = colTiles[colIdx];
          if (!isTileUsable(colT, includeWalls)) continue;
          var colX = colT.q + colT.r / 2;
          if (Math.abs(colX - colOriginX) <= 0.51) {
            keys.push(makeTileKey(colT.q, colT.r));
          }
        }
        break;
      }
      case "whole_map": {
        var allTiles = mapPreset.tiles;
        for (var w = 0; w < allTiles.length; w++) {
          var wt = allTiles[w];
          if (!isTileUsable(wt, includeWalls)) continue;
          keys.push(makeTileKey(wt.q, wt.r));
        }
        break;
      }
      default:
        break;
    }

    return keys;
  }

  function resolveStartOfBattleOverlay(
    mapPreset,
    sidesState,
    selectedSide,
    selectedTileKey,
    targetingData
  ) {
    var heroMarkers = Object.create(null);
    var tileHighlights = Object.create(null);
    var empty = { heroMarkers: heroMarkers, tileHighlights: tileHighlights };

    if (!mapPreset || !sidesState || !selectedSide || !selectedTileKey || !targetingData) {
      return empty;
    }

    var sideObj = sidesState[selectedSide];
    var placement = sideObj && sideObj.placements && sideObj.placements[selectedTileKey];
    if (!placement || !placement.slug) {
      return empty;
    }

    var heroData = targetingData.bySlug && targetingData.bySlug[placement.slug];
    if (!heroData || !Array.isArray(heroData.start_of_battle) || !heroData.start_of_battle.length) {
      return empty;
    }

    var originCoord = parseKey(selectedTileKey);
    if (isNaN(originCoord.q) || isNaN(originCoord.r)) {
      return empty;
    }

    var origin = {
      side: selectedSide,
      tileKey: selectedTileKey,
      q: originCoord.q,
      r: originCoord.r,
      slug: placement.slug,
      placement: placement,
    };

    var effectiveMode = placement.mode || getDefaultMode(heroData.modes);
    var allies = buildUnits(sidesState, selectedSide);
    var enemies = buildUnits(sidesState, getOppositeSide(selectedSide));
    var isTwins = placement.slug === "twins" || placement.slug === "elijah-and-lailah";
    var partner = isTwins ? findSupplementalTile(sideObj, placement.slug, "lailah") : null;
    var bondTiles = isTwins ? exactHexLineBetween(selectedTileKey, partner) || [] : [];

    function pushBadge(tileKey, badgeObj) {
      if (!heroMarkers[tileKey]) heroMarkers[tileKey] = [];
      var list = heroMarkers[tileKey];
      for (var i = 0; i < list.length; i++) {
        if (
          list[i].badge === badgeObj.badge &&
          list[i].skill_name === badgeObj.skill_name &&
          list[i].tone === badgeObj.tone
        ) {
          return;
        }
      }
      list.push(badgeObj);
    }

    function pushHighlight(tileKey, hlObj) {
      if (!tileHighlights[tileKey]) tileHighlights[tileKey] = [];
      var list = tileHighlights[tileKey];
      for (var i = 0; i < list.length; i++) {
        if (
          list[i].tone === hlObj.tone &&
          list[i].zone === hlObj.zone &&
          list[i].skill_name === hlObj.skill_name
        ) {
          return;
        }
      }
      list.push(hlObj);
    }

    var entries = heroData.start_of_battle;
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (!entry) continue;
      if (entry.mode && entry.mode !== effectiveMode) continue;
      if (placement.slug === "phraesto") {
        // The two actual contracts use exact directional positions, rendered
        // from the formation rather than the generic selector's fallback.
        if (entry.skill_name === "Crimson Contract") continue;
        if (entry.skill_name === "Enhance Force") {
          var illusion = findSupplementalTile(sideObj, placement.slug, "illusion");
          if (!illusion || parseKey(illusion).r !== origin.r) continue;
        }
      }

      var tone = normalizeTone(entry.tone);
      var skillName = entry.skill_name || "";
      var summary = entry.effect_summary || "";
      var badgeKey = String(entry.effect_badge || "").toLowerCase();

      if (entry.tile_zone) {
        var zoneKeys = resolveTileZoneKeys(entry.tile_zone, mapPreset, origin, entry);
        for (var z = 0; z < zoneKeys.length; z++) {
          pushHighlight(zoneKeys[z], {
            tone: tone,
            skill_name: skillName,
            zone: entry.tile_zone,
          });
        }
      }

      if (entry.selector) {
        var targets = isTwins && entry.selector === "linked_ally"
          ? allies.filter((unit) => bondTiles.includes(unit.tileKey))
          : resolveSelectorUnits(
            entry.selector,
            entry,
            origin,
            allies,
            enemies,
            mapPreset
          );
        for (var t = 0; t < targets.length; t++) {
          pushBadge(targets[t].tileKey, {
            badge: badgeKey,
            label: formatBadgeLabel(badgeKey),
            skill_name: skillName,
            effect_summary: summary,
            tone: tone,
          });
        }
      }
    }

    return { heroMarkers: heroMarkers, tileHighlights: tileHighlights };
  }

  // Exact formation lines have no rounding or alternative shortest paths.
  function exactHexLineBetween(aKey, bKey) {
    if (!aKey || !bKey || aKey === bKey) return null;
    var a = parseKey(aKey);
    var b = parseKey(bKey);
    var dq = b.q - a.q;
    var dr = b.r - a.r;
    if (dq && dr && dq + dr) return null;
    var steps = hexDist(a.q, a.r, b.q, b.r);
    var interior = [];
    for (var i = 1; i < steps; i++) {
      interior.push(makeTileKey(a.q + i * Math.sign(dq), a.r + i * Math.sign(dr)));
    }
    return interior;
  }

  function findSupplementalTile(board, owner, kind) {
    return (board.supplementals || []).find((unit) => unit.owner === owner && unit.kind === kind)?.tileKey;
  }

  function resolveFormationOverlay(sidesState, phantimals) {
    var links = [];
    var directions = [];
    var linkedTiles = new Set();
    for (var side of ["attack", "defense"]) {
      var board = sidesState[side] || {};
      var placements = board.placements || {};
      var addDirection = function (source, direction, label, ownerKey) {
        var origin = parseKey(source);
        var offset = getAdjacentDirectionalOffsets(side, direction === "behind")[0];
        var target = makeTileKey(origin.q + offset.dq, origin.r + offset.dr);
        directions.push({ source, target, offset, side, direction, label, ownerKey, active: !!placements[target] });
      };
      for (var [key, hero] of Object.entries(placements)) {
        var findExtra = (kind) => findSupplementalTile(board, hero.slug, kind);
        if (hero.slug === "twins" || hero.slug === "elijah-and-lailah") {
          var lailah = findExtra("lailah");
          var between = exactHexLineBetween(key, lailah);
          if (between) {
            links.push({ kind: "stellar-bond", from: key, to: lailah });
            between.filter((tile) => placements[tile]).forEach((tile) => linkedTiles.add(tile));
          }
        } else if (hero.slug === "zanie") {
          var a = findExtra("laser-turret-1");
          var b = findExtra("laser-turret-2");
          if (a && b) {
            var ac = parseKey(a);
            var bc = parseKey(b);
            if (hexDist(ac.q, ac.r, bc.q, bc.r) <= 2) links.push({ kind: "turret-beam", from: a, to: b });
          }
        } else if (hero.slug === "phraesto") {
          addDirection(key, "behind", "Energy Contract", key);
          var illusion = findExtra("illusion");
          if (illusion) addDirection(illusion, "behind", "Defense Contract", key);
        }
      }
      if (board.phantimalActive && board.phantimal?.tileKey) {
        var meta = (phantimals || []).find((entry) => entry.id === board.phantimal.id);
        if (meta) {
          addDirection(board.phantimal.tileKey, meta.spiritMark, "Spirit Mark", board.phantimal.tileKey);
          if (board.phantimalSub?.tileKey && meta.supplemental) {
            addDirection(board.phantimalSub.tileKey, meta.supplemental.spiritMark, "Spirit Mark", board.phantimalSub.tileKey);
          }
        }
      }
    }
    return { links, directions, linkedTiles };
  }

  /* ---------------- SVG overlay DOM helpers ---------------- */

  function createSvgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        el.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return el;
  }

  function clearOverlay(svgEl) {
    if (!svgEl || !svgEl.querySelectorAll) return;
    var old = svgEl.querySelectorAll(".mix-sob-highlights, .mix-sob-markers");
    for (var i = 0; i < old.length; i++) {
      if (old[i].parentNode) old[i].parentNode.removeChild(old[i]);
    }
    var titles = svgEl.querySelectorAll(".mix-hex-tile > title[data-sob-base-title]");
    for (var t = 0; t < titles.length; t++) {
      titles[t].textContent = titles[t].getAttribute("data-sob-base-title");
      titles[t].removeAttribute("data-sob-base-title");
    }
  }

  function pickPrimaryTone(highlights) {
    var bestTone = "ally";
    var bestPri = 0;
    for (var i = 0; i < highlights.length; i++) {
      var t = normalizeTone(highlights[i].tone);
      var p = TONE_PRIORITY[t] || 0;
      if (p > bestPri) {
        bestPri = p;
        bestTone = t;
      }
    }
    return bestTone;
  }

  function renderOverlay(
    svgEl,
    mapPreset,
    sidesState,
    selectedSide,
    selectedTileKey,
    targetingData,
    phantimals
  ) {
    clearOverlay(svgEl);
    if (!svgEl || !mapPreset || !mixMap || typeof document === "undefined") {
      return { heroMarkers: {}, tileHighlights: {} };
    }

    var overlay = resolveStartOfBattleOverlay(
      mapPreset,
      sidesState,
      selectedSide,
      selectedTileKey,
      targetingData
    );
    if (selectedSide && selectedTileKey) {
      resolveFormationOverlay(sidesState, phantimals).directions
        .filter((marker) => marker.side === selectedSide && marker.active &&
          (marker.ownerKey === selectedTileKey || marker.source === selectedTileKey))
        .forEach((marker) => {
          (overlay.heroMarkers[marker.target] ||= []).push({
            label: marker.label,
            skill_name: marker.label,
            effect_summary: "Ally one tile " + marker.direction,
            tone: "ally",
          });
        });
    }

    var hlKeys = Object.keys(overlay.tileHighlights);
    var mkKeys = Object.keys(overlay.heroMarkers);
    if (!hlKeys.length && !mkKeys.length) {
      return overlay;
    }

    var layout = mixMap.computeMapLayout(mapPreset, HEX_SIZE, HEX_PAD);

    if (hlKeys.length) {
      var hlGroup = createSvgEl("g", {
        class: "mix-sob-highlights",
        "pointer-events": "none",
      });
      for (var h = 0; h < hlKeys.length; h++) {
        var hk = hlKeys[h];
        var tile = layout.tileByKey[hk];
        if (!tile) continue;
        var list = overlay.tileHighlights[hk];
        var primaryTone = pickPrimaryTone(list);
        var poly = createSvgEl("polygon", {
          class: "mix-sob-tile-highlight mix-sob-tone--" + primaryTone,
          points: tile.points,
          "data-tile-key": hk,
        });
        var tipParts = [];
        for (var pIdx = 0; pIdx < list.length; pIdx++) {
          var item = list[pIdx];
          var label = item.skill_name ? item.skill_name + " (" + item.zone + ")" : item.zone;
          if (label && tipParts.indexOf(label) === -1) tipParts.push(label);
        }
        if (tipParts.length && svgEl.querySelector) {
          var tileTitleEl = svgEl.querySelector(
            '.mix-hex-tile[data-tile-key="' + hk + '"] > title'
          );
          if (tileTitleEl) {
            var baseTitle = tileTitleEl.getAttribute("data-sob-base-title");
            if (baseTitle === null) {
              baseTitle = tileTitleEl.textContent || "";
              tileTitleEl.setAttribute("data-sob-base-title", baseTitle);
            }
            tileTitleEl.textContent = baseTitle
              ? baseTitle + " · " + tipParts.join(" · ")
              : tipParts.join(" · ");
          }
        }
        hlGroup.appendChild(poly);
      }
      svgEl.appendChild(hlGroup);
    }

    if (mkKeys.length) {
      var mkGroup = createSvgEl("g", {
        class: "mix-sob-markers",
      });
      var pillH = 10;
      var gapX = 2;
      var gapY = 1.5;
      var perRow = 3;

      for (var m = 0; m < mkKeys.length; m++) {
        var mk = mkKeys[m];
        var mTile = layout.tileByKey[mk];
        if (!mTile) continue;
        var badges = overlay.heroMarkers[mk];
        if (!badges || !badges.length) continue;

        var tileGroup = createSvgEl("g", {
          class: "mix-sob-marker-group",
          "data-tile-key": mk,
        });

        var measured = [];
        for (var b = 0; b < badges.length; b++) {
          var bd = badges[b];
          var w = Math.max(22, bd.label.length * 4.0 + 7);
          measured.push({ badge: bd, width: w });
        }

        // Split into rows of at most `perRow` pills so multiple effects never overlap
        var rows = [];
        for (var idx = 0; idx < measured.length; idx += perRow) {
          rows.push(measured.slice(idx, idx + perRow));
        }

        var bottomY = mTile.cy - HEX_SIZE * 0.56;
        for (var rIdx = rows.length - 1; rIdx >= 0; rIdx--) {
          var row = rows[rIdx];
          var rowW = 0;
          for (var rw = 0; rw < row.length; rw++) {
            rowW += row[rw].width;
            if (rw > 0) rowW += gapX;
          }
          var rowTop = bottomY - (rows.length - rIdx) * pillH - (rows.length - 1 - rIdx) * gapY;
          var cursorX = mTile.cx - rowW / 2;

          for (var cIdx = 0; cIdx < row.length; cIdx++) {
            var entryItem = row[cIdx];
            var badgeData = entryItem.badge;
            var pw = entryItem.width;
            var tone = normalizeTone(badgeData.tone);
            var pill = createSvgEl("g", {
              class: "mix-sob-badge mix-sob-tone--" + tone,
            });
            var tip = createSvgEl("title");
            tip.textContent = badgeData.skill_name
              ? badgeData.skill_name + ": " + badgeData.effect_summary
              : badgeData.effect_summary || badgeData.label;
            pill.appendChild(tip);

            pill.appendChild(
              createSvgEl("rect", {
                class: "mix-sob-badge-bg",
                x: cursorX.toFixed(1),
                y: rowTop.toFixed(1),
                width: pw.toFixed(1),
                height: pillH,
                rx: 3.5,
              })
            );
            var textEl = createSvgEl("text", {
              class: "mix-sob-badge-text",
              x: (cursorX + pw / 2).toFixed(1),
              y: (rowTop + pillH / 2 + 0.4).toFixed(1),
              "text-anchor": "middle",
              "dominant-baseline": "central",
            });
            textEl.textContent = badgeData.label;
            pill.appendChild(textEl);

            tileGroup.appendChild(pill);
            cursorX += pw + gapX;
          }
        }

        mkGroup.appendChild(tileGroup);
      }

      svgEl.appendChild(mkGroup);
    }

    return overlay;
  }

  var api = {
    BADGE_LABELS: BADGE_LABELS,
    getMirroredCoord: getMirroredCoord,
    exactHexLineBetween: exactHexLineBetween,
    resolveFormationOverlay: resolveFormationOverlay,
    resolveStartOfBattleOverlay: resolveStartOfBattleOverlay,
    renderOverlay: renderOverlay,
    clearOverlay: clearOverlay,
  };

  if (root) {
    root.AFKJ = root.AFKJ || {};
    root.AFKJ.mixTargeting = api;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : null);
