"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const map = require("../site/js/src/mix-map.js");
const suggest = require("../site/js/src/mix-suggest-ui.js");
const heroesView = require("../site/js/src/views-heroes.js");

function makeStorage(initial = {}) {
  const saved = new Map(Object.entries(initial));
  return {
    getItem: (key) => (saved.has(key) ? saved.get(key) : null),
    setItem: (key, value) => saved.set(key, value),
  };
}

test("configureHero and resetHeroConfig persist immediately and preserve excluded status", () => {
  const storage = makeStorage();

  // Configure a fresh hero at defaults
  suggest.configureHero(storage, "eironn");
  let raw = suggest.readRawPreferences(storage);
  assert.deepEqual(raw.eironn, { ascension: map.DEFAULT_ASCENSION, exTier: map.DEFAULT_EX });
  assert.equal(suggest.isHeroConfigured(raw.eironn), true);

  // Update only EX level, keeping ascension
  suggest.configureHero(storage, "eironn", { exTier: "20" });
  raw = suggest.readRawPreferences(storage);
  assert.deepEqual(raw.eironn, { ascension: map.DEFAULT_ASCENSION, exTier: "20" });

  // Reset removes key completely when not excluded
  suggest.resetHeroConfig(storage, "eironn");
  raw = suggest.readRawPreferences(storage);
  assert.equal(Object.hasOwn(raw, "eironn"), false);

  // Excluded-only hero starts unconfigured
  suggest.writePreferences(storage, { alna: { excluded: true } });
  raw = suggest.readRawPreferences(storage);
  assert.equal(suggest.isHeroConfigured(raw.alna), false);
  assert.equal(suggest.storedPlacementOverrides("alna", "attack", storage), undefined);

  // Explicitly configuring an excluded hero marks it configured even at defaults
  suggest.configureHero(storage, "alna");
  raw = suggest.readRawPreferences(storage);
  assert.equal(suggest.isHeroConfigured(raw.alna), true);
  assert.equal(raw.alna.excluded, true);
  assert.deepEqual(suggest.storedPlacementOverrides("alna", "attack", storage), {
    ascension: map.DEFAULT_ASCENSION,
    ex: map.DEFAULT_EX,
  });

  // Resetting an excluded hero preserves excluded: true and removes tier config
  suggest.resetHeroConfig(storage, "alna");
  raw = suggest.readRawPreferences(storage);
  assert.deepEqual(raw.alna, { excluded: true });
  assert.equal(suggest.isHeroConfigured(raw.alna), false);
  assert.equal(suggest.storedPlacementOverrides("alna", "attack", storage), undefined);
});

test("legacy excluded-only default entries stay unconfigured while custom excluded entries stay configured", () => {
  const storage = makeStorage();
  suggest.writePreferences(storage, {
    rowan: { ascension: map.DEFAULT_ASCENSION, exTier: map.DEFAULT_EX, excluded: true },
    shemira: { ascension: "paragon_2", exTier: "15", excluded: true },
  });
  const raw = suggest.readRawPreferences(storage);
  assert.equal(suggest.isHeroConfigured(raw.rowan), false);
  assert.equal(suggest.storedPlacementOverrides("rowan", "attack", storage), undefined);
  assert.equal(suggest.isHeroConfigured(raw.shemira), true);
  assert.deepEqual(suggest.storedPlacementOverrides("shemira", "attack", storage), {
    ascension: "paragon_2",
    ex: "15",
  });
});

test("partitionHeroes splits configured (sorted by ascension > ex > name) and unconfigured (alphabetical)", () => {
  const roster = [
    { slug: "rowan", name: "Rowan" },
    { slug: "alna", name: "Alna" },
    { slug: "eironn", name: "Eironn" },
    { slug: "shemira", name: "Shemira" },
    { slug: "brutus", name: "Brutus" },
    { slug: "cecia", name: "Cecia" },
  ];
  const rawPrefs = {
    shemira: { ascension: "paragon_1", exTier: "15" },
    brutus: { ascension: "paragon_1", exTier: "r2" },
    cecia: { ascension: "paragon_1", exTier: "15" },
    alna: { excluded: true },
    eironn: { ascension: map.DEFAULT_ASCENSION, exTier: map.DEFAULT_EX },
    rowan: { ascension: map.DEFAULT_ASCENSION, exTier: map.DEFAULT_EX, excluded: true },
  };
  const result = heroesView.partitionHeroes(roster, rawPrefs);
  assert.deepEqual(result.configured.map((h) => h.slug), ["brutus", "cecia", "shemira", "eironn"]);
  assert.deepEqual(result.unconfigured.map((h) => h.slug), ["alna", "rowan"]);
});

test("getExStarSpec maps EX and refinement tiers to star count and color", () => {
  assert.deepEqual(heroesView.getExStarSpec("0"), { count: 1, variant: "white" });
  assert.deepEqual(heroesView.getExStarSpec("5"), { count: 2, variant: "white" });
  assert.deepEqual(heroesView.getExStarSpec("10"), { count: 3, variant: "white" });
  assert.deepEqual(heroesView.getExStarSpec("15"), { count: 4, variant: "white" });
  assert.deepEqual(heroesView.getExStarSpec("20"), { count: 5, variant: "white" });
  assert.deepEqual(heroesView.getExStarSpec("25"), { count: 6, variant: "white" });
  assert.deepEqual(heroesView.getExStarSpec("r1"), { count: 6, variant: "pink" });
  assert.deepEqual(heroesView.getExStarSpec("r2"), { count: 6, variant: "gold" });
  assert.deepEqual(heroesView.getExStarSpec("r3"), { count: 6, variant: "purple" });
  assert.deepEqual(heroesView.getExStarSpec("r4"), { count: 6, variant: "crystal" });
});

test("getParagonVariant maps Paragon tiers to border color variants", () => {
  assert.equal(heroesView.getParagonVariant("epic"), null);
  assert.equal(heroesView.getParagonVariant("supreme_plus"), null);
  assert.equal(heroesView.getParagonVariant("paragon_1"), "pink");
  assert.equal(heroesView.getParagonVariant("paragon_2"), "gold");
  assert.equal(heroesView.getParagonVariant("paragon_3"), "purple");
  assert.equal(heroesView.getParagonVariant("paragon_4"), "crystal");
});

test("getAscensionRank and getExRank order tiers from lowest to highest", () => {
  assert.ok(map.getAscensionRank("paragon_4") > map.getAscensionRank("paragon_1"));
  assert.ok(map.getAscensionRank("paragon_1") > map.getAscensionRank("supreme_plus"));
  assert.ok(map.getAscensionRank("supreme_plus") > map.getAscensionRank("epic"));
  assert.equal(map.getAscensionRank("unknown"), map.getAscensionRank(map.DEFAULT_ASCENSION));

  assert.ok(map.getExRank("r4") > map.getExRank("r1"));
  assert.ok(map.getExRank("r1") > map.getExRank("25"));
  assert.ok(map.getExRank("25") > map.getExRank("10"));
  assert.ok(map.getExRank("10") > map.getExRank("0"));
  assert.equal(map.getExRank("unknown"), map.getExRank(map.DEFAULT_EX));
});
