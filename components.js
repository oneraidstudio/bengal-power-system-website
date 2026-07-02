/* ============================================================
   Bengal Power System — Shared components & icons
   Injects header, footer, quote modal, and the SVG logo into
   every page via mount points. Keeps chrome DRY for handoff.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Lucide-style line icon set (24x24, stroke=currentColor) ---------- */
  var ICONS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrowRight: '<path d="M5 12h14M13 5l7 7-7 7"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    powerPlug: '<path d="M12 2v6M5 8h14l-1 7a6 6 0 0 1-12 0L5 8zM12 21v1"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-2.4 2.6-2.6z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    package: '<path d="m7.5 4.27 9 5.15M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/>',
    factory: '<path d="M2 20h20M4 20V8l6 4V8l6 4V4h4v16"/><path d="M8 20v-4M12 20v-4M16 20v-4"/>',
    bolt2: '<path d="M11 2 4 13h6l-1 9 8-12h-6l1-8z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'
  };

  function icon(name, cls) {
    var p = ICONS[name] || "";
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }
  window.bpsIcon = icon;

  /* ---------- Logo (real brand mark) ---------- */
  function logoSVG() {
    return '<img class="site-logo" id="site-logo" src="assets/logo.png" alt="" aria-hidden="true" width="44" height="44">';
  }

  function brand(stacked) {
    var word = '<span class="brand-word" data-no-i18n>Bengal Power System</span>';
    return '<a class="brand" href="index.html" aria-label="Bengal Power System home" data-no-i18n>' + logoSVG() + word + '</a>';
  }

  var NAV = [
    ["Home", "index.html"],
    ["Services", "services.html"],
    ["Products", "products.html"],
    ["Projects", "projects.html"],
    ["Contact", "contact.html"],
    ["About", "about.html"]
  ];

  function current() {
    var path = location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  }

  function navList(extraClass) {
    var here = current();
    return NAV.map(function (n) {
      var aria = n[1] === here ? ' aria-current="page"' : "";
      return '<li><a class="nav-link ' + (extraClass || "") + '" href="' + n[1] + '"' + aria + '>' + n[0] + "</a></li>";
    }).join("");
  }

  var PHONE_1 = "+8801716019700";
  var PHONE_1_DISP = "+880 1716-019700";

  /* ---------- Header ---------- */
  function renderHeader(mount) {
    mount.className = "site-header";
    mount.innerHTML =
      '<div class="container header-inner">' +
        brand(false) +
        '<nav class="main-nav" aria-label="Primary"><ul>' + navList() + '</ul></nav>' +
        '<div class="header-actions">' +
          '<button class="icon-btn lang-toggle" type="button" aria-label="Switch language" title="বাংলা / English" data-lang-toggle data-no-i18n>' +
            '<span class="lang-label lang-label-en">BN</span>' +
            '<span class="lang-label lang-label-bn">EN</span>' +
          '</button>' +
          '<button class="icon-btn theme-toggle" type="button" aria-label="Toggle dark mode" aria-pressed="false" data-theme-toggle>' +
            icon("sun", "icon-sun") + icon("moon", "icon-moon") +
          '</button>' +
          '<a class="call-link" href="tel:' + PHONE_1 + '">' + icon("phone") + '<span>' + PHONE_1_DISP + '</span></a>' +
          '<button class="icon-btn hamburger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-menu-open>' +
            icon("menu") +
          '</button>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Mobile menu + overlay ---------- */
  function renderMobileMenu() {
    var wrap = document.createElement("div");
    wrap.innerHTML =
      '<div class="nav-overlay" data-menu-overlay></div>' +
      '<aside class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">' +
        '<div class="mobile-menu-head">' +
          brand(false) +
          '<button class="icon-btn" type="button" aria-label="Close menu" data-menu-close>' + icon("x") + '</button>' +
        '</div>' +
        '<nav aria-label="Mobile"><ul>' + navList() + '</ul></nav>' +
        '<div class="mobile-menu-foot">' +
          '<a class="call-link" href="tel:' + PHONE_1 + '">' + icon("phone") + '<span>' + PHONE_1_DISP + '</span></a>' +
          '<button class="btn btn--secondary" type="button" data-lang-toggle aria-label="Switch language" data-no-i18n>' +
            icon("globe") + '<span data-no-i18n><span class="lang-label-en">বাংলায় দেখুন</span><span class="lang-label-bn">View in English</span></span></button>' +
          '<button class="btn btn--secondary" type="button" data-theme-toggle aria-label="Toggle dark mode" aria-pressed="false">' +
            icon("sun", "icon-sun") + icon("moon", "icon-moon") + '<span>Toggle theme</span></button>' +
          '<button class="btn btn--primary btn--block" type="button" data-quote-open>Request a Quote</button>' +
        '</div>' +
      '</aside>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  }

  /* ---------- Map embed component ---------- */
  function mapEmbed(variantClass) {
    var q = "23.7600466292965,90.36356051961373";
    var src = "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&t=&z=17&ie=UTF8&iwloc=B&output=embed";
    return '<div class="map-embed ' + (variantClass || "") + '">' +
      '<iframe src="' + src + '" title="Bengal Power System office location — 4/30 Solimullah Road, Mohammadpur, Dhaka-1207" ' +
        'loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
    '</div>';
  }
  window.bpsMapEmbed = mapEmbed;

  /* ---------- Footer ---------- */
  function renderFooter(mount) {
    var year = new Date().getFullYear();
    mount.className = "site-footer";
    mount.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-col">' +
            brand(false) +
            '<p class="footer-blurb">Dhaka-based specialists in generators, lifts, sub-stations and transformers — keeping industry, hospitals and institutions powered since 1996.</p>' +
            '<p class="footer-tag">Powering Progress. Ensuring Reliability.</p>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Quick links</h4><ul>' +
            NAV.map(function (n) { return '<li><a href="' + n[1] + '">' + n[0] + '</a></li>'; }).join("") +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Contact</h4>' +
            '<ul>' +
              '<li class="contact-line">' + icon("mapPin") + '<span>4/30 Solimullah Road (1st Floor),<br>Mohammadpur, Dhaka-1207, Bangladesh</span></li>' +
              '<li class="contact-line">' + icon("phone") + '<span><a href="tel:+8801716019700">+880 1716-019700</a><br><a href="tel:+8801912354364">+880 1912-354364</a></span></li>' +
              '<li class="contact-line">' + icon("mail") + '<a href="mailto:bengalpower@gmail.com">bengalpower@gmail.com</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© ' + year + ' Bengal Power System. All rights reserved.</span>' +
          '<span>Sales · Service · Maintenance · Repair · Rental</span>' +
        '</div>' +
      '</div>' +
      mapEmbed();
  }

  /* ---------- Quote modal ---------- */
  function renderModal() {
    var services = ["Diesel Generator", "Lift", "Electrical Sub-Station", "Transformer", "Switchgear / Panels", "Servicing, Maintenance & Repair (AMC)", "Generator Rental", "Other"];
    var opts = services.map(function (s) { return '<option value="' + s + '">' + s + '</option>'; }).join("");
    var el = document.createElement("div");
    el.className = "modal-overlay";
    el.setAttribute("data-quote-overlay", "");
    el.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">' +
        '<div class="modal-head">' +
          '<div><h2 id="quote-title">Request a Quote</h2>' +
          '<p>Tell us what you need — we typically respond within one business day.</p></div>' +
          '<button class="icon-btn" type="button" aria-label="Close dialog" data-quote-close>' + icon("x") + '</button>' +
        '</div>' +
        '<div class="modal-body">' +
          quoteFormMarkup("modal", opts) +
          '<div class="form-success" data-success>' +
            '<div class="ok-ring">' + icon("check") + '</div>' +
            '<h3>Thanks — we\'ll be in touch shortly.</h3>' +
            '<p>Your request has been received. A Bengal Power System engineer will contact you soon.</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
  }

  function quoteFormMarkup(scope, opts) {
    var p = scope + "-";
    return '' +
'<form class="quote-form" novalidate data-quote-form>' +
  '<div class="form-grid cols-2">' +
    field(p + "name", "Name", "text", true, "name") +
    field(p + "phone", "Phone", "tel", true, "tel") +
    field(p + "email", "Email", "email", false, "email") +
    selectField(p + "service", "Service Needed", opts) +
    field(p + "location", "Location", "text", false, "address-level2", true) +
    textareaField(p + "message", "Message") +
  '</div>' +
  '<button class="btn btn--primary btn--block btn--lg mt-4" type="submit">Send Request</button>' +
'</form>';
  }

  function field(id, label, type, required, ac, full) {
    return '<div class="field' + (full ? " full" : "") + '" data-field>' +
      '<label for="' + id + '">' + label + (required ? ' <span class="req" aria-hidden="true">*</span>' : "") + '</label>' +
      '<input class="input" id="' + id + '" name="' + id + '" type="' + type + '"' +
        (required ? ' required aria-required="true"' : "") +
        (ac ? ' autocomplete="' + ac + '"' : "") +
        ' aria-describedby="' + id + '-err">' +
      '<span class="error-msg" id="' + id + '-err">' + icon("alert") + '<span>This field is required.</span></span>' +
    '</div>';
  }
  function selectField(id, label, opts) {
    return '<div class="field" data-field>' +
      '<label for="' + id + '">' + label + '</label>' +
      '<select class="select" id="' + id + '" name="' + id + '"><option value="" disabled selected>Select a service…</option>' + opts + '</select>' +
    '</div>';
  }
  function textareaField(id, label) {
    return '<div class="field full" data-field>' +
      '<label for="' + id + '">' + label + '</label>' +
      '<textarea class="textarea" id="' + id + '" name="' + id + '" placeholder="Tell us about your project, issue, timeline in detail…"></textarea>' +
    '</div>';
  }
  window.bpsQuoteFormMarkup = quoteFormMarkup;

  /* ---------- Mount ---------- */
  function mountAll() {
    var h = document.querySelector("[data-site-header]");
    if (h) renderHeader(h);
    var f = document.querySelector("[data-site-footer]");
    if (f) renderFooter(f);
    renderMobileMenu();
    renderModal();
    document.dispatchEvent(new CustomEvent("bps:chrome-ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
})();
