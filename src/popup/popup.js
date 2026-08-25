(() => {
  "use strict";

  const DEFAULTS = {
    enabled: true,
    resultLimit: 10,
    showComments: false
  };
  const enabledInput = document.querySelector("#enabled");
  const commentsInput = document.querySelector("#show-comments");
  const limitInput = document.querySelector("#result-limit");
  const form = document.querySelector("#settings-form");
  const status = document.querySelector("#status");
  let statusTimer;

  function showStatus(message) {
    window.clearTimeout(statusTimer);
    status.textContent = message;
    statusTimer = window.setTimeout(() => {
      status.textContent = "";
    }, 1800);
  }

  function normalizedLimit() {
    const value = Number.parseInt(limitInput.value, 10);
    return Math.min(50, Math.max(1, Number.isFinite(value) ? value : 10));
  }

  chrome.storage.sync.get(DEFAULTS, (settings) => {
    enabledInput.checked = settings.enabled !== false;
    commentsInput.checked = settings.showComments === true;
    limitInput.value = normalizedStoredLimit(settings.resultLimit);
  });

  function normalizedStoredLimit(value) {
    const parsed = Number.parseInt(value, 10);
    return Math.min(50, Math.max(1, Number.isFinite(parsed) ? parsed : 10));
  }

  enabledInput.addEventListener("change", () => {
    chrome.storage.sync.set({ enabled: enabledInput.checked }, () => {
      showStatus(enabledInput.checked ? "Focus mode enabled." : "Focus mode paused.");
    });
  });

  commentsInput.addEventListener("change", () => {
    chrome.storage.sync.set({ showComments: commentsInput.checked }, () => {
      showStatus(commentsInput.checked ? "Comments shown." : "Comments hidden.");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const resultLimit = normalizedLimit();
    limitInput.value = resultLimit;
    chrome.storage.sync.set({ resultLimit }, () => {
      showStatus("Search limit saved.");
    });
  });
})();
