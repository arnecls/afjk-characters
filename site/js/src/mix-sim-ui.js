/* PVP Mix mode Simulate button & Battle Result Summary Panel UI.
 *
 * Calls the remote or local combat simulator HTTP API:
 * - On localhost/127.0.0.1, probes SIM_LOCAL_URL/healthz (400ms timeout) and
 *   shows #sim-local-badge when reachable.
 * - Falls back to SIM_PROD_URL when local is unavailable or fails at runtime.
 * - When targeting a remote endpoint with Turnstile enabled, lazily exchanges
 *   an invisible Turnstile token at POST /v1/session and caches the Bearer token.
 *
 * Dual-export:
 * - Browser: attaches to window.AFKJ.mixSimUi
 * - Node:    exports pure helpers via module.exports
 */
(function (root) {
  "use strict";

  var DISABLED_TOOLTIP = "Place at least 1 hero on each side to simulate";
  var ENABLED_TOOLTIP = "Run a fast 90s PVP simulation for the current board";
  var STALE_BANNER_TEXT = "Board changed since this simulation — click Simulate to refresh.";
  var STALE_BANNER_DISABLED_TEXT = "Board changed — place at least 1 hero on each side to simulate again.";
  var EMPTY_SIDE_ERROR_TEXT = "Simulation could not run because one side has no simulatable heroes.";
  var NO_ENDPOINT_ERROR_TEXT = "Combat simulator endpoint is not configured yet. Start the local simulator on port 8008 or set SIM_PROD_URL.";
  var RATE_LIMIT_ERROR_TEXT = "Too many simulation requests — please wait a moment and try again.";
  var FORBIDDEN_ERROR_TEXT = "Simulation request was rejected (origin or verification error).";
  var DEFAULT_LOCAL_URL = "http://127.0.0.1:8008";
  var DEFAULT_PROBE_TIMEOUT_MS = 400;
  var DEFAULT_SESSION_TIMEOUT_MS = 10000;
  var DEFAULT_REQUEST_TIMEOUT_MS = 30000;
  var DEFAULT_OVERRIDE_KEY = "afjk-sim-api-url";
  var TURNSTILE_SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  var SESSION_REFRESH_SKEW_MS = 30 * 1000;
  var TURNSTILE_TIMEOUT_MS = 15 * 1000;
  var TURNSTILE_LOAD_TIMEOUT_MS = 10 * 1000;

  var FACTION_BONUS_LABELS = {
    faction_5: "+22%",
    faction_4: "+18%",
    faction_3_2: "+14%",
    faction_3: "+10%",
  };

  var EVENT_TYPE_LABELS = {
    start_of_battle: "Start",
    artifact: "Artifact",
    ultimate: "Ult",
    death: "KO",
    cheat_death: "Save",
    interrupt: "Interrupt",
  };

  var lastResultSignature = null;
  var lastSimResult = null;
  var lastSimError = null;
  var isSimulating = false;
  var boundButton = null;

  var endpointState = {
    probed: false,
    activeUrl: "",
    isLocal: false,
    turnstileRequired: null,
  };
  var initProbePromise = null;
  var sessionCache = {
    url: "",
    token: "",
    expiresAtMs: 0,
  };
  var turnstileLoadPromise = null;
  var turnstileWidgetId = null;

  /* ---------------- Pure, unit-testable helpers ---------------- */

  function getSidePlacementsSafe(mixSides, side) {
    if (!mixSides || !mixSides[side] || !mixSides[side].placements) {
      return {};
    }
    return mixSides[side].placements;
  }

  function countPlacedHeroes(mixSides, side) {
    var placements = getSidePlacementsSafe(mixSides, side);
    var keys = Object.keys(placements);
    var count = 0;
    for (var i = 0; i < keys.length; i++) {
      var p = placements[keys[i]];
      if (p && p.slug) {
        count += 1;
      }
    }
    return count;
  }

  function canSimulate(mixSides) {
    return (
      countPlacedHeroes(mixSides, "attack") >= 1 &&
      countPlacedHeroes(mixSides, "defense") >= 1
    );
  }

  function normalizeBaseUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    var trimmed = raw.trim().replace(/\/+$/, "");
    if (!trimmed) return "";
    if (!/^https?:\/\//i.test(trimmed)) return "";
    try {
      var parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
      return trimmed;
    } catch (_err) {
      return "";
    }
  }

  function parseBaseUrl(raw) {
    var normalized = normalizeBaseUrl(raw);
    if (!normalized) return null;
    try {
      return new URL(normalized);
    } catch (_err) {
      return null;
    }
  }

  function isLocalHostname(hostname) {
    if (!hostname) return false;
    var h = String(hostname).toLowerCase();
    return h === "localhost" || h === "127.0.0.1" || h === "[::1]";
  }

  function getAllowedOrigins() {
    var cfg = getConfig();
    var allowed = [];
    function addOrigin(raw) {
      var parsed = parseBaseUrl(raw);
      if (!parsed) return;
      if (parsed.protocol !== "https:" && !isLocalHostname(parsed.hostname)) return;
      if (allowed.indexOf(parsed.origin) === -1) {
        allowed.push(parsed.origin);
      }
    }
    var configured = cfg.SIM_ALLOWED_ORIGINS;
    if (Array.isArray(configured)) {
      for (var i = 0; i < configured.length; i++) {
        addOrigin(configured[i]);
      }
    }
    addOrigin(cfg.SIM_PROD_URL);
    return allowed;
  }

  function isAllowedApiUrl(raw, opts) {
    var parsed = parseBaseUrl(raw);
    if (!parsed) return false;
    if (isLocalHostname(parsed.hostname)) {
      var allowLoopback = opts && opts.allowLoopback !== undefined ? !!opts.allowLoopback : isLocalPage();
      return allowLoopback;
    }
    if (parsed.protocol !== "https:") return false;
    var allowed = getAllowedOrigins();
    return allowed.indexOf(parsed.origin) !== -1;
  }

  function resolveCombatHeroSlug(slug, combatBundle) {
    if (!slug) {
      return slug;
    }
    if (combatBundle && combatBundle.heroes) {
      if (Object.prototype.hasOwnProperty.call(combatBundle.heroes, slug)) {
        return slug;
      }
      var normalizedWithBundle = String(slug).replace(/-and-/g, "-");
      if (
        normalizedWithBundle !== slug &&
        Object.prototype.hasOwnProperty.call(combatBundle.heroes, normalizedWithBundle)
      ) {
        return normalizedWithBundle;
      }
      return slug;
    }
    if (slug === "elijah-and-lailah") {
      return "twins";
    }
    return String(slug).replace(/-and-/g, "-");
  }

  function normalizeSideInput(mixSides, side, baselineAsc, baselineEx, combatBundle, mode) {
    var sideObj = (mixSides && mixSides[side]) || {};
    var placements = sideObj.placements || {};
    var tileKeys = Object.keys(placements).sort();
    var heroes = [];

    for (var i = 0; i < tileKeys.length; i++) {
      var tk = tileKeys[i];
      var p = placements[tk];
      if (!p || !p.slug) continue;
      var exVal = p.ex != null ? String(p.ex) : baselineEx;
      var entry = {
        slug: resolveCombatHeroSlug(p.slug, combatBundle),
        tileKey: tk,
        ascension: p.ascension != null ? p.ascension : baselineAsc,
        exTier: exVal,
      };
      if (p.mode != null && p.mode !== "") {
        entry.mode = p.mode;
      }
      var extras = (sideObj.supplementals || [])
        .filter((unit) => unit.owner === p.slug)
        .map(({ kind, tileKey }) => ({ kind, tileKey }))
        .sort((a, b) => a.kind.localeCompare(b.kind));
      if (extras.length) entry.supplementalTiles = extras;
      heroes.push(entry);
    }

    var input = {
      artifact: getMixMap().activeArtifactId(sideObj, mode),
      heroes: heroes,
    };
    if (mode === "seasonal" && sideObj.phantimalActive !== false && sideObj.phantimal?.tileKey) {
      input.phantimal = { id: sideObj.phantimal.id, tileKey: sideObj.phantimal.tileKey };
      if (sideObj.phantimalSub?.tileKey) input.phantimal.subTileKey = sideObj.phantimalSub.tileKey;
    }
    return input;
  }

  function arenaOptions(options) {
    var map = getMixMap();
    return {
      ...options,
      mode: map.normalizeArenaMode(options?.mode),
      equipmentLevel: map.clampEquipmentLevel(options?.equipmentLevel),
    };
  }

  function stateArenaOptions(state) {
    return arenaOptions({ mode: state?.mixArenaMode, equipmentLevel: state?.mixEquipmentLevel });
  }

  function buildSimInput(mapPreset, mixSides, combatBundle, opts) {
    var bundle = combatBundle || null;
    var baselineAsc =
      (bundle && bundle.baseline && bundle.baseline.ascension_tier) ||
      "supreme_plus";
    var baselineEx =
      (bundle && bundle.baseline && bundle.baseline.ex_tier) || "10";

    var options = arenaOptions(opts?.options);
    return {
      mapPreset: mapPreset || null,
      attack: normalizeSideInput(mixSides, "attack", baselineAsc, baselineEx, bundle, options.mode),
      defense: normalizeSideInput(mixSides, "defense", baselineAsc, baselineEx, bundle, options.mode),
      options: options,
    };
  }

  function computeBarWidthPct(value, maxValue) {
    var v = typeof value === "number" ? value : Number(value);
    var m = typeof maxValue === "number" ? maxValue : Number(maxValue);
    if (!Number.isFinite(v) || !Number.isFinite(m) || m <= 0 || v <= 0) {
      return 0;
    }
    var pct = (v / m) * 100;
    if (!Number.isFinite(pct) || pct <= 0) return 0;
    if (pct >= 100) return 100;
    return Math.round(pct * 10) / 10;
  }

  function formatCompactNumber(n) {
    var v = typeof n === "number" ? n : Number(n);
    if (!Number.isFinite(v)) return "0";
    var abs = Math.abs(v);
    var sign = v < 0 ? "-" : "";
    if (abs >= 1e9) {
      return sign + trimTrailingZero((abs / 1e9).toFixed(1)) + "B";
    }
    if (abs >= 1e6) {
      return sign + trimTrailingZero((abs / 1e6).toFixed(1)) + "M";
    }
    if (abs >= 1e3) {
      return sign + trimTrailingZero((abs / 1e3).toFixed(abs >= 1e5 ? 0 : 1)) + "K";
    }
    return sign + String(Math.round(abs));
  }

  function trimTrailingZero(str) {
    return str.replace(/\.0$/, "");
  }

  function formatDuration(seconds) {
    var s = typeof seconds === "number" ? seconds : Number(seconds);
    if (!Number.isFinite(s) || s < 0) return "0.0s";
    return s.toFixed(1) + "s";
  }

  function formatFactionBonusLabel(bonusId) {
    if (!bonusId || bonusId === "none") return "";
    return FACTION_BONUS_LABELS[bonusId] || "";
  }

  function computeBoardSignature(mixMapId, mixSides, options) {
    var input = buildSimInput(mixMapId, mixSides, null, { options });
    if (input.options.mode === "classic") delete input.options.equipmentLevel;
    return JSON.stringify(input);
  }

  function isResultStale(previousSignature, mixMapId, mixSides, options) {
    if (previousSignature == null || previousSignature === "") {
      return false;
    }
    return previousSignature !== computeBoardSignature(mixMapId, mixSides, options);
  }

  /* ---------------- Endpoint discovery & Turnstile ---------------- */

  function getConfig() {
    return (root && root.AFKJ && root.AFKJ.config) || {};
  }

  function getLocalUrl() {
    return normalizeBaseUrl(getConfig().SIM_LOCAL_URL) || DEFAULT_LOCAL_URL;
  }

  function getProdUrl() {
    return normalizeBaseUrl(getConfig().SIM_PROD_URL);
  }

  function getProbeTimeoutMs() {
    var ms = getConfig().SIM_LOCAL_PROBE_TIMEOUT_MS;
    return typeof ms === "number" && ms > 0 ? ms : DEFAULT_PROBE_TIMEOUT_MS;
  }

  function getTurnstileSiteKey() {
    var key = getConfig().TURNSTILE_SITE_KEY;
    return typeof key === "string" ? key.trim() : "";
  }

  function readApiOverride() {
    var cfg = getConfig();
    var storageKey = cfg.SIM_API_OVERRIDE_KEY || DEFAULT_OVERRIDE_KEY;
    try {
      if (root && root.location && root.location.search) {
        var params = new URLSearchParams(root.location.search);
        var rawQuery = params.get("simApi");
        if (rawQuery !== null && String(rawQuery).trim() !== "") {
          var fromQuery = normalizeBaseUrl(rawQuery);
          return fromQuery && isAllowedApiUrl(fromQuery) ? fromQuery : "";
        }
      }
    } catch (_err) {
      /* ignore URLSearchParams errors */
    }
    try {
      if (root && root.localStorage) {
        var rawStorage = root.localStorage.getItem(storageKey);
        if (rawStorage !== null && String(rawStorage).trim() !== "") {
          var fromStorage = normalizeBaseUrl(rawStorage);
          return fromStorage && isAllowedApiUrl(fromStorage) ? fromStorage : "";
        }
      }
    } catch (_err2) {
      /* ignore storage access errors */
    }
    return "";
  }

  function isLocalPage() {
    return !!(root && root.location && isLocalHostname(root.location.hostname));
  }

  function getLocalBadgeEl() {
    if (typeof document === "undefined") return null;
    return document.getElementById("sim-local-badge");
  }

  function setLocalBadgeVisible(visible) {
    var badge = getLocalBadgeEl();
    if (!badge || !badge.classList) return;
    badge.classList.toggle("hidden", !visible);
  }

  function clearSessionToken() {
    sessionCache = {
      url: "",
      token: "",
      expiresAtMs: 0,
    };
  }

  function resetEndpointState() {
    endpointState = {
      probed: false,
      activeUrl: "",
      isLocal: false,
      turnstileRequired: null,
    };
    initProbePromise = null;
    clearSessionToken();
    setLocalBadgeVisible(false);
  }

  function getEndpointState() {
    return {
      probed: endpointState.probed,
      activeUrl: endpointState.activeUrl,
      isLocal: endpointState.isLocal,
      turnstileRequired: endpointState.turnstileRequired,
    };
  }

  function fetchWithTimeout(fetchFn, url, opts, timeoutMs) {
    var reqOpts = Object.assign({}, opts || {});
    var externalSignal = reqOpts.signal || null;
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var hasTimeout = typeof timeoutMs === "number" && timeoutMs > 0;
    if (!controller || (!hasTimeout && !externalSignal)) {
      return fetchFn(url, reqOpts);
    }

    var onExternalAbort = null;
    var timer = null;

    function abortFromExternal() {
      var reason = externalSignal && externalSignal.reason;
      try {
        controller.abort(reason);
      } catch (_err) {
        controller.abort();
      }
    }

    if (externalSignal) {
      if (externalSignal.aborted) {
        abortFromExternal();
      } else if (typeof externalSignal.addEventListener === "function") {
        onExternalAbort = abortFromExternal;
        externalSignal.addEventListener("abort", onExternalAbort, { once: true });
      }
    }

    reqOpts.signal = controller.signal;

    function cleanup() {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      if (externalSignal && onExternalAbort && typeof externalSignal.removeEventListener === "function") {
        externalSignal.removeEventListener("abort", onExternalAbort);
        onExternalAbort = null;
      }
    }

    return new Promise(function (resolve, reject) {
      if (hasTimeout && !controller.signal.aborted) {
        timer = setTimeout(function () {
          cleanup();
          controller.abort();
          reject(new Error("Request timed out after " + timeoutMs + "ms."));
        }, timeoutMs);
      }

      var fetchPromise;
      try {
        fetchPromise = Promise.resolve(fetchFn(url, reqOpts));
      } catch (err) {
        fetchPromise = Promise.reject(err);
      }

      fetchPromise.then(resolve, reject).finally(cleanup);
    });
  }

  function probeLocalSimulator(opts) {
    var options = opts || {};
    var fetchFn = options.fetch || (typeof fetch === "function" ? fetch : null);
    var hasExplicitOverride = options.overrideUrl !== undefined;
    var overrideUrl = hasExplicitOverride ? normalizeBaseUrl(options.overrideUrl) : readApiOverride();
    if (overrideUrl && !isAllowedApiUrl(overrideUrl, { allowLoopback: hasExplicitOverride || isLocalPage() })) {
      overrideUrl = "";
    }
    var prodUrl = options.prodUrl !== undefined ? normalizeBaseUrl(options.prodUrl) : getProdUrl();
    var localUrl = options.localUrl !== undefined ? normalizeBaseUrl(options.localUrl) : getLocalUrl();
    var allowLocalProbe = options.forceLocalProbe != null ? !!options.forceLocalProbe : isLocalPage();
    var timeoutMs = options.timeoutMs || getProbeTimeoutMs();

    if (overrideUrl) {
      var overrideIsLocal = false;
      try {
        overrideIsLocal = isLocalHostname(new URL(overrideUrl).hostname);
      } catch (_err) {
        overrideIsLocal = false;
      }
      endpointState = {
        probed: true,
        activeUrl: overrideUrl,
        isLocal: overrideIsLocal,
        turnstileRequired: overrideIsLocal ? false : null,
      };
      setLocalBadgeVisible(overrideIsLocal);
      return Promise.resolve(getEndpointState());
    }

    if (!allowLocalProbe || !fetchFn || !localUrl) {
      endpointState = {
        probed: true,
        activeUrl: prodUrl,
        isLocal: false,
        turnstileRequired: null,
      };
      setLocalBadgeVisible(false);
      return Promise.resolve(getEndpointState());
    }

    return fetchWithTimeout(
      fetchFn,
      localUrl + "/healthz",
      { method: "GET", headers: { Accept: "application/json" } },
      timeoutMs
    )
      .then(function (res) {
        if (!res || !res.ok) {
          throw new Error("Local simulator unavailable");
        }
        return res.json().catch(function () {
          return {};
        });
      })
      .then(function (body) {
        endpointState = {
          probed: true,
          activeUrl: localUrl,
          isLocal: true,
          turnstileRequired: !!(body && body.turnstile_required),
        };
        setLocalBadgeVisible(true);
        return getEndpointState();
      })
      .catch(function () {
        endpointState = {
          probed: true,
          activeUrl: prodUrl,
          isLocal: false,
          turnstileRequired: null,
        };
        setLocalBadgeVisible(false);
        return getEndpointState();
      });
  }

  function ensureEndpointReady() {
    if (endpointState.probed) {
      return Promise.resolve(getEndpointState());
    }
    if (!initProbePromise) {
      initProbePromise = probeLocalSimulator();
    }
    return initProbePromise;
  }

  function loadTurnstileScript() {
    if (root && root.turnstile && typeof root.turnstile.render === "function") {
      return Promise.resolve(root.turnstile);
    }
    if (turnstileLoadPromise) {
      return turnstileLoadPromise;
    }
    if (typeof document === "undefined" || !document.head) {
      return Promise.reject(new Error("Turnstile requires a browser document."));
    }
    turnstileLoadPromise = new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[data-afkj-turnstile="1"]');
      var script = existing || document.createElement("script");
      var settled = false;
      var timer = null;

      function cleanup() {
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;
        }
        if (typeof script.removeEventListener === "function") {
          script.removeEventListener("load", onLoad);
          script.removeEventListener("error", onError);
        }
      }

      function finishOk(turnstile) {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(turnstile);
      }

      function finishErr(err) {
        if (settled) return;
        settled = true;
        cleanup();
        turnstileLoadPromise = null;
        reject(err);
      }

      function onLoad() {
        if (root && root.turnstile) {
          finishOk(root.turnstile);
        } else {
          finishErr(new Error("Turnstile script loaded without API."));
        }
      }

      function onError() {
        finishErr(new Error("Failed to load Cloudflare Turnstile."));
      }

      if (existing && root && root.turnstile) {
        finishOk(root.turnstile);
        return;
      }

      timer = setTimeout(function () {
        finishErr(new Error("Timed out loading Cloudflare Turnstile."));
      }, TURNSTILE_LOAD_TIMEOUT_MS);

      script.addEventListener("load", onLoad);
      script.addEventListener("error", onError);

      if (!existing) {
        script.src = TURNSTILE_SCRIPT_URL;
        script.async = true;
        script.defer = true;
        script.setAttribute("data-afkj-turnstile", "1");
        document.head.appendChild(script);
      }
    });
    return turnstileLoadPromise;
  }

  function getTurnstileContainer() {
    var id = "afkj-turnstile-container";
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement("div");
      el.id = id;
      el.className = "hidden";
      el.setAttribute("aria-hidden", "true");
      document.body.appendChild(el);
    }
    return el;
  }

  function executeTurnstileChallenge(siteKey) {
    return loadTurnstileScript().then(function (turnstile) {
      return new Promise(function (resolve, reject) {
        var settled = false;
        var timer = setTimeout(function () {
          if (settled) return;
          settled = true;
          reject(new Error("Human verification timed out. Please try again."));
        }, TURNSTILE_TIMEOUT_MS);

        function finishOk(token) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(token);
        }

        function finishErr(msg) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(new Error(msg || "Human verification failed. Please try again."));
        }

        try {
          if (turnstileWidgetId !== null) {
            turnstile.remove(turnstileWidgetId);
            turnstileWidgetId = null;
          }
          turnstileWidgetId = turnstile.render(getTurnstileContainer(), {
            sitekey: siteKey,
            size: "invisible",
            execution: "execute",
            callback: function (token) {
              finishOk(token);
            },
            "error-callback": function () {
              finishErr("Human verification failed. Please try again.");
            },
            "expired-callback": function () {
              finishErr("Human verification expired. Please try again.");
            },
          });
          turnstile.execute(turnstileWidgetId);
        } catch (err) {
          finishErr(err && err.message ? err.message : "Human verification error.");
        }
      });
    });
  }

  function ensureSessionToken(baseUrl, opts) {
    var options = opts || {};
    var fetchFn = options.fetch || (typeof fetch === "function" ? fetch : null);
    var nowMs = typeof options.nowMs === "number" ? options.nowMs : Date.now();
    var siteKey = options.siteKey !== undefined ? String(options.siteKey || "").trim() : getTurnstileSiteKey();
    var getTurnstileTokenFn = options.getTurnstileToken || executeTurnstileChallenge;
    var timeoutMs = typeof options.timeoutMs === "number" && options.timeoutMs > 0
      ? options.timeoutMs
      : DEFAULT_SESSION_TIMEOUT_MS;

    if (!siteKey) {
      return Promise.resolve("");
    }
    if (!isAllowedApiUrl(baseUrl, { allowLoopback: isLocalPage() })) {
      return Promise.reject(new Error(FORBIDDEN_ERROR_TEXT));
    }
    if (
      sessionCache.url === baseUrl &&
      sessionCache.token &&
      sessionCache.expiresAtMs - SESSION_REFRESH_SKEW_MS > nowMs
    ) {
      return Promise.resolve(sessionCache.token);
    }

    checkRequestActive(options);
    return getTurnstileTokenFn(siteKey).then(function (turnstileToken) {
      checkRequestActive(options);
      if (!turnstileToken) {
        throw new Error("Human verification returned an empty token.");
      }
      return fetchWithTimeout(
        fetchFn,
        baseUrl + "/v1/session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ turnstileToken: turnstileToken }),
          signal: options.signal,
        },
        timeoutMs
      );
    }).then(function (res) {
      checkRequestActive(options);
      if (!res || !res.ok) {
        if (res && res.status === 429) {
          throw new Error(RATE_LIMIT_ERROR_TEXT);
        }
        if (res && res.status === 403) {
          throw new Error(FORBIDDEN_ERROR_TEXT);
        }
        throw new Error("Failed to establish simulator session (HTTP " + (res ? res.status : "?") + ").");
      }
      return res.json();
    }).then(function (data) {
      checkRequestActive(options);
      var token = data && data.token ? String(data.token) : "";
      var ttlS = data && typeof data.expiresInS === "number" ? data.expiresInS : 900;
      if (!token) {
        throw new Error("Simulator session response was missing a token.");
      }
      sessionCache = {
        url: baseUrl,
        token: token,
        expiresAtMs: nowMs + ttlS * 1000,
      };
      return token;
    });
  }

  function isNetworkError(err) {
    if (!err) return false;
    if (err.name === "TypeError") return true;
    var msg = String(err.message || "");
    return /failed to fetch|networkerror|load failed|connection refused|econnrefused/i.test(msg);
  }

  function readHttpErrorMessage(res) {
    if (res.status === 429) {
      return Promise.resolve(RATE_LIMIT_ERROR_TEXT);
    }
    if (res.status === 403) {
      return Promise.resolve(FORBIDDEN_ERROR_TEXT);
    }
    return res
      .json()
      .then(function (body) {
        if (body && body.error) {
          return String(body.error);
        }
        return "Simulator returned HTTP " + res.status + ".";
      })
      .catch(function () {
        return "Simulator returned HTTP " + res.status + ".";
      });
  }

  function checkRequestActive(options) {
    if (options.signal?.aborted || options.isCurrent?.() === false) {
      const error = new Error("Combat request canceled.");
      error.name = "AbortError";
      throw error;
    }
  }

  function postCombatRequest(path, baseUrl, isLocal, payload, opts) {
    var options = opts || {};
    var fetchFn = options.fetch || (typeof fetch === "function" ? fetch : null);
    if (!fetchFn) {
      return Promise.reject(new Error("Fetch API is unavailable in this environment."));
    }

    checkRequestActive(options);
    var shouldUseSession = !isLocal || endpointState.turnstileRequired === true;
    var tokenPromise = shouldUseSession
      ? ensureSessionToken(baseUrl, options)
      : Promise.resolve("");

    return tokenPromise.then(function (bearerToken) {
      checkRequestActive(options);
      var headers = { "Content-Type": "application/json" };
      if (bearerToken) {
        headers.Authorization = "Bearer " + bearerToken;
      }
      var timeoutMs = typeof options.timeoutMs === "number" && options.timeoutMs > 0
        ? options.timeoutMs
        : DEFAULT_REQUEST_TIMEOUT_MS;
      return fetchWithTimeout(
        fetchFn,
        baseUrl + path,
        {
          method: "POST",
          headers: headers,
          body: JSON.stringify(payload),
          signal: options.signal,
        },
        timeoutMs
      ).then(function (res) {
        checkRequestActive(options);
        if (res.status === 401 && bearerToken && !options._retriedAuth) {
          if (sessionCache.token === bearerToken) clearSessionToken();
          return postCombatRequest(
            path,
            baseUrl,
            isLocal,
            payload,
            Object.assign({}, options, { _retriedAuth: true })
          );
        }
        if (!res.ok) {
          return readHttpErrorMessage(res).then(function (msg) {
            var err = new Error(msg);
            err.status = res.status;
            throw err;
          });
        }
        return res.json();
      });
    });
  }

  async function requestCombat(path, payload, options = {}) {
    checkRequestActive(options);
    const ep = await ensureEndpointReady();
    checkRequestActive(options);
    if (!ep.activeUrl) throw new Error(NO_ENDPOINT_ERROR_TEXT);
    let result;
    try {
      result = await postCombatRequest(path, ep.activeUrl, ep.isLocal, payload, options);
    } catch (error) {
      checkRequestActive(options);
      if (!ep.isLocal || !isNetworkError(error)) throw error;
      const prodUrl = options.prodUrl !== undefined ? normalizeBaseUrl(options.prodUrl) : getProdUrl();
      setLocalBadgeVisible(false);
      endpointState = { probed: true, activeUrl: prodUrl, isLocal: false, turnstileRequired: null };
      if (!prodUrl) {
        throw new Error("Local simulator on port 8008 became unreachable and no remote simulator URL is configured.");
      }
      result = await postCombatRequest(path, prodUrl, false, payload, options);
    }
    checkRequestActive(options);
    return result;
  }

  function requestSuggestion(payload, options) {
    return requestCombat("/v1/suggest", payload, options);
  }

  /* ---------------- Browser DOM wiring & rendering ---------------- */

  function escHtml(str) {
    if (root && root.AFKJ && root.AFKJ.utils && root.AFKJ.utils.escapeHtml) {
      return root.AFKJ.utils.escapeHtml(str);
    }
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getState() {
    return (root && root.AFKJ && root.AFKJ.state) || null;
  }

  function getMixMap() {
    return root?.AFKJ?.mixMap || (typeof module !== "undefined" ? require("./mix-map.js") : null);
  }

  function getResultPanelEl() {
    var state = getState();
    if (state && state.dom && state.dom.mixSimResultPanel) {
      return state.dom.mixSimResultPanel;
    }
    return typeof document !== "undefined"
      ? document.getElementById("mix-sim-result-panel")
      : null;
  }

  function getMixViewEl() {
    var state = getState();
    if (state && state.dom && state.dom.mixView) {
      return state.dom.mixView;
    }
    return typeof document !== "undefined"
      ? document.getElementById("mix-view")
      : null;
  }

  function setResultsOpenClass(isOpen) {
    var mixView = getMixViewEl();
    if (mixView && mixView.classList) {
      mixView.classList.toggle("mix-sim-results-open", !!isOpen);
    }
  }

  function getActionsLeftEl() {
    var state = getState();
    if (state && state.dom && state.dom.mixMapActionsLeft) {
      return state.dom.mixMapActionsLeft;
    }
    return typeof document !== "undefined"
      ? document.getElementById("mix-map-actions-left")
      : null;
  }

  function getArtifactDisplayName(artifactId) {
    if (!artifactId) return "";
    var state = getState();
    var list = (state && state.mixArtifacts) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === artifactId) {
        return list[i].name || artifactId;
      }
    }
    return artifactId.charAt(0).toUpperCase() + artifactId.slice(1);
  }

  function getHeroModesSafe(slug) {
    var state = getState();
    var entry =
      state &&
      state.mixTargetingData &&
      state.mixTargetingData.bySlug &&
      state.mixTargetingData.bySlug[slug];
    return entry && Array.isArray(entry.modes) ? entry.modes : [];
  }

  function formatHeroBadgeText(placement, slug) {
    var mixMap = getMixMap();
    if (mixMap && mixMap.formatPlacementBadge) {
      var badge = mixMap.formatPlacementBadge(
        placement,
        getHeroModesSafe(slug)
      );
      return {
        combined: badge.combined,
        modeLabel: badge.modeLabel || "",
        isDefault: !!badge.isDefault,
      };
    }
    return { combined: "S+ +10", modeLabel: "", isDefault: true };
  }

  function heroDisplayInfo(slug) {
    var state = getState();
    var utils = root && root.AFKJ && root.AFKJ.utils;
    var hero = state && state.heroBySlug && state.heroBySlug[slug];
    var name = (hero && hero.name) || slug;
    var portrait = "";
    if (hero && utils && utils.characterPortraitPath) {
      var rel = utils.characterPortraitPath(hero);
      if (rel) {
        portrait = utils.assetUrl ? utils.assetUrl(rel) : rel;
      }
    }
    return { name: name, portrait: portrait };
  }

  function ensureSimulateButton() {
    var host = getActionsLeftEl();
    if (!host) return null;
    var btn = host.querySelector("#mix-simulate-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "mix-simulate-btn";
      btn.className = "mix-simulate-btn";
      btn.innerHTML =
        '<svg class="mix-simulate-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' +
        '<path fill="currentColor" d="M6 4l14 8-14 8V4z"/>' +
        "</svg>" +
        '<span class="mix-simulate-label">Simulate</span>';
      host.insertBefore(btn, host.firstChild);
    }
    if (boundButton !== btn) {
      btn.addEventListener("click", function () {
        runSimulation();
      });
      boundButton = btn;
    }
    return btn;
  }

  function syncSimulateButton() {
    var btn = ensureSimulateButton();
    if (!btn) return;
    var state = getState();
    var ready = canSimulate(state && state.mixSides);
    var disabled = !ready || isSimulating;
    btn.disabled = disabled;
    btn.setAttribute("aria-disabled", disabled ? "true" : "false");
    var tip = ready ? ENABLED_TOOLTIP : DISABLED_TOOLTIP;
    if (isSimulating) {
      tip = "Running simulation…";
    }
    btn.title = tip;
    btn.setAttribute(
      "aria-label",
      isSimulating ? "Simulating battle" : ready ? "Simulate battle" : DISABLED_TOOLTIP
    );
    var labelEl = btn.querySelector(".mix-simulate-label");
    if (labelEl) {
      labelEl.textContent = isSimulating ? "Simulating…" : "Simulate";
    }
    btn.classList.toggle("is-busy", isSimulating);
  }

  function updateStaleState() {
    var panel = getResultPanelEl();
    if (!panel || panel.classList.contains("hidden") || !lastSimResult) {
      return;
    }
    var state = getState();
    var stale = isResultStale(
      lastResultSignature,
      state && state.mixMapId,
      state && state.mixSides,
      stateArenaOptions(state)
    );
    panel.classList.toggle("is-stale", stale);
    var staleBanner = panel.querySelector(".mix-sim-stale-banner");
    if (staleBanner) {
      staleBanner.classList.toggle("hidden", !stale);
      if (stale) {
        staleBanner.textContent = canSimulate(state && state.mixSides)
          ? STALE_BANNER_TEXT
          : STALE_BANNER_DISABLED_TEXT;
      }
    }
  }

  function handleBoardChange() {
    syncSimulateButton();
    updateStaleState();
  }

  function clearResultPanel() {
    var panel = getResultPanelEl();
    lastResultSignature = null;
    lastSimResult = null;
    lastSimError = null;
    setResultsOpenClass(false);
    if (panel) {
      panel.classList.add("hidden");
      panel.classList.remove("is-stale", "is-error");
      panel.innerHTML = "";
    }
  }

  function renderErrorPanel(message) {
    var panel = getResultPanelEl();
    if (!panel) return;
    lastSimResult = null;
    lastResultSignature = null;
    lastSimError = message;
    panel.classList.remove("hidden", "is-stale");
    panel.classList.add("is-error");
    setResultsOpenClass(true);
    panel.innerHTML =
      '<div class="mix-sim-header mix-sim-header--error">' +
      '<div class="mix-sim-winner-group">' +
      '<span class="mix-sim-winner-badge mix-sim-winner-badge--error">Simulation Unavailable</span>' +
      '<span class="mix-sim-error-text">' +
      escHtml(message) +
      "</span>" +
      "</div>" +
      '<button type="button" class="mix-sim-close-btn" id="mix-sim-close-btn" aria-label="Close simulation result">×</button>' +
      "</div>";
    bindCloseButton(panel);
  }

  function bindCloseButton(panel) {
    var closeBtn = panel.querySelector("#mix-sim-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        clearResultPanel();
      });
    }
  }

  function renderStatBar(label, value, maxValue, barClass) {
    var pct = computeBarWidthPct(value, maxValue);
    return (
      '<div class="mix-sim-stat-row">' +
      '<span class="mix-sim-stat-label">' +
      escHtml(label) +
      "</span>" +
      '<div class="mix-sim-bar-track" aria-hidden="true">' +
      '<div class="mix-sim-bar-fill ' +
      barClass +
      '" style="width:' +
      pct +
      '%"></div>' +
      "</div>" +
      '<span class="mix-sim-stat-value">' +
      escHtml(formatCompactNumber(value)) +
      "</span>" +
      "</div>"
    );
  }

  function renderHeroRow(side, heroRes, maxValues, isPhantimal, submittedSides) {
    var state = getState();
    var placements = getSidePlacementsSafe(submittedSides || state?.mixSides, side);
    var placement = placements[heroRes.tileKey] || null;
    var displaySlug = (placement && placement.slug) || heroRes.slug;
    var info = heroDisplayInfo(displaySlug);
    if (isPhantimal) {
      var metadata = (state?.mixPhantimals || []).find((pet) => pet.id === heroRes.slug);
      var utils = root?.AFKJ?.utils;
      var portraitPath = metadata?.portrait || metadata?.boardIcon;
      info = {
        name: metadata?.name || heroRes.slug || "Phantimal",
        portrait: portraitPath && utils?.assetUrl ? utils.assetUrl(portraitPath) : portraitPath,
      };
    }
    var badge = isPhantimal ? { combined: "Phantimal", isDefault: true } : formatHeroBadgeText(placement, displaySlug);
    var hpPct = computeBarWidthPct(heroRes.hp_remaining, heroRes.hp_max);
    var alive = !!heroRes.alive;
    var statusText = alive
      ? "HP " + formatCompactNumber(heroRes.hp_remaining) + " / " + formatCompactNumber(heroRes.hp_max)
      : "Defeated @ " + formatDuration(heroRes.death_time_s);

    var portraitHtml = info.portrait
      ? '<img class="mix-sim-hero-portrait" src="' +
      escHtml(info.portrait) +
      '" alt="" loading="lazy">'
      : '<span class="mix-sim-hero-portrait mix-sim-hero-portrait--fallback" aria-hidden="true">' +
      escHtml(info.name.slice(0, 2)) +
      "</span>";

    var modeHtml = badge.modeLabel
      ? '<span class="mix-sim-upgrade-badge mix-sim-upgrade-badge--mode" title="Mode">' +
      escHtml(badge.modeLabel) +
      "</span>"
      : "";

    var ultsCount = Number.isFinite(heroRes.ults_cast) ? heroRes.ults_cast : 0;

    return (
      '<div class="mix-sim-hero-card' +
      (alive ? "" : " is-defeated") +
      (isPhantimal ? " mix-sim-hero-card--phantimal" : "") +
      '">' +
      '<div class="mix-sim-hero-head">' +
      portraitHtml +
      '<div class="mix-sim-hero-meta">' +
      '<div class="mix-sim-hero-title-row">' +
      '<span class="mix-sim-hero-name">' +
      escHtml(info.name) +
      "</span>" +
      '<span class="mix-sim-ult-pill" title="Ultimates cast">Ults: ' +
      escHtml(String(ultsCount)) +
      "</span>" +
      "</div>" +
      '<div class="mix-sim-hero-badges">' +
      '<span class="mix-sim-upgrade-badge' +
      (isPhantimal ? " mix-sim-upgrade-badge--phantimal" : "") +
      (badge.isDefault ? "" : " is-non-default") +
      '">' +
      escHtml(badge.combined) +
      "</span>" +
      modeHtml +
      "</div>" +
      '<div class="mix-sim-hp-row">' +
      '<div class="mix-sim-hp-track" aria-hidden="true">' +
      '<div class="mix-sim-hp-fill' +
      (alive ? "" : " is-empty") +
      '" style="width:' +
      (alive ? hpPct : 0) +
      '%"></div>' +
      "</div>" +
      '<span class="mix-sim-hp-text' +
      (alive ? "" : " is-defeated") +
      '">' +
      escHtml(statusText) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="mix-sim-stats">' +
      renderStatBar("DMG", heroRes.damage_dealt, maxValues.damageDealt, "mix-sim-bar-fill--dmg") +
      renderStatBar("HEAL", heroRes.healing_done, maxValues.healingDone, "mix-sim-bar-fill--heal") +
      renderStatBar("TANK", heroRes.damage_taken, maxValues.damageTaken, "mix-sim-bar-fill--tank") +
      "</div>" +
      "</div>"
    );
  }

  function renderSideColumn(side, sideResult, isWinner, maxValues, submittedSides) {
    var sideLabel = side === "defense" ? "Defense" : "Attack";
    var bonusLabel = formatFactionBonusLabel(sideResult.faction_bonus);
    var artName = getArtifactDisplayName(sideResult.artifact);
    var heroes = Array.isArray(sideResult.heroes) ? sideResult.heroes : [];

    var metaPills = [];
    if (artName) {
      metaPills.push(
        '<span class="mix-sim-meta-pill">' + escHtml(artName) + "</span>"
      );
    }
    if (bonusLabel) {
      metaPills.push(
        '<span class="mix-sim-meta-pill mix-sim-meta-pill--bonus">Faction ' +
        escHtml(bonusLabel) +
        "</span>"
      );
    }

    var rowsHtml = heroes
      .map(function (h) {
        return renderHeroRow(side, h, maxValues, false, submittedSides);
      })
      .join("");
    if (sideResult.phantimal) rowsHtml += renderHeroRow(side, sideResult.phantimal, maxValues, true);

    return (
      '<div class="mix-sim-side-col mix-sim-side-col--' +
      side +
      (isWinner ? " is-winner" : "") +
      '">' +
      '<div class="mix-sim-side-head">' +
      '<div class="mix-sim-side-title-row">' +
      '<span class="mix-sim-side-title">' +
      escHtml(sideLabel) +
      "</span>" +
      (isWinner ? '<span class="mix-sim-win-tag">Winner</span>' : "") +
      '<span class="mix-sim-alive-count">' +
      escHtml(String(sideResult.alive_count || 0) + "/" + String(heroes.length) + " alive") +
      "</span>" +
      "</div>" +
      '<div class="mix-sim-side-totals">' +
      '<span>DMG ' +
      escHtml(formatCompactNumber(sideResult.total_damage)) +
      "</span>" +
      '<span>HEAL ' +
      escHtml(formatCompactNumber(sideResult.total_healing)) +
      "</span>" +
      metaPills.join("") +
      "</div>" +
      "</div>" +
      '<div class="mix-sim-hero-list">' +
      rowsHtml +
      "</div>" +
      "</div>"
    );
  }

  function renderEventsTimeline(events) {
    var list = Array.isArray(events) ? events : [];
    var itemsHtml = list
      .map(function (ev) {
        var side = ev.side === "defense" ? "defense" : "attack";
        var typeKey = String(ev.type || "event").toLowerCase();
        var typeLabel = EVENT_TYPE_LABELS[typeKey] || typeKey;
        return (
          '<li class="mix-sim-event mix-sim-event--' +
          side +
          " mix-sim-event-type--" +
          escHtml(typeKey) +
          '">' +
          '<span class="mix-sim-event-time">' +
          escHtml(formatDuration(ev.time_s)) +
          "</span>" +
          '<span class="mix-sim-event-type">' +
          escHtml(typeLabel) +
          "</span>" +
          '<span class="mix-sim-event-side">' +
          escHtml(side === "defense" ? "DEF" : "ATK") +
          "</span>" +
          '<span class="mix-sim-event-summary">' +
          escHtml(ev.summary || "") +
          "</span>" +
          "</li>"
        );
      })
      .join("");

    var body = list.length
      ? '<ol class="mix-sim-event-list">' + itemsHtml + "</ol>"
      : '<p class="mix-sim-events-empty">No key events recorded.</p>';

    return (
      '<details class="mix-sim-events">' +
      '<summary class="mix-sim-events-summary">Key Events (' +
      escHtml(String(list.length)) +
      ")</summary>" +
      body +
      "</details>"
    );
  }

  function renderResultPanel(result, signature, options, submittedSides) {
    var panel = getResultPanelEl();
    if (!panel || !result) return;
    if (result.valid === false || result.emptySide === true) {
      renderErrorPanel(EMPTY_SIDE_ERROR_TEXT);
      return;
    }
    if (!result.sides) return;

    lastSimResult = result;
    lastResultSignature = signature;
    lastSimError = null;

    var attack = result.sides.attack || { heroes: [], total_damage: 0, total_healing: 0, alive_count: 0 };
    var defense = result.sides.defense || { heroes: [], total_damage: 0, total_healing: 0, alive_count: 0 };

    var allHeroes = (attack.heroes || []).concat(defense.heroes || []);
    if (attack.phantimal) allHeroes.push(attack.phantimal);
    if (defense.phantimal) allHeroes.push(defense.phantimal);
    var maxValues = {
      damageDealt: 0,
      healingDone: 0,
      damageTaken: 0,
    };
    for (var i = 0; i < allHeroes.length; i++) {
      var h = allHeroes[i];
      if (h.damage_dealt > maxValues.damageDealt) maxValues.damageDealt = h.damage_dealt;
      if (h.healing_done > maxValues.healingDone) maxValues.healingDone = h.healing_done;
      if (h.damage_taken > maxValues.damageTaken) maxValues.damageTaken = h.damage_taken;
    }

    var winner = result.winner === "attack" ? "attack" : "defense";
    var winnerLabel = winner === "attack" ? "Attack Wins" : "Defense Wins";
    var reasonLabel = result.reason === "timeout" ? "90s Timeout" : "Elimination";
    var durationLabel = formatDuration(result.duration_s);

    panel.classList.remove("hidden", "is-stale", "is-error");
    setResultsOpenClass(true);
    panel.innerHTML =
      '<div class="mix-sim-header mix-sim-header--' +
      winner +
      '">' +
      '<div class="mix-sim-winner-group">' +
      '<span class="mix-sim-winner-badge mix-sim-winner-badge--' +
      winner +
      '">' +
      escHtml(winnerLabel) +
      "</span>" +
      '<span class="mix-sim-reason-pill">' +
      escHtml(reasonLabel) +
      "</span>" +
      '<span class="mix-sim-duration-pill">' +
      escHtml(durationLabel) +
      "</span>" +
      "</div>" +
      '<button type="button" class="mix-sim-close-btn" id="mix-sim-close-btn" aria-label="Close simulation result">×</button>' +
      "</div>" +
      '<div class="mix-sim-stale-banner hidden" role="status">' +
      escHtml(STALE_BANNER_TEXT) +
      "</div>" +
      '<div class="mix-sim-sides">' +
      renderSideColumn("attack", attack, winner === "attack", maxValues, submittedSides) +
      renderSideColumn("defense", defense, winner === "defense", maxValues, submittedSides) +
      "</div>" +
      renderEventsTimeline(result.events) +
      '<p class="mix-sim-disclaimer">Fast PVP approximation · ' +
      (options?.mode === "seasonal"
        ? "Season 8 · Equipment Level " + options.equipmentLevel +
          (getMixMap()?.charmQuality ? " · Charms: " + getMixMap().charmQuality(options.equipmentLevel) : "")
        : "Classic · Level 240 · Starter Story") + ".</p>";

    bindCloseButton(panel);
    updateStaleState();
  }

  function runSimulation(opts) {
    var state = getState();
    var options = opts || {};
    if (!state || isSimulating) return Promise.resolve(null);
    if (!canSimulate(state.mixSides)) {
      syncSimulateButton();
      return Promise.resolve(null);
    }

    isSimulating = true;
    syncSimulateButton();

    var mixMap = getMixMap();
    var mapPreset =
      mixMap && state.mixMapsData
        ? mixMap.getMapById(state.mixMapsData, state.mixMapId)
        : null;
    var arena = stateArenaOptions(state);
    var submittedSides = state.mixSides;
    var signature = computeBoardSignature(state.mixMapId, submittedSides, arena);
    var payload = buildSimInput(mapPreset, submittedSides, null, { options: arena });
    return requestCombat("/v1/simulate", payload, options)
      .then(function (result) {
        if (!result || result.valid === false || result.emptySide === true) {
          renderErrorPanel(EMPTY_SIDE_ERROR_TEXT);
        } else {
          renderResultPanel(result, signature, arena, submittedSides);
        }
        return result;
      })
      .catch(function (err) {
        var msg =
          err && err.message
            ? err.message
            : "Failed to run combat simulation.";
        if (isNetworkError(err)) {
          msg = "Could not reach the combat simulator service. Please check your connection or local server.";
        }
        renderErrorPanel(msg);
        return null;
      })
      .finally(function () {
        isSimulating = false;
        syncSimulateButton();
      });
  }

  function init() {
    ensureSimulateButton();
    syncSimulateButton();
    if (!initProbePromise) {
      initProbePromise = probeLocalSimulator();
    }
    return initProbePromise;
  }

  var api = {
    DISABLED_TOOLTIP: DISABLED_TOOLTIP,
    countPlacedHeroes: countPlacedHeroes,
    canSimulate: canSimulate,
    buildSimInput: buildSimInput,
    resolveCombatHeroSlug: resolveCombatHeroSlug,
    stateArenaOptions: stateArenaOptions,
    computeBarWidthPct: computeBarWidthPct,
    formatCompactNumber: formatCompactNumber,
    formatDuration: formatDuration,
    formatFactionBonusLabel: formatFactionBonusLabel,
    computeBoardSignature: computeBoardSignature,
    isResultStale: isResultStale,
    probeLocalSimulator: probeLocalSimulator,
    getEndpointState: getEndpointState,
    resetEndpointState: resetEndpointState,
    ensureSessionToken: ensureSessionToken,
    init: init,
    syncSimulateButton: syncSimulateButton,
    handleBoardChange: handleBoardChange,
    runSimulation: runSimulation,
    requestSuggestion: requestSuggestion,
    clearResultPanel: clearResultPanel,
    renderResultPanel: renderResultPanel,
    renderErrorPanel: renderErrorPanel,
  };

  if (root) {
    root.AFKJ = root.AFKJ || {};
    root.AFKJ.mixSimUi = api;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : null);
