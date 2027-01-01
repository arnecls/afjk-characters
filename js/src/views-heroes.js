/* Heroes Configuration View: manage per-hero Ascension and EX preferences in localStorage. */
(function (root) {
  "use strict";

  const mixMap = root?.AFKJ?.mixMap || require("./mix-map.js");
  const heroPrefs = root?.AFKJ?.heroPrefs || require("./hero-prefs.js");

  let interactionsBound = false;
  let dragState = null;
  let lastHeroTap = null;

  function getStorage() {
    try {
      return root ? root.localStorage : null;
    } catch (_error) {
      return null;
    }
  }

  function compareHeroesByName(a, b) {
    const an = String(a?.name || a?.slug || "");
    const bn = String(b?.name || b?.slug || "");
    return an.localeCompare(bn);
  }

  const STAR_POINTS = "12,1.8 14.95,8.05 21.8,8.95 16.8,13.7 18.05,20.5 12,17.2 5.95,20.5 7.2,13.7 2.2,8.95 9.05,8.05";

  function getExStarSpec(exTier) {
    const id = mixMap.getExTier(exTier).id;
    switch (id) {
      case "0": return { count: 1, variant: "white" };
      case "5": return { count: 2, variant: "white" };
      case "10": return { count: 3, variant: "white" };
      case "15": return { count: 4, variant: "white" };
      case "20": return { count: 5, variant: "white" };
      case "25": return { count: 6, variant: "white" };
      case "r1": return { count: 6, variant: "pink" };
      case "r2": return { count: 6, variant: "gold" };
      case "r3": return { count: 6, variant: "purple" };
      case "r4": return { count: 6, variant: "crystal" };
      default: return { count: 0, variant: null };
    }
  }

  function renderExStarsHtml(exTier) {
    const spec = getExStarSpec(exTier);
    if (spec.count <= 0) {
      return '<div class="heroes-ex-stars" data-ex-stars aria-hidden="true"></div>';
    }
    let stars = "";
    for (let i = 0; i < spec.count; i++) {
      stars +=
        '<svg class="heroes-ex-star" viewBox="0 0 24 24" focusable="false">' +
        '<polygon points="' + STAR_POINTS + '" />' +
        "</svg>";
    }
    return (
      '<div class="heroes-ex-stars heroes-ex-stars--' +
      escape(spec.variant) +
      '" data-ex-stars aria-hidden="true">' +
      stars +
      "</div>"
    );
  }

  function partitionHeroes(heroes, rawPrefs) {
    const prefs = rawPrefs && typeof rawPrefs === "object" ? rawPrefs : {};
    const configured = [];
    const unconfigured = [];
    const list = Array.isArray(heroes) ? heroes.slice().sort(compareHeroesByName) : [];
    for (let i = 0; i < list.length; i++) {
      const hero = list[i];
      if (hero && hero.slug && Object.hasOwn(prefs, hero.slug) && heroPrefs.isHeroConfigured(prefs[hero.slug])) {
        configured.push(hero);
      } else {
        unconfigured.push(hero);
      }
    }
    configured.sort(function (a, b) {
      const pa = prefs[a.slug];
      const pb = prefs[b.slug];
      const ascDiff = mixMap.getAscensionRank(pb?.ascension) - mixMap.getAscensionRank(pa?.ascension);
      if (ascDiff !== 0) return ascDiff;
      const exDiff = mixMap.getExRank(pb?.exTier) - mixMap.getExRank(pa?.exTier);
      if (exDiff !== 0) return exDiff;
      return compareHeroesByName(a, b);
    });
    return { configured: configured, unconfigured: unconfigured };
  }

  function escape(value) {
    return root.AFKJ.utils.escapeHtml(String(value));
  }

  function buildTierSelectHtml(slug, heroName, field, tiers, selectedId, label) {
    const options = tiers
      .map(function (tier) {
        const selected = tier.id === selectedId ? " selected" : "";
        return (
          '<option value="' +
          escape(tier.id) +
          '" title="' +
          escape(tier.label) +
          '"' +
          selected +
          ">" +
          escape(tier.short) +
          "</option>"
        );
      })
      .join("");
    const activeTier = tiers.find(function (t) { return t.id === selectedId; }) || tiers[0];
    const title = label + ": " + (activeTier ? activeTier.label : "");
    return (
      '<span class="mix-chevron-select heroes-tier-select-wrap">' +
      '<select class="mix-select heroes-tier-select" data-hero-field="' +
      escape(field) +
      '" data-slug="' +
      escape(slug) +
      '" aria-label="' +
      escape(heroName + " " + label) +
      '" title="' +
      escape(title) +
      '">' +
      options +
      "</select>" +
      '<span class="mix-picker-chevron" aria-hidden="true"></span>' +
      "</span>"
    );
  }

  function buildConfiguredChromeHtml(hero, rawEntry) {
    const ascId = mixMap.getAscensionTier(rawEntry?.ascension).id;
    const exId = mixMap.getExTier(rawEntry?.exTier).id;
    const heroName = hero.name || hero.slug;
    return (
      renderExStarsHtml(exId) +
      '<div class="heroes-card-controls">' +
      buildTierSelectHtml(hero.slug, heroName, "ascension", mixMap.ASCENSION_TIERS, ascId, "Ascension") +
      buildTierSelectHtml(hero.slug, heroName, "exTier", mixMap.EX_TIERS, exId, "EX") +
      "</div>"
    );
  }

  function toggleHeroZone(slug, zone) {
    if (!slug) return;
    if (zone === "unconfigured") {
      heroPrefs.configureHero(getStorage(), slug);
    } else if (zone === "configured") {
      heroPrefs.resetHeroConfig(getStorage(), slug);
    }
    renderHeroes();
  }

  function doubleTapThresholdMs() {
    return root?.AFKJ?.config?.MIX_SLOT_DOUBLE_TAP_MS || 400;
  }

  function getParagonVariant(ascension) {
    const id = mixMap.getAscensionTier(ascension).id;
    switch (id) {
      case "paragon_1": return "pink";
      case "paragon_2": return "gold";
      case "paragon_3": return "purple";
      case "paragon_4": return "crystal";
      default: return null;
    }
  }

  function paragonCardClass(ascension) {
    const variant = getParagonVariant(ascension);
    return variant ? " heroes-card--paragon-" + variant : "";
  }

  function updateCardParagonBorder(card, ascension) {
    if (!card) return;
    card.classList.remove(
      "heroes-card--paragon-pink",
      "heroes-card--paragon-gold",
      "heroes-card--paragon-purple",
      "heroes-card--paragon-crystal"
    );
    const variant = getParagonVariant(ascension);
    if (variant) {
      card.classList.add("heroes-card--paragon-" + variant);
    }
  }

  function renderHeroes() {
    const state = root.AFKJ.state;
    const dom = state.dom;
    const grid = root.AFKJ.views.grid;
    if (!dom.heroesConfiguredGrid || !dom.heroesUnconfiguredGrid) {
      return;
    }
    const rawPrefs = heroPrefs.readRawPreferences(getStorage());
    const filtered = root.AFKJ.utils.filteredHeroes();
    const parts = partitionHeroes(filtered, rawPrefs);

    dom.heroesConfiguredGrid.innerHTML = parts.configured
      .map(function (h) {
        const entry = rawPrefs[h.slug];
        return grid.buildHeroCardHtml(h, {
          draggable: true,
          extraClass: paragonCardClass(entry?.ascension),
          chromeHtml: buildConfiguredChromeHtml(h, entry),
        });
      })
      .join("");

    dom.heroesUnconfiguredGrid.innerHTML = parts.unconfigured
      .map(function (h) {
        return grid.buildHeroCardHtml(h, {
          draggable: true,
        });
      })
      .join("");

    if (dom.heroesConfiguredCount) {
      dom.heroesConfiguredCount.textContent = "(" + parts.configured.length + ")";
    }
    if (dom.heroesUnconfiguredCount) {
      dom.heroesUnconfiguredCount.textContent = "(" + parts.unconfigured.length + ")";
    }
    if (dom.heroesConfiguredEmpty) {
      dom.heroesConfiguredEmpty.classList.toggle("hidden", parts.configured.length > 0);
    }
    if (dom.heroesUnconfiguredEmpty) {
      dom.heroesUnconfiguredEmpty.classList.toggle("hidden", parts.unconfigured.length > 0);
    }

    grid.scheduleFitHeroCardNames();
  }

  function clearDropTargets() {
    const view = root?.AFKJ?.state?.dom?.heroesView;
    if (!view) return;
    view.querySelectorAll(".is-drop-target").forEach(function (el) {
      el.classList.remove("is-drop-target");
    });
    view.querySelectorAll(".is-dragging").forEach(function (el) {
      el.classList.remove("is-dragging");
    });
  }

  function updateSelectTitle(select) {
    const field = select.dataset.heroField;
    const label = field === "ascension" ? "Ascension" : "EX";
    const tiers = field === "ascension" ? mixMap.ASCENSION_TIERS : mixMap.EX_TIERS;
    const active = tiers.find(function (t) { return t.id === select.value; });
    if (active) {
      select.title = label + ": " + active.label;
    }
  }

  function initHeroesInteractions() {
    const dom = root.AFKJ.state.dom;
    const view = dom.heroesView;
    if (!view || interactionsBound) {
      return;
    }
    interactionsBound = true;

    view.addEventListener("change", function (e) {
      const select = e.target.closest("select[data-hero-field]");
      if (!select) return;
      const slug = select.dataset.slug;
      const field = select.dataset.heroField;
      if (!slug || (field !== "ascension" && field !== "exTier")) return;
      const patch = {};
      patch[field] = select.value;
      heroPrefs.configureHero(getStorage(), slug, patch);
      updateSelectTitle(select);
      if (field === "exTier") {
        const wrapper = select.closest(".hero-card-wrapper");
        const existingStars = wrapper && wrapper.querySelector("[data-ex-stars]");
        if (existingStars) {
          existingStars.outerHTML = renderExStarsHtml(select.value);
        }
      } else if (field === "ascension") {
        const wrapper = select.closest(".hero-card-wrapper");
        updateCardParagonBorder(wrapper && wrapper.querySelector(".hero-card"), select.value);
      }
    });

    view.addEventListener("dblclick", function (e) {
      if (e.target.closest("select, button")) return;
      const card = e.target.closest(".hero-card");
      const zoneEl = card && card.closest("[data-heroes-zone]");
      if (!card || !zoneEl || !card.dataset.slug) return;
      e.preventDefault();
      e.stopPropagation();
      lastHeroTap = null;
      toggleHeroZone(card.dataset.slug, zoneEl.dataset.heroesZone);
    });

    view.addEventListener("pointerup", function (e) {
      if (e.pointerType !== "touch") return;
      if (e.target.closest("select, button")) return;
      const card = e.target.closest(".hero-card");
      const zoneEl = card && card.closest("[data-heroes-zone]");
      if (!card || !zoneEl || !card.dataset.slug) return;
      const now = Date.now();
      const slug = card.dataset.slug;
      const zone = zoneEl.dataset.heroesZone;
      if (
        lastHeroTap &&
        lastHeroTap.slug === slug &&
        lastHeroTap.zone === zone &&
        now - lastHeroTap.time <= doubleTapThresholdMs()
      ) {
        lastHeroTap = null;
        e.preventDefault();
        toggleHeroZone(slug, zone);
      } else {
        lastHeroTap = { slug: slug, zone: zone, time: now };
      }
    });

    view.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (e.target.closest("select, button")) return;
      const card = e.target.closest(".hero-card");
      if (!card || !card.dataset.slug) return;
      const zoneEl = card.closest("[data-heroes-zone]");
      if (!zoneEl) return;
      e.preventDefault();
      e.stopPropagation();
      toggleHeroZone(card.dataset.slug, zoneEl.dataset.heroesZone);
    });

    view.addEventListener("dragstart", function (e) {
      if (e.target.closest("select, button")) {
        e.preventDefault();
        return;
      }
      const card = e.target.closest(".hero-card");
      const zoneEl = card && card.closest("[data-heroes-zone]");
      if (!card || !zoneEl || !card.dataset.slug) return;
      dragState = {
        slug: card.dataset.slug,
        sourceZone: zoneEl.dataset.heroesZone,
      };
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", card.dataset.slug);
        if (typeof e.dataTransfer.setDragImage === "function") {
          const rect = card.getBoundingClientRect();
          const offsetX = e.clientX ? Math.max(0, Math.min(rect.width, e.clientX - rect.left)) : rect.width / 2;
          const offsetY = e.clientY ? Math.max(0, Math.min(rect.height, e.clientY - rect.top)) : rect.height / 2;
          e.dataTransfer.setDragImage(card, offsetX, offsetY);
        }
      }
      const wrapper = card.closest(".hero-card-wrapper") || card;
      wrapper.classList.add("is-dragging");
    });

    view.addEventListener("dragover", function (e) {
      if (!dragState) return;
      const zoneEl = e.target.closest("[data-heroes-zone]");
      if (!zoneEl || zoneEl.dataset.heroesZone === dragState.sourceZone) {
        return;
      }
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = "move";
      }
      zoneEl.classList.add("is-drop-target");
    });

    view.addEventListener("dragleave", function (e) {
      const zoneEl = e.target.closest("[data-heroes-zone]");
      if (!zoneEl) return;
      const rect = zoneEl.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX >= rect.right ||
        e.clientY < rect.top ||
        e.clientY >= rect.bottom
      ) {
        zoneEl.classList.remove("is-drop-target");
      }
    });

    view.addEventListener("drop", function (e) {
      if (!dragState) return;
      const zoneEl = e.target.closest("[data-heroes-zone]");
      if (!zoneEl) return;
      const targetZone = zoneEl.dataset.heroesZone;
      const { slug, sourceZone } = dragState;
      clearDropTargets();
      dragState = null;
      if (targetZone === sourceZone || !slug) return;
      e.preventDefault();
      if (targetZone === "configured") {
        heroPrefs.configureHero(getStorage(), slug);
      } else {
        heroPrefs.resetHeroConfig(getStorage(), slug);
      }
      renderHeroes();
    });

    view.addEventListener("dragend", function () {
      dragState = null;
      clearDropTargets();
    });
  }

  const api = {
    getExStarSpec: getExStarSpec,
    getParagonVariant: getParagonVariant,
    partitionHeroes: partitionHeroes,
    renderHeroes: renderHeroes,
    initHeroesInteractions: initHeroesInteractions,
  };
  if (root) {
    root.AFKJ.views.heroes = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : null);
