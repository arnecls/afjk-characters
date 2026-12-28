#!/usr/bin/env node
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');

const ROOT = path.resolve(__dirname, '..');
const combatSim = require(path.join(ROOT, 'site', 'js', 'src', 'combat-sim.js'));

const bundle = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'data', 'combat-sim.json'), 'utf8'));
const maps = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'data', 'maps.json'), 'utf8'));
const mixTargeting = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'data', 'mix-targeting.json'), 'utf8'));

const arena1 = maps.maps.find((m) => m.id === 'arena-1') || maps.maps[0];
const specialArena = maps.maps.find((m) => m.id === 'special-arena') || maps.maps[0];

const ATK_TILES = ['-1,3', '0,3', '1,3', '-1,2', '0,2'];
const DEF_TILES = ['1,-3', '0,-3', '-1,-3', '1,-2', '0,-2'];

const SAMPLE_TEAM_A = ['thoran', 'eironn', 'lily-may', 'vala', 'damian'];
const SAMPLE_TEAM_B = ['phraesto', 'dunlingr', 'reinier', 'silvina', 'talene'];

function makeTeam(slugs, tiles, extra) {
  return Object.assign(
    {
      heroes: slugs.map((slug, i) => ({ slug, tileKey: tiles[i] }))
    },
    extra || {}
  );
}

function assertNoNaN(obj, label) {
  const seen = new Set();
  function walk(val, p) {
    if (typeof val === 'number') {
      assert.ok(Number.isFinite(val), `${label}: non-finite number at ${p}: ${val}`);
    } else if (val && typeof val === 'object') {
      if (seen.has(val)) return;
      seen.add(val);
      for (const k of Object.keys(val)) {
        walk(val[k], `${p}.${k}`);
      }
    }
  }
  walk(obj, label || 'result');
}

function hpRatioRemaining(sideSummary) {
  let rem = 0;
  let max = 0;
  for (const h of sideSummary.heroes) {
    rem += h.hp_remaining;
    max += h.hp_max;
  }
  return max > 0 ? rem / max : 0;
}

test('determinism: two identical 5v5 runs produce byte-identical JSON', () => {
  const input = {
    bundle,
    mapPreset: arena1,
    mixTargeting,
    attack: makeTeam(SAMPLE_TEAM_A, ATK_TILES, { artifact: 'starshard', ascension: 'supreme_plus', exTier: '10' }),
    defense: makeTeam(SAMPLE_TEAM_B, DEF_TILES, { artifact: 'ironwall', ascension: 'supreme_plus', exTier: '10' })
  };

  const r1 = combatSim.simulate(input);
  const r2 = combatSim.simulate(input);

  assertNoNaN(r1, 'run1');
  assert.equal(JSON.stringify(r1), JSON.stringify(r2));
  assert.ok(r1.winner === 'attack' || r1.winner === 'defense');
  assert.ok(r1.reason === 'elimination' || r1.reason === 'timeout');
  assert.ok(r1.duration_s > 0 && r1.duration_s <= 90);
  assert.equal(r1.sides.attack.heroes.length, 5);
  assert.equal(r1.sides.defense.heroes.length, 5);
  assert.ok(Array.isArray(r1.events) && r1.events.length > 0);
});

test('performance benchmark: 10 consecutive 5v5 runs average < 50ms', () => {
  combatSim.clearMapCache();
  // Warm up cache once
  combatSim.getMapCache(arena1);

  const input = {
    bundle,
    mapPreset: arena1,
    mixTargeting,
    attack: makeTeam(SAMPLE_TEAM_A, ATK_TILES, { artifact: 'blazing' }),
    defense: makeTeam(SAMPLE_TEAM_B, DEF_TILES, { artifact: 'awakening' })
  };

  const times = [];
  for (let i = 0; i < 10; i++) {
    const t0 = performance.now();
    const res = combatSim.simulate(input);
    const dt = performance.now() - t0;
    times.push(dt);
    assertNoNaN(res, `bench-${i}`);
  }
  const avg = times.reduce((a, b) => a + b, 0) / times.length;
  console.log(`  [bench] 10x 5v5 avg=${avg.toFixed(2)}ms (min=${Math.min(...times).toFixed(2)}ms, max=${Math.max(...times).toFixed(2)}ms)`);
  assert.ok(avg < 50, `Expected average < 50ms, got ${avg.toFixed(2)}ms`);
});

test('mirror-match monotonicity: paragon_4 > supreme_plus > epic', () => {
  const team = ['thoran', 'eironn', 'vala', 'lily-may', 'cecia'];

  const p4VsSp = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(team, ATK_TILES, { ascension: 'paragon_4', exTier: '10' }),
    defense: makeTeam(team, DEF_TILES, { ascension: 'supreme_plus', exTier: '10' })
  });
  assert.equal(p4VsSp.winner, 'attack', 'paragon_4 should beat supreme_plus in mirror match');

  const spVsEpic = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(team, ATK_TILES, { ascension: 'supreme_plus', exTier: '10' }),
    defense: makeTeam(team, DEF_TILES, { ascension: 'epic', exTier: '10' })
  });
  assert.equal(spVsEpic.winner, 'attack', 'supreme_plus should beat epic in mirror match');
});

test('mirror-match monotonicity: EX/Refinement r4 > 10 > 0', () => {
  const team = ['thoran', 'eironn', 'vala', 'lily-may', 'cecia'];

  const r4Vs10 = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(team, ATK_TILES, { ascension: 'supreme_plus', exTier: 'r4' }),
    defense: makeTeam(team, DEF_TILES, { ascension: 'supreme_plus', exTier: '10' })
  });
  assert.equal(r4Vs10.winner, 'attack', 'EX R4 should beat EX +10 in mirror match');

  const ex10Vs0 = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(team, ATK_TILES, { ascension: 'supreme_plus', exTier: '10' }),
    defense: makeTeam(team, DEF_TILES, { ascension: 'supreme_plus', exTier: '0' })
  });
  assert.equal(ex10Vs0.winner, 'attack', 'EX +10 should beat EX +0 in mirror match');
});

test('faction bonus: 5-same-faction gets +22% bonus and beats 0-bonus in equal-stat test', () => {
  const lightbearers = Object.keys(bundle.heroes).filter((s) => bundle.heroes[s].faction === 'lightbearer').slice(0, 5);
  assert.equal(lightbearers.length, 5);

  const fb5 = combatSim.computeFactionBonus(lightbearers.map((s) => bundle.heroes[s]), bundle);
  assert.equal(fb5.id, 'faction_5');
  assert.equal(fb5.atk_bonus_pct, 0.22);
  assert.equal(fb5.hp_bonus_pct, 0.22);

  // Build synthetic equal-stat bundle clone with 5 lightbearers vs 5 different factions
  const syntheticHeroes = {};
  const baseHero = bundle.heroes[lightbearers[0]];
  const facOrder = ['lightbearer', 'wilder', 'mauler', 'graveborn', 'dimensional'];
  for (let i = 0; i < 5; i++) {
    syntheticHeroes[`same-${i}`] = Object.assign({}, baseHero, { faction: 'lightbearer', display_name: `Same ${i}` });
    syntheticHeroes[`mix-${i}`] = Object.assign({}, baseHero, { faction: facOrder[i], display_name: `Mix ${i}` });
  }
  const synBundle = Object.assign({}, bundle, { heroes: syntheticHeroes });

  const res = combatSim.simulate({
    bundle: synBundle,
    mapPreset: arena1,
    attack: makeTeam(['same-0', 'same-1', 'same-2', 'same-3', 'same-4'], ATK_TILES),
    defense: makeTeam(['mix-0', 'mix-1', 'mix-2', 'mix-3', 'mix-4'], DEF_TILES)
  });

  assert.equal(res.sides.attack.faction_bonus, 'faction_5');
  assert.equal(res.sides.defense.faction_bonus, 'none');
  assert.equal(res.winner, 'attack', '5-same-faction (+22%) should beat mixed 0-bonus with identical base stats');
});

test('all 6 starter story artifacts trigger and record events', () => {
  const allArtifacts = ['awakening', 'starshard', 'enlightening', 'blazing', 'confining', 'ironwall'];
  const nonSpellbindDef = ['thoran', 'eironn', 'vala', 'cecia', 'damian'];
  for (const artId of allArtifacts) {
    const res = combatSim.simulate({
      bundle,
      mapPreset: arena1,
      attack: makeTeam(SAMPLE_TEAM_A, ATK_TILES, { artifact: artId }),
      defense: makeTeam(nonSpellbindDef, DEF_TILES, { artifact: null })
    });
    assertNoNaN(res, `artifact-${artId}`);
    const artEvents = res.events.filter((ev) => ev.type === 'artifact' && ev.side === 'attack' && ev.actor === artId);
    assert.ok(artEvents.length > 0, `Expected artifact event for ${artId}, got 0`);
  }
});

test('dunlingr spellbind suppresses enemy ultimates', () => {
  const baseInput = {
    bundle,
    mapPreset: arena1,
    attack: makeTeam(['vala', 'lily-may', 'cecia', 'eironn', 'thoran'], ATK_TILES),
    defense: makeTeam(['dunlingr'], ['0,-2'])
  };

  const spellbindRes = combatSim.simulate(
    Object.assign({}, baseInput, {
      defense: { heroes: [{ slug: 'dunlingr', tileKey: '0,-2', mode: 'spellbind' }] }
    })
  );
  const atkUltsSpellbind = spellbindRes.sides.attack.heroes.reduce((s, h) => s + h.ults_cast, 0);
  assert.equal(atkUltsSpellbind, 0, 'Spellbind should suppress enemy ultimate casts while Dunlingr is alive');
  assert.ok(
    spellbindRes.events.some((e) => e.type === 'start_of_battle' && e.actor === 'dunlingr' && e.summary.includes('Spellbind')),
    'Should record Spellbind start_of_battle event'
  );
});

test('dunlingr curelock suppresses healing others', () => {
  // Find a hero with heal skill on attack side
  const healerSlug = Object.keys(bundle.heroes).find((s) =>
    bundle.heroes[s].skills.some((sk) => sk.type === 'active' && sk.target === 'ally' && sk.heal_mult > 0)
  ) || 'hewynn';

  const withCurelock = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: {
      heroes: [
        { slug: healerSlug, tileKey: '0,2' },
        { slug: 'thoran', tileKey: '-1,2' }
      ],
      artifact: 'awakening'
    },
    defense: {
      heroes: [
        { slug: 'dunlingr', tileKey: '0,-2', mode: 'curelock' },
        { slug: 'phraesto', tileKey: '1,-2' }
      ]
    }
  });

  const withSpellbind = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: {
      heroes: [
        { slug: healerSlug, tileKey: '0,2' },
        { slug: 'thoran', tileKey: '-1,2' }
      ],
      artifact: 'awakening'
    },
    defense: {
      heroes: [
        { slug: 'dunlingr', tileKey: '0,-2', mode: 'spellbind' },
        { slug: 'phraesto', tileKey: '1,-2' }
      ]
    }
  });

  assert.ok(
    withCurelock.events.some((e) => e.type === 'start_of_battle' && e.actor === 'dunlingr' && e.summary.includes('Curelock')),
    'Should record Curelock start_of_battle event'
  );
  assert.ok(
    withCurelock.sides.attack.total_healing < withSpellbind.sides.attack.total_healing,
    `Curelock healing (${withCurelock.sides.attack.total_healing}) should be less than Spellbind (${withSpellbind.sides.attack.total_healing})`
  );
});

test('empty-side handling returns immediately with duration_s 0 and zero NaN', () => {
  const noAtk = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: { heroes: [] },
    defense: makeTeam(['thoran'], ['0,-2'])
  });
  assertNoNaN(noAtk, 'noAtk');
  assert.equal(noAtk.winner, 'defense');
  assert.equal(noAtk.duration_s, 0);

  const noDef = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(['thoran'], ['0,2']),
    defense: { heroes: [] }
  });
  assertNoNaN(noDef, 'noDef');
  assert.equal(noDef.winner, 'attack');
  assert.equal(noDef.duration_s, 0);
});

test('90s timeout awards defense win with reason timeout', () => {
  const tankDef = Object.assign({}, bundle.heroes.thoran, {
    display_name: 'Immortal Dummy',
    stats: Object.assign({}, bundle.heroes.thoran.stats, {
      hp: 100000000,
      atk: 100,
      phys_def: 500000,
      magic_def: 500000
    }),
    skills: bundle.heroes.thoran.skills.filter((s) => s.type === 'basic')
  });
  const synBundle = Object.assign({}, bundle, {
    heroes: Object.assign({}, bundle.heroes, { 'dummy-tank': tankDef })
  });

  const res = combatSim.simulate({
    bundle: synBundle,
    mapPreset: arena1,
    attack: { heroes: [{ slug: 'dummy-tank', tileKey: '0,2' }] },
    defense: { heroes: [{ slug: 'dummy-tank', tileKey: '0,-2' }] }
  });
  assertNoNaN(res, 'timeout');
  assert.equal(res.winner, 'defense');
  assert.equal(res.reason, 'timeout');
  assert.equal(res.duration_s, 90);
});

test('same hero on both sides isolates state by unitId', () => {
  const res = combatSim.simulate({
    bundle,
    mapPreset: specialArena,
    attack: { heroes: [{ slug: 'thoran', tileKey: '-1,3' }, { slug: 'vala', tileKey: '-3,2' }] },
    defense: { heroes: [{ slug: 'thoran', tileKey: '1,-3' }, { slug: 'vala', tileKey: '3,-2' }] }
  });
  assertNoNaN(res, 'same-hero');
  const atkIds = res.sides.attack.heroes.map((h) => h.unitId);
  const defIds = res.sides.defense.heroes.map((h) => h.unitId);
  assert.deepEqual(atkIds, ['attack-0', 'attack-1']);
  assert.deepEqual(defIds, ['defense-0', 'defense-1']);
  for (const id of atkIds) {
    assert.ok(!defIds.includes(id), `unitId ${id} should be unique across sides`);
  }
  assert.ok(hpRatioRemaining(res.sides.attack) >= 0);
  assert.ok(hpRatioRemaining(res.sides.defense) >= 0);
});

test('seasonalModifiers hook is invoked when provided', () => {
  let initCalled = 0;
  let tickCalls = 0;
  let endCalled = 0;

  combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(['thoran'], ['0,2']),
    defense: makeTeam(['thoran'], ['0,-2']),
    seasonalModifiers: {
      onInit() { initCalled += 1; },
      onTick() { tickCalls += 1; },
      onEnd() { endCalled += 1; }
    }
  });

  assert.equal(initCalled, 1);
  assert.ok(tickCalls > 0);
  assert.equal(endCalled, 1);
});
