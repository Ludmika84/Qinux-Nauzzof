(function () {
  var COOKIE_KEY = "hl_cookie_prefs_v1";
  var yearNodes = document.querySelectorAll("[data-year]");
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");
  var cookieBanner = document.getElementById("cookie-banner");
  var cookieModal = document.getElementById("cookie-modal");
  var acceptBtn = document.getElementById("cookie-accept");
  var rejectBtn = document.getElementById("cookie-reject");
  var settingsBtn = document.getElementById("cookie-settings");
  var saveBtn = document.getElementById("cookie-save");
  var cancelBtn = document.getElementById("cookie-cancel");
  var analyticsToggle = document.getElementById("cookie-analytics");
  var marketingToggle = document.getElementById("cookie-marketing");

  function setYear() {
    var y = String(new Date().getFullYear());
    yearNodes.forEach(function (el) {
      el.textContent = y;
    });
  }

  function readPrefs() {
    try {
      var raw = localStorage.getItem(COOKIE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writePrefs(prefs) {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
  }

  function applyPrefs(prefs) {
    document.documentElement.dataset.analytics = prefs.analytics ? "1" : "0";
    document.documentElement.dataset.marketing = prefs.marketing ? "1" : "0";
  }

  function hideBanner() {
    if (!cookieBanner) return;
    cookieBanner.classList.remove("is-visible");
    cookieBanner.setAttribute("hidden", "");
  }

  function showBanner() {
    if (!cookieBanner) return;
    cookieBanner.removeAttribute("hidden");
    window.requestAnimationFrame(function () {
      cookieBanner.classList.add("is-visible");
    });
  }

  function openModal() {
    if (!cookieModal) return;
    var prefs = readPrefs() || { necessary: true, analytics: false, marketing: false };
    if (analyticsToggle) analyticsToggle.checked = !!prefs.analytics;
    if (marketingToggle) marketingToggle.checked = !!prefs.marketing;
    cookieModal.removeAttribute("hidden");
    document.body.classList.add("cookie-open");
  }

  function closeModal() {
    if (!cookieModal) return;
    cookieModal.setAttribute("hidden", "");
    document.body.classList.remove("cookie-open");
  }

  function saveConsent(analytics, marketing) {
    var prefs = {
      necessary: true,
      analytics: !!analytics,
      marketing: !!marketing,
      updatedAt: new Date().toISOString()
    };
    writePrefs(prefs);
    applyPrefs(prefs);
    hideBanner();
    closeModal();
  }

  function initCookies() {
    if (!cookieBanner) return;
    var prefs = readPrefs();
    if (prefs) {
      applyPrefs(prefs);
      hideBanner();
      return;
    }
    showBanner();
  }

  function initNav() {
    if (!navToggle || !mainNav) return;

    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCookieEvents() {
    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        saveConsent(true, true);
      });
    }
    if (rejectBtn) {
      rejectBtn.addEventListener("click", function () {
        saveConsent(false, false);
      });
    }
    if (settingsBtn) {
      settingsBtn.addEventListener("click", function () {
        openModal();
      });
    }
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        saveConsent(
          analyticsToggle ? analyticsToggle.checked : false,
          marketingToggle ? marketingToggle.checked : false
        );
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        closeModal();
      });
    }
    if (cookieModal) {
      cookieModal.addEventListener("click", function (e) {
        if (e.target === cookieModal) closeModal();
      });
    }
  }

  setYear();
  initNav();
  initCookieEvents();
  initCookies();
})();
