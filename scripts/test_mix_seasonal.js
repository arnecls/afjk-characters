"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const map = require("../site/js/src/mix-map.js");
const targeting = require("../site/js/src/mix-targeting.js");
const sim = require("../site/js/src/mix-sim-ui.js");
const { resolveWinningBoard } = require("../site/js/src/mix-suggest-ui.js");
const maps = require("../site/data/maps.json");
const { phantimals } = require("../site/data/mix-phantimals.json");
const { artifacts } = require("../site/data/mix-artifacts.json");
const arena = map.getMapById(maps, "arena-1");

const roster = {
  phraesto: { faction: "Hypogean" },
  twins: { faction: "Celestial" },
  alna: { faction: "Celestial" },
  zanie: { faction: "Lightbearer" },
  rowan: { faction: "Lightbearer" },
  eironn: { faction: "Wilder" },
};

function place(sides, slug, side = "attack") {
  const res = map.addHeroToActiveSide(sides, arena, side, slug);
  assert.equal(res.ok, true);
  return res.mixSides;
}

function populate(slugs, mode = "seasonal") {
  let sides = map.createDefaultMixSides();
  for (const slug of slugs) {
    sides = map.reconcileBoardUnits(place(sides, slug), arena, mode, roster, phantimals);
  }
  return sides;
}

function occupancy(side) {
  return [
    ...Object.keys(side.placements), ...side.supplementals.map((unit) => unit.tileKey),
    ...(side.phantimalActive ? [side.phantimal, side.phantimalSub].filter(Boolean).map((unit) => unit.tileKey) : []),
  ];
}

test("equipment maps inclusive phase boundaries and clamps invalid values", () => {
  assert.equal(map.clampEquipmentLevel(undefined), 900);
  assert.equal(map.clampEquipmentLevel(-1), 0);
  assert.equal(map.clampEquipmentLevel(2500), 1200);
  for (const [level, artifact, phantimal, label, charm] of [
    [0, 1, 1, "Phase 1", "None"],
    [300, 11, 31, "Phase 1", "Elite"],
    [600, 20, 60, "Phase 1", "Elite+"],
    [750, 23, 75, "Phase 2", "Legendary"],
    [900, 25, 90, "Phase 2", "Legendary+"],
    [1050, 28, 105, "Phase 3", "Mythic"],
    [1200, 30, 120, "Phase 3", "Mythic+"],
  ]) {
    const phase = map.equipmentPhase(level);
    assert.deepEqual([phase.artifact, phase.phantimal, phase.label, phase.charm], [artifact, phantimal, label, charm]);
  }
  for (const [level, charm] of [
    [-5, "None"],
    [0, "None"],
    [1, "Rare"],
    [200, "Rare"],
    [201, "Elite"],
    [400, "Elite"],
    [401, "Elite+"],
    [600, "Elite+"],
    [601, "Epic"],
    [700, "Epic"],
    [701, "Legendary"],
    [800, "Legendary"],
    [801, "Legendary+"],
    [900, "Legendary+"],
    [901, "Mythic"],
    [1050, "Mythic"],
    [1051, "Mythic+"],
    [1200, "Mythic+"],
    [2500, "Mythic+"],
  ]) {
    assert.equal(map.charmQuality(level), charm, `charmQuality(${level})`);
    assert.equal(map.equipmentPhase(level).charm, charm, `equipmentPhase(${level}).charm`);
  }
  assert.equal(map.snapEquipmentLevel(585), 600);
  assert.equal(map.snapEquipmentLevel(620), 600);
  assert.equal(map.snapEquipmentLevel(875), 900);
  assert.equal(map.snapEquipmentLevel(925), 900);
  assert.equal(map.snapEquipmentLevel(750), 750);
  assert.equal(map.snapEquipmentLevel(560), 560);
});

test("metadata keeps source/site artifacts synchronized and all themed assets resolve", () => {
  assert.deepEqual(require("../data/mix-artifacts.json").artifacts, artifacts);
  assert.equal(artifacts.filter((a) => a.season === 0).length, 6);
  assert.equal(artifacts.filter((a) => a.season === 8).length, 12);
  assert.equal(phantimals.length, 5);
  const pets = phantimals.flatMap((p) => p.supplemental ? [p, p.supplemental] : [p]);
  assert.equal(new Set(pets.map((p) => p.boardIcon)).size, 6);
  const assets = [
    ...artifacts.map((a) => `assets/icons/artifacts/${a.id}.webp`),
    ...pets.map((p) => p.boardIcon),
    ...pets.map((p) => p.portrait).filter(Boolean),
    "assets/icons/laser-turret.webp",
  ];
  for (const asset of assets) {
    assert.match(asset, /\.webp$/);
    const bytes = readFileSync(join(__dirname, "..", "site", asset));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  }
});

test("Classic restores starter selections without forgetting seasonal artifact and Wedge positions", () => {
  let sides = populate(["phraesto", "twins", "alna"]);
  sides = map.setSideArtifact(sides, "attack", "ironwall", "classic");
  sides = map.setSideArtifact(sides, "attack", "candleflame", "seasonal");
  sides = map.setSideArtifact(sides, "attack", "soulbound", "classic");
  assert.equal(map.activeArtifactId(sides.attack, "classic"), "ironwall");
  assert.equal(map.activeArtifactId(sides.attack, "seasonal"), "candleflame");
  assert.equal(sides.attack.phantimal.id, "wedge-of-matter");
  assert.equal(sides.attack.phantimalSub.id, "wedge-of-power");
  const hidden = map.reconcileBoardUnits(sides, arena, "classic", roster, phantimals);
  assert.equal(hidden.attack.phantimalActive, false);
  assert.equal(map.getTileOccupant(hidden.attack, sides.attack.phantimal.tileKey), null);
  assert.equal(hidden.attack.supplementals.length, 2);
  const restored = map.reconcileBoardUnits(hidden, arena, "seasonal", roster, phantimals);
  assert.deepEqual(restored.attack.phantimal, sides.attack.phantimal);
  assert.deepEqual(restored.attack.phantimalSub, sides.attack.phantimalSub);
  const removed = map.removeHeroAtTile(restored, "attack", map.findTileKeyForSlug(sides, "attack", "phraesto"));
  const unqualified = map.reconcileBoardUnits(removed.mixSides, arena, "seasonal", roster, phantimals);
  assert.equal(unqualified.attack.phantimal, null);
  assert.equal(unqualified.attack.phantimalSub, null);
  assert.deepEqual(unqualified.attack.supplementals.map((u) => u.kind), ["lailah"]);
});

test("each faction Phantimal triggers at three independently on both sides", () => {
  for (const pet of phantimals) {
    const group = pet.faction === "celestialhypogean" ? ["Celestial", "Hypogean", "Celestial"] : Array(3).fill(pet.faction);
    const heroes = {};
    for (const side of ["attack", "defense"]) {
      let sides = map.createDefaultMixSides();
      group.forEach((faction, idx) => {
        const slug = "hero-" + idx;
        heroes[slug] = { faction };
        sides = map.reconcileBoardUnits(place(sides, slug, side), arena, "seasonal", heroes, phantimals);
        assert.equal(sides[side].phantimalActive, idx === 2);
      });
      assert.equal(sides[side].phantimal.id, pet.id);
      assert.equal(sides[map.oppositeSide(side)].phantimalActive, false);
    }
  }
});

test("Seasonal suggestion keeps simulated supplemental and newly unlocked Phantimal tiles", () => {
  const [a, b, c, illusion, lailah, pet, sub] = map.getDeployableTiles(arena, "attack")
    .map(({ q, r }) => map.tileKey(q, r));
  const winningSide = {
    artifact: "hurricane",
    heroes: [
      { slug: "phraesto", tileKey: a, supplementalTiles: [{ kind: "illusion", tileKey: illusion }] },
      { slug: "twins", tileKey: b, supplementalTiles: [{ kind: "lailah", tileKey: lailah }] },
      { slug: "alna", tileKey: c },
    ],
    phantimal: { id: "wedge-of-matter", tileKey: pet, subTileKey: sub },
  };
  const sides = map.createDefaultMixSides();
  const won = resolveWinningBoard(sides, "attack", arena, "seasonal", winningSide, roster, undefined, phantimals);
  assert.ok(won);
  const reconciled = map.reconcileBoardUnits(won, arena, "seasonal", roster, phantimals);
  assert.deepEqual(reconciled.attack.phantimal, { id: "wedge-of-matter", tileKey: pet });
  assert.deepEqual(reconciled.attack.phantimalSub, { id: "wedge-of-power", tileKey: sub });
  assert.deepEqual(reconciled.attack.supplementals.map((placed) => placed.tileKey), [illusion, lailah]);
  winningSide.phantimal.tileKey = a;
  assert.equal(resolveWinningBoard(sides, "attack", arena, "seasonal", winningSide, roster, undefined, phantimals), null);
});

test("mixed occupancy swaps independently, preserves owner placement, and survives save/remap", () => {
  let sides = populate(["phraesto", "twins", "alna", "zanie", "rowan"]);
  const ownerTile = map.findTileKeyForSlug(sides, "attack", "zanie");
  const turret = sides.attack.supplementals.find((u) => u.kind === "laser-turret-1");
  const tile = map.getTileByKey(arena, turret.tileKey);
  assert.equal(tile.type, "attacker");
  assert.equal(map.getSideSlugCount(sides, "attack"), 5);
  assert.equal(map.computeFactionBonus(sides.attack.placements, roster).id, "faction_3_2");
  const petTile = sides.attack.phantimal.tileKey;
  assert.equal(map.placeHeroOnSide(sides, arena, "attack", "eironn", turret.tileKey).reason, "occupied");
  assert.equal(map.moveOrSwapHero(sides, arena, "attack", turret.tileKey, map.firstFreeDeployableTile(arena, sides, "defense")).reason, "invalid_tile");
  const swap = map.moveOrSwapHero(sides, arena, "attack", turret.tileKey, petTile);
  assert.equal(swap.action, "swap");
  sides = swap.mixSides;
  assert.equal(map.findTileKeyForSlug(sides, "attack", "zanie"), ownerTile);
  assert.equal(sides.attack.phantimal.tileKey, turret.tileKey);
  assert.equal(map.getTileOccupant(sides.attack, petTile).unit.kind, turret.kind);
  assert.equal(new Set(occupancy(sides.attack)).size, occupancy(sides.attack).length);

  const saved = map.serializeMapSetup(arena.id, "attack", sides, { mode: "seasonal", equipmentLevel: 1200 });
  const loaded = map.parseMapSetup(JSON.stringify(saved), maps, roster);
  assert.equal(loaded.ok, true);
  assert.equal(loaded.mode, "seasonal");
  assert.equal(loaded.equipmentLevel, 1200);
  const restored = map.reconcileBoardUnits(loaded.mixSides, arena, loaded.mode, roster, phantimals);
  assert.deepEqual(restored, sides);
  const nextMap = map.getMapById(maps, "preset-sr6");
  const remapped = map.reconcileBoardUnits(map.remapSidesToMap(restored, nextMap), nextMap, loaded.mode, roster, phantimals);
  assert.equal(remapped.attack.supplementals.length, 4);
  assert.equal(new Set(occupancy(remapped.attack)).size, occupancy(remapped.attack).length);
  assert.ok(occupancy(remapped.attack).every((key) => map.getTileByKey(nextMap, key).type === "attacker"));
});

test("formation links use exact axial axes, strict interior, and turret distance two", () => {
  assert.deepEqual(targeting.exactHexLineBetween("0,0", "0,3"), ["0,1", "0,2"]);
  assert.deepEqual(targeting.exactHexLineBetween("2,0", "0,0"), ["1,0"]);
  assert.deepEqual(targeting.exactHexLineBetween("0,2", "2,0"), ["1,1"]);
  assert.equal(targeting.exactHexLineBetween("0,0", "1,1"), null);
  const attack = {
    placements: {
      "0,0": { slug: "twins" }, "0,1": { slug: "alna" },
      "-1,1": { slug: "rowan" }, "2,1": { slug: "phraesto" }, "3,3": { slug: "zanie" },
    },
    supplementals: [
      { owner: "twins", kind: "lailah", tileKey: "0,2" },
      { owner: "zanie", kind: "laser-turret-1", tileKey: "4,1" },
      { owner: "zanie", kind: "laser-turret-2", tileKey: "3,0" },
      { owner: "phraesto", kind: "illusion", tileKey: "2,3" },
    ],
    phantimalActive: true,
    phantimal: { id: "gervan", tileKey: "-1,2" },
  };
  const aligned = targeting.resolveFormationOverlay({ attack }, phantimals);
  assert.deepEqual(aligned.links.map((link) => link.kind), ["stellar-bond", "turret-beam"]);
  assert.deepEqual([...aligned.linkedTiles], ["0,1"]);
  assert.deepEqual(aligned.directions.map((m) => [m.label, m.target, m.active]), [
    ["Energy Contract", "1,2", false], ["Defense Contract", "1,4", false], ["Spirit Mark", "0,1", true],
  ]);
  attack.supplementals[0].tileKey = "1,2";
  attack.supplementals[2].tileKey = "3,-1";
  const unlinked = targeting.resolveFormationOverlay({ attack }, phantimals);
  assert.equal(unlinked.links.length, 0);
  assert.equal(unlinked.linkedTiles.size, 0);
});

test("Twins context badges only target allies on the same exact line", () => {
  const targetingData = require("../site/data/mix-targeting.json");
  const attack = {
    placements: {
      "-3,1": { slug: "twins" }, "-2,1": { slug: "alna" }, "-3,2": { slug: "rowan" },
    },
    supplementals: [{ owner: "twins", kind: "lailah", tileKey: "-1,1" }],
  };
  const resolve = () => targeting.resolveStartOfBattleOverlay(arena, { attack }, "attack", "-3,1", targetingData);
  assert.deepEqual(Object.keys(resolve().heroMarkers), ["-2,1"]);
  attack.supplementals[0].tileKey = "-2,2";
  assert.deepEqual(Object.keys(resolve().heroMarkers), []);
});

test("HTTP payload and stale signature include only the active arena configuration", () => {
  let sides = populate(["phraesto", "twins", "alna", "zanie"]);
  sides = place(sides, "eironn", "defense");
  sides = map.setSideArtifact(sides, "attack", "soulbound", "seasonal");
  const options = { mode: "seasonal", equipmentLevel: 601 };
  const request = sim.buildSimInput(arena, sides, null, { options });
  assert.deepEqual(request.options, options);
  assert.equal(request.attack.artifact, "soulbound");
  assert.deepEqual(request.attack.phantimal, {
    id: "wedge-of-matter", tileKey: sides.attack.phantimal.tileKey, subTileKey: sides.attack.phantimalSub.tileKey,
  });
  assert.equal("phantimal" in request.defense, false);
  for (const hero of request.attack.heroes) {
    const expected = sides.attack.supplementals.filter((u) => u.owner === hero.slug);
    assert.deepEqual(hero.supplementalTiles, expected.length ? expected.map(({ kind, tileKey }) => ({ kind, tileKey })) : undefined);
  }
  const classic = sim.buildSimInput(arena, sides);
  assert.deepEqual(classic.options, { mode: "classic", equipmentLevel: 900 });
  assert.equal(classic.attack.artifact, "awakening");
  assert.equal("phantimal" in classic.attack, false);

  const signature = sim.computeBoardSignature(arena.id, sides, options);
  assert.equal(sim.isResultStale(signature, arena.id, sides, { ...options, equipmentLevel: 602 }), true);
  assert.equal(sim.isResultStale(signature, arena.id, sides, { ...options, mode: "classic" }), true);
  const pet = sides.attack.phantimal.tileKey;
  const free = map.firstFreeDeployableTile(arena, sides, "attack");
  const moved = map.moveOrSwapHero(sides, arena, "attack", pet, free).mixSides;
  assert.equal(sim.isResultStale(signature, arena.id, moved, options), true);
});
