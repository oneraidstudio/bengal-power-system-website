/* ============================================================
   Bengal Power System — Shared page data & renderers
   Single source of truth for services, products, projects,
   clients, and the real photography used across the site.
   Loaded AFTER components.js (needs window.bpsIcon).
   ============================================================ */
(function () {
  "use strict";
  var icon = window.bpsIcon || function () { return ""; };

  /* ---- Real photography (Pexels, free to use) ---- */
  var PX = "https://images.pexels.com/photos/";
  function px(id, w) { return PX + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + (w || 1280); }
  var IMG = {
    heroPlant:          px(3855962),    // industrial power plant at night
    generator:          px(30762645),   // power generation station
    ips:                px(1148820),    // power electronics / backup room
    transformer:        px(7867328),    // distribution transformers
    transformerClose:   px(13287446),   // transformer close-up
    switchgear:         px(257736),     // breaker / switchgear panel
    pfi:                px(17842832),    // engineer working on LV panel
    panels:             px(442150),     // distribution board wiring
    liftCabin:          px(8243095),    // clean lift cabin interior
    liftSteel:          px(7722159),    // stainless lift interior
    liftShaft:          px(2602733),    // lift machinery / shaft
    substationWorkers:  px(13820151),   // engineers at substation
    substationDawn:     px(18468536),   // substation at dawn
    substationRural:    px(36695590),   // substation in field
    metalwork:          px(30415070),   // heavy electrical structure
    plantDay:           px(257700),     // industrial plant
    engineerCabling:    px(442151)      // technician on cabling
  };
  window.BPS_IMG = IMG;

  /* ---- Source data ---- */
  // Home "Our Core Solutions" grid (6)
  var SERVICES = [
    ["powerPlug",  "Generators",            "Sales, rental, installation, servicing, maintenance &amp; repair of 15&ndash;2000&nbsp;kVA diesel generators from the world&rsquo;s leading brands.", "services.html#generator"],
    ["layers",     "Lift Solutions",        "Supply, installation, modernization, servicing, maintenance &amp; repair of passenger and goods lifts.", "services.html#lift"],
    ["factory",    "Electrical Sub-Station","Design, supply, installation &amp; commissioning of complete LT/HT electrical sub-stations.", "services.html#substation"],
    ["cpu",        "Transformers",          "Supply, servicing, maintenance &amp; repair of 50&ndash;3000&nbsp;kVA distribution transformers.", "services.html#transformer"],
    ["bolt2",      "Switchgear &amp; Panels",   "HT &amp; LT switchgear, PFI, MDB and SDB panels engineered to your load and site.", "products.html"],
    ["settings",   "AMC &amp; Tech Support",    "Annual maintenance contracts, technical consultancy and 24/7 emergency breakdown support.", "services.html#technical"]
  ];

  // Home "Why Bengal Power System" (3)
  var WHY = [
    ["award",  "Established 1996",        "Nearly three decades of engineering excellence powering industry across Bangladesh."],
    ["layers", "One Roof, Full Lifecycle","Generator, lift, sub-station and transformer solutions &mdash; sales through after-sales."],
    ["zap",    "24/7 Breakdown Support",  "Skilled engineers and emergency cover that keep your operations running."]
  ];

  // Home featured products (4)
  var PRODUCTS_HOME = [
    ["generator",   "Diesel Generators",      "15&ndash;2000&nbsp;kVA. Perkins, Cummins, Volvo, John&nbsp;Deere &amp; more."],
    ["transformer", "Distribution Transformers","50&ndash;3000&nbsp;kVA to ANSI / IEC / BDS standards."],
    ["switchgear",  "HT &amp; LT Switchgear",     "VCB, LBS, HT &amp; LT panels for safe distribution."],
    ["liftCabin",   "Lifts",                  "Passenger &amp; goods lifts, supplied and maintained."]
  ];

  // Projects (used on home + projects page)
  var PROJECTS = [
    ["substationWorkers", "Bank HQ Standby &amp; Sub-Station", "Commercial", "Dhaka"],
    ["heroPlant",         "Industrial Standby Power Plant",    "Industrial", "1250 kVA"],
    ["liftSteel",         "Corporate Tower Lift Package",      "Commercial", "8 stops"],
    ["transformer",       "Distribution Transformer Upgrade",  "Industrial", "2000 kVA"],
    ["substationRural",   "Residential Complex Sub-Station",   "Residential", "11 kV"],
    ["metalwork",         "HT/LT Switchgear Installation",     "Industrial", "LT panel"]
  ];
  window.BPS_PROJECTS = PROJECTS;

  // Trusted clients (real organizations). [name, Wikimedia Commons logo file | null]
  // Logos hotlink via Wikimedia Special:FilePath; if one 404s, the card gracefully
  // falls back to the organisation's name (see clientCard onerror).
  var CLIENTS = [
    ["Dhaka Club Limited", "assets/logos/dhaka-club.png"],
    ["Biman Bangladesh Airlines", "https://commons.wikimedia.org/wiki/Special:FilePath/Biman_Airlines_logo.svg"],
    ["Opsonin Pharma Limited", "assets/logos/opsonin.png"],
    ["Medinova Medical Services Ltd.", "assets/logos/medinova.png"],
    ["Islami Bank Bangladesh PLC", "assets/logos/islami-bank.png"],
    ["Jamuna Bank PLC", "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_of_Jamuna_Bank.svg"],
    ["Asian Development Bank (ADB)", "assets/logos/adb.png"],
    ["Embassy of the Russian Federation", "assets/logos/russia-embassy.png"]
  ];
  window.BPS_CLIENTS = CLIENTS;

  /* ---- Media helper: real <img> inside a ratio box ---- */
  function media(key, ratioClass, alt) {
    var src = IMG[key];
    if (!src) {
      return '<div class="ph ' + ratioClass + '" data-label="' + key + '" role="img" aria-label="' + stripTags(alt || key) + '"></div>';
    }
    return '<div class="media-box ' + ratioClass + '">' +
      '<img class="media-img" src="' + src + '" loading="lazy" decoding="async" alt="' + stripTags(alt || "") + '">' +
    '</div>';
  }
  window.bpsMedia = media;

  /* ---- Card builders ---- */
  function serviceCard(s, reveal) {
    return '<article class="card card--hover' + (reveal ? " reveal" : "") + '">' +
      '<div class="icon-badge">' + icon(s[0]) + '</div>' +
      '<h3>' + s[1] + '</h3>' +
      '<p>' + s[2] + '</p>' +
      '<a class="tlink" href="' + s[3] + '">Learn more ' + icon("arrowRight") + '</a>' +
    '</article>';
  }
  function whyItem(w) {
    return '<div class="feature reveal">' +
      '<div class="icon-badge">' + icon(w[0]) + '</div>' +
      '<h3>' + w[1] + '</h3>' +
      '<p>' + w[2] + '</p>' +
    '</div>';
  }
  function productCard(p, reveal) {
    return '<article class="card product-card card--hover' + (reveal ? " reveal" : "") + '">' +
      media(p[0], "ratio-4x3", stripTags(p[1]) + " — product photo") +
      '<div class="product-body">' +
        '<h3 style="font-size:var(--fs-lg)">' + p[1] + '</h3>' +
        '<p style="font-size:var(--fs-sm)">' + p[2] + '</p>' +
        '<button class="btn btn--secondary" type="button" data-quote-open style="margin-top:auto">Request a Quote</button>' +
      '</div>' +
    '</article>';
  }
  function projectCard(p, reveal) {
    return '<article class="card project-card card--hover' + (reveal ? " reveal" : "") + '" data-category="' + p[2].toLowerCase() + '">' +
      media(p[0], "ratio-16x9", stripTags(p[1])) +
      '<div class="project-body">' +
        '<h3 style="font-size:var(--fs-lg)">' + p[1] + '</h3>' +
        '<div class="project-meta"><span class="tag">' + p[2] + '</span><span>·</span><span>' + p[3] + '</span></div>' +
      '</div>' +
    '</article>';
  }
  function clientCard(c) {
    var name = Array.isArray(c) ? c[0] : c;
    var file = Array.isArray(c) ? c[1] : null;
    var textSpan = '<span class="client-logo-text">' + name + '</span>';
    if (file) {
      var url = file;
      return '<div class="client-logo has-logo" role="listitem" title="' + stripTags(name) + '">' +
        '<img class="client-logo-img" src="' + url + '" alt="' + stripTags(name) + '" ' +
          'onerror="var c=this.closest(&quot;.client-logo&quot;);if(c)c.classList.remove(&quot;has-logo&quot;);this.remove();">' +
        textSpan +
      '</div>';
    }
    return '<div class="client-logo" role="listitem">' + textSpan + '</div>';
  }
  function stripTags(s) { return String(s).replace(/&amp;/g, "&").replace(/&ndash;/g, "–").replace(/&nbsp;/g, " ").replace(/&rsquo;/g, "’").replace(/&mdash;/g, "—"); }

  /* expose builders for interior pages */
  window.BPS = {
    SERVICES: SERVICES, WHY: WHY, PRODUCTS_HOME: PRODUCTS_HOME, PROJECTS: PROJECTS, CLIENTS: CLIENTS, IMG: IMG,
    serviceCard: serviceCard, productCard: productCard, projectCard: projectCard, clientCard: clientCard, media: media
  };

  /* ---- Resolve inline icon placeholders everywhere ---- */
  function resolveIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
      var name = el.getAttribute("data-icon");
      el.outerHTML = icon(name, el.className);
    });
  }

  /* ---- Resolve inline media placeholders: <div data-media="key" data-ratio="ratio-4x3"> ---- */
  function resolveMedia(root) {
    (root || document).querySelectorAll("[data-media]").forEach(function (el) {
      var key = el.getAttribute("data-media");
      var ratio = el.getAttribute("data-ratio") || "ratio-4x3";
      var alt = el.getAttribute("data-alt") || "";
      el.outerHTML = media(key, ratio, alt);
    });
  }

  /* ---- Fill home grids (only if present) ---- */
  function fill(sel, html) {
    var el = document.querySelector(sel);
    if (el) el.innerHTML = html;
  }
  fill("[data-svc-grid]", SERVICES.map(function (s) { return serviceCard(s, true); }).join(""));
  fill("[data-why-grid]", WHY.map(whyItem).join(""));
  fill("[data-prod-grid]", PRODUCTS_HOME.map(function (p) { return productCard(p, true); }).join(""));
  fill("[data-proj-grid]", PROJECTS.slice(0, 3).map(function (p) { return projectCard(p, true); }).join(""));
  fill("[data-clients]", CLIENTS.map(clientCard).join(""));
  fill("[data-clients-grid]", CLIENTS.map(clientCard).join(""));
  // marquee needs the set duplicated for a seamless loop
  var marquee = CLIENTS.map(clientCard).join("") + CLIENTS.map(clientCard).join("");
  fill("[data-clients-track]", marquee);

  resolveMedia(document);
  resolveIcons(document);
})();
