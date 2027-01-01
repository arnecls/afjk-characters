#!/usr/bin/env node
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const mixMap = require("../site/js/src/mix-map.js");
const mixSimUi = require("../site/js/src/mix-sim-ui.js");

const DATA_DIR = path.join(__dirname, "..", "site", "data");
const mapsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "maps.json"), "utf8"));

const ARENA_1 = mixMap.getMapById(mapsData, "arena-1");
const ARENA_2 = mixMap.getMapById(mapsData, "arena-2");

function makeClassList() {
  const set = new Set();
  return {
    add(...cls) { cls.forEach((c) => set.add(c)); },
    remove(...cls) { cls.forEach((c) => set.delete(c)); },
    contains(c) { return set.has(c); },
    toggle(c, force) {
      if (force === undefined) {
        if (set.has(c)) { set.delete(c); return false; }
        set.add(c); return true;
      }
      if (force) set.add(c); else set.delete(c);
      return Boolean(force);
    },
  };
}

function makeMockResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  };
}

function sampleSimResult(overrides) {
  return Object.assign({
    valid: true,
    emptySide: false,
    winner: "attack",
    reason: "elimination",
    duration_s: 12.5,
    sides: {
      attack: {
        artifact: "awakening",
        faction_bonus: "none",
        total_damage: 1000,
        total_healing: 200,
        alive_count: 1,
        heroes: [
          {
            slug: "thoran",
            tileKey: "0,2",
            alive: true,
            hp_remaining: 500,
            hp_max: 1000,
            ults_cast: 1,
            damage_dealt: 1000,
            healing_done: 200,
            damage_taken: 500,
          },
        ],
      },
      defense: {
        artifact: "awakening",
        faction_bonus: "none",
        total_damage: 500,
        total_healing: 0,
        alive_count: 0,
        heroes: [
          {
            slug: "eironn",
            tileKey: "0,-2",
            alive: false,
            death_time_s: 12.5,
            hp_remaining: 0,
            hp_max: 1000,
            ults_cast: 0,
            damage_dealt: 500,
            healing_done: 0,
            damage_taken: 1000,
          },
        ],
      },
    },
    events: [],
  }, overrides || {});
}

test("canSimulate gates on >= 1 placed hero on both sides", () => {
  assert.equal(mixSimUi.canSimulate(null), false);
  assert.equal(mixSimUi.canSimulate(undefined), false);

  const sides = mixMap.createDefaultMixSides();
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

test("buildSimInput produces compact HTTP payload without bundle", () => {
  let sides = mixMap.createDefaultMixSides();
  sides = mixMap.setSideArtifact(sides, "attack", "ironwall");
  sides = mixMap.setSideArtifact(sides, "defense", "starshard");

  const r1 = mixMap.addHeroToActiveSide(sides, ARENA_1, "attack", "dunlingr", {
    ascension: "paragon_2",
    ex: "20",
    mode: "curelock",
  });
  sides = r1.mixSides;

  const r2 = mixMap.addHeroToActiveSide(sides, ARENA_1, "defense", "eironn", {
    ascension: "supreme_plus",
    ex: "15",
  });
  sides = r2.mixSides;

  const input = mixSimUi.buildSimInput(ARENA_1, sides);
  assert.equal("bundle" in input, false);
  assert.equal(input.mapPreset, ARENA_1);
  assert.equal(input.attack.artifact, "ironwall");
  assert.equal(input.defense.artifact, "starshard");
  assert.equal(input.attack.heroes[0].slug, "dunlingr");
  assert.equal(input.attack.heroes[0].ascension, "paragon_2");
  assert.equal(input.attack.heroes[0].exTier, "20");
  assert.equal(input.attack.heroes[0].mode, "curelock");
  assert.equal(input.defense.heroes[0].slug, "eironn");
  assert.equal(input.defense.heroes[0].exTier, "15");
});

test("buildSimInput resolves -and- and elijah-and-lailah aliases with or without bundle", () => {
  const sides = {
    attack: {
      artifactId: "awakening",
      placements: {
        "0,2": { slug: "smokey-and-meerky" },
        "1,2": { slug: "elijah-and-lailah" },
      },
    },
    defense: {
      artifactId: "awakening",
      placements: {
        "0,-2": { slug: "yamato-and-gabumon" },
        "1,-2": { slug: "eironn" },
      },
    },
  };
  const input = mixSimUi.buildSimInput(ARENA_1, sides);
  assert.deepEqual(
    input.attack.heroes.map((h) => h.slug),
    ["smokey-meerky", "twins"]
  );
  assert.deepEqual(
    input.defense.heroes.map((h) => h.slug),
    ["yamato-gabumon", "eironn"]
  );

  const mockBundle = {
    baseline: { ascension_tier: "supreme_plus", ex_tier: "10" },
    heroes: { "smokey-meerky": {}, "elijah-lailah": {}, "yamato-gabumon": {}, eironn: {} },
  };
  const withBundle = mixSimUi.buildSimInput(ARENA_1, sides, mockBundle);
  assert.deepEqual(
    withBundle.attack.heroes.map((h) => h.slug),
    ["smokey-meerky", "elijah-lailah"]
  );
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

  const freeTile = mixMap.firstFreeDeployableTile(ARENA_1, sides, "attack");
  const moved = mixMap.moveOrSwapHero(sides, ARENA_1, "attack", atkKey, freeTile);
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, moved.mixSides), true);

  const upgradedAsc = mixMap.updatePlacementConfig(sides, "attack", atkKey, { ascension: "paragon_4" });
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, upgradedAsc.mixSides), true);

  const upgradedEx = mixMap.updatePlacementConfig(sides, "attack", atkKey, { ex: "r4" });
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, upgradedEx.mixSides), true);

  const upgradedMode = mixMap.updatePlacementConfig(sides, "attack", atkKey, { mode: "spellbind" });
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, upgradedMode.mixSides), true);

  const changedArt = mixMap.setSideArtifact(sides, "defense", "confining");
  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_1.id, changedArt), true);

  assert.equal(mixSimUi.isResultStale(baseSig, ARENA_2.id, sides), true);
});

function withMockDom(fn) {
  const prevDoc = global.document;
  const prevWin = global.window;

  const staleBanner = { classList: makeClassList(), textContent: "" };
  const mixView = { classList: makeClassList() };
  const localBadge = { classList: makeClassList() };
  localBadge.classList.add("hidden");
  const panel = {
    classList: makeClassList(),
    innerHTML: "",
    querySelector(sel) {
      if (sel === ".mix-sim-stale-banner") return staleBanner;
      return null;
    },
  };
  panel.classList.add("hidden");

  global.document = {
    getElementById(id) {
      if (id === "mix-sim-result-panel") return panel;
      if (id === "mix-view") return mixView;
      if (id === "sim-local-badge") return localBadge;
      return null;
    },
  };
  global.window = {};

  try {
    return fn({ panel, staleBanner, mixView, localBadge });
  } finally {
    global.document = prevDoc;
    global.window = prevWin;
  }
}

function withBrowserMixSimUi(afkjState, afkjUtils, opts, fn) {
  if (typeof opts === "function") {
    fn = opts;
    opts = {};
  }
  const prevDoc = global.document;
  const prevWin = global.window;
  const prevFetch = global.fetch;
  const modPath = require.resolve("../site/js/src/mix-sim-ui.js");
  const prevCached = require.cache[modPath];

  const staleBanner = { classList: makeClassList(), textContent: "" };
  const localBadge = { classList: makeClassList() };
  localBadge.classList.add("hidden");
  const panel = {
    classList: makeClassList(),
    innerHTML: "",
    querySelector(sel) {
      if (sel === ".mix-sim-stale-banner") return staleBanner;
      return null;
    },
  };
  panel.classList.add("hidden");

  const simBtn = {
    disabled: false,
    title: "",
    classList: makeClassList(),
    attrs: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    addEventListener() { },
    querySelector() { return null; },
  };
  const actionsLeft = {
    querySelector(sel) {
      if (sel === "#mix-simulate-btn") return simBtn;
      return null;
    },
    appendChild() { },
  };

  global.document = {
    getElementById(id) {
      if (id === "mix-sim-result-panel") return panel;
      if (id === "mix-map-actions-left") return actionsLeft;
      if (id === "sim-local-badge") return localBadge;
      return null;
    },
    createElement() { return simBtn; },
  };
  global.window = {
    location: opts.location || { hostname: "localhost", search: "" },
    AFKJ: {
      state: afkjState,
      utils: afkjUtils || {},
      config: opts.config || {},
    },
  };
  if (opts.fetch) {
    global.fetch = opts.fetch;
  }

  delete require.cache[modPath];
  const browserMixSimUi = require(modPath);

  const finish = () => {
    if (prevCached) {
      require.cache[modPath] = prevCached;
    } else {
      delete require.cache[modPath];
    }
    global.document = prevDoc;
    global.window = prevWin;
    global.fetch = prevFetch;
  };

  try {
    const out = fn({ ui: browserMixSimUi, panel, staleBanner, simBtn, localBadge });
    if (out && typeof out.then === "function") {
      return out.finally(finish);
    }
    finish();
    return out;
  } catch (err) {
    finish();
    throw err;
  }
}

test("renderResultPanel routes valid === false and emptySide === true to error state", () => {
  withMockDom(({ panel }) => {
    mixSimUi.renderResultPanel({
      valid: false,
      winner: "defense",
      reason: "elimination",
      duration_s: 0,
      sides: { attack: { heroes: [] }, defense: { heroes: [] } },
      events: [],
    }, "sig-1");
    assert.equal(panel.classList.contains("is-error"), true);
    assert.match(panel.innerHTML, /Simulation Unavailable/);
    assert.match(panel.innerHTML, /no simulatable heroes/i);
    assert.doesNotMatch(panel.innerHTML, /Defense Wins/);

    mixSimUi.renderResultPanel({
      emptySide: true,
      winner: "attack",
      reason: "elimination",
      duration_s: 0,
      sides: { attack: { heroes: [] }, defense: { heroes: [] } },
      events: [],
    }, "sig-2");
    assert.equal(panel.classList.contains("is-error"), true);
    assert.match(panel.innerHTML, /Simulation Unavailable/);
    assert.doesNotMatch(panel.innerHTML, /Attack Wins/);
  });
});

test("renderResultPanel renders 0% bar widths with no NaN% on zero denominators", () => {
  withMockDom(({ panel }) => {
    mixSimUi.renderResultPanel(sampleSimResult({
      winner: "attack",
      reason: "timeout",
      duration_s: 90,
      sides: {
        attack: {
          artifact: "awakening",
          faction_bonus: "none",
          total_damage: 0,
          total_healing: 0,
          alive_count: 1,
          heroes: [{ slug: "thoran", tileKey: "0,2", alive: true, hp_remaining: 0, hp_max: 0, ults_cast: 0, damage_dealt: 0, healing_done: 0, damage_taken: 0 }],
        },
        defense: {
          artifact: "awakening",
          faction_bonus: "none",
          total_damage: 0,
          total_healing: 0,
          alive_count: 1,
          heroes: [{ slug: "eironn", tileKey: "0,-2", alive: true, hp_remaining: 0, hp_max: 0, ults_cast: 0, damage_dealt: 0, healing_done: 0, damage_taken: 0 }],
        },
      },
    }), "sig-zero");
    assert.equal(panel.classList.contains("is-error"), false);
    assert.doesNotMatch(panel.innerHTML, /NaN%/);
    assert.match(panel.innerHTML, /style="width:0%"/);
  });
});

test("renderResultPanel resolves display name and portrait for -and- heroes from placement slug", () => {
  const state = {
    mixMapId: ARENA_1.id,
    mixSides: {
      attack: { artifactId: "awakening", placements: { "0,2": { slug: "smokey-and-meerky" } } },
      defense: { artifactId: "awakening", placements: { "0,-2": { slug: "eironn" } } },
    },
    heroBySlug: {
      "smokey-and-meerky": { slug: "smokey-and-meerky", name: "Smokey & Meerky" },
      eironn: { slug: "eironn", name: "Eironn" },
    },
  };
  const utils = {
    characterPortraitPath: (hero) => `assets/portraits/${hero.slug}.png`,
    assetUrl: (rel) => rel,
  };

  withBrowserMixSimUi(state, utils, ({ ui, panel }) => {
    const res = sampleSimResult();
    res.sides.attack.heroes[0].slug = "smokey-meerky";
    ui.renderResultPanel(res, "sig-and-hero");
    assert.match(panel.innerHTML, /Smokey &amp; Meerky/);
    assert.match(panel.innerHTML, /src="assets\/portraits\/smokey-and-meerky\.png"/);
    assert.doesNotMatch(panel.innerHTML, /mix-sim-hero-portrait--fallback/);
  });
});

test("renderResultPanel renders optional Phantimal separately and includes it in stat scales", () => {
  const state = {
    mixMapId: ARENA_1.id,
    mixArenaMode: "seasonal",
    mixEquipmentLevel: 1200,
    mixSides: mixMap.createDefaultMixSides(),
    mixPhantimals: require("../site/data/mix-phantimals.json").phantimals,
  };
  withBrowserMixSimUi(state, { assetUrl: (path) => path }, ({ ui, panel }) => {
    const result = sampleSimResult();
    result.sides.attack.heroes[0].damage_dealt = 100;
    result.sides.attack.phantimal = {
      ...result.sides.attack.heroes[0],
      slug: "gervan",
      damage_dealt: 10000,
    };
    const options = { mode: "seasonal", equipmentLevel: 1200 };
    ui.renderResultPanel(result, ui.computeBoardSignature(state.mixMapId, state.mixSides, options), options);
    assert.match(panel.innerHTML, /mix-sim-hero-card--phantimal/);
    assert.match(panel.innerHTML, /gervan\.webp/);
    assert.match(panel.innerHTML, /Gervan/);
    assert.match(panel.innerHTML, />Phantimal</);
    assert.match(panel.innerHTML, /style="width:1%"/);
    assert.match(panel.innerHTML, /Season 8 · Equipment Level 1200 · Charms: Mythic\+/);

    result.sides.attack.phantimal.slug = "wedge-of-matter";
    ui.renderResultPanel(result, ui.computeBoardSignature(state.mixMapId, state.mixSides, options), options);
    assert.match(panel.innerHTML, /wedge-of-matter-hex\.webp/);
  });
});

test("handleBoardChange sets disabled stale banner text when a side becomes empty after a prior result", () => {
  const state = {
    mixMapId: ARENA_1.id,
    mixSides: {
      attack: { artifactId: "awakening", placements: { "0,2": { slug: "thoran" } } },
      defense: { artifactId: "awakening", placements: { "0,-2": { slug: "eironn" } } },
    },
    heroBySlug: {
      thoran: { slug: "thoran", name: "Thoran" },
      eironn: { slug: "eironn", name: "Eironn" },
    },
  };

  withBrowserMixSimUi(state, null, ({ ui, panel, staleBanner, simBtn }) => {
    const sig = ui.computeBoardSignature(state.mixMapId, state.mixSides);
    ui.renderResultPanel(sampleSimResult({ duration_s: 15 }), sig);
    state.mixSides.defense.placements = {};
    ui.handleBoardChange();

    assert.equal(simBtn.disabled, true);
    assert.equal(panel.classList.contains("is-stale"), true);
    assert.equal(staleBanner.classList.contains("hidden"), false);
    assert.equal(
      staleBanner.textContent,
      "Board changed — place at least 1 hero on each side to simulate again."
    );
  });
});

test("probeLocalSimulator shows local badge when :8008/healthz succeeds and hides it on fallback", async () => {
  const state = {
    mixMapId: ARENA_1.id,
    mixSides: {
      attack: { artifactId: "awakening", placements: { "0,2": { slug: "thoran" } } },
      defense: { artifactId: "awakening", placements: { "0,-2": { slug: "eironn" } } },
    },
  };

  await withBrowserMixSimUi(
    state,
    null,
    {
      config: {
        SIM_LOCAL_URL: "http://127.0.0.1:8008",
        SIM_PROD_URL: "https://sim.example.run.app",
      },
    },
    async ({ ui, localBadge }) => {
      // Local up
      const up = await ui.probeLocalSimulator({
        forceLocalProbe: true,
        fetch: () => Promise.resolve(makeMockResponse(200, { status: "ok", turnstile_required: false })),
      });
      assert.equal(up.isLocal, true);
      assert.equal(up.activeUrl, "http://127.0.0.1:8008");
      assert.equal(localBadge.classList.contains("hidden"), false);

      // Local down -> fallback to prod
      const down = await ui.probeLocalSimulator({
        forceLocalProbe: true,
        fetch: () => Promise.reject(new TypeError("Failed to fetch")),
      });
      assert.equal(down.isLocal, false);
      assert.equal(down.activeUrl, "https://sim.example.run.app");
      assert.equal(localBadge.classList.contains("hidden"), true);
    }
  );
});

test("runSimulation falls back from :8008 to Cloud Run on network error and hides local badge", async () => {
  const calls = [];
  const state = {
    mixMapId: ARENA_1.id,
    mixMapsData: mapsData,
    mixSides: {
      attack: { artifactId: "awakening", placements: { "0,2": { slug: "thoran" } } },
      defense: { artifactId: "awakening", placements: { "0,-2": { slug: "eironn" } } },
    },
    heroBySlug: {
      thoran: { slug: "thoran", name: "Thoran" },
      eironn: { slug: "eironn", name: "Eironn" },
    },
  };

  const mockFetch = (url, reqOpts) => {
    calls.push({ url, method: reqOpts.method, headers: reqOpts.headers });
    if (url === "http://127.0.0.1:8008/healthz") {
      return Promise.resolve(makeMockResponse(200, { status: "ok", turnstile_required: false }));
    }
    if (url === "http://127.0.0.1:8008/v1/simulate") {
      return Promise.reject(new TypeError("Failed to fetch"));
    }
    if (url === "https://sim.example.run.app/v1/session") {
      return Promise.resolve(makeMockResponse(200, { token: "tok-123", expiresInS: 900 }));
    }
    if (url === "https://sim.example.run.app/v1/simulate") {
      return Promise.resolve(makeMockResponse(200, sampleSimResult({ winner: "defense" })));
    }
    return Promise.reject(new Error("unexpected URL " + url));
  };

  await withBrowserMixSimUi(
    state,
    null,
    {
      fetch: mockFetch,
      config: {
        SIM_LOCAL_URL: "http://127.0.0.1:8008",
        SIM_PROD_URL: "https://sim.example.run.app",
        TURNSTILE_SITE_KEY: "test-site-key",
      },
    },
    async ({ ui, panel, localBadge }) => {
      await ui.init();
      assert.equal(localBadge.classList.contains("hidden"), false);

      const res = await ui.runSimulation({
        getTurnstileToken: () => Promise.resolve("turnstile-ok"),
      });
      assert.equal(res.winner, "defense");
      assert.equal(localBadge.classList.contains("hidden"), true);
      assert.match(panel.innerHTML, /Defense Wins/);
      assert.deepEqual(
        calls.map((c) => c.url),
        [
          "http://127.0.0.1:8008/healthz",
          "http://127.0.0.1:8008/v1/simulate",
          "https://sim.example.run.app/v1/session",
          "https://sim.example.run.app/v1/simulate",
        ]
      );
      assert.equal(calls[3].headers.Authorization, "Bearer tok-123");
    }
  );
});

test("ensureSessionToken caches Bearer token and refreshes near expiry", async () => {
  let challengeCalls = 0;
  let sessionCalls = 0;
  const mockFetch = () => {
    sessionCalls += 1;
    return Promise.resolve(makeMockResponse(200, { token: "tok-" + sessionCalls, expiresInS: 900 }));
  };

  await withBrowserMixSimUi(
    {},
    null,
    { config: { SIM_PROD_URL: "https://sim.example.run.app" } },
    async ({ ui }) => {
    const t0 = 1_000_000;
    const tok1 = await ui.ensureSessionToken("https://sim.example.run.app", {
      fetch: mockFetch,
      siteKey: "site-key",
      nowMs: t0,
      getTurnstileToken: () => {
        challengeCalls += 1;
        return Promise.resolve("cf-" + challengeCalls);
      },
    });
    const tok2 = await ui.ensureSessionToken("https://sim.example.run.app", {
      fetch: mockFetch,
      siteKey: "site-key",
      nowMs: t0 + 60_000,
      getTurnstileToken: () => {
        challengeCalls += 1;
        return Promise.resolve("cf-" + challengeCalls);
      },
    });
    assert.equal(tok1, "tok-1");
    assert.equal(tok2, "tok-1");
    assert.equal(challengeCalls, 1);
    assert.equal(sessionCalls, 1);

    // Near expiry (880s elapsed of 900s TTL -> inside 30s skew window)
    const tok3 = await ui.ensureSessionToken("https://sim.example.run.app", {
      fetch: mockFetch,
      siteKey: "site-key",
      nowMs: t0 + 880_000,
      getTurnstileToken: () => {
        challengeCalls += 1;
        return Promise.resolve("cf-" + challengeCalls);
      },
    });
    assert.equal(tok3, "tok-2");
    assert.equal(challengeCalls, 2);
    assert.equal(sessionCalls, 2);
  });
});

test("unapproved ?simApi= overrides are rejected and ensureSessionToken blocks unallowed origins", async () => {
  await withBrowserMixSimUi(
    {},
    null,
    {
      location: { hostname: "arnecls.github.io", search: "?simApi=https://evil.example" },
      config: {
        SIM_PROD_URL: "https://sim.example.run.app",
        SIM_ALLOWED_ORIGINS: ["https://staging.example.run.app"],
      },
    },
    async ({ ui }) => {
      const ep = await ui.probeLocalSimulator();
      assert.equal(ep.activeUrl, "https://sim.example.run.app");
      assert.equal(ep.isLocal, false);

      let calledTurnstile = false;
      let calledFetch = false;
      await assert.rejects(
        () =>
          ui.ensureSessionToken("https://evil.example", {
            siteKey: "site-key",
            getTurnstileToken: () => {
              calledTurnstile = true;
              return Promise.resolve("should-not-send");
            },
            fetch: () => {
              calledFetch = true;
              return Promise.resolve(makeMockResponse(200, { token: "nope", expiresInS: 900 }));
            },
          }),
        /rejected/i
      );
      assert.equal(calledTurnstile, false);
      assert.equal(calledFetch, false);
    }
  );
});

test("runSimulation renders clear error states for 429, 403, and unconfigured endpoint", async () => {
  const state = {
    mixMapId: ARENA_1.id,
    mixMapsData: mapsData,
    mixSides: {
      attack: { artifactId: "awakening", placements: { "0,2": { slug: "thoran" } } },
      defense: { artifactId: "awakening", placements: { "0,-2": { slug: "eironn" } } },
    },
  };

  await withBrowserMixSimUi(
    state,
    null,
    {
      location: { hostname: "arnecls.github.io", search: "" },
      config: { SIM_PROD_URL: "" },
    },
    async ({ ui, panel }) => {
      await ui.runSimulation();
      assert.equal(panel.classList.contains("is-error"), true);
      assert.match(panel.innerHTML, /not configured/i);
    }
  );

  await withBrowserMixSimUi(
    state,
    null,
    {
      location: { hostname: "arnecls.github.io", search: "" },
      fetch: () => Promise.resolve(makeMockResponse(429, { error: "rate limited" })),
      config: { SIM_PROD_URL: "https://sim.example.run.app" },
    },
    async ({ ui, panel }) => {
      await ui.runSimulation();
      assert.equal(panel.classList.contains("is-error"), true);
      assert.match(panel.innerHTML, /Too many simulation requests/i);
    }
  );

  await withBrowserMixSimUi(
    state,
    null,
    {
      location: { hostname: "arnecls.github.io", search: "" },
      fetch: () => Promise.resolve(makeMockResponse(403, { error: "forbidden" })),
      config: { SIM_PROD_URL: "https://sim.example.run.app" },
    },
    async ({ ui, panel }) => {
      await ui.runSimulation();
      assert.equal(panel.classList.contains("is-error"), true);
      assert.match(panel.innerHTML, /rejected/i);
    }
  );
});
