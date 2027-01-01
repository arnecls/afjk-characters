"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const map = require("../site/js/src/mix-map.js");
const suggest = require("../site/js/src/mix-suggest-ui.js");

const arena = map.getMapById(require("../site/data/maps.json"), "arena-1");

test("the browser enables Suggest only for five opponents, in either direction", () => {
  for (const playerSide of ["attack", "defense"]) {
    let sides = map.createDefaultMixSides();
    const enemy = map.oppositeSide(playerSide);
    for (let i = 0; i < 5; i++) {
      assert.equal(suggest.canSuggest(sides, playerSide), false);
      sides = map.addHeroToActiveSide(sides, arena, enemy, `enemy-${i}`).mixSides;
    }
    assert.equal(suggest.canSuggest(sides, playerSide), true);
    assert.equal(suggest.canSuggest(sides, enemy), false);
  }
});

test("round two sends new candidates and retains round-one edits and locked heroes", () => {
  const hero = (slug, roleCategory, pvp) => ({ slug, roleCategory, prydwenTiers: { pvp } });
  const heroes = [
    hero("tank", "tank", "A"),
    hero("alna", "tank", "S+"),
    hero("smokey-and-meerky", "support", "S"),
    ...Array.from({ length: 20 }, (_, i) => hero(`option-${i}`, "specialist", "B")),
  ];
  let sides = map.createDefaultMixSides();
  sides = map.addHeroToActiveSide(sides, arena, "attack", "tank", { ascension: "paragon_3", ex: "r2" }).mixSides;
  for (let i = 0; i < 5; i++) {
    sides = map.addHeroToActiveSide(sides, arena, "defense", `enemy-${i}`).mixSides;
  }
  const ranked = suggest.rankCounterCandidates(heroes, sides, "attack", {
    suggestedCounters: {
      "enemy-0": ["alna", "smokey-and-meerky"],
      "enemy-1": ["smokey-and-meerky"],
    },
  });
  assert.deepEqual(ranked.slice(0, 2).map(({ hero }) => hero.slug), ["smokey-and-meerky", "alna"]);
  const preferences = {
    "smokey-and-meerky": { ascension: "paragon_2", exTier: "15" },
    alna: { excluded: true },
  };
  const first = suggest.eligibleCandidates(ranked.slice(0, 12), preferences, 1);
  const second = suggest.eligibleCandidates(ranked.slice(12, 24), preferences, 2);
  const input = suggest.buildSuggestInput(arena, sides, "attack", { mode: "classic" }, [...first, ...second], false, true);
  assert.equal(input.timeBudgetMs, 5000);
  assert.equal(input.skipPriorRounds, true);
  assert.equal(input.opposingSide.heroes.length, 5);
  assert.equal(input.lockedHeroes[0].slug, "tank");
  assert.equal(input.lockedHeroes[0].ascension, "paragon_3");
  assert.equal(input.lockedHeroes[0].exTier, "r2");
  assert.deepEqual(input.candidates[0], {
    slug: "smokey-meerky", ascension: "paragon_2", exTier: "15", mode: null, counterScore: 2, round: 1,
  });
  assert.ok(!input.candidates.some(({ slug }) => slug === "alna" || slug === "tank"));
  assert.ok(input.candidates.some(({ round }) => round === 2));
  assert.equal(new Set(input.candidates.map(({ slug }) => slug)).size, input.candidates.length);
});

test("saved candidate investment and exclusion survive reopening; invalid tiers use defaults", () => {
  const saved = new Map();
  const storage = {
    getItem: (key) => saved.get(key),
    setItem: (key, value) => saved.set(key, value),
  };
  suggest.writePreferences(storage, {
    alna: { ascension: "paragon_4", exTier: "r3", excluded: true },
    rowan: { ascension: "not-an-ascension", exTier: "missing" },
  });
  const reopened = suggest.readPreferences(storage);
  assert.deepEqual(reopened.alna, { ascension: "paragon_4", exTier: "r3", excluded: true });
  assert.deepEqual(reopened.rowan, { ascension: "supreme_plus", exTier: "10", excluded: false });
  assert.deepEqual(
    suggest.eligibleCandidates([{ hero: { slug: "alna" }, counterScore: 2 }], reopened, 1),
    [],
  );
});

test("storedPlacementOverrides applies saved ascension and EX on the attack side only", () => {
  const saved = new Map();
  const storage = {
    getItem: (key) => saved.get(key),
    setItem: (key, value) => saved.set(key, value),
  };
  suggest.writePreferences(storage, {
    alna: { ascension: "paragon_3", exTier: "r2", excluded: false },
  });

  assert.deepEqual(suggest.storedPlacementOverrides("alna", "attack", storage), {
    ascension: "paragon_3",
    ex: "r2",
  });
  assert.equal(suggest.storedPlacementOverrides("alna", "defense", storage), undefined);
  assert.equal(suggest.storedPlacementOverrides("eironn", "attack", storage), undefined);

  let sides = map.createDefaultMixSides();
  const atk = map.placeHeroOnSide(
    sides,
    arena,
    "attack",
    "alna",
    null,
    suggest.storedPlacementOverrides("alna", "attack", storage),
  );
  assert.equal(atk.mixSides.attack.placements[atk.tileKey].ascension, "paragon_3");
  assert.equal(atk.mixSides.attack.placements[atk.tileKey].ex, "r2");

  const def = map.placeHeroOnSide(
    atk.mixSides,
    arena,
    "defense",
    "alna",
    null,
    suggest.storedPlacementOverrides("alna", "defense", storage),
  );
  assert.equal(def.mixSides.defense.placements[def.tileKey].ascension, map.DEFAULT_ASCENSION);
  assert.equal(def.mixSides.defense.placements[def.tileKey].ex, map.DEFAULT_EX);
});

test("mirror heroes and configured high-investment heroes surface inside the first two rounds", () => {
  const heroes = require("../site/data/heroes-index.json").heroes;
  const syn = require("../site/data/mix-synergy-index.json");
  let sides = map.createDefaultMixSides();
  for (const [slug, tile] of [
    ["gwyneth", "3,-4"],
    ["thador", "2,-3"],
    ["rolan", "2,-4"],
    ["alna", "4,-3"],
    ["evie", "3,-3"],
  ]) {
    sides = map.placeHeroOnSide(sides, arena, "defense", slug, tile).mixSides;
  }
  const rawPrefs = {
    evie: { configured: true, ascension: "paragon_4", exTier: "25" },
    thador: { configured: true, ascension: "paragon_4", exTier: "r4" },
    gwyneth: { configured: true, ascension: "paragon_4", exTier: "r4" },
    alna: { configured: true, ascension: "supreme_plus", exTier: "25" },
    rolan: { configured: true, ascension: "paragon_1", exTier: "r1" },
  };
  const ranked = suggest.rankCounterCandidates(heroes, sides, "attack", syn, [], rawPrefs);
  const slugs = ranked.map((entry) => entry.hero.slug);
  for (const target of ["evie", "thador", "gwyneth", "alna", "rolan"]) {
    const idx = slugs.indexOf(target);
    assert.ok(idx >= 0 && idx < 24, `${target} should be in first 2 rounds, got rank ${idx + 1}`);
  }
  assert.equal(suggest.MAX_ROUNDS, 3);
  assert.equal(suggest.DEFAULT_TIME_BUDGET_MS, 5000);
});

test("round three candidate batching keeps up to 36 unique candidates", () => {
  const hero = (slug, roleCategory, pvp) => ({ slug, roleCategory, prydwenTiers: { pvp } });
  const heroes = Array.from({ length: 40 }, (_, i) => hero(`hero-${i}`, "specialist", "A"));
  let sides = map.createDefaultMixSides();
  for (let i = 0; i < 5; i++) {
    sides = map.addHeroToActiveSide(sides, arena, "defense", `enemy-${i}`).mixSides;
  }
  const ranked = suggest.rankCounterCandidates(heroes, sides, "attack", { suggestedCounters: {} });
  const r1 = suggest.eligibleCandidates(ranked.slice(0, 12), {}, 1);
  const r2 = suggest.eligibleCandidates(ranked.slice(12, 24), {}, 2);
  const r3 = suggest.eligibleCandidates(ranked.slice(24, 36), {}, 3);
  const payload = suggest.buildSuggestInput(arena, sides, "attack", { mode: "classic" }, [...r1, ...r2, ...r3], true, true);
  assert.equal(payload.candidates.length, 36);
  assert.equal(new Set(payload.candidates.map((c) => c.slug)).size, 36);
  assert.ok(payload.candidates.some((c) => c.round === 3));
  assert.equal(payload.skipPriorRounds, true);
});
