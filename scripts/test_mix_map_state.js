#!/usr/bin/env node
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const vm = require("node:vm");

const mixMap = require("../site/js/src/mix-map.js");
const mapsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "site", "data", "maps.json"), "utf8")
);

const ARENA_1 = mixMap.getMapById(mapsData, "arena-1");
const ARENA_4 = mixMap.getMapById(mapsData, "arena-4");

test("geometry: axialToPixel produces pointy-top coordinates and tileKey round-trips", () => {
  const origin = mixMap.axialToPixel(0, 0, 40);
  assert.equal(origin.x, 0);
  assert.equal(origin.y, 0);

  const p = mixMap.axialToPixel(1, 0, 40);
  assert.ok(Math.abs(p.x - 40 * Math.sqrt(3)) < 1e-6);
  assert.equal(p.y, 0);

  const key = mixMap.tileKey(-2, 3);
  assert.equal(key, "-2,3");
  assert.deepEqual(mixMap.parseTileKey(key), { q: -2, r: 3 });

  const layout = mixMap.computeMapLayout(ARENA_1, 38, 16);
  assert.equal(layout.tiles.length, ARENA_1.tiles.length);
  assert.ok(layout.viewBox.split(" ").length === 4);
});

test("placement cap: allows max 5 heroes per side", () => {
  let sides = mixMap.createDefaultMixSides();
  const heroes = ["h1", "h2", "h3", "h4", "h5", "h6"];
  for (let i = 0; i < 5; i++) {
    const res = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", heroes[i]);
    assert.equal(res.ok, true, "expected hero " + heroes[i] + " to place");
    sides = res.mixSides;
  }
  assert.equal(mixMap.getSideSlugCount(sides, "attack"), 5);

  const rejected = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "h6");
  assert.equal(rejected.ok, false);
  assert.equal(rejected.reason, "cap");
  assert.equal(mixMap.getSideSlugCount(rejected.mixSides, "attack"), 5);

  // Defense side still accepts its own 5 heroes
  const defRes = mixMap.addHeroToActiveSide(sides, ARENA_1, "defense", "h6");
  assert.equal(defRes.ok, true);
  assert.equal(mixMap.getSideSlugCount(defRes.mixSides, "defense"), 1);
});

test("duplicate rules: rejects same-side duplicate, allows opposite-side duplicate", () => {
  let sides = mixMap.createDefaultMixSides();
  const res1 = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "eironn");
  assert.equal(res1.ok, true);
  sides = res1.mixSides;

  const dupSame = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "eironn");
  assert.equal(dupSame.ok, false);
  assert.equal(dupSame.reason, "duplicate");

  const dupOpposite = mixMap.addHeroToActiveSide(sides, ARENA_1, "defense", "eironn");
  assert.equal(dupOpposite.ok, true);
  assert.deepEqual(mixMap.getSideSlugs(dupOpposite.mixSides, "attack"), ["eironn"]);
  assert.deepEqual(mixMap.getSideSlugs(dupOpposite.mixSides, "defense"), ["eironn"]);
});

test("counter mentions count each opposing hero once and switch with the active side", () => {
  const sides = {
    attack: { placements: { "0,1": { slug: "alna" } } },
    defense: { placements: { "0,-1": { slug: "tasi" }, "1,-1": { slug: "saida" } } },
  };
  const suggestions = {
    alna: ["eironn"],
    tasi: ["lily-may", "lily-may", "shemira"],
    saida: ["shemira", "frieren"],
  };
  assert.deepEqual({ ...mixMap.computeEnemyCounterCounts(sides, "attack", suggestions) }, {
    "lily-may": 1, shemira: 2, frieren: 1,
  });
  assert.deepEqual({ ...mixMap.computeEnemyCounterCounts(sides, "defense", suggestions) }, { eironn: 1 });
  assert.deepEqual({ ...mixMap.computeEnemyCounterCounts(sides, "attack") }, {});
});

test("map grid adds weighted mentions to existing tier scores without bypassing the filter", () => {
  const heroes = [
    { slug: "tier-pick", name: "Tier pick", tier: 3 },
    { slug: "counter-pick", name: "Counter pick", tier: 1 },
  ];
  const state = {
    mixSides: {
      attack: { placements: {} },
      defense: { placements: { "0,-1": { slug: "tasi" }, "1,-1": { slug: "saida" } } },
    },
    mixPlayerSide: "attack",
    mixFocus: {},
    mixConfig: { counterBonusWeight: 6 },
    mixSynergyIndex: { suggestedCounters: {
      tasi: ["counter-pick", "filtered-out"],
      saida: ["counter-pick"],
    } },
    heroBySlug: Object.fromEntries(heroes.map((hero) => [hero.slug, hero])),
  };
  const AFKJ = {
    state, mixMap, views: {}, utils: { escapeHtml: String },
    tiers: { getHeroPrydwenTiers: (hero) => ({ pvp: hero.tier }), prydwenTierRank: Number },
    router: { filteredHeroes: () => heroes },
  };
  const source = fs.readFileSync(path.join(__dirname, "../site/js/src/views-mix.js"), "utf8");
  vm.runInNewContext(source, { window: { AFKJ, matchMedia: () => ({}) } });
  const order = () => AFKJ.views.mix.mixSortedPoolHeroes().map((hero) => hero.slug).join(",");
  assert.equal(order(), "counter-pick,tier-pick");
  delete state.mixSides.defense.placements["1,-1"];
  assert.equal(order(), "tier-pick,counter-pick");
});

test("same-side move & swap preserve full HeroPlacement config", () => {
  const atkTiles = mixMap.getDeployableTiles(ARENA_1, "attack");
  const t1 = mixMap.tileKey(atkTiles[0].q, atkTiles[0].r);
  const t2 = mixMap.tileKey(atkTiles[1].q, atkTiles[1].r);
  const t3 = mixMap.tileKey(atkTiles[2].q, atkTiles[2].r);

  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "lily-may", t1, {
    ascension: "paragon_2",
    ex: "20",
    mode: "aggressive",
  }).mixSides;
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "smokey", t2, {
    ascension: "supreme_plus",
    ex: "15",
    mode: "support",
  }).mixSides;

  // Move to empty tile t3
  const moved = mixMap.moveOrSwapHero(sides, ARENA_1, "attack", t1, t3);
  assert.equal(moved.ok, true);
  assert.equal(moved.action, "move");
  assert.equal(moved.mixSides.attack.placements[t1], undefined);
  assert.deepEqual(moved.mixSides.attack.placements[t3], {
    slug: "lily-may",
    ascension: "paragon_2",
    ex: "20",
    mode: "aggressive",
  });

  // Swap t3 (lily-may) and t2 (smokey)
  const swapped = mixMap.moveOrSwapHero(moved.mixSides, ARENA_1, "attack", t3, t2);
  assert.equal(swapped.ok, true);
  assert.equal(swapped.action, "swap");
  assert.deepEqual(swapped.mixSides.attack.placements[t2], {
    slug: "lily-may",
    ascension: "paragon_2",
    ex: "20",
    mode: "aggressive",
  });
  assert.deepEqual(swapped.mixSides.attack.placements[t3], {
    slug: "smokey",
    ascension: "supreme_plus",
    ex: "15",
    mode: "support",
  });
});

test("invalid drops: rejects opposite side, wall, and walkable tiles", () => {
  const arena2 = mixMap.getMapById(mapsData, "arena-2");
  const atkTile = mixMap.getDeployableTiles(arena2, "attack")[0];
  const defTile = mixMap.getDeployableTiles(arena2, "defense")[0];
  const wallTile = arena2.tiles.find((t) => t.type === "wall");
  const walkableTile = arena2.tiles.find((t) => t.type === "walkable");

  const tAtk = mixMap.tileKey(atkTile.q, atkTile.r);
  const tDef = mixMap.tileKey(defTile.q, defTile.r);
  const tWall = mixMap.tileKey(wallTile.q, wallTile.r);
  const tWalk = mixMap.tileKey(walkableTile.q, walkableTile.r);

  const sides = mixMap.placeHeroOnSide(
    mixMap.createDefaultMixSides(),
    arena2,
    "attack",
    "thoran",
    tAtk
  ).mixSides;

  assert.equal(mixMap.moveOrSwapHero(sides, arena2, "attack", tAtk, tDef).ok, false);
  assert.equal(mixMap.moveOrSwapHero(sides, arena2, "attack", tAtk, tWall).ok, false);
  assert.equal(mixMap.moveOrSwapHero(sides, arena2, "attack", tAtk, tWalk).ok, false);
});

test("active-side slug extraction changes with Attack/Defense toggle", () => {
  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "eironn").mixSides;
  sides = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "arden").mixSides;
  sides = mixMap.addHeroToActiveSide(sides, ARENA_1, "defense", "thoran").mixSides;

  assert.deepEqual(mixMap.getActiveSideSlugs(sides, "attack").sort(), ["arden", "eironn"]);
  assert.deepEqual(mixMap.getActiveSideSlugs(sides, "defense"), ["thoran"]);
});

test("faction bonus: computes 3, 3+2, 4, 5 tiers with Celestial+Hypogean combined and Dimensional separate", () => {
  const heroBySlug = {
    lb1: { faction: "Lightbearer" },
    lb2: { faction: "Lightbearer" },
    lb3: { faction: "Lightbearer" },
    lb4: { faction: "Lightbearer" },
    lb5: { faction: "Lightbearer" },
    cel1: { faction: "Celestial" },
    hyp1: { faction: "Hypogean" },
    hyp2: { faction: "Hypogean" },
    dim1: { faction: "Dimensional" },
  };
  const makePlacements = (slugs) => {
    const out = {};
    slugs.forEach((s, i) => {
      out["0," + i] = mixMap.createDefaultPlacement(s);
    });
    return out;
  };

  assert.equal(mixMap.computeFactionBonus(makePlacements(["lb1", "lb2"]), heroBySlug).pct, 0);
  assert.equal(mixMap.computeFactionBonus(makePlacements(["lb1", "lb2", "lb3"]), heroBySlug).pct, 0.1);
  assert.equal(
    mixMap.computeFactionBonus(makePlacements(["lb1", "lb2", "lb3", "cel1", "hyp1"]), heroBySlug).pct,
    0.14
  );
  assert.equal(
    mixMap.computeFactionBonus(makePlacements(["lb1", "lb2", "lb3", "lb4"]), heroBySlug).pct,
    0.18
  );
  assert.equal(
    mixMap.computeFactionBonus(makePlacements(["lb1", "lb2", "lb3", "lb4", "lb5"]), heroBySlug).pct,
    0.22
  );

  // Celestial + Hypogean combined gives 3 (+10%)
  const celHyp = mixMap.computeFactionBonus(
    makePlacements(["cel1", "hyp1", "hyp2"]),
    heroBySlug
  );
  assert.equal(celHyp.pct, 0.1);
  assert.equal(celHyp.topGroup, "Celestial+Hypogean");

  // Dimensional does NOT merge into Celestial+Hypogean
  const withDim = mixMap.computeFactionBonus(
    makePlacements(["cel1", "hyp1", "dim1"]),
    heroBySlug
  );
  assert.equal(withDim.pct, 0);
});

test("map switch remapping keeps valid tiles, relocates invalid ones, preserves configs and artifacts", () => {
  const atk1 = mixMap.getDeployableTiles(ARENA_1, "attack");
  const def1 = mixMap.getDeployableTiles(ARENA_1, "defense");
  const atk4Set = new Set(
    mixMap.getDeployableTiles(ARENA_4, "attack").map((t) => mixMap.tileKey(t.q, t.r))
  );
  const def4Set = new Set(
    mixMap.getDeployableTiles(ARENA_4, "defense").map((t) => mixMap.tileKey(t.q, t.r))
  );

  // Find one attacker tile in ARENA_1 that is NOT valid in ARENA_4
  const invalidIn4 = atk1.find((t) => !atk4Set.has(mixMap.tileKey(t.q, t.r)));
  const validInBoth = atk1.find((t) => atk4Set.has(mixMap.tileKey(t.q, t.r)));
  assert.ok(validInBoth, "expected at least one shared attacker tile");

  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.setSideArtifact(sides, "attack", "starshard");
  sides = mixMap.setSideArtifact(sides, "defense", "ironwall");
  const kValid = mixMap.tileKey(validInBoth.q, validInBoth.r);
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "hero-keep", kValid, {
    ascension: "paragon_1",
    ex: "25",
    mode: "carry",
  }).mixSides;

  if (invalidIn4) {
    const kInvalid = mixMap.tileKey(invalidIn4.q, invalidIn4.r);
    sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "hero-move", kInvalid, {
      ascension: "mythic_plus",
      ex: "5",
      mode: null,
    }).mixSides;
  }

  const kDef = mixMap.tileKey(def1[0].q, def1[0].r);
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "defense", "hero-def", kDef, {
    ascension: "supreme",
    ex: "10",
    mode: "tank",
  }).mixSides;

  const remapped = mixMap.remapSidesToMap(sides, ARENA_4);
  assert.equal(remapped.attack.starterArtifactId, "starshard");
  assert.equal(remapped.defense.starterArtifactId, "ironwall");

  // Valid tile kept in place with config
  assert.deepEqual(remapped.attack.placements[kValid], {
    slug: "hero-keep",
    ascension: "paragon_1",
    ex: "25",
    mode: "carry",
  });

  // Every placed hero on ARENA_4 sits on a valid deployable tile for its side
  Object.keys(remapped.attack.placements).forEach((k) => {
    assert.ok(atk4Set.has(k), "expected attack tile " + k + " to be valid on arena-4");
  });
  Object.keys(remapped.defense.placements).forEach((k) => {
    assert.ok(def4Set.has(k), "expected defense tile " + k + " to be valid on arena-4");
  });

  if (invalidIn4) {
    const movedKey = mixMap.findTileKeyForSlug(remapped, "attack", "hero-move");
    assert.ok(movedKey && atk4Set.has(movedKey));
    assert.deepEqual(remapped.attack.placements[movedKey], {
      slug: "hero-move",
      ascension: "mythic_plus",
      ex: "5",
      mode: null,
    });
  }

  // Clear helpers
  const clearedAtk = mixMap.clearSide(remapped, "attack");
  assert.equal(mixMap.getSideSlugCount(clearedAtk, "attack"), 0);
  assert.equal(mixMap.getSideSlugCount(clearedAtk, "defense"), 1);

  const clearedAll = mixMap.clearAllSides(remapped);
  assert.equal(mixMap.getSideSlugCount(clearedAll, "attack"), 0);
  assert.equal(mixMap.getSideSlugCount(clearedAll, "defense"), 0);
  assert.equal(clearedAll.attack.starterArtifactId, "starshard");
});

test("serializeMapSetup and parseMapSetup round-trip full setup state", () => {
  const atkTiles = mixMap.getDeployableTiles(ARENA_1, "attack");
  const defTiles = mixMap.getDeployableTiles(ARENA_1, "defense");
  const atkKey1 = mixMap.tileKey(atkTiles[0].q, atkTiles[0].r);
  const atkKey2 = mixMap.tileKey(atkTiles[1].q, atkTiles[1].r);
  const defKey1 = mixMap.tileKey(defTiles[0].q, defTiles[0].r);

  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.setSideArtifact(sides, "attack", "starshard");
  sides = mixMap.setSideArtifact(sides, "defense", "ironwall");
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "eironn", atkKey1, {
    ascension: "paragon_2",
    ex: "20",
    mode: "carry",
  }).mixSides;
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "attack", "arden", atkKey2, {
    ascension: "supreme_plus",
    ex: "10",
    mode: null,
  }).mixSides;
  sides = mixMap.placeHeroOnSide(sides, ARENA_1, "defense", "thoran", defKey1, {
    ascension: "mythic_plus",
    ex: "5",
    mode: "tank",
  }).mixSides;

  const serialized = mixMap.serializeMapSetup("arena-1", "defense", sides);
  assert.equal(serialized.format, "afkj-pvp-setup:v2");
  assert.equal(serialized.mapId, "arena-1");
  assert.equal(serialized.playerSide, "defense");
  assert.equal(serialized.sides.attack.artifactId, "starshard");
  assert.equal(serialized.sides.defense.artifactId, "ironwall");

  const json = JSON.stringify(serialized);
  const parsed = mixMap.parseMapSetup(json, mapsData, ["eironn", "arden", "thoran"]);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.mapId, "arena-1");
  assert.equal(parsed.playerSide, "defense");
  assert.equal(parsed.mixSides.attack.starterArtifactId, "starshard");
  assert.equal(parsed.mixSides.defense.starterArtifactId, "ironwall");
  assert.deepEqual(parsed.mixSides.attack.placements[atkKey1], {
    slug: "eironn",
    ascension: "paragon_2",
    ex: "20",
    mode: "carry",
  });
  assert.deepEqual(parsed.mixSides.attack.placements[atkKey2], {
    slug: "arden",
    ascension: "supreme_plus",
    ex: "10",
    mode: null,
  });
  assert.deepEqual(parsed.mixSides.defense.placements[defKey1], {
    slug: "thoran",
    ascension: "mythic_plus",
    ex: "5",
    mode: "tank",
  });
});

test("parseMapSetup skips unknown hero slugs cleanly and sanitizes invalid optional fields", () => {
  const atkTiles = mixMap.getDeployableTiles(ARENA_1, "attack");
  const atkKey1 = mixMap.tileKey(atkTiles[0].q, atkTiles[0].r);
  const atkKey2 = mixMap.tileKey(atkTiles[1].q, atkTiles[1].r);

  const raw = {
    format: "afkj-pvp-setup:v1",
    mapId: "arena-1",
    playerSide: "attack",
    sides: {
      attack: {
        artifactId: "not-a-real-artifact",
        placements: {
          [atkKey1]: { slug: "eironn", ascension: "invalid", ex: "999", mode: "  " },
          [atkKey2]: { slug: "deleted-hero", ascension: "supreme_plus", ex: "10" },
        },
      },
      defense: { artifactId: "confining", placements: {} },
    },
  };

  const parsed = mixMap.parseMapSetup(raw, mapsData, new Set(["eironn"]));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.mode, "classic");
  assert.equal(parsed.equipmentLevel, 900);
  assert.equal(parsed.mixSides.attack.starterArtifactId, mixMap.DEFAULT_ARTIFACT_ID);
  assert.equal(parsed.mixSides.defense.starterArtifactId, "confining");
  assert.deepEqual(parsed.mixSides.attack.placements[atkKey1], {
    slug: "eironn",
    ascension: mixMap.DEFAULT_ASCENSION,
    ex: mixMap.DEFAULT_EX,
    mode: null,
  });
  assert.equal(parsed.mixSides.attack.placements[atkKey2], undefined);
});

test("parseMapSetup rejects invalid JSON, wrong format, bad mapId, bad side, bad tiles, duplicates, and >5 heroes", () => {
  // Invalid JSON string
  const badJson = mixMap.parseMapSetup("{not json", mapsData);
  assert.equal(badJson.ok, false);
  assert.ok(badJson.error);

  // Wrong format
  const badFormat = mixMap.parseMapSetup(
    { format: "wrong:v0", mapId: "arena-1", playerSide: "attack", sides: { attack: {}, defense: {} } },
    mapsData
  );
  assert.equal(badFormat.ok, false);

  // Unknown mapId
  const badMap = mixMap.parseMapSetup(
    { format: "afkj-pvp-setup:v1", mapId: "no-such-map", playerSide: "attack", sides: { attack: {}, defense: {} } },
    mapsData
  );
  assert.equal(badMap.ok, false);

  // Invalid playerSide
  const badSide = mixMap.parseMapSetup(
    { format: "afkj-pvp-setup:v1", mapId: "arena-1", playerSide: "middle", sides: { attack: {}, defense: {} } },
    mapsData
  );
  assert.equal(badSide.ok, false);

  // Defense tile used on attack side
  const defTile = mixMap.getDeployableTiles(ARENA_1, "defense")[0];
  const defKey = mixMap.tileKey(defTile.q, defTile.r);
  const badTile = mixMap.parseMapSetup(
    {
      format: "afkj-pvp-setup:v1",
      mapId: "arena-1",
      playerSide: "attack",
      sides: {
        attack: { artifactId: "awakening", placements: { [defKey]: { slug: "eironn" } } },
        defense: { artifactId: "awakening", placements: {} },
      },
    },
    mapsData
  );
  assert.equal(badTile.ok, false);

  // Same-side duplicate slug
  const atkTiles = mixMap.getDeployableTiles(ARENA_1, "attack");
  const k1 = mixMap.tileKey(atkTiles[0].q, atkTiles[0].r);
  const k2 = mixMap.tileKey(atkTiles[1].q, atkTiles[1].r);
  const dupHero = mixMap.parseMapSetup(
    {
      format: "afkj-pvp-setup:v1",
      mapId: "arena-1",
      playerSide: "attack",
      sides: {
        attack: {
          artifactId: "awakening",
          placements: {
            [k1]: { slug: "eironn" },
            [k2]: { slug: "eironn" },
          },
        },
        defense: { artifactId: "awakening", placements: {} },
      },
    },
    mapsData
  );
  assert.equal(dupHero.ok, false);

  // More than 5 heroes on one side
  if (atkTiles.length >= 6) {
    const placements = {};
    for (let i = 0; i < 6; i++) {
      placements[mixMap.tileKey(atkTiles[i].q, atkTiles[i].r)] = { slug: "hero-" + i };
    }
    const tooMany = mixMap.parseMapSetup(
      {
        format: "afkj-pvp-setup:v1",
        mapId: "arena-1",
        playerSide: "attack",
        sides: {
          attack: { artifactId: "awakening", placements: placements },
          defense: { artifactId: "awakening", placements: {} },
        },
      },
      mapsData
    );
    assert.equal(tooMany.ok, false);
  }
});
