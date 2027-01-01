/* Shared per-hero roster preferences: Ascension/EX tiers and exclusion flags in localStorage. */
(function (root) {
  "use strict";

  const map = root?.AFKJ?.mixMap || require("./mix-map.js");
  const PREFS_KEY = "afkj-suggest-roster-prefs:v1";

  function storage() {
    try { return root ? root.localStorage : null; } catch (_error) { return null; }
  }

  function normalizePreference(raw) {
    return {
      ascension: map.getAscensionTier(raw?.ascension).id,
      exTier: map.getExTier(raw?.exTier).id,
      excluded: raw?.excluded === true,
    };
  }

  function isHeroConfigured(rawEntry) {
    if (!rawEntry || typeof rawEntry !== "object") return false;
    if (rawEntry.configured === true) return true;
    if (rawEntry.configured === false) return false;
    const hasTier = rawEntry.ascension != null || rawEntry.exTier != null;
    if (!hasTier) return false;
    if (
      rawEntry.excluded === true &&
      rawEntry.ascension === map.DEFAULT_ASCENSION &&
      rawEntry.exTier === map.DEFAULT_EX
    ) {
      return false;
    }
    return true;
  }

  function normalizePreferenceRecord(rawEntry) {
    const pref = normalizePreference(rawEntry);
    return {
      configured: isHeroConfigured(rawEntry),
      excluded: pref.excluded,
      ascension: pref.ascension,
      exTier: pref.exTier,
    };
  }

  function serializePreferenceRecord(record) {
    if (!record.configured) {
      return record.excluded ? { excluded: true } : null;
    }
    const out = { ascension: record.ascension, exTier: record.exTier };
    if (record.excluded) {
      out.excluded = true;
      out.configured = true;
    }
    return out;
  }

  function applyPreferencePatch(rawPrefs, slug, patch) {
    const current = normalizePreferenceRecord(rawPrefs[slug]);
    const baseAsc = current.configured ? current.ascension : map.DEFAULT_ASCENSION;
    const baseEx = current.configured ? current.exTier : map.DEFAULT_EX;
    const next = {
      configured: typeof patch?.configured === "boolean" ? patch.configured : current.configured,
      excluded: typeof patch?.excluded === "boolean" ? patch.excluded : current.excluded,
      ascension: patch?.ascension != null ? map.getAscensionTier(patch.ascension).id : baseAsc,
      exTier: patch?.exTier != null ? map.getExTier(patch.exTier).id : baseEx,
    };
    const serialized = serializePreferenceRecord(next);
    if (serialized) {
      rawPrefs[slug] = serialized;
    } else {
      delete rawPrefs[slug];
    }
    return next;
  }

  function readRawPreferences(prefStorage) {
    const out = Object.create(null);
    try {
      const saved = JSON.parse(prefStorage?.getItem(PREFS_KEY) || "{}");
      if (saved && typeof saved === "object") {
        for (const [slug, prefs] of Object.entries(saved)) {
          if (prefs && typeof prefs === "object") {
            out[slug] = prefs;
          }
        }
      }
    } catch (_error) {
      // Storage may be unavailable in private mode or have invalid data.
    }
    return out;
  }

  function readPreferences(prefStorage) {
    const raw = readRawPreferences(prefStorage);
    const out = Object.create(null);
    for (const [slug, prefs] of Object.entries(raw)) {
      out[slug] = normalizePreference(prefs);
    }
    return out;
  }

  function writePreferences(prefStorage, prefs) {
    try {
      prefStorage?.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_error) {
      // The current session can still use the in-memory preferences.
    }
  }

  function configureHero(prefStorage, slug, patch) {
    if (!slug) return Object.create(null);
    const raw = readRawPreferences(prefStorage);
    applyPreferencePatch(raw, slug, {
      configured: true,
      ascension: patch?.ascension,
      exTier: patch?.exTier,
    });
    writePreferences(prefStorage, raw);
    return raw;
  }

  function resetHeroConfig(prefStorage, slug) {
    if (!slug) return Object.create(null);
    const raw = readRawPreferences(prefStorage);
    applyPreferencePatch(raw, slug, { configured: false });
    writePreferences(prefStorage, raw);
    return raw;
  }

  function storedPlacementOverrides(slug, side, prefStorage = storage()) {
    if (side !== "attack" || !slug) return undefined;
    const raw = readRawPreferences(prefStorage);
    if (!Object.hasOwn(raw, slug) || !isHeroConfigured(raw[slug])) return undefined;
    const pref = normalizePreference(raw[slug]);
    return {
      ascension: pref.ascension,
      ex: pref.exTier,
    };
  }

  const api = {
    PREFS_KEY,
    normalizePreference,
    normalizePreferenceRecord,
    serializePreferenceRecord,
    isHeroConfigured,
    readRawPreferences,
    readPreferences,
    writePreferences,
    applyPreferencePatch,
    configureHero,
    resetHeroConfig,
    storedPlacementOverrides,
  };
  if (root) root.AFKJ.heroPrefs = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : null);
