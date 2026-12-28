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

test('all 6 starter story artifacts trigger, record events, and change combat metrics vs null', () => {
  const allArtifacts = ['awakening', 'starshard', 'enlightening', 'blazing', 'confining', 'ironwall'];
  const nonSpellbindDef = ['thoran', 'eironn', 'vala', 'cecia', 'damian'];
  const baselineRes = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(SAMPLE_TEAM_A, ATK_TILES, { artifact: null }),
    defense: makeTeam(nonSpellbindDef, DEF_TILES, { artifact: null })
  });
  assertNoNaN(baselineRes, 'artifact-null');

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

    const changed =
      res.duration_s !== baselineRes.duration_s ||
      res.winner !== baselineRes.winner ||
      res.sides.attack.total_damage !== baselineRes.sides.attack.total_damage ||
      res.sides.attack.total_healing !== baselineRes.sides.attack.total_healing ||
      res.sides.defense.total_damage !== baselineRes.sides.defense.total_damage ||
      hpRatioRemaining(res.sides.attack) !== hpRatioRemaining(baselineRes.sides.attack) ||
      hpRatioRemaining(res.sides.defense) !== hpRatioRemaining(baselineRes.sides.defense);
    assert.ok(changed, `Artifact ${artId} should demonstrably change combat metrics vs artifact: null`);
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
  assert.equal(noAtk.valid, false);
  assert.equal(noAtk.emptySide, true);
  assert.equal(noAtk.winner, 'defense');
  assert.equal(noAtk.duration_s, 0);

  const noDef = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(['thoran'], ['0,2']),
    defense: { heroes: [] }
  });
  assertNoNaN(noDef, 'noDef');
  assert.equal(noDef.valid, false);
  assert.equal(noDef.emptySide, true);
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

test('numeric exTier: 0 matches string "0" and does not fall back to "10"', () => {
  const numRes = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(['thoran'], ['0,2'], { ascension: 'supreme_plus', exTier: 0 }),
    defense: makeTeam(['thoran'], ['0,-2'], { ascension: 'supreme_plus', exTier: '10' })
  });
  const strRes = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(['thoran'], ['0,2'], { ascension: 'supreme_plus', exTier: '0' }),
    defense: makeTeam(['thoran'], ['0,-2'], { ascension: 'supreme_plus', exTier: '10' })
  });
  assert.equal(JSON.stringify(numRes), JSON.stringify(strRes));
  assert.ok(
    numRes.sides.attack.heroes[0].hp_max < numRes.sides.defense.heroes[0].hp_max,
    `exTier: 0 HP (${numRes.sides.attack.heroes[0].hp_max}) should be lower than exTier: 10 (${numRes.sides.defense.heroes[0].hp_max})`
  );
  assert.equal(numRes.winner, 'defense', 'EX 10 should beat numeric exTier: 0');
});

test('zero-cost ultimates (pang, shakir, marcille, zorya) respect cooldown and do not spam every tick', () => {
  const zeroCostSlugs = ['pang', 'shakir', 'marcille', 'zorya'];
  for (const slug of zeroCostSlugs) {
    assert.ok(bundle.heroes[slug], `Expected hero ${slug} in bundle`);
    const dummyTank = Object.assign({}, bundle.heroes.thoran, {
      display_name: 'Punching Bag',
      stats: Object.assign({}, bundle.heroes.thoran.stats, { hp: 50000000, atk: 10 }),
      skills: bundle.heroes.thoran.skills.filter((s) => s.type === 'basic')
    });
    const synBundle = Object.assign({}, bundle, {
      heroes: Object.assign({}, bundle.heroes, { 'punching-bag': dummyTank })
    });
    const res = combatSim.simulate({
      bundle: synBundle,
      mapPreset: arena1,
      attack: { heroes: [{ slug, tileKey: '0,2' }] },
      defense: { heroes: [{ slug: 'punching-bag', tileKey: '0,-2' }] },
      options: { maxDurationS: 30 }
    });
    assertNoNaN(res, `zero-cost-${slug}`);
    const ultEvents = res.events.filter((e) => e.type === 'ultimate' && e.side === 'attack' && e.actor === slug);
    // Over 30s at 0.25s ticks there are 120 ticks; cooldown should prevent tick-spamming
    assert.ok(ultEvents.length <= 20, `${slug} cast ${ultEvents.length} ults in 30s (possible tick spam)`);
    for (let i = 1; i < ultEvents.length; i++) {
      const gap = ultEvents[i].time_s - ultEvents[i - 1].time_s;
      assert.ok(gap >= 1.0, `${slug} ultimate gap ${gap}s is too short (${ultEvents[i - 1].time_s}s -> ${ultEvents[i].time_s}s)`);
    }
  }
});

test('adjacent-tier mirror monotonicity across EX tiers including EX 20 > EX 15', () => {
  const stableTeam = ['lucius', 'rowan', 'cecia', 'eironn', 'vala'];
  const exOrder = ['0', '5', '10', '15', '20', '25', 'r1', 'r2', 'r3', 'r4'];
  for (let i = 1; i < exOrder.length; i++) {
    const hi = exOrder[i];
    const lo = exOrder[i - 1];
    const res = combatSim.simulate({
      bundle,
      mapPreset: arena1,
      attack: makeTeam(stableTeam, ATK_TILES, { ascension: 'supreme_plus', exTier: hi }),
      defense: makeTeam(stableTeam, DEF_TILES, { ascension: 'supreme_plus', exTier: lo })
    });
    assertNoNaN(res, `ex-${hi}-vs-${lo}`);
    assert.equal(res.winner, 'attack', `EX ${hi} should beat EX ${lo} in mirror match`);
  }

  // Verify the original burst mirror comp specifically preserves EX 20 > EX 15 symmetrically
  const burstTeam = ['thoran', 'eironn', 'vala', 'lily-may', 'cecia'];
  const atk20 = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(burstTeam, ATK_TILES, { ascension: 'supreme_plus', exTier: '20' }),
    defense: makeTeam(burstTeam, DEF_TILES, { ascension: 'supreme_plus', exTier: '15' })
  });
  const def20 = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: makeTeam(burstTeam, ATK_TILES, { ascension: 'supreme_plus', exTier: '15' }),
    defense: makeTeam(burstTeam, DEF_TILES, { ascension: 'supreme_plus', exTier: '20' })
  });
  assert.equal(atk20.winner, 'attack', 'Burst mirror: EX 20 attack should beat EX 15 defense');
  assert.equal(def20.winner, 'defense', 'Burst mirror: EX 20 defense should beat EX 15 attack');
});

test('faction bonus combines Celestial+Hypogean and keeps Dimensional separate', () => {
  const celeHypoTeam = [
    { faction: 'celestial' },
    { faction: 'hypogean' },
    { faction: 'celestial' },
    { faction: 'wilder' },
    { faction: 'lightbearer' }
  ];
  const chBonus = combatSim.computeFactionBonus(celeHypoTeam, bundle);
  assert.equal(chBonus.id, 'faction_3', '2 Celestial + 1 Hypogean should combine to faction_3');
  assert.equal(chBonus.counts.celestial_hypogean, 3);

  const dimSeparated = [
    { faction: 'celestial' },
    { faction: 'hypogean' },
    { faction: 'dimensional' },
    { faction: 'wilder' },
    { faction: 'lightbearer' }
  ];
  const dimBonus = combatSim.computeFactionBonus(dimSeparated, bundle);
  assert.equal(dimBonus.id, 'none', 'Dimensional must NOT combine with Celestial/Hypogean');
  assert.equal(dimBonus.counts.celestial_hypogean, 2);
  assert.equal(dimBonus.counts.dimensional, 1);
});

test('artifact passive_stats apply percentage-point multipliers and flat stats', () => {
  const hero = bundle.heroes.thoran;
  const awakening = bundle.artifacts.find((a) => a.id === 'awakening');
  const starshard = bundle.artifacts.find((a) => a.id === 'starshard');
  assert.ok(awakening && starshard);

  const baseStats = combatSim.computeUnitStats(hero, 'supreme_plus', '10', null, null, bundle);
  const awkStats = combatSim.computeUnitStats(hero, 'supreme_plus', '10', null, awakening, bundle);
  const ssStats = combatSim.computeUnitStats(hero, 'supreme_plus', '10', null, starshard, bundle);

  // Awakening has ATK_PR: 4.2, ARM_PR: 26.4, MR_PR: 26.4
  assert.ok(Math.abs(awkStats.atk / baseStats.atk - (1 + awakening.passive_stats.ATK_PR / 100)) < 1e-6);
  assert.ok(Math.abs(awkStats.phys_def / baseStats.phys_def - (1 + awakening.passive_stats.ARM_PR / 100)) < 1e-6);
  assert.ok(Math.abs(awkStats.magic_def / baseStats.magic_def - (1 + awakening.passive_stats.MR_PR / 100)) < 1e-6);

  // Starshard has HAST: 4.8, HP_PR: 10.2
  assert.ok(Math.abs(ssStats.hp / baseStats.hp - (1 + starshard.passive_stats.HP_PR / 100)) < 1e-6);
  assert.ok(Math.abs((ssStats.haste - baseStats.haste) - starshard.passive_stats.HAST) < 1e-6);
});

test('reinier swap executes once on mirrored positions and mirrors do not cancel out', () => {
  const singleRes = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: { heroes: [{ slug: 'reinier', tileKey: '0,2' }] },
    defense: { heroes: [{ slug: 'thoran', tileKey: '0,-2' }] }
  });
  const swapEventsSingle = singleRes.events.filter(
    (e) => e.type === 'start_of_battle' && e.actor === 'reinier' && e.summary.includes('swapped')
  );
  assert.equal(swapEventsSingle.length, 1, 'Single Reinier should swap with mirrored enemy');

  const mirrorRes = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: { heroes: [{ slug: 'reinier', tileKey: '0,2' }] },
    defense: { heroes: [{ slug: 'reinier', tileKey: '0,-2' }] }
  });
  const swapEventsMirror = mirrorRes.events.filter(
    (e) => e.type === 'start_of_battle' && e.actor === 'reinier' && e.summary.includes('swapped')
  );
  assert.equal(swapEventsMirror.length, 1, 'Mirror Reinier vs Reinier should only swap once, not cancel out');
});

test('lily-may interrupts enemy opening ultimate', () => {
  const res = combatSim.simulate({
    bundle,
    mapPreset: arena1,
    attack: { heroes: [{ slug: 'vala', tileKey: '0,2', initialEnergy: 1000 }] },
    defense: { heroes: [{ slug: 'lily-may', tileKey: '0,-2' }] }
  });
  assertNoNaN(res, 'lily-may-interrupt');
  const interruptEvents = res.events.filter((e) => e.type === 'interrupt' && e.actor === 'lily-may');
  assert.ok(interruptEvents.length >= 1, 'Expected Lily May interrupt event on enemy ultimate');
});

test('cheat-death triggers for thoran, brutus, and talene', () => {
  const nukeHero = Object.assign({}, bundle.heroes.vala, {
    display_name: 'One Shot Tester',
    stats: Object.assign({}, bundle.heroes.vala.stats, { hp: 50000000, atk: 50000000 }),
    skills: bundle.heroes.vala.skills.filter((s) => s.type === 'basic')
  });
  const synBundle = Object.assign({}, bundle, {
    heroes: Object.assign({}, bundle.heroes, { 'nuke-tester': nukeHero })
  });

  for (const slug of ['thoran', 'brutus', 'talene']) {
    const res = combatSim.simulate({
      bundle: synBundle,
      mapPreset: arena1,
      attack: { heroes: [{ slug: 'nuke-tester', tileKey: '0,2' }] },
      defense: { heroes: [{ slug, tileKey: '0,-2' }] },
      options: { maxDurationS: 15 }
    });
    assertNoNaN(res, `cheat-death-${slug}`);
    const cdEvents = res.events.filter((e) => e.type === 'cheat_death' && e.side === 'defense' && e.actor === slug);
    assert.equal(cdEvents.length, 1, `Expected 1 cheat_death event for ${slug}, got ${cdEvents.length}`);
  }
});
