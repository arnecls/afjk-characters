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
  const reinierKey = "0,2"; // mirrors to 0,-2 on arena-1 (axial_point 0,0)
  const mirrorKey = "0,-2";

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
  const nearDef = "-1,-2";
  const farDef = "4,-3";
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

  // Silvina on 0,2 -> mirrored tile 0,-2 (nearest enemy if empty is nearDef -1,-2)
  let sSides = mixMap.createDefaultMixSides();
  const silvinaKey = "0,2";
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
  assert.ok(silvinaOverlay.tileHighlights["0,-2"], "Silvina should highlight mirrored tile");
  assert.ok(badgesAt(silvinaOverlay, nearDef).includes("mark"));
  assert.ok(badgesAt(silvinaOverlay, nearDef).includes("damage"));
  assert.ok(badgesAt(silvinaOverlay, silvinaKey).includes("shield"));
});

test("Dunlingr switches between spellbind (cc) and curelock (debuff) and protects farthest ally", () => {
  let sides = mixMap.createDefaultMixSides();
  const dunKey = "0,2";
  const nearAlly = "0,3";
  const farAlly = "-3,3";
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
  let sides = mixMap.createDefaultMixSides();
  const eironnKey = "0,2";
  const c1 = "1,-2";
  const c2 = "2,-2";
  const c3 = "1,-3";
  const isolated = "-1,-2"; // wait, dist from 1,-2 to -1,-2 is 2; use far corner
  const isolatedFar = "4,-3"; // dist from 1,-2 is 3

  sides = place(sides, ARENA_1, "attack", "eironn", eironnKey);
  sides = place(sides, ARENA_1, "defense", "thoran", c1);
  sides = place(sides, ARENA_1, "defense", "lily-may", c2);
  sides = place(sides, ARENA_1, "defense", "rowan", c3);
  sides = place(sides, ARENA_1, "defense", "vala", isolatedFar);

  // Move isolated to left side (-1,-2) while cluster is on right (3,-2, 4,-3, 3,-3)
  let cSides = mixMap.createDefaultMixSides();
  cSides = place(cSides, ARENA_1, "attack", "eironn", eironnKey);
  cSides = place(cSides, ARENA_1, "defense", "thoran", "3,-2");
  cSides = place(cSides, ARENA_1, "defense", "lily-may", "4,-3");
  cSides = place(cSides, ARENA_1, "defense", "rowan", "3,-3");
  cSides = place(cSides, ARENA_1, "defense", "vala", "-1,-2");

  const overlay = mixTargeting.resolveStartOfBattleOverlay(
    ARENA_1,
    cSides,
    "attack",
    eironnKey,
    targetingData
  );
  assert.ok(badgesAt(overlay, "3,-2").includes("cc"));
  assert.ok(badgesAt(overlay, "4,-3").includes("cc"));
  assert.ok(badgesAt(overlay, "3,-3").includes("cc"));
  assert.deepEqual(badgesAt(overlay, "-1,-2"), []);
});

test("Sonja and Rowan resolve adjacent_allies and adjacent_ring", () => {
  let sides = mixMap.createDefaultMixSides();
  const sonjaKey = "0,2";
  const adjFront1 = "0,1"; // invalid attack tile; use 0,2 -> adjacent attack tiles: -1,2, 1,2, 0,3, -1,3
  const atk1 = "-1,2";
  const atk2 = "1,2";
  const atk3 = "0,3";
  const farAtk = "-3,2"; // dist 3 from 0,2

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
  const evieKey = "1,2";
  const backAlly = "-2,3";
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
  assert.ok(overlay.tileHighlights["-1,-2"], "Evie should highlight mirrored tile");
  assert.ok(badgesAt(overlay, backAlly).includes("summon"));
});

test("Empty opponent side and hero without SOB rules do not crash", () => {
  let sides = mixMap.createDefaultMixSides();
  const key = "0,2";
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
