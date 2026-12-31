window.AFKJ = window.AFKJ || {};

window.AFKJ.state = {
  // Configured base path
  BASE: "",

  // Loaded data stores
  heroes: [],
  heroesMeta: {},
  heroBySlug: {},
  heroByName: {},
  counterFilterCombos: {},
  pendingListFilterMap: null,
  activeFaction: "",
  activeClass: "",
  activeRole: "",
  viewMode: "grid",

  // CSV List/Table data
  csvHeaders: [],
  csvRows: [],
  listColumnsById: {},
  sortColumn: 0,
  sortDir: 1,
  csvColumnFilters: {},
  csvColumnFilterCombine: {},
  csvColumnFilterOptions: [],
  openColumnFilter: -1,
  csvColumnWidths: [],
  columnWidthsLocked: false,

  // Detail view state
  detailHero: null,

  // Popover state
  closeSkillCardPopover: function () { },

  // Mix mode state (PVP-only hex map)
  mixSlots: [null, null, null, null, null], // synced from active side for compatibility
  mixMarked: [false, false, false, false, false],
  mixMapId: "arena-1",
  mixPlayerSide: "attack",
  mixArenaMode: "classic",
  mixEquipmentLevel: 900,
  mixSides: {
    attack: { placements: {}, starterArtifactId: "awakening", seasonalArtifactId: null },
    defense: { placements: {}, starterArtifactId: "awakening", seasonalArtifactId: null },
  },
  mixMapsData: null,
  mixTargetingData: null,
  mixArtifacts: [],
  mixPhantimals: [],
  mixFocus: {
    cc: false,
    ccImmunity: false,
    sustain: false,
    speed: false,
    noUltimate: false,
  },
  mixMode: "pvp", // PVP-only in Mix mode
  mixSynergyIndex: {},
  mixConfig: {},
  mixRoleProminence: {},
  mixContextSlotIndex: -1,
  mixContextSide: null,
  mixContextTileKey: null,
  mixContextGridSlug: null,
  mixSlotLastTap: null,

  // DOM Elements cache (resolved in main.js bootstrap)
  dom: {
    gridView: null,
    listView: null,
    mixView: null,
    heroesView: null,
    heroesConfiguredSection: null,
    heroesUnconfiguredSection: null,
    heroesConfiguredGrid: null,
    heroesUnconfiguredGrid: null,
    heroesConfiguredCount: null,
    heroesUnconfiguredCount: null,
    heroesConfiguredEmpty: null,
    heroesUnconfiguredEmpty: null,
    detailView: null,
    heroGrid: null,
    mixHeroGrid: null,
    mixDropZone: null,
    mixMapContainer: null,
    mixMapActionsLeft: null,
    mixSimResultPanel: null,
    mixMapPreset: null,
    mixMapFeedback: null,
    mixArtifactAttack: null,
    mixArtifactDefense: null,
    mixFactionBonusAttack: null,
    mixFactionBonusDefense: null,
    mixSideCountAttack: null,
    mixSideCountDefense: null,
    mixClearSideBtn: null,
    mixClearAllBtn: null,
    mixEmptyState: null,
    mixRemoveAllBtn: null,
    heroDetail: null,
    emptyState: null,
    listEmptyState: null,
    heroesTableHead: null,
    heroesTableBody: null,
    heroesTable: null,
    searchInput: null,
    filtersPanel: null,
    filtersEl: null,
    filtersToggle: null,
    filtersToggleLabel: null,
    headerBack: null,
    viewToggle: null,
    themeToggle: null,
    siteHeader: null,
  }
};
