/* Heroes Configuration View: manage per-hero Ascension and EX preferences in localStorage. */
(function (root) {
  "use strict";

  const mixMap = root?.AFKJ?.mixMap || require("./mix-map.js");
  const suggest = root?.AFKJ?.mixSuggestUi || require("./mix-suggest-ui.js");

  let interactionsBound = false;
  let dragState = null;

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

  function partitionHeroes(heroes, rawPrefs) {
    const prefs = rawPrefs && typeof rawPrefs === "object" ? rawPrefs : {};
    const configured = [];
    const unconfigured = [];
    const list = Array.isArray(heroes) ? heroes.slice().sort(compareHeroesByName) : [];
    for (let i = 0; i < list.length; i++) {
      const hero = list[i];
      if (hero && hero.slug && Object.hasOwn(prefs, hero.slug) && suggest.isHeroConfigured(prefs[hero.slug])) {
        configured.push(hero);
      } else {
        unconfigured.push(hero);
      }
    }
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
      '<button type="button" class="heroes-card-action heroes-card-action--reset" data-hero-action="reset" data-slug="' +
      escape(hero.slug) +
      '" aria-label="' +
      escape("Reset " + heroName + " to defaults") +
      '" title="Reset to defaults">&times;</button>' +
      '<div class="heroes-card-controls">' +
      buildTierSelectHtml(hero.slug, heroName, "ascension", mixMap.ASCENSION_TIERS, ascId, "Ascension") +
      buildTierSelectHtml(hero.slug, heroName, "exTier", mixMap.EX_TIERS, exId, "EX") +
      "</div>"
    );
  }

  function buildUnconfiguredChromeHtml(hero) {
    const heroName = hero.name || hero.slug;
    return (
      '<button type="button" class="heroes-card-action heroes-card-action--configure" data-hero-action="configure" data-slug="' +
      escape(hero.slug) +
      '" aria-label="' +
      escape("Configure " + heroName) +
      '" title="Configure Ascension &amp; EX">+</button>'
    );
  }

  function renderHeroes() {
    const state = root.AFKJ.state;
    const dom = state.dom;
    const grid = root.AFKJ.views.grid;
    if (!dom.heroesConfiguredGrid || !dom.heroesUnconfiguredGrid) {
      return;
    }
    const rawPrefs = suggest.readRawPreferences(getStorage());
    const filtered = root.AFKJ.router.filteredHeroes();
    const parts = partitionHeroes(filtered, rawPrefs);

    dom.heroesConfiguredGrid.innerHTML = parts.configured
      .map(function (h) {
        return grid.buildHeroCardHtml(h, {
          draggable: true,
          chromeHtml: buildConfiguredChromeHtml(h, rawPrefs[h.slug]),
        });
      })
      .join("");

    dom.heroesUnconfiguredGrid.innerHTML = parts.unconfigured
      .map(function (h) {
        return grid.buildHeroCardHtml(h, {
          draggable: true,
          chromeHtml: buildUnconfiguredChromeHtml(h),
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
      suggest.configureHero(getStorage(), slug, patch);
      updateSelectTitle(select);
    });

    view.addEventListener("click", function (e) {
      const actionBtn = e.target.closest("[data-hero-action]");
      if (!actionBtn) return;
      e.preventDefault();
      e.stopPropagation();
      const slug = actionBtn.dataset.slug;
      const action = actionBtn.dataset.heroAction;
      if (!slug) return;
      if (action === "configure") {
        suggest.configureHero(getStorage(), slug);
        renderHeroes();
      } else if (action === "reset") {
        suggest.resetHeroConfig(getStorage(), slug);
        renderHeroes();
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
      const slug = card.dataset.slug;
      if (zoneEl.dataset.heroesZone === "unconfigured") {
        suggest.configureHero(getStorage(), slug);
      } else {
        suggest.resetHeroConfig(getStorage(), slug);
      }
      renderHeroes();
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
        suggest.configureHero(getStorage(), slug);
      } else {
        suggest.resetHeroConfig(getStorage(), slug);
      }
      renderHeroes();
    });

    view.addEventListener("dragend", function () {
      dragState = null;
      clearDropTargets();
    });
  }

  const api = {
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
