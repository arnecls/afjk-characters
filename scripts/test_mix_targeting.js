#!/usr/bin/env node
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const mixMap = require("../site/js/src/mix-map.js");
const mixTargeting = require("../site/js/src/mix-targeting.js");

const mapsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "site", "data", "maps.json"), "utf8")
);
const targetingData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "site", "data", "mix-targeting.json"), "utf8")
);

const ARENA_1 = mixMap.getMapById(mapsData, "arena-1");
const ARENA_4 = mixMap.getMapById(mapsData, "arena-4");

function place(sides, mapDef, side, slug, key, overrides) {
  const res = mixMap.placeHeroOnSide(sides, mapDef, side, slug, key, overrides);
  assert.equal(res.ok, true, `Failed to place ${slug} on ${side} ${key}: ${res.reason}`);
  return res.mixSides;
}

function badgesAt(overlay, key) {
  return (overlay.heroMarkers[key] || []).map((b) => b.badge);
}

test("Reinier highlights mirrored tile even when empty and marks swap/link/debuff when occupied", () => {
  const reinierKey = "-1,2"; // mirrors to 1,-2 on arena-1 (axial_point 0,0)
  const mirrorKey = "1,-2";

  // Empty opponent side: mirrored tile is still highlighted, no swap/link/debuff markers
  let sides = mixMap.createDefaultMixSides();
  sides = place(sides, ARENA_1, "attack", "reinier", reinierKey);

  const emptyOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    reinierKey,
    targetingData
  );
  assert.ok(emptyOverlay.tileHighlights[mirrorKey], "Mirrored tile must highlight even when empty");
  assert.equal(emptyOverlay.tileHighlights[mirrorKey][0].tone, "special");
  assert.equal(emptyOverlay.tileHighlights[mirrorKey][0].zone, "mirrored_tile");
  assert.deepEqual(Object.keys(emptyOverlay.heroMarkers), []);

  // Occupied mirrored tile: swap, link, debuff badges appear on mirrored enemy
  sides = place(sides, ARENA_1, "defense", "lily-may", mirrorKey);
  const hitOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    reinierKey,
    targetingData
  );
  assert.ok(hitOverlay.tileHighlights[mirrorKey]);
  const badges = badgesAt(hitOverlay, mirrorKey);
  assert.ok(badges.includes("swap"), `Expected swap badge, got ${badges}`);
  assert.ok(badges.includes("link"), `Expected link badge, got ${badges}`);
  assert.ok(badges.includes("debuff"), `Expected debuff badge, got ${badges}`);
  for (const b of hitOverlay.heroMarkers[mirrorKey]) {
    assert.ok(b.skill_name.length > 0);
    assert.ok(b.effect_summary.length > 0);
  }
});

test("Vala marks farthest enemy and Silvina marks/damages mirrored enemy plus shields self", () => {
  let sides = mixMap.createDefaultMixSides();
  const valaKey = "-2,2";
  const nearDef = "1,-1";
  const farDef = "3,-4";
  sides = place(sides, ARENA_1, "attack", "vala", valaKey);
  sides = place(sides, ARENA_1, "defense", "thoran", nearDef);
  sides = place(sides, ARENA_1, "defense", "lily-may", farDef);

  const valaOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    valaKey,
    targetingData
  );
  assert.deepEqual(badgesAt(valaOverlay, farDef), ["mark"]);
  assert.deepEqual(badgesAt(valaOverlay, nearDef), []);

  // Silvina on -1,2 -> mirrored tile 1,-2 (nearest enemy if empty is nearDef 1,-1)
  let sSides = mixMap.createDefaultMixSides();
  const silvinaKey = "-1,2";
  sSides = place(sSides, ARENA_1, "attack", "silvina", silvinaKey);
  sSides = place(sSides, ARENA_1, "defense", "lily-may", nearDef);
  sSides = place(sSides, ARENA_1, "defense", "thoran", farDef);

  const silvinaOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sSides,
    "attack",
    silvinaKey,
    targetingData
  );
  assert.ok(silvinaOverlay.tileHighlights["1,-2"], "Silvina should highlight mirrored tile");
  assert.ok(badgesAt(silvinaOverlay, nearDef).includes("mark"));
  assert.ok(badgesAt(silvinaOverlay, nearDef).includes("damage"));
  assert.ok(badgesAt(silvinaOverlay, silvinaKey).includes("shield"));
});

test("Dunlingr switches between spellbind (cc) and curelock (debuff) and protects farthest ally", () => {
  let sides = mixMap.createDefaultMixSides();
  const dunKey = "-1,2";
  const nearAlly = "-1,3";
  const farAlly = "-4,3";
  const defKey = "1,-2";

  sides = place(sides, ARENA_1, "attack", "dunlingr", dunKey, { mode: "spellbind" });
  sides = place(sides, ARENA_1, "attack", "eironn", nearAlly);
  sides = place(sides, ARENA_1, "attack", "rowan", farAlly);
  sides = place(sides, ARENA_1, "defense", "thoran", defKey);

  const spellbindOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    dunKey,
    targetingData
  );
  assert.ok(badgesAt(spellbindOverlay, defKey).includes("cc"));
  assert.ok(!badgesAt(spellbindOverlay, defKey).includes("debuff"));
  assert.ok(badgesAt(spellbindOverlay, defKey).includes("damage"));
  assert.ok(badgesAt(spellbindOverlay, farAlly).includes("immunity"));
  assert.ok(!badgesAt(spellbindOverlay, nearAlly).includes("immunity"));

  // Switch mode to curelock
  const updated = mixMap.updatePlacementConfig(sides, "attack", dunKey, { mode: "curelock" });
  const curelockOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    updated.mixSides,
    "attack",
    dunKey,
    targetingData
  );
  assert.ok(badgesAt(curelockOverlay, defKey).includes("debuff"));
  assert.ok(!badgesAt(curelockOverlay, defKey).includes("cc"));
  assert.ok(badgesAt(curelockOverlay, defKey).includes("damage"));
  assert.ok(badgesAt(curelockOverlay, farAlly).includes("immunity"));
});

test("Eironn selects densest enemy cluster within 2 hexes", () => {
  // Use Arena IV where defense has a backline pocket (2,-4, 3,-4, 3,-3) and a far right flank pocket (1,2)
  const eironnKey = "-2,3";

  let cSides = mixMap.createDefaultMixSides();
  cSides = place(cSides, ARENA_4, "attack", "eironn", eironnKey);
  cSides = place(cSides, ARENA_4, "defense", "thoran", "2,-4");
  cSides = place(cSides, ARENA_4, "defense", "lily-may", "3,-4");
  cSides = place(cSides, ARENA_4, "defense", "rowan", "3,-3");
  cSides = place(cSides, ARENA_4, "defense", "vala", "1,2");

  const overlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_4,
    cSides,
    "attack",
    eironnKey,
    targetingData
  );
  assert.ok(badgesAt(overlay, "2,-4").includes("cc"));
  assert.ok(badgesAt(overlay, "3,-4").includes("cc"));
  assert.ok(badgesAt(overlay, "3,-3").includes("cc"));
  assert.deepEqual(badgesAt(overlay, "1,2"), []);
});

test("Sonja and Rowan resolve adjacent_allies and adjacent_ring", () => {
  let sides = mixMap.createDefaultMixSides();
  const sonjaKey = "-1,2";
  const atk1 = "-2,2";
  const atk2 = "-1,1";
  const atk3 = "-1,3";
  const farAtk = "-4,2"; // dist 3 from -1,2

  sides = place(sides, ARENA_1, "attack", "sonja", sonjaKey);
  sides = place(sides, ARENA_1, "attack", "thoran", atk1);
  sides = place(sides, ARENA_1, "attack", "eironn", atk2);
  sides = place(sides, ARENA_1, "attack", "lily-may", atk3);
  sides = place(sides, ARENA_1, "attack", "vala", farAtk);

  const sonjaOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    sonjaKey,
    targetingData
  );
  assert.ok(Object.keys(sonjaOverlay.tileHighlights).length > 0);
  // Sonja links at most 2 adjacent allies
  const markedKeys = Object.keys(sonjaOverlay.heroMarkers);
  assert.equal(markedKeys.length, 2);
  assert.ok(!markedKeys.includes(farAtk));

  // Rowan heals allies within 2 tiles
  let rSides = mixMap.createDefaultMixSides();
  rSides = place(rSides, ARENA_1, "attack", "rowan", sonjaKey);
  rSides = place(rSides, ARENA_1, "attack", "thoran", atk1);
  rSides = place(rSides, ARENA_1, "attack", "eironn", atk2);
  rSides = place(rSides, ARENA_1, "attack", "vala", farAtk); // dist 3

  const rowanOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    rSides,
    "attack",
    sonjaKey,
    targetingData
  );
  assert.ok(badgesAt(rowanOverlay, atk1).includes("heal"));
  assert.ok(badgesAt(rowanOverlay, atk2).includes("heal"));
  assert.deepEqual(badgesAt(rowanOverlay, farAtk), []);
});

test("Evie targets self with immunity, highlights mirrored tile, and summons on rearmost ally", () => {
  let sides = mixMap.createDefaultMixSides();
  const evieKey = "-1,1";
  const backAlly = "-2,4";
  sides = place(sides, ARENA_1, "attack", "evie", evieKey);
  sides = place(sides, ARENA_1, "attack", "rowan", backAlly);

  const overlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    evieKey,
    targetingData
  );
  assert.ok(badgesAt(overlay, evieKey).includes("immunity"));
  assert.ok(overlay.tileHighlights["1,-1"], "Evie should highlight mirrored tile");
  assert.ok(badgesAt(overlay, backAlly).includes("summon"));
});

test("Empty opponent side and hero without SOB rules do not crash", () => {
  let sides = mixMap.createDefaultMixSides();
  const key = "-1,2";
  sides = place(sides, ARENA_1, "attack", "vala", key);

  const emptyEnemyOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    key,
    targetingData
  );
  assert.deepEqual(Object.keys(emptyEnemyOverlay.heroMarkers), []);

  let noRuleSides = mixMap.createDefaultMixSides();
  noRuleSides = place(noRuleSides, ARENA_1, "attack", "unknown-hero-no-sob", key);
  const noRuleOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    noRuleSides,
    "attack",
    key,
    targetingData
  );
  assert.deepEqual(Object.keys(noRuleOverlay.heroMarkers), []);
  assert.deepEqual(Object.keys(noRuleOverlay.tileHighlights), []);
});

test("Wall and out-of-bounds tiles are filtered out of tile highlights", () => {
  const tileByKey = {};
  for (const t of ARENA_4.tiles) {
    tileByKey[mixMap.tileKey(t.q, t.r)] = t;
  }

  let sides = mixMap.createDefaultMixSides();
  const atkTile = mixMap.getDeployableTiles(ARENA_4, "attack")[0];
  const atkKey = mixMap.tileKey(atkTile.q, atkTile.r);
  sides = place(sides, ARENA_4, "attack", "dunlingr", atkKey, { mode: "spellbind" });

  const wholeOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_4,
    sides,
    "attack",
    atkKey,
    targetingData
  );
  const hlKeys = Object.keys(wholeOverlay.tileHighlights);
  assert.ok(hlKeys.length > 0);
  for (const hk of hlKeys) {
    assert.ok(tileByKey[hk], `Highlight key ${hk} must exist in map`);
    assert.notEqual(tileByKey[hk].type, "wall", `Highlight key ${hk} must not be a wall`);
  }

  // Test mirrored tile out of bounds using a tiny synthetic map
  const tinyMap = {
    id: "tiny",
    mirror_axis: { type: "axial_point", q_center: 0, r_center: 0 },
    tiles: [
      { q: 5, r: 5, type: "attacker" },
      { q: 0, r: 0, type: "wall" },
    ],
  };
  let tinySides = mixMap.createDefaultMixSides();
  tinySides.attack.placements["5,5"] = { slug: "reinier", ascension: "supreme_plus", ex: "10", mode: null };
  const oobOverlay = mixTargeting.resolveStartOfBattleOverlay(
    tinyMap,
    tinySides,
    "attack",
    "5,5",
    targetingData
  );
  assert.deepEqual(Object.keys(oobOverlay.tileHighlights), []);
});

test("Reinier returns 0 badges when mirrored tile is empty even with an off-mirror enemy", () => {
  const reinierKey = "-1,2"; // mirrors to 1,-2 on arena-1
  const mirrorKey = "1,-2";
  const offMirrorEnemy = "2,-2";

  let sides = mixMap.createDefaultMixSides();
  sides = place(sides, ARENA_1, "attack", "reinier", reinierKey);
  sides = place(sides, ARENA_1, "defense", "lily-may", offMirrorEnemy);

  const overlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    reinierKey,
    targetingData
  );
  assert.ok(overlay.tileHighlights[mirrorKey], "Empty mirrored tile must still be highlighted");
  assert.deepEqual(Object.keys(overlay.heroMarkers), [], "Reinier must not emit swap/link/debuff onto off-mirror enemy");
});

test("Thane filters rearmost_enemy to his column and ignores out-of-column enemies", () => {
  const thaneKey = "-1,2"; // x = 0.0
  // On arena-1: -1,2 has x = 0.0; column covers x in [-0.51, 0.51]
  const inColEnemy = "1,-2"; // x = 0.0 (in column)
  const inColRear = "2,-4"; // x = 0.0 (in column, rearmost)
  const outColRear = "4,-3"; // x = 2.5 (outside column)

  let sides = mixMap.createDefaultMixSides();
  sides = place(sides, ARENA_1, "attack", "thane", thaneKey);
  sides = place(sides, ARENA_1, "defense", "thoran", inColEnemy);
  sides = place(sides, ARENA_1, "defense", "lily-may", outColRear);

  const hitOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    thaneKey,
    targetingData
  );
  assert.ok(hitOverlay.tileHighlights[inColEnemy], "In-column enemy tile should be highlighted");
  assert.deepEqual(badgesAt(hitOverlay, inColEnemy), ["damage"]);
  assert.deepEqual(badgesAt(hitOverlay, outColRear), [], "Out-of-column enemy must be ignored");

  // Two enemies in column: targets the rearmost in-column enemy
  sides = place(sides, ARENA_1, "defense", "rowan", inColRear);
  const twoOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    sides,
    "attack",
    thaneKey,
    targetingData
  );
  assert.deepEqual(badgesAt(twoOverlay, inColRear), ["damage"]);
  assert.deepEqual(badgesAt(twoOverlay, inColEnemy), []);
  assert.deepEqual(badgesAt(twoOverlay, outColRear), []);

  // Only out-of-column enemy: returns 0 badges
  let emptyColSides = mixMap.createDefaultMixSides();
  emptyColSides = place(emptyColSides, ARENA_1, "attack", "thane", thaneKey);
  emptyColSides = place(emptyColSides, ARENA_1, "defense", "lily-may", outColRear);
  const emptyColOverlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    emptyColSides,
    "attack",
    thaneKey,
    targetingData
  );
  assert.ok(Object.keys(emptyColOverlay.tileHighlights).length > 0, "Column tiles still highlight");
  assert.deepEqual(Object.keys(emptyColOverlay.heroMarkers), [], "No badge when no enemy is in Thane's column");
});

test("Remaining selectors and tile zones resolve as expected", () => {
  // ally_behind + behind_tiles (Thoran & Thador: single tile (-1, +1) directly behind for Attack)
  let s1 = mixMap.createDefaultMixSides();
  const thoranKey = "-1,2";
  const behindAlly = "-2,3";
  const sideAlly = "-1,3";
  s1 = place(s1, ARENA_1, "attack", "thoran", thoranKey);
  s1 = place(s1, ARENA_1, "attack", "rowan", behindAlly);
  s1 = place(s1, ARENA_1, "attack", "eironn", sideAlly);
  const thoranOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s1, "attack", thoranKey, targetingData);
  assert.deepEqual(Object.keys(thoranOverlay.tileHighlights), [behindAlly], "behind_tiles should highlight only the single tile behind Thoran");
  assert.ok(badgesAt(thoranOverlay, behindAlly).includes("link"));
  assert.deepEqual(badgesAt(thoranOverlay, sideAlly), []);

  // Thador buffs only the 1 tile directly behind him
  let sThador = mixMap.createDefaultMixSides();
  sThador = place(sThador, ARENA_1, "attack", "thador", thoranKey);
  sThador = place(sThador, ARENA_1, "attack", "rowan", behindAlly);
  sThador = place(sThador, ARENA_1, "attack", "eironn", sideAlly);
  const thadorOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, sThador, "attack", thoranKey, targetingData);
  assert.deepEqual(Object.keys(thadorOverlay.tileHighlights), [behindAlly], "Thador must highlight only 1 tile behind him");
  assert.ok(badgesAt(thadorOverlay, behindAlly).includes("link"));
  assert.deepEqual(badgesAt(thadorOverlay, sideAlly), []);

  // ally_in_front (Fay: single tile (+1, -1) directly in front for Attack)
  let s2 = mixMap.createDefaultMixSides();
  const fayKey = "-2,3";
  const frontAlly = "-1,2";
  s2 = place(s2, ARENA_1, "attack", "fay", fayKey);
  s2 = place(s2, ARENA_1, "attack", "thoran", frontAlly);
  s2 = place(s2, ARENA_1, "attack", "rowan", "-1,3");
  const fayOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s2, "attack", fayKey, targetingData);
  assert.ok(badgesAt(fayOverlay, frontAlly).includes("buff"));
  assert.deepEqual(badgesAt(fayOverlay, "-1,3"), []);

  // linked_ally (Twins)
  let s3 = mixMap.createDefaultMixSides();
  const twinsKey = "-1,2";
  const sameRowAlly = "-2,2";
  const otherRowAlly = "-1,3";
  s3 = place(s3, ARENA_1, "attack", "twins", twinsKey);
  s3 = place(s3, ARENA_1, "attack", "rowan", sameRowAlly);
  s3 = place(s3, ARENA_1, "attack", "thoran", otherRowAlly);
  const twinsOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s3, "attack", twinsKey, targetingData);
  assert.ok(badgesAt(twinsOverlay, sameRowAlly).includes("link"));
  assert.ok(badgesAt(twinsOverlay, sameRowAlly).includes("buff"));
  assert.deepEqual(badgesAt(twinsOverlay, otherRowAlly), []);

  // frontmost_enemy + front_cone (Baden)
  let s4 = mixMap.createDefaultMixSides();
  const badenKey = "-1,2";
  const frontEnemy = "1,-1";
  const rearEnemy = "2,-3";
  s4 = place(s4, ARENA_1, "attack", "baden", badenKey);
  s4 = place(s4, ARENA_1, "defense", "thoran", frontEnemy);
  s4 = place(s4, ARENA_1, "defense", "lily-may", rearEnemy);
  const badenOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s4, "attack", badenKey, targetingData);
  assert.ok(Object.keys(badenOverlay.tileHighlights).length > 0, "front_cone should highlight tiles ahead");
  assert.ok(badgesAt(badenOverlay, frontEnemy).includes("damage"));
  assert.deepEqual(badgesAt(badenOverlay, rearEnemy), []);

  // frontmost_ally (Frieren)
  let s5 = mixMap.createDefaultMixSides();
  s5 = place(s5, ARENA_1, "attack", "frieren", "-1,3");
  s5 = place(s5, ARENA_1, "attack", "thoran", "-1,2");
  s5 = place(s5, ARENA_1, "attack", "rowan", "-2,3");
  const frierenOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s5, "attack", "-1,3", targetingData);
  assert.ok(badgesAt(frierenOverlay, "-1,2").includes("buff"));
  assert.deepEqual(badgesAt(frierenOverlay, "-2,3"), []);

  // all_allies (Lyca), all_enemies (Eryndor), all_units (Alna), nearest_enemy (Lorsan)
  let s6 = mixMap.createDefaultMixSides();
  s6 = place(s6, ARENA_1, "attack", "lyca", "-1,2");
  s6 = place(s6, ARENA_1, "attack", "eryndor", "-2,2");
  s6 = place(s6, ARENA_1, "attack", "alna", "-1,3");
  s6 = place(s6, ARENA_1, "attack", "lorsan", "-2,3");
  s6 = place(s6, ARENA_1, "defense", "thoran", "1,-1");
  s6 = place(s6, ARENA_1, "defense", "lily-may", "3,-4");

  const lycaOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s6, "attack", "-1,2", targetingData);
  assert.ok(badgesAt(lycaOverlay, "-1,2").includes("buff"));
  assert.ok(badgesAt(lycaOverlay, "-2,2").includes("buff"));
  assert.ok(badgesAt(lycaOverlay, "-1,3").includes("buff"));
  assert.ok(badgesAt(lycaOverlay, "-2,3").includes("buff"));
  assert.deepEqual(badgesAt(lycaOverlay, "1,-1"), []);

  const eryndorOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s6, "attack", "-2,2", targetingData);
  assert.ok(badgesAt(eryndorOverlay, "1,-1").includes("debuff"));
  assert.ok(badgesAt(eryndorOverlay, "3,-4").includes("debuff"));
  assert.deepEqual(badgesAt(eryndorOverlay, "-1,2"), []);

  const alnaOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s6, "attack", "-1,3", targetingData);
  assert.ok(badgesAt(alnaOverlay, "-1,2").includes("debuff"));
  assert.ok(badgesAt(alnaOverlay, "1,-1").includes("debuff"));
  assert.ok(badgesAt(alnaOverlay, "-1,3").includes("immunity"));
  assert.ok(badgesAt(alnaOverlay, "-2,3").includes("buff"), "Alna should mark same-row blessed ally (Winter Warrior)");

  const lorsanOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s6, "attack", "-2,3", targetingData);
  assert.ok(badgesAt(lorsanOverlay, "1,-1").includes("link"), "Lorsan should link nearest enemy");
  assert.ok(badgesAt(lorsanOverlay, "3,-4").includes("link"), "Lorsan should link farthest enemy");

  // row tile_zone (Phraesto)
  let s7 = mixMap.createDefaultMixSides();
  s7 = place(s7, ARENA_1, "attack", "phraesto", "-1,2");
  const phraestoOverlay = mixTargeting.resolveStartOfBattleOverlay(ARENA_1, s7, "attack", "-1,2", targetingData);
  const rowHighlights = Object.keys(phraestoOverlay.tileHighlights).filter((k) =>
    phraestoOverlay.tileHighlights[k].some((h) => h.zone === "row")
  );
  assert.ok(rowHighlights.length >= 2, "row zone should highlight multiple tiles in row r=2");
  for (const rk of rowHighlights) {
    assert.equal(mixMap.parseTileKey(rk).r, 2, `row highlight ${rk} must share r=2`);
  }
});

test("All 22 Arena presets resolve overlays cleanly without out-of-bounds or wall highlights", () => {
  assert.equal(mapsData.maps.length, 22, `Expected 22 Arena presets, got ${mapsData.maps.length}`);
  const sampleHeroes = ["reinier", "thane", "dunlingr", "eironn", "phraesto", "baden", "lyca"];

  for (const mapDef of mapsData.maps) {
    const tileByKey = {};
    for (const t of mapDef.tiles) {
      tileByKey[mixMap.tileKey(t.q, t.r)] = t;
    }
    const atkTiles = mixMap.getDeployableTiles(mapDef, "attack");
    const defTiles = mixMap.getDeployableTiles(mapDef, "defense");
    assert.ok(atkTiles.length > 0 && defTiles.length > 0, `${mapDef.id} must have deployable tiles`);

    const atkKey = mixMap.tileKey(atkTiles[0].q, atkTiles[0].r);
    const defKey = mixMap.tileKey(defTiles[0].q, defTiles[0].r);

    for (const slug of sampleHeroes) {
      let sides = mixMap.createDefaultMixSides();
      sides = place(sides, mapDef, "attack", slug, atkKey);
      sides = place(sides, mapDef, "defense", "lily-may", defKey);

      const overlay = mixTargeting.resolveStartOfBattleOverlay(
        mapDef,
        sides,
        "attack",
        atkKey,
        targetingData
      );
      for (const hk of Object.keys(overlay.tileHighlights)) {
        assert.ok(tileByKey[hk], `${mapDef.id}/${slug}: highlight ${hk} out of bounds`);
        assert.notEqual(tileByKey[hk].type, "wall", `${mapDef.id}/${slug}: highlight ${hk} hits a wall`);
      }
      for (const mk of Object.keys(overlay.heroMarkers)) {
        assert.ok(tileByKey[mk], `${mapDef.id}/${slug}: marker ${mk} out of bounds`);
      }
    }
  }
});
