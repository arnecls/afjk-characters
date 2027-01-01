window.AFKJ = window.AFKJ || {};

(function () {
  const utils = window.AFKJ.utils;

  function renderCurrentView() {
    const state = window.AFKJ.state;
    if (state.viewMode === "list") {
      window.AFKJ.views.list.renderList();
    } else if (state.viewMode === "map") {
      window.AFKJ.views.mix
        .loadMixData()
        .then(function () {
          window.AFKJ.views.mix.renderMix();
        })
        .catch(function (err) {
          const msg =
            (err && err.message) || "Failed to load map data. Please try again.";
          if (window.AFKJ.views.mix.showMixFeedback) {
            window.AFKJ.views.mix.showMixFeedback(msg, true);
          }
          const container = state.dom && state.dom.mixMapContainer;
          if (container) {
            container.textContent = msg;
          }
        });
    } else if (state.viewMode === "heroes") {
      window.AFKJ.views.heroes.renderHeroes();
    } else {
      window.AFKJ.views.grid.renderGrid();
    }
  }

  function showIndexView() {
    const state = window.AFKJ.state;
    const dom = state.dom;
    state.closeSkillCardPopover();
    state.detailHero = null;
    dom.heroDetail.removeAttribute("data-faction");
    dom.detailView.classList.add("hidden");
    dom.gridView.classList.toggle("hidden", state.viewMode !== "grid");
    dom.listView.classList.toggle("hidden", state.viewMode !== "list");
    if (dom.mixView) {
      dom.mixView.classList.toggle("hidden", state.viewMode !== "map");
    }
    if (dom.heroesView) {
      dom.heroesView.classList.toggle("hidden", state.viewMode !== "heroes");
    }
    window.AFKJ.ui.updateHeaderNav(false);
    renderCurrentView();
  }

  function showGrid() {
    document.title = "AFK Journey Heroes";
    showIndexView();
  }

  function navigateHome(replace) {
    const state = window.AFKJ.state;
    state.csvColumnFilters = {};
    state.csvColumnFilterCombine = {};
    state.pendingListFilterMap = null;
    const home = utils.homeUrl();
    if (replace) {
      history.replaceState(null, "", home);
    } else {
      history.pushState(null, "", home);
    }
    showGrid();
  }

  function navigateTo(url, replace) {
    if (replace) {
      history.replaceState(null, "", url);
    } else {
      history.pushState(null, "", url);
    }
    route();
  }

  function route() {
    const state = window.AFKJ.state;
    const listFilters = window.AFKJ.listFilters;

    if (listFilters.isListFilterHash()) {
      const filterMap = listFilters.parseListFilterHash();
      if (filterMap) {
        state.pendingListFilterMap = filterMap;
      }
      if (state.csvHeaders.length && state.pendingListFilterMap) {
        listFilters.tryApplyPendingListFilters();
        showGrid();
        return;
      }
      if (filterMap) {
        state.viewMode = "list";
        showGrid();
        return;
      }
    }

    const slug = utils.slugFromLocation();
    if (slug) {
      const hero = Object.hasOwn(state.heroBySlug, slug)
        ? state.heroBySlug[slug]
        : null;
      if (hero) {
        window.AFKJ.views.detail.showDetail(hero);
        return;
      }
    }
    showGrid();
  }

  // Export module API to window.AFKJ.router
  window.AFKJ.router = {
    renderCurrentView: renderCurrentView,
    showIndexView: showIndexView,
    showGrid: showGrid,
    navigateHome: navigateHome,
    navigateTo: navigateTo,
    route: route,
  };
})();
