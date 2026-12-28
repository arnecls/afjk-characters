#!/usr/bin/env node
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const mixMap = require("../site/js/src/mix-map.js");
const combatSim = require("../site/js/src/combat-sim.js");
const mixSimUi = require("../site/js/src/mix-sim-ui.js");

const DATA_DIR = path.join(__dirname, "..", "site", "data");
const mapsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "maps.json"), "utf8"));
const combatBundle = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "combat-sim.json"), "utf8"));

const ARENA_1 = mixMap.getMapById(mapsData, "arena-1");
const ARENA_2 = mixMap.getMapById(mapsData, "arena-2");

function pickHeroSlug(preferred) {
  for (const slug of preferred) {
    if (combatBundle.heroes && combatBundle.heroes[slug]) return slug;
  }
  return Object.keys(combatBundle.heroes)[0];
}

test("canSimulate gates on >= 1 placed hero on both sides", () => {
  assert.equal(mixSimUi.canSimulate(null), false);
  assert.equal(mixSimUi.canSimulate(undefined), false);

  let sides = mixMap.createDefaultMixSides();
  assert.equal(mixSimUi.canSimulate(sides), false, "0/0 should be disabled");

  const atkOnly = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "thoran");
  assert.equal(atkOnly.ok, true);
  assert.equal(mixSimUi.canSimulate(atkOnly.mixSides), false, "1/0 should be disabled");

  const defOnly = mixMap.addHeroToActiveSide(sides, ARENA_1, "defense", "eironn");
  assert.equal(defOnly.ok, true);
  assert.equal(mixSimUi.canSimulate(defOnly.mixSides), false, "0/1 should be disabled");

  const both = mixMap.addHeroToActiveSide(atkOnly.mixSides, ARENA_1, "defense", "eironn");
  assert.equal(both.ok, true);
  assert.equal(mixSimUi.canSimulate(both.mixSides), true, "1/1 should be enabled");

  // Entry without a slug should not count
  const emptySlugSides = {
    attack: { artifactId: "awakening", placements: { "0,2": { slug: "" } } },
    defense: { artifactId: "awakening", placements: { "0,-2": { slug: "eironn" } } },
  };
  assert.equal(mixSimUi.canSimulate(emptySlugSides), false);
});

test("computeBarWidthPct guards zero, NaN, negative, and overflow denominators", () => {
  assert.equal(mixSimUi.computeBarWidthPct(50, 100), 50);
  assert.equal(mixSimUi.computeBarWidthPct(1, 3), 33.3);
  assert.equal(mixSimUi.computeBarWidthPct(0, 0), 0);
  assert.equal(mixSimUi.computeBarWidthPct(100, 0), 0);
  assert.equal(mixSimUi.computeBarWidthPct(0, 100), 0);
  assert.equal(mixSimUi.computeBarWidthPct(NaN, 100), 0);
  assert.equal(mixSimUi.computeBarWidthPct(50, NaN), 0);
  assert.equal(mixSimUi.computeBarWidthPct(-10, 100), 0);
  assert.equal(mixSimUi.computeBarWidthPct(50, -100), 0);
  assert.equal(mixSimUi.computeBarWidthPct(Infinity, 100), 0);
  assert.equal(mixSimUi.computeBarWidthPct(250, 100), 100);
  assert.equal(Number.isNaN(mixSimUi.computeBarWidthPct(0, 0)), false);
});

test("formatCompactNumber produces clean human-readable values", () => {
  assert.equal(mixSimUi.formatCompactNumber(0), "0");
  assert.equal(mixSimUi.formatCompactNumber(850), "850");
  assert.equal(mixSimUi.formatCompactNumber(1200), "1.2K");
  assert.equal(mixSimUi.formatCompactNumber(12000), "12K");
  assert.equal(mixSimUi.formatCompactNumber(340000), "340K");
  assert.equal(mixSimUi.formatCompactNumber(1200000), "1.2M");
  assert.equal(mixSimUi.formatCompactNumber(2000000), "2M");
  assert.equal(mixSimUi.formatCompactNumber(2500000000), "2.5B");
  assert.equal(mixSimUi.formatCompactNumber(NaN), "0");
  assert.equal(mixSimUi.formatCompactNumber(-1500), "-1.5K");
});

test("formatDuration and formatFactionBonusLabel handle edge cases", () => {
  assert.equal(mixSimUi.formatDuration(24.5), "24.5s");
  assert.equal(mixSimUi.formatDuration(0), "0.0s");
  assert.equal(mixSimUi.formatDuration(NaN), "0.0s");
  assert.equal(mixSimUi.formatDuration(-5), "0.0s");

  assert.equal(mixSimUi.formatFactionBonusLabel("faction_5"), "+22%");
  assert.equal(mixSimUi.formatFactionBonusLabel("faction_4"), "+18%");
  assert.equal(mixSimUi.formatFactionBonusLabel("faction_3_2"), "+14%");
  assert.equal(mixSimUi.formatFactionBonusLabel("faction_3"), "+10%");
  assert.equal(mixSimUi.formatFactionBonusLabel("none"), "");
});

test("buildSimInput passes Ascension/EX/Mode/Artifact through to combatSim.simulate", () => {
  const atkSlug = pickHeroSlug(["dunlingr", "thoran", "brutus"]);
  const defSlug = pickHeroSlug(["eironn", "vala", "silvina"]);

  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.setSideArtifact(sides, "attack", "ironwall");
  sides = mixMap.setSideArtifact(sides, "defense", "starshard");

  const r1 = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", atkSlug, {
    ascension: "paragon_2",
    ex: "20",
    mode: "curelock",
  });
  assert.equal(r1.ok, true);
  sides = r1.mixSides;

  const r2 = mixMap.addHeroToActiveSide(sides, ARENA_1, "defense", defSlug, {
    ascension: "supreme_plus",
    ex: "15",
  });
  assert.equal(r2.ok, true);
  sides = r2.mixSides;

  const input = mixSimUi.buildSimInput(ARENA_1, sides, combatBundle);
  assert.equal(input.mapPreset, ARENA_1);
  assert.equal(input.bundle, combatBundle);
  assert.equal(input.attack.artifact, "ironwall");
  assert.equal(input.defense.artifact, "starshard");
  assert.equal(input.attack.heroes.length, 1);
  assert.equal(input.attack.heroes[0].slug, atkSlug);
  assert.equal(input.attack.heroes[0].ascension, "paragon_2");
  assert.equal(input.attack.heroes[0].exTier, "20");
  assert.equal(input.attack.heroes[0].mode, "curelock");
  assert.equal(input.defense.heroes[0].slug, defSlug);
  assert.equal(input.defense.heroes[0].exTier, "15");

  // Run live simulation end-to-end
  const result = combatSim.simulate(input);
  assert.ok(result.winner === "attack" || result.winner === "defense");
  assert.ok(result.reason === "elimination" || result.reason === "timeout");
  assert.ok(Number.isFinite(result.duration_s) && result.duration_s >= 0 && result.duration_s <= 90);
  assert.equal(result.sides.attack.artifact, "ironwall");
  assert.equal(result.sides.defense.artifact, "starshard");
  assert.equal(result.sides.attack.heroes.length, 1);
  assert.equal(result.sides.defense.heroes.length, 1);
  assert.ok(Array.isArray(result.events));
});

test("computeBoardSignature detects staleness on move, upgrade, artifact, and map switch", () => {
  let sides = mixMap.createDefaultMixSides();
  const atk1 = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "thoran");
  sides = atk1.mixSides;
  const atkKey = atk1.tileKey;

  const def1 = mixMap.addHeroToActiveSide(sides, ARENA_1, "defense", "eironn");
  sides = def1.mixSides;

  const baseSig = mixSimUi.computeBoardSignature(ARENA_1.id, sides);
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, sides), false);
  assert.equal(mixSimUi.isResultStale(null, ARENA_1.id, sides), false);

  // Move hero to another free deployable tile
  const freeTile = mixMap.firstFreeDeployableTile(ARENA_1, sides, "attack");
  const moved = mixMap.moveOrSwapHero(sides, ARENA_1, "attack", atkKey, freeTile);
  assert.equal(moved.ok, true);
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, moved.mixSides), true, "move must invalidate");

  // Upgrade change (ascension)
  const upgradedAsc = mixMap.updatePlacementConfig(sides, "attack", atkKey, { ascension: "paragon_4" });
  assert.equal(upgradedAsc.ok, true);
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, upgradedAsc.mixSides), true, "ascension change must invalidate");

  // Upgrade change (ex)
  const upgradedEx = mixMap.updatePlacementConfig(sides, "attack", atkKey, { ex: "r4" });
  assert.equal(upgradedEx.ok, true);
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, upgradedEx.mixSides), true, "ex change must invalidate");

  // Upgrade change (mode)
  const upgradedMode = mixMap.updatePlacementConfig(sides, "attack", atkKey, { mode: "spellbind" });
  assert.equal(upgradedMode.ok, true);
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, upgradedMode.mixSides), true, "mode change must invalidate");

  // Artifact change
  const changedArt = mixMap.setSideArtifact(sides, "defense", "confining");
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, changedArt), true, "artifact change must invalidate");

  // Map preset switch
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_2.id, sides), true, "map preset switch must invalidate");
});
