/* ============================================================
   Bengal Power System — Behavior
   Theme toggle, sticky-header shadow, mobile nav (focus trap),
   quote modal (focus trap + validation), scroll reveals,
   project filter. Vanilla JS, no dependencies.
   ============================================================ */
(function () {
  "use strict";

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /* ---------------- Theme ---------------- */
  var THEME_KEY = "bps-theme";
  function storedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function saveTheme(t) {
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* in-memory fallback */ }
  }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var pressed = String(t === "dark");
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", pressed);
    });
  }
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  }

  /* ---------------- Sticky header shadow ---------------- */
  function initHeaderShadow() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.setAttribute("data-scrolled", String(window.scrollY > 8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------- Focus trap helper ---------------- */
  function trapFocus(container, e) {
    var nodes = Array.prototype.slice.call(container.querySelectorAll(FOCUSABLE))
      .filter(function (n) { return n.offsetParent !== null || n === document.activeElement; });
    if (!nodes.length) return;
    var first = nodes[0], last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  /* ---------------- Body scroll lock ---------------- */
  var lockCount = 0;
  function lockScroll() {
    lockCount++;
    document.body.style.overflow = "hidden";
  }
  function unlockScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) document.body.style.overflow = "";
  }

  /* ---------------- Mobile menu ---------------- */
  function initMobileMenu() {
    var menu = document.getElementById("mobile-menu");
    var overlay = document.querySelector("[data-menu-overlay]");
    var openBtn = document.querySelector("[data-menu-open]");
    if (!menu || !overlay || !openBtn) return;
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      menu.setAttribute("data-open", "true");
      overlay.setAttribute("data-open", "true");
      openBtn.setAttribute("aria-expanded", "true");
      lockScroll();
      var first = menu.querySelector(FOCUSABLE);
      if (first) first.focus();
    }
    function close() {
      menu.removeAttribute("data-open");
      overlay.removeAttribute("data-open");
      openBtn.setAttribute("aria-expanded", "false");
      unlockScroll();
      if (lastFocus) lastFocus.focus();
    }
    function isOpen() { return menu.getAttribute("data-open") === "true"; }

    openBtn.addEventListener("click", open);
    overlay.addEventListener("click", close);
    menu.querySelectorAll("[data-menu-close]").forEach(function (b) { b.addEventListener("click", close); });
    menu.querySelectorAll(".nav-link").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { close(); }
      else if (e.key === "Tab") { trapFocus(menu, e); }
    });
    window.bpsCloseMenu = function () { if (isOpen()) close(); };
  }

  /* ---------------- Quote modal ---------------- */
  function initModal() {
    var overlay = document.querySelector("[data-quote-overlay]");
    if (!overlay) return;
    var modal = overlay.querySelector(".modal");
    var form = overlay.querySelector("[data-quote-form]");
    var success = overlay.querySelector("[data-success]");
    var lastFocus = null;

    function open(trigger) {
      lastFocus = trigger || document.activeElement;
      overlay.setAttribute("data-open", "true");
      lockScroll();
      if (form) { form.reset(); form.style.display = ""; clearErrors(form); }
      if (success) success.removeAttribute("data-show");
      var first = modal.querySelector(FOCUSABLE);
      if (first) first.focus();
    }
    function close() {
      overlay.removeAttribute("data-open");
      unlockScroll();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function isOpen() { return overlay.getAttribute("data-open") === "true"; }

    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-quote-open]");
      if (t) { e.preventDefault(); if (window.bpsCloseMenu) window.bpsCloseMenu(); open(t); }
    });
    overlay.querySelectorAll("[data-quote-close]").forEach(function (b) { b.addEventListener("click", close); });
    overlay.addEventListener("mousedown", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { close(); }
      else if (e.key === "Tab") { trapFocus(modal, e); }
    });

    if (form) wireForm(form, function () {
      // success state inside modal
      form.style.display = "none";
      if (success) success.setAttribute("data-show", "true");
      var ok = success && success.querySelector("h3");
      if (ok) { ok.setAttribute("tabindex", "-1"); ok.focus(); }
    });
  }

  /* ---------------- Form validation ---------------- */
  function clearErrors(form) {
    form.querySelectorAll("[data-field]").forEach(function (f) { f.removeAttribute("data-invalid"); });
  }
  function setError(field, msg) {
    field.setAttribute("data-invalid", "true");
    var span = field.querySelector(".error-msg span:last-child");
    if (span && msg) span.textContent = msg;
  }
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate(form) {
    clearErrors(form);
    var ok = true, firstBad = null;
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      var field = el.closest("[data-field]");
      if (!field) return;
      var val = (el.value || "").trim();
      if (el.hasAttribute("required") && !val) {
        setError(field, "This field is required.");
        ok = false; firstBad = firstBad || el;
      } else if (el.type === "email" && val && !EMAIL_RE.test(val)) {
        setError(field, "Please enter a valid email address.");
        ok = false; firstBad = firstBad || el;
      }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }

  function sendQuoteByEmail(form) {
    function val(suffix) {
      var el = form.querySelector('[id$="' + suffix + '"]');
      return el ? (el.value || "").trim() : "";
    }
    var name = val("name"), phone = val("phone"), email = val("email"),
        service = val("service"), location = val("location"), message = val("message");
    var subject = "Quote Request" + (service ? " — " + service : "") + (name ? " — " + name : "");
    var lines = [
      "Name: " + name,
      "Phone: " + phone,
      "Email: " + (email || "—"),
      "Service Needed: " + (service || "—"),
      "Location: " + (location || "—"),
      "",
      "Message:",
      (message || "—"),
      "",
      "— Sent from bengalpowersystem website"
    ];
    var href = "mailto:bengalpower@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    // Open the user's email client with the request pre-addressed to bengalpower@gmail.com
    var a = document.createElement("a");
    a.href = href;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  window.bpsSendQuoteByEmail = sendQuoteByEmail;

  function wireForm(form, onSuccess) {
    // live-clear errors as the user types
    form.addEventListener("input", function (e) {
      var field = e.target.closest("[data-field]");
      if (field && field.getAttribute("data-invalid") === "true") {
        var el = e.target, val = (el.value || "").trim();
        var good = (!el.hasAttribute("required") || val) && !(el.type === "email" && val && !EMAIL_RE.test(val));
        if (good) field.removeAttribute("data-invalid");
      }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      sendQuoteByEmail(form);
      if (onSuccess) onSuccess();
      else {
        form.reset();
      }
    });
  }
  window.bpsWireForm = wireForm;
  window.bpsValidate = validate;

  /* ---------------- Scroll reveals ---------------- */
  var _revealsInit = false;
  function initReveals() {
    if (_revealsInit) return;
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    _revealsInit = true;
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = parseInt(el.getAttribute("data-reveal-delay") || "0", 10);
        setTimeout(function () { el.classList.add("is-visible"); }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  // auto-stagger groups: any [data-reveal-group] staggers its .reveal children
  function applyStagger() {
    document.querySelectorAll("[data-reveal-group]").forEach(function (group) {
      var kids = group.querySelectorAll(":scope > .reveal");
      kids.forEach(function (k, i) {
        if (!k.hasAttribute("data-reveal-delay")) {
          k.setAttribute("data-reveal-delay", String(Math.min(i, 5) * 80));
        }
      });
    });
  }

  /* ---------------- Project filter ---------------- */
  var _filterInit = false;
  function initProjectFilter() {
    if (_filterInit) return;
    var bar = document.querySelector("[data-filter-bar]");
    var grid = document.querySelector("[data-project-grid]");
    if (!bar || !grid) return;
    _filterInit = true;
    var chips = bar.querySelectorAll(".chip");
    var cards = grid.querySelectorAll(".project-card");
    var live = document.querySelector("[data-filter-status]");

    function filter(value) {
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        var match = value === "all" || cat === value;
        card.hidden = !match;
        if (match) shown++;
      });
      if (live) {
        live.textContent = (value === "all" ? "Showing all projects" : "Showing " + shown + " " + value + " projects") + ".";
      }
    }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        filter(chip.getAttribute("data-filter"));
      });
    });
  }

  /* ---------------- Inline contact form (contact page) ---------------- */
  var _inlineInit = false;
  function initInlineForms() {
    if (_inlineInit) return;
    _inlineInit = true;
    document.querySelectorAll("[data-inline-quote]").forEach(function (form) {
      var success = form.parentElement.querySelector("[data-inline-success]");
      wireForm(form, function () {
        form.style.display = "none";
        if (success) {
          success.setAttribute("data-show", "true");
          var h = success.querySelector("h3");
          if (h) { h.setAttribute("tabindex", "-1"); h.focus(); }
        }
      });
    });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    // theme toggles (delegated; works for header + mobile menu)
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-theme-toggle]")) toggleTheme();
    });
    applyTheme(currentTheme()); // sync aria-pressed on freshly-mounted toggles
    initHeaderShadow();
    initMobileMenu();
    initModal();
    applyStagger();
    initReveals();
    initProjectFilter();
    initInlineForms();
  }

  // chrome is injected by components.js, then dispatches this event
  document.addEventListener("bps:chrome-ready", boot);
  // page-specific bits (filter, reveals, inline form) can also run on DOMready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      applyStagger(); initReveals(); initProjectFilter(); initInlineForms();
    });
  }
})();
