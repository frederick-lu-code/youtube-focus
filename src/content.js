(() => {
  "use strict";

  const DEFAULTS = Object.freeze({
    enabled: true,
    resultLimit: 10,
    showComments: false
  });
  const LIMIT_MIN = 1;
  const LIMIT_MAX = 50;
  const HIDDEN_CLASS = "yt-focus-hidden";
  const root = document.documentElement;

  let settings = { ...DEFAULTS };
  let settingsLoaded = false;
  let updateQueued = false;
  let redirecting = false;

  function clampLimit(value) {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed)
      ? Math.min(LIMIT_MAX, Math.max(LIMIT_MIN, parsed))
      : DEFAULTS.resultLimit;
  }

  function classifyRoute(url = new URL(window.location.href)) {
    if (url.pathname === "/") return "home";
    if (url.pathname === "/results") return "search";
    if (url.pathname === "/watch" && url.searchParams.has("v")) return "watch";
    if (url.pathname.startsWith("/shorts/")) return "shorts";
    return "blocked";
  }

  function setRouteAttribute() {
    root.dataset.youtubeFocusPage = classifyRoute();
  }

  // Set the restrictive default synchronously to prevent feed flashes.
  root.dataset.youtubeFocusEnabled = "true";
  root.dataset.youtubeFocusComments = "false";
  setRouteAttribute();

  function cleanWatchUrl(url) {
    if (url.pathname !== "/watch" || !url.searchParams.has("v")) return null;

    const shouldClean = ["list", "index", "start_radio"].some((key) =>
      url.searchParams.has(key)
    );
    if (!shouldClean) return null;

    const clean = new URL("/watch", url.origin);
    clean.searchParams.set("v", url.searchParams.get("v"));
    if (url.searchParams.has("t")) {
      clean.searchParams.set("t", url.searchParams.get("t"));
    }
    return clean;
  }

  function standardWatchUrlForShort(url) {
    const videoId = url.pathname.split("/").filter(Boolean)[1];
    if (!videoId) return new URL("/", url.origin);

    const watch = new URL("/watch", url.origin);
    watch.searchParams.set("v", videoId);
    if (url.searchParams.has("t")) {
      watch.searchParams.set("t", url.searchParams.get("t"));
    }
    return watch;
  }

  function enforceRoute() {
    if (!settingsLoaded || !settings.enabled || redirecting) return false;

    const current = new URL(window.location.href);
    const route = classifyRoute(current);
    let destination = null;

    if (route === "shorts") {
      destination = standardWatchUrlForShort(current);
    } else if (route === "blocked") {
      destination = new URL("/", current.origin);
    } else if (route === "watch") {
      destination = cleanWatchUrl(current);
    }

    if (destination && destination.href !== current.href) {
      redirecting = true;
      window.location.replace(destination.href);
      return true;
    }
    return false;
  }

  function isStandardVideoResult(element) {
    if (!element.matches("ytd-video-renderer, yt-lockup-view-model")) {
      return false;
    }

    const links = element.querySelectorAll('a[href*="/watch?"]');
    return Array.from(links).some((link) => {
      try {
        const url = new URL(link.href, window.location.origin);
        return url.pathname === "/watch" &&
          url.searchParams.has("v") &&
          !url.searchParams.has("list");
      } catch {
        return false;
      }
    });
  }

  function filterSearchResults() {
    const units = [];
    const seen = new Set();

    document
      .querySelectorAll("ytd-search ytd-item-section-renderer > #contents")
      .forEach((container) => {
        Array.from(container.children).forEach((element) => {
          if (!seen.has(element)) {
            seen.add(element);
            units.push(element);
          }
        });
      });

    // Fallback for YouTube experiments that remove the item-section wrapper.
    if (units.length === 0) {
      document
        .querySelectorAll("ytd-search ytd-video-renderer, ytd-search yt-lockup-view-model")
        .forEach((element) => {
          if (!seen.has(element)) {
            seen.add(element);
            units.push(element);
          }
        });
    }

    let visibleVideos = 0;
    units.forEach((element) => {
      if (!isStandardVideoResult(element)) {
        element.classList.add(HIDDEN_CLASS);
        return;
      }

      visibleVideos += 1;
      element.classList.toggle(HIDDEN_CLASS, visibleVideos > settings.resultLimit);
    });
  }

  function disableAutoplay() {
    const autoplayToggle = document.querySelector(
      '.ytp-autonav-toggle-button[aria-checked="true"]'
    );
    if (autoplayToggle) {
      autoplayToggle.click();
    }

    document.querySelectorAll("video").forEach((video) => {
      if (video.dataset.youtubeFocusBound === "true") return;
      video.dataset.youtubeFocusBound = "true";
      video.addEventListener("ended", disableAutoplay);
    });
  }

  function clearManagedState() {
    document.querySelectorAll(`.${HIDDEN_CLASS}`).forEach((element) => {
      element.classList.remove(HIDDEN_CLASS);
    });
  }

  function applyFocusMode() {
    updateQueued = false;
    setRouteAttribute();
    root.dataset.youtubeFocusEnabled = String(settings.enabled);
    root.dataset.youtubeFocusComments = String(settings.showComments);

    if (!settings.enabled) {
      clearManagedState();
      return;
    }

    if (enforceRoute()) return;

    const route = classifyRoute();
    if (route === "search") {
      filterSearchResults();
    } else if (route === "watch") {
      disableAutoplay();
    }
  }

  function scheduleUpdate() {
    if (updateQueued) return;
    updateQueued = true;
    window.requestAnimationFrame(applyFocusMode);
  }

  function loadSettings() {
    chrome.storage.sync.get(DEFAULTS, (stored) => {
      settings = {
        enabled: stored.enabled !== false,
        resultLimit: clampLimit(stored.resultLimit),
        showComments: stored.showComments === true
      };
      settingsLoaded = true;
      scheduleUpdate();
    });
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "sync") return;

    if (changes.enabled) {
      settings.enabled = changes.enabled.newValue !== false;
    }
    if (changes.resultLimit) {
      settings.resultLimit = clampLimit(changes.resultLimit.newValue);
    }
    if (changes.showComments) {
      settings.showComments = changes.showComments.newValue === true;
    }
    scheduleUpdate();
  });

  document.addEventListener(
    "click",
    (event) => {
      if (!settingsLoaded || !settings.enabled) return;

      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;

      let destination;
      try {
        destination = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (destination.origin !== window.location.origin) return;

      const route = classifyRoute(destination);
      if (route === "home" || route === "search" || route === "watch") return;

      event.preventDefault();
      event.stopImmediatePropagation();
      const safeDestination =
        route === "shorts"
          ? standardWatchUrlForShort(destination)
          : new URL("/", destination.origin);
      window.location.assign(safeDestination.href);
    },
    true
  );

  document.addEventListener("yt-navigate-start", () => {
    setRouteAttribute();
    scheduleUpdate();
  });
  document.addEventListener("yt-navigate-finish", scheduleUpdate);
  window.addEventListener("popstate", scheduleUpdate);

  const observer = new MutationObserver(scheduleUpdate);
  observer.observe(root, { childList: true, subtree: true });

  loadSettings();
})();
