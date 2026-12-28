#!/usr/bin/env node
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const mixMap = require("../site/js/src/mix-map.js");
const mapsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "site", "data", "maps.json"), "utf8")
);
const targetingData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "site", "data", "mix-targeting.json"), "utf8")
);

const ARENA_1 = mixMap.getMapById(mapsData, "arena-1");
const ARENA_4 = mixMap.getMapById(mapsData, "arena-4");

const DUNLINGR_MODES = (targetingData.bySlug.dunlingr && targetingData.bySlug.dunlingr.modes) || [];
const EIRONN_MODES = (targetingData.bySlug.eironn && targetingData.bySlug.eironn.modes) || [];

test("tier ladders contain expected ascension and EX/refinement options", () => {
  assert.deepEqual(
    mixMap.ASCENSION_TIERS.map((t) => t.id),
    [
      "epic",
      "epic_plus",
      "legendary",
      "legendary_plus",
      "mythic",
      "mythic_plus",
      "supreme",
      "supreme_plus",
      "paragon_1",
      "paragon_2",
      "paragon_3",
      "paragon_4",
    ]
  );
  assert.deepEqual(
    mixMap.EX_TIERS.map((t) => t.id),
    ["0", "5", "10", "15", "20", "25", "r1", "r2", "r3", "r4"]
  );
});

test("createPlacement applies defaults and hero mode default", () => {
  const dunlingr = mixMap.createPlacement("dunlingr", DUNLINGR_MODES);
  assert.deepEqual(dunlingr, {
    slug: "dunlingr",
    ascension: "supreme_plus",
    ex: "10",
    mode: "spellbind",
  });

  const eironn = mixMap.createPlacement("eironn", EIRONN_MODES);
  assert.deepEqual(eironn, {
    slug: "eironn",
    ascension: "supreme_plus",
    ex: "10",
    mode: null,
  });

  const withoutModes = mixMap.createPlacement("thoran");
  assert.deepEqual(withoutModes, {
    slug: "thoran",
    ascension: "supreme_plus",
    ex: "10",
    mode: null,
  });
});

test("hasModes reports true for Dunlingr and false for Eironn", () => {
  assert.equal(mixMap.hasModes(DUNLINGR_MODES), true);
  assert.equal(mixMap.hasModes(EIRONN_MODES), false);
  assert.equal(mixMap.hasModes(null), false);
  assert.equal(mixMap.hasModes([]), false);
  assert.equal(mixMap.getDefaultModeId(DUNLINGR_MODES), "spellbind");
  assert.equal(mixMap.getDefaultModeId(EIRONN_MODES), null);
});

test("updatePlacementConfig isolates same hero placed on both Attack and Defense", () => {
  const atkTile = mixMap.getDeployableTiles(ARENA_1, "attack")[0];
  const defTile = mixMap.getDeployableTiles(ARENA_1, "defense")[0];
  const atkKey = mixMap.tileKey(atkTile.q, atkTile.r);
  const defKey = mixMap.tileKey(defTile.q, defTile.r);

  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "dunlingr", atkKey, {
    mode: mixMap.getDefaultModeId(DUNLINGR_MODES),
  }).mixSides;
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "defense", "dunlingr", defKey, {
    mode: mixMap.getDefaultModeId(DUNLINGR_MODES),
  }).mixSides;

  const updated = mixMap.updatePlacementConfig(sides, "defense", defKey, {
    ascension: "paragon_4",
    ex: "r4",
    mode: "curelock",
  });
  assert.equal(updated.ok, true);

  // Defense updated
  assert.deepEqual(updated.mixSides.defense.placements[defKey], {
    slug: "dunlingr",
    ascension: "paragon_4",
    ex: "r4",
    mode: "curelock",
  });
  // Attack remains completely untouched
  assert.deepEqual(updated.mixSides.attack.placements[atkKey], {
    slug: "dunlingr",
    ascension: "supreme_plus",
    ex: "10",
    mode: "spellbind",
  });
  // Original input state was not mutated
  assert.deepEqual(sides.defense.placements[defKey], {
    slug: "dunlingr",
    ascension: "supreme_plus",
    ex: "10",
    mode: "spellbind",
  });
});

test("config is preserved across same-side swap and map switch, and reset cleanly on replace", () => {
  const atkTiles = mixMap.getDeployableTiles(ARENA_1, "attack");
  const k1 = mixMap.tileKey(atkTiles[0].q, atkTiles[0].r);
  const k2 = mixMap.tileKey(atkTiles[1].q, atkTiles[1].r);

  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "dunlingr", k1, {
    mode: mixMap.getDefaultModeId(DUNLINGR_MODES),
  }).mixSides;
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "eironn", k2).mixSides;
  sides = mixMap.updatePlacementConfig(sides, "attack", k1, {
    ascension: "paragon_3",
    ex: "r2",
    mode: "curelock",
  }).mixSides;

  // Swap preserves Dunlingr's config on k2
  const swapped = mixMap.moveOrSwapHero(sides, ARENA_1, "attack", k1, k2);
  assert.equal(swapped.ok, true);
  assert.deepEqual(swapped.mixSides.attack.placements[k2], {
    slug: "dunlingr",
    ascension: "paragon_3",
    ex: "r2",
    mode: "curelock",
  });

  // Switch map preset preserves Dunlingr's config
  const remapped = mixMap.remapSidesToMap(swapped.mixSides, ARENA_4);
  const dunKeyAfterMapSwitch = mixMap.findTileKeyForSlug(remapped, "attack", "dunlingr");
  assert.ok(dunKeyAfterMapSwitch);
  assert.deepEqual(remapped.attack.placements[dunKeyAfterMapSwitch], {
    slug: "dunlingr",
    ascension: "paragon_3",
    ex: "r2",
    mode: "curelock",
  });

  // Replace resets ascension/ex to defaults and mode to replacement hero's default (null)
  const replaced = mixMap.replaceHeroAtTile(
    remapped,
    ARENA_4,
    "attack",
    dunKeyAfterMapSwitch,
    "thoran"
  );
  assert.equal(replaced.ok, true);
  assert.deepEqual(replaced.mixSides.attack.placements[dunKeyAfterMapSwitch], {
    slug: "thoran",
    ascension: "supreme_plus",
    ex: "10",
    mode: null,
  });

  // Replace with a mode hero sets its default mode while keeping ascension/ex defaults
  const replacedWithMode = mixMap.replaceHeroAtTile(
    replaced.mixSides,
    ARENA_4,
    "attack",
    dunKeyAfterMapSwitch,
    "dunlingr",
    { mode: mixMap.getDefaultModeId(DUNLINGR_MODES) }
  );
  assert.equal(replacedWithMode.ok, true);
  assert.deepEqual(replacedWithMode.mixSides.attack.placements[dunKeyAfterMapSwitch], {
    slug: "dunlingr",
    ascension: "supreme_plus",
    ex: "10",
    mode: "spellbind",
  });
});

test("short badge formatting handles defaults, max upgrades, and modes", () => {
  assert.equal(mixMap.ascensionShortLabel("epic"), "E");
  assert.equal(mixMap.ascensionShortLabel("epic_plus"), "E+");
  assert.equal(mixMap.ascensionShortLabel("legendary"), "L");
  assert.equal(mixMap.ascensionShortLabel("legendary_plus"), "L+");
  assert.equal(mixMap.ascensionShortLabel("mythic"), "M");
  assert.equal(mixMap.ascensionShortLabel("mythic_plus"), "M+");
  assert.equal(mixMap.ascensionShortLabel("supreme"), "S");
  assert.equal(mixMap.ascensionShortLabel("supreme_plus"), "S+");
  assert.equal(mixMap.ascensionShortLabel("paragon_4"), "P4");

  assert.equal(mixMap.exShortLabel("0"), "+0");
  assert.equal(mixMap.exShortLabel("10"), "+10");
  assert.equal(mixMap.exShortLabel("25"), "+25");
  assert.equal(mixMap.exShortLabel("r1"), "R1");
  assert.equal(mixMap.exShortLabel("r4"), "R4");

  const defaultBadge = mixMap.formatPlacementBadge(
    mixMap.createPlacement("dunlingr", DUNLINGR_MODES),
    DUNLINGR_MODES
  );
  assert.deepEqual(defaultBadge, {
    ascension: "S+",
    ex: "+10",
    combined: "S+ +10",
    mode: "S",
    modeLabel: "Spellbind",
    isDefault: true,
  });

  const maxBadge = mixMap.formatPlacementBadge(
    { slug: "dunlingr", ascension: "paragon_4", ex: "r4", mode: "curelock" },
    DUNLINGR_MODES
  );
  assert.deepEqual(maxBadge, {
    ascension: "P4",
    ex: "R4",
    combined: "P4 R4",
    mode: "C",
    modeLabel: "Curelock",
    isDefault: false,
  });

  const eironnBadge = mixMap.formatPlacementBadge(
    mixMap.createPlacement("eironn", EIRONN_MODES),
    EIRONN_MODES
  );
  assert.deepEqual(eironnBadge, {
    ascension: "S+",
    ex: "+10",
    combined: "S+ +10",
    mode: "",
    modeLabel: "",
    isDefault: true,
  });

  const rawModeHeroBadge = mixMap.formatPlacementBadge(
    { slug: "dunlingr", ascension: "supreme_plus", ex: "10", mode: null },
    DUNLINGR_MODES
  );
  assert.deepEqual(rawModeHeroBadge, {
    ascension: "S+",
    ex: "+10",
    combined: "S+ +10",
    mode: "S",
    modeLabel: "Spellbind",
    isDefault: true,
  });
});
