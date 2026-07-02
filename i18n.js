/* ============================================================
   Bengal Power System — English / Bangla localization
   Walks the rendered DOM and swaps English text for Bangla
   (and back). Persists choice in localStorage. Toggle button
   lives in the header + mobile menu ([data-lang-toggle]).
   Loaded AFTER page-data.js on every page.
   ============================================================ */
(function () {
  "use strict";

  var LANG_KEY = "bps-lang";

  /* ---- Normalize a string so DOM text and dictionary keys match ---- */
  function norm(s) {
    return String(s)
      .replace(/\u00a0/g, " ")            // nbsp -> space
      .replace(/[\u2018\u2019]/g, "'")    // curly single quotes
      .replace(/[\u201c\u201d]/g, '"')    // curly double quotes
      .replace(/[\u2013\u2014]/g, "-")    // en/em dash -> hyphen
      .replace(/\s+/g, " ")
      .trim();
  }

  /* ---- English (normalized) -> Bangla ---- */
  var RAW = {
    /* Nav + chrome */
    "Home": "হোম",
    "About": "আমাদের সম্পর্কে",
    "Services": "সেবাসমূহ",
    "Products": "পণ্যসমূহ",
    "Projects": "প্রকল্পসমূহ",
    "Contact": "যোগাযোগ",
    "Skip to content": "মূল অংশে যান",
    "Request a Quote": "কোটেশন নিন",
    "Send Request": "অনুরোধ পাঠান",
    "Contact us": "যোগাযোগ করুন",
    "Call us": "কল করুন",
    "Explore Our Services": "আমাদের সেবা দেখুন",
    "Learn more": "বিস্তারিত",
    "View all services": "সব সেবা দেখুন",
    "See all projects": "সব প্রকল্প দেখুন",
    "Toggle theme": "থিম পরিবর্তন",

    /* Numerals / short metrics */
    "1996": "১৯৯৬",
    "30 yrs": "৩০ বছর",
    "15-2000": "১৫–২০০০",
    "24/7": "২৪/৭",
    "1250 kVA": "১২৫০ কেভিএ",
    "2000 kVA": "২০০০ কেভিএ",
    "8 stops": "৮ স্টপ",
    "11 kV": "১১ কেভি",
    "LT panel": "এলটি প্যানেল",

    /* Home hero + trust strip */
    "Powering Bangladesh · Since 1996": "বাংলাদেশকে শক্তি যোগাচ্ছি · ১৯৯৬ সাল থেকে",
    "Power You Can Rely On - Day or Night.": "নির্ভরযোগ্য বিদ্যুৎ — দিনে কিংবা রাতে।",
    "Generator, lift, sub-station and transformer solutions - sales, service, maintenance, repair and rental. Bengal Power System has kept Bangladesh's industries, hospitals and institutions running since 1996.": "জেনারেটর, লিফট, সাব-স্টেশন ও ট্রান্সফরমার সমাধান — বিক্রয়, সেবা, রক্ষণাবেক্ষণ, মেরামত ও ভাড়া। ১৯৯৬ সাল থেকে বেঙ্গল পাওয়ার সিস্টেম বাংলাদেশের শিল্প, হাসপাতাল ও প্রতিষ্ঠানসমূহ সচল রেখেছে।",
    "Established": "প্রতিষ্ঠিত",
    "24/7 Emergency Breakdown Support": "২৪/৭ জরুরি ব্রেকডাউন সহায়তা",
    "Serving Dhaka & Nationwide": "ঢাকা ও সারা দেশে সেবা",
    "Trusted Since 1996": "১৯৯৬ সাল থেকে বিশ্বস্ত",
    "Industry Experience": "শিল্প অভিজ্ঞতা",
    "kVA Generator Range": "কেভিএ জেনারেটর রেঞ্জ",
    "Breakdown Support": "ব্রেকডাউন সহায়তা",

    /* Home section heads */
    "Our core solutions": "আমাদের মূল সমাধান",
    "Generator, lift, sub-station & more": "জেনারেটর, লিফট, সাব-স্টেশন ও আরও অনেক কিছু",
    "From sizing and installation to maintenance, repair and rental - one accountable partner for your entire power and electrical system.": "সাইজিং ও স্থাপন থেকে রক্ষণাবেক্ষণ, মেরামত ও ভাড়া পর্যন্ত — আপনার সম্পূর্ণ পাওয়ার ও বৈদ্যুতিক সিস্টেমের জন্য একটি দায়বদ্ধ অংশীদার।",
    "Why Bengal Power System": "কেন বেঙ্গল পাওয়ার সিস্টেম",
    "Engineered around your uptime": "আপনার আপটাইমকে ঘিরে প্রকৌশল",
    "Equipment we supply": "আমরা যেসব সরঞ্জাম সরবরাহ করি",
    "Specified, sourced, and supported. Request a quote for the configuration your site needs.": "নির্দিষ্ট, সংগৃহীত ও সহায়তাপ্রাপ্ত। আপনার সাইটের প্রয়োজনীয় কনফিগারেশনের জন্য কোটেশন নিন।",
    "Selected work": "নির্বাচিত কাজ",
    "Recent projects": "সাম্প্রতিক প্রকল্প",
    "Trusted by": "যাঁরা আমাদের উপর আস্থা রাখেন",
    "Operators across industry & institutions": "শিল্প ও প্রতিষ্ঠান জুড়ে অপারেটরগণ",

    /* Home service cards */
    "Generators": "জেনারেটর",
    "Lift Solutions": "লিফট সমাধান",
    "Electrical Sub-Station": "বৈদ্যুতিক সাব-স্টেশন",
    "Transformers": "ট্রান্সফরমার",
    "Switchgear & Panels": "সুইচগিয়ার ও প্যানেল",
    "AMC & Tech Support": "এএমসি ও কারিগরি সহায়তা",
    "Sales, rental, installation, servicing, maintenance & repair of 15-2000 kVA diesel generators from the world's leading brands.": "বিশ্বের শীর্ষ ব্র্যান্ডের ১৫–২০০০ কেভিএ ডিজেল জেনারেটরের বিক্রয়, ভাড়া, স্থাপন, সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত।",
    "Supply, installation, modernization, servicing, maintenance & repair of passenger and goods lifts.": "যাত্রী ও পণ্য লিফটের সরবরাহ, স্থাপন, আধুনিকীকরণ, সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত।",
    "Design, supply, installation & commissioning of complete LT/HT electrical sub-stations.": "সম্পূর্ণ এলটি/এইচটি বৈদ্যুতিক সাব-স্টেশনের ডিজাইন, সরবরাহ, স্থাপন ও কমিশনিং।",
    "Supply, servicing, maintenance & repair of 50-3000 kVA distribution transformers.": "৫০–৩০০০ কেভিএ ডিস্ট্রিবিউশন ট্রান্সফরমারের সরবরাহ, সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত।",
    "HT & LT switchgear, PFI, MDB and SDB panels engineered to your load and site.": "আপনার লোড ও সাইট অনুযায়ী প্রকৌশলকৃত এইচটি ও এলটি সুইচগিয়ার, পিএফআই, এমডিবি ও এসডিবি প্যানেল।",
    "Annual maintenance contracts, technical consultancy and 24/7 emergency breakdown support.": "বার্ষিক রক্ষণাবেক্ষণ চুক্তি, কারিগরি পরামর্শ ও ২৪/৭ জরুরি ব্রেকডাউন সহায়তা।",

    /* Home why cards */
    "Established 1996": "১৯৯৬ সালে প্রতিষ্ঠিত",
    "Nearly three decades of engineering excellence powering industry across Bangladesh.": "প্রায় তিন দশকের প্রকৌশল উৎকর্ষে বাংলাদেশজুড়ে শিল্পে বিদ্যুৎ যোগানো।",
    "One Roof, Full Lifecycle": "এক ছাদের নিচে সম্পূর্ণ সমাধান",
    "Generator, lift, sub-station and transformer solutions - sales through after-sales.": "জেনারেটর, লিফট, সাব-স্টেশন ও ট্রান্সফরমার সমাধান — বিক্রয় থেকে বিক্রয়োত্তর সেবা পর্যন্ত।",
    "24/7 Breakdown Support": "২৪/৭ ব্রেকডাউন সহায়তা",
    "Skilled engineers and emergency cover that keep your operations running.": "দক্ষ প্রকৌশলী ও জরুরি সহায়তা যা আপনার কার্যক্রম সচল রাখে।",

    /* Home product cards */
    "Diesel Generators": "ডিজেল জেনারেটর",
    "Distribution Transformers": "ডিস্ট্রিবিউশন ট্রান্সফরমার",
    "HT & LT Switchgear": "এইচটি ও এলটি সুইচগিয়ার",
    "Lifts": "লিফট",
    "15-2000 kVA. Perkins, Cummins, Volvo, John Deere & more.": "১৫–২০০০ কেভিএ। পারকিন্স, কামিন্স, ভলভো, জন ডিয়ার ও আরও অনেক।",
    "50-3000 kVA to ANSI / IEC / BDS standards.": "৫০–৩০০০ কেভিএ, ANSI / IEC / BDS মান অনুযায়ী।",
    "VCB, LBS, HT & LT panels for safe distribution.": "নিরাপদ বিতরণের জন্য ভিসিবি, এলবিএস, এইচটি ও এলটি প্যানেল।",
    "Passenger & goods lifts, supplied and maintained.": "যাত্রী ও পণ্য লিফট, সরবরাহ ও রক্ষণাবেক্ষণসহ।",

    /* Project cards */
    "Bank HQ Standby & Sub-Station": "ব্যাংক প্রধান কার্যালয় স্ট্যান্ডবাই ও সাব-স্টেশন",
    "Industrial Standby Power Plant": "শিল্প স্ট্যান্ডবাই পাওয়ার প্ল্যান্ট",
    "Corporate Tower Lift Package": "কর্পোরেট টাওয়ার লিফট প্যাকেজ",
    "Distribution Transformer Upgrade": "ডিস্ট্রিবিউশন ট্রান্সফরমার আপগ্রেড",
    "Residential Complex Sub-Station": "আবাসিক কমপ্লেক্স সাব-স্টেশন",
    "HT/LT Switchgear Installation": "এইচটি/এলটি সুইচগিয়ার স্থাপন",
    "Commercial": "বাণিজ্যিক",
    "Industrial": "শিল্প",
    "Residential": "আবাসিক",
    "Dhaka": "ঢাকা",
    "All": "সব",

    /* Testimonial + home CTA */
    "We proudly serve leading industries, corporate organizations, hospitals and financial institutions across Bangladesh - with reliable generator servicing, lift maintenance, transformer repair and complete electrical solutions.": "আমরা গর্বের সঙ্গে বাংলাদেশজুড়ে শীর্ষস্থানীয় শিল্প, কর্পোরেট প্রতিষ্ঠান, হাসপাতাল ও আর্থিক প্রতিষ্ঠানকে সেবা দিই — নির্ভরযোগ্য জেনারেটর সার্ভিসিং, লিফট রক্ষণাবেক্ষণ, ট্রান্সফরমার মেরামত ও সম্পূর্ণ বৈদ্যুতিক সমাধানসহ।",
    "Bengal Power System - Trusted nationwide since 1996": "বেঙ্গল পাওয়ার সিস্টেম — ১৯৯৬ সাল থেকে সারা দেশে বিশ্বস্ত",
    "Need reliable backup power?": "নির্ভরযোগ্য ব্যাকআপ বিদ্যুৎ প্রয়োজন?",
    "Tell us about your site and load. We'll size the right solution and keep it running - with service you can call at 2 a.m.": "আপনার সাইট ও লোড সম্পর্কে জানান। আমরা সঠিক সমাধান নির্ধারণ করব এবং তা সচল রাখব — এমন সেবাসহ যা রাত ২টায়ও কল করা যায়।",

    /* Footer */
    "Dhaka-based specialists in generators, lifts, sub-stations and transformers - keeping industry, hospitals and institutions powered since 1996.": "জেনারেটর, লিফট, সাব-স্টেশন ও ট্রান্সফরমারে ঢাকাভিত্তিক বিশেষজ্ঞ — ১৯৯৬ সাল থেকে শিল্প, হাসপাতাল ও প্রতিষ্ঠানকে বিদ্যুৎ যোগাচ্ছি।",
    "Powering Progress. Ensuring Reliability.": "উন্নয়নে শক্তি। নির্ভরযোগ্যতায় অঙ্গীকার।",
    "Quick links": "দ্রুত লিংক",
    "4/30 Solimullah Road (1st Floor),": "৪/৩০ সোলিমুল্লাহ রোড (১ম তলা),",
    "Mohammadpur, Dhaka-1207, Bangladesh": "মোহাম্মদপুর, ঢাকা-১২০৭, বাংলাদেশ",
    "© 2026 Bengal Power System. All rights reserved.": "© ২০২৬ বেঙ্গল পাওয়ার সিস্টেম। সর্বস্বত্ব সংরক্ষিত।",
    "Sales · Service · Maintenance · Repair · Rental": "বিক্রয় · সেবা · রক্ষণাবেক্ষণ · মেরামত · ভাড়া",

    /* Quote modal + form */
    "Tell us what you need - we typically respond within one business day.": "আপনার প্রয়োজন জানান — সাধারণত আমরা এক কর্মদিবসের মধ্যে সাড়া দিই।",
    "Name": "নাম",
    "Phone": "ফোন",
    "Email": "ইমেইল",
    "Service Needed": "প্রয়োজনীয় সেবা",
    "Location": "অবস্থান",
    "Message": "বার্তা",
    "Select a service…": "একটি সেবা নির্বাচন করুন…",
    "Tell us about your project, issue, timeline in detail…": "আপনার প্রকল্প, সমস্যা ও সময়সীমা সম্পর্কে বিস্তারিত জানান…",
    "Diesel Generator": "ডিজেল জেনারেটর",
    "Lift": "লিফট",
    "Transformer": "ট্রান্সফরমার",
    "Switchgear / Panels": "সুইচগিয়ার / প্যানেল",
    "Servicing, Maintenance & Repair (AMC)": "সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত (এএমসি)",
    "Generator Rental": "জেনারেটর ভাড়া",
    "Other": "অন্যান্য",
    "This field is required.": "এই তথ্যটি আবশ্যক।",
    "Please enter a valid email address.": "সঠিক ইমেইল ঠিকানা লিখুন।",
    "Thanks - we'll be in touch shortly.": "ধন্যবাদ — আমরা শীঘ্রই যোগাযোগ করব।",
    "Your request has been received. A Bengal Power System engineer will contact you soon.": "আপনার অনুরোধ গৃহীত হয়েছে। বেঙ্গল পাওয়ার সিস্টেমের একজন প্রকৌশলী শীঘ্রই আপনার সঙ্গে যোগাযোগ করবেন।",

    /* Contact page */
    "Request a quote or talk to our team": "কোটেশন নিন বা আমাদের টিমের সঙ্গে কথা বলুন",
    "Tell us about your site, load, and timeline. We typically respond within one business day - and we're on call around the clock for emergencies.": "আপনার সাইট, লোড ও সময়সীমা সম্পর্কে জানান। সাধারণত আমরা এক কর্মদিবসের মধ্যে সাড়া দিই — এবং জরুরি প্রয়োজনে সার্বক্ষণিক পাওয়া যায়।",
    "Send us a request": "আমাদের একটি অনুরোধ পাঠান",
    "Fields marked": "চিহ্নিত",
    "are required.": "ঘরগুলো আবশ্যক।",
    "Contact details": "যোগাযোগের তথ্য",
    "Prefer to talk it through?": "সরাসরি কথা বলতে চান?",
    "Call us directly and we'll help size the right solution - or dispatch an emergency technician if you're down now.": "সরাসরি কল করুন, আমরা সঠিক সমাধান নির্ধারণে সহায়তা করব — অথবা এখনই সমস্যায় থাকলে জরুরি টেকনিশিয়ান পাঠাব।",
    "Call +880 1716-019700": "কল করুন +880 1716-019700",

    /* About page */
    "About us": "আমাদের সম্পর্কে",
    "Nearly three decades powering Bangladesh": "প্রায় তিন দশক ধরে বাংলাদেশকে শক্তি যোগাচ্ছি",
    "Founded in 1996, Bengal Power System has grown into one of Bangladesh's most trusted engineering solution providers - specializing in generator, lift, electrical sub-station, transformer and power distribution systems.": "১৯৯৬ সালে প্রতিষ্ঠিত, বেঙ্গল পাওয়ার সিস্টেম বাংলাদেশের অন্যতম বিশ্বস্ত প্রকৌশল সমাধান প্রদানকারীতে পরিণত হয়েছে — জেনারেটর, লিফট, বৈদ্যুতিক সাব-স্টেশন, ট্রান্সফরমার ও পাওয়ার ডিস্ট্রিবিউশন সিস্টেমে বিশেষজ্ঞ।",
    "Who we are": "আমরা কারা",
    "A complete power partner, under one roof": "এক ছাদের নিচে সম্পূর্ণ পাওয়ার অংশীদার",
    "For nearly three decades we have built our reputation through quality products, professional servicing, maintenance support, repair solutions and strong customer relationships. We deliver reliable, efficient and cost-effective solutions that keep industries, hospitals, banks, commercial buildings and residential projects running without interruption.": "প্রায় তিন দশক ধরে আমরা মানসম্পন্ন পণ্য, পেশাদার সার্ভিসিং, রক্ষণাবেক্ষণ সহায়তা, মেরামত সমাধান ও দৃঢ় গ্রাহক সম্পর্কের মাধ্যমে আমাদের সুনাম গড়ে তুলেছি। আমরা নির্ভরযোগ্য, দক্ষ ও সাশ্রয়ী সমাধান প্রদান করি যা শিল্প, হাসপাতাল, ব্যাংক, বাণিজ্যিক ভবন ও আবাসিক প্রকল্পসমূহ নিরবচ্ছিন্নভাবে সচল রাখে।",
    "Our vision": "আমাদের ভিশন",
    "Where we're headed": "আমরা কোথায় যাচ্ছি",
    "To become the most trusted and innovative provider of power and electrical engineering solutions in Bangladesh.": "বাংলাদেশে পাওয়ার ও বৈদ্যুতিক প্রকৌশল সমাধানের সবচেয়ে বিশ্বস্ত ও উদ্ভাবনী প্রদানকারী হয়ে ওঠা।",
    "Our mission": "আমাদের মিশন",
    "What we set out to do": "আমরা যা করতে চাই",
    "To deliver world-class products and services while ensuring quality, safety, reliability and customer satisfaction.": "মান, নিরাপত্তা, নির্ভরযোগ্যতা ও গ্রাহক সন্তুষ্টি নিশ্চিত করে বিশ্বমানের পণ্য ও সেবা প্রদান করা।",
    "Why choose us": "কেন আমাদের বেছে নেবেন",
    "Your reliable engineering partner": "আপনার নির্ভরযোগ্য প্রকৌশল অংশীদার",
    "30 years' experience": "৩০ বছরের অভিজ্ঞতা",
    "Established 1996, with a proven track record nationwide.": "১৯৯৬ সালে প্রতিষ্ঠিত, সারা দেশে প্রমাণিত সাফল্যের ইতিহাসসহ।",
    "Complete solutions": "সম্পূর্ণ সমাধান",
    "Generator, lift & electrical systems under one roof.": "এক ছাদের নিচে জেনারেটর, লিফট ও বৈদ্যুতিক সিস্টেম।",
    "Fast support": "দ্রুত সহায়তা",
    "Quick servicing, maintenance and repair when you need it.": "প্রয়োজনের সময় দ্রুত সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত।",
    "Quality & safety": "মান ও নিরাপত্তা",
    "Assured components and strict safety compliance.": "নিশ্চিত কম্পোনেন্ট ও কঠোর নিরাপত্তা সম্মতি।",
    "What sets us apart": "যা আমাদের আলাদা করে",
    "Built on trust and engineering discipline": "বিশ্বাস ও প্রকৌশল শৃঙ্খলার উপর প্রতিষ্ঠিত",
    "Expert engineering & technical team": "বিশেষজ্ঞ প্রকৌশল ও কারিগরি দল",
    "Fast generator servicing, maintenance & repair": "দ্রুত জেনারেটর সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত",
    "Reliable lift supply, servicing & maintenance": "নির্ভরযোগ্য লিফট সরবরাহ, সার্ভিসিং ও রক্ষণাবেক্ষণ",
    "Professional transformer servicing solutions": "পেশাদার ট্রান্সফরমার সার্ভিসিং সমাধান",
    "Strong after-sales support": "দৃঢ় বিক্রয়োত্তর সহায়তা",
    "Trusted nationwide client base": "সারা দেশে বিশ্বস্ত গ্রাহকভিত্তি",
    "By the numbers": "সংখ্যায়",
    "Milestones": "মাইলফলক",
    "Brands we work with": "যেসব ব্র্যান্ড নিয়ে কাজ করি",
    "World-class engines & equipment": "বিশ্বমানের ইঞ্জিন ও সরঞ্জাম",
    "We supply and service generators powered by the world's leading diesel engine brands.": "বিশ্বের শীর্ষ ডিজেল ইঞ্জিন ব্র্যান্ড চালিত জেনারেটর আমরা সরবরাহ ও সার্ভিস করি।",
    "Let's keep your operation running.": "আপনার কার্যক্রম সচল রাখি।",
    "Talk to a team that treats uptime as a promise, not a product.": "এমন একটি দলের সঙ্গে কথা বলুন যারা আপটাইমকে পণ্য নয়, প্রতিশ্রুতি হিসেবে বিবেচনা করে।",

    /* Services page */
    "Sales, service, maintenance, repair & rental": "বিক্রয়, সেবা, রক্ষণাবেক্ষণ, মেরামত ও ভাড়া",
    "One accountable partner across the full lifecycle - generator, lift, electrical sub-station and transformer solutions for factories, hospitals, banks and commercial sites across Bangladesh.": "সম্পূর্ণ জীবনচক্রজুড়ে একটি দায়বদ্ধ অংশীদার — বাংলাদেশজুড়ে কারখানা, হাসপাতাল, ব্যাংক ও বাণিজ্যিক সাইটের জন্য জেনারেটর, লিফট, বৈদ্যুতিক সাব-স্টেশন ও ট্রান্সফরমার সমাধান।",
    "Generator Services": "জেনারেটর সেবা",
    "From load sizing and commissioning to rental, servicing and emergency repair - complete support for diesel gensets from 15 to 2000 kVA.": "লোড সাইজিং ও কমিশনিং থেকে ভাড়া, সার্ভিসিং ও জরুরি মেরামত পর্যন্ত — ১৫ থেকে ২০০০ কেভিএ ডিজেল জেনসেটের সম্পূর্ণ সহায়তা।",
    "Generator sales": "জেনারেটর বিক্রয়",
    "Servicing & maintenance": "সার্ভিসিং ও রক্ষণাবেক্ষণ",
    "Repair": "মেরামত",
    "Installation & commissioning": "স্থাপন ও কমিশনিং",
    "Load testing": "লোড টেস্টিং",
    "Emergency breakdown support": "জরুরি ব্রেকডাউন সহায়তা",
    "AMC (Annual Maintenance Contract)": "এএমসি (বার্ষিক রক্ষণাবেক্ষণ চুক্তি)",
    "Lift Services": "লিফট সেবা",
    "Supply, installation and modernization of passenger and goods lifts, backed by responsive servicing and maintenance.": "যাত্রী ও পণ্য লিফটের সরবরাহ, স্থাপন ও আধুনিকীকরণ, দ্রুত সার্ভিসিং ও রক্ষণাবেক্ষণসহ।",
    "Lift supply": "লিফট সরবরাহ",
    "Lift installation": "লিফট স্থাপন",
    "Modernization": "আধুনিকীকরণ",
    "AMC support": "এএমসি সহায়তা",
    "Electrical Sub-Station Services": "বৈদ্যুতিক সাব-স্টেশন সেবা",
    "Turnkey LT/HT sub-stations - engineered, installed and commissioned, then maintained for the long term.": "টার্নকি এলটি/এইচটি সাব-স্টেশন — প্রকৌশল, স্থাপন ও কমিশনিং, এরপর দীর্ঘমেয়াদি রক্ষণাবেক্ষণ।",
    "Design & engineering": "ডিজাইন ও প্রকৌশল",
    "Maintenance & servicing": "রক্ষণাবেক্ষণ ও সার্ভিসিং",
    "Repair & troubleshooting": "মেরামত ও ট্রাবলশুটিং",
    "Transformer installation": "ট্রান্সফরমার স্থাপন",
    "HT/LT panel setup": "এইচটি/এলটি প্যানেল সেটআপ",
    "PFI installation": "পিএফআই স্থাপন",
    "Transformer Services": "ট্রান্সফরমার সেবা",
    "Supply, servicing, maintenance and repair of distribution transformers for industrial, commercial and utility applications.": "শিল্প, বাণিজ্যিক ও ইউটিলিটি প্রয়োগের জন্য ডিস্ট্রিবিউশন ট্রান্সফরমারের সরবরাহ, সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত।",
    "Transformer supply": "ট্রান্সফরমার সরবরাহ",
    "Servicing": "সার্ভিসিং",
    "Maintenance": "রক্ষণাবেক্ষণ",
    "Testing & inspection": "টেস্টিং ও পরিদর্শন",
    "Technical Services": "কারিগরি সেবা",
    "Expert consultancy and analysis to optimize the efficiency, safety and reliability of your power system.": "আপনার পাওয়ার সিস্টেমের দক্ষতা, নিরাপত্তা ও নির্ভরযোগ্যতা উন্নত করতে বিশেষজ্ঞ পরামর্শ ও বিশ্লেষণ।",
    "Electrical consultancy": "বৈদ্যুতিক পরামর্শ",
    "Power system analysis": "পাওয়ার সিস্টেম বিশ্লেষণ",
    "Energy efficiency solutions": "জ্বালানি সাশ্রয় সমাধান",
    "Emergency technical support": "জরুরি কারিগরি সহায়তা",
    "Not sure which service you need?": "কোন সেবা প্রয়োজন নিশ্চিত নন?",
    "Send us your site details and we'll recommend the right combination of installation, maintenance, and support.": "আপনার সাইটের বিবরণ পাঠান, আমরা স্থাপন, রক্ষণাবেক্ষণ ও সহায়তার সঠিক সমন্বয় সুপারিশ করব।",

    /* Products page */
    "World-class equipment, fully supported": "বিশ্বমানের সরঞ্জাম, পূর্ণ সহায়তাসহ",
    "We supply the equipment behind dependable power - sized, sourced and backed by the same team that installs and maintains it. No cart, no checkout: tell us your requirement and we'll quote it.": "নির্ভরযোগ্য বিদ্যুতের পেছনের সরঞ্জাম আমরা সরবরাহ করি — যে দলটি স্থাপন ও রক্ষণাবেক্ষণ করে সেই দলই এটি সাইজ, সংগ্রহ ও সমর্থন করে। কোনো কার্ট নেই, চেকআউট নেই: আপনার প্রয়োজন জানান, আমরা কোটেশন দেব।",
    "Diesel Power Generators": "ডিজেল পাওয়ার জেনারেটর",
    "World-class diesel generators from 15 kVA to 2000 kVA, powered by leading global engine brands.": "বিশ্বের শীর্ষ ইঞ্জিন ব্র্যান্ড চালিত ১৫ কেভিএ থেকে ২০০০ কেভিএ পর্যন্ত বিশ্বমানের ডিজেল জেনারেটর।",
    "Brands": "ব্র্যান্ড",
    "Range": "রেঞ্জ",
    "Standards": "স্ট্যান্ডার্ড",
    "Capacity": "ক্ষমতা",
    "15-2000 kVA, standby & prime power": "১৫–২০০০ কেভিএ, স্ট্যান্ডবাই ও প্রাইম পাওয়ার",
    "Water-cooled radiator system": "পানি-শীতল রেডিয়েটর সিস্টেম",
    "Automatic & manual control panels": "স্বয়ংক্রিয় ও ম্যানুয়াল কন্ট্রোল প্যানেল",
    "Soundproof canopy options": "সাউন্ডপ্রুফ ক্যানোপি অপশন",
    "High fuel efficiency": "উচ্চ জ্বালানি সাশ্রয়",
    "Industrial-grade durability": "শিল্প-গ্রেড স্থায়িত্ব",
    "Bengal Instant Power System (IPS)": "বেঙ্গল ইনস্ট্যান্ট পাওয়ার সিস্টেম (আইপিএস)",
    "Silent, fully automatic instant power backup from 200 VA to 2500 VA for homes, offices and small commercial spaces.": "বাসা, অফিস ও ছোট বাণিজ্যিক স্থানের জন্য ২০০ ভিএ থেকে ২৫০০ ভিএ পর্যন্ত নীরব, সম্পূর্ণ স্বয়ংক্রিয় ইনস্ট্যান্ট পাওয়ার ব্যাকআপ।",
    "200 VA to 2500 VA": "২০০ ভিএ থেকে ২৫০০ ভিএ",
    "Smart charging system": "স্মার্ট চার্জিং সিস্টেম",
    "100% automatic operation": "১০০% স্বয়ংক্রিয় পরিচালনা",
    "Silent performance": "নীরব কর্মক্ষমতা",
    "Battery protection system": "ব্যাটারি সুরক্ষা সিস্টেম",
    "Long backup support": "দীর্ঘ ব্যাকআপ সহায়তা",
    "Supply, servicing, maintenance and repair of distribution transformers from 50 kVA to 3000 kVA for industrial, commercial and utility applications.": "শিল্প, বাণিজ্যিক ও ইউটিলিটি প্রয়োগের জন্য ৫০ কেভিএ থেকে ৩০০০ কেভিএ পর্যন্ত ডিস্ট্রিবিউশন ট্রান্সফরমারের সরবরাহ, সার্ভিসিং, রক্ষণাবেক্ষণ ও মেরামত।",
    "50-3000 kVA": "৫০–৩০০০ কেভিএ",
    "Tap changer": "ট্যাপ চেঞ্জার",
    "Oil level indicator": "তেল স্তর নির্দেশক",
    "Temperature gauge": "তাপমাত্রা গেজ",
    "Silica gel breather": "সিলিকা জেল ব্রিদার",
    "Optional protection systems": "ঐচ্ছিক সুরক্ষা সিস্টেম",
    "Reliable high- and low-tension switchgear for safe, controllable power distribution.": "নিরাপদ ও নিয়ন্ত্রণযোগ্য বিদ্যুৎ বিতরণের জন্য নির্ভরযোগ্য উচ্চ- ও নিম্ন-ভোল্টেজ সুইচগিয়ার।",
    "VCB (Vacuum Circuit Breaker)": "ভিসিবি (ভ্যাকুয়াম সার্কিট ব্রেকার)",
    "LBS (Load Break Switch)": "এলবিএস (লোড ব্রেক সুইচ)",
    "HT panels": "এইচটি প্যানেল",
    "LT panels": "এলটি প্যানেল",
    "Power Distribution Systems": "পাওয়ার ডিস্ট্রিবিউশন সিস্টেম",
    "Custom-engineered PFI, MDB and SDB panels built to international quality standards.": "আন্তর্জাতিক মান অনুযায়ী তৈরি কাস্টম-প্রকৌশলকৃত পিএফআই, এমডিবি ও এসডিবি প্যানেল।",
    "MDB / SDB": "এমডিবি / এসডিবি",
    "Energy-efficient power factor improvement, customized for industrial loads.": "শিল্প লোডের জন্য কাস্টমাইজড জ্বালানি-সাশ্রয়ী পাওয়ার ফ্যাক্টর উন্নয়ন।",
    "Main & sub distribution boards.": "প্রধান ও উপ-বিতরণ বোর্ড।",
    "Dust-proof steel enclosure": "ধুলা-প্রতিরোধী স্টিল এনক্লোজার",
    "Copper busbar system": "কপার বাসবার সিস্টেম",
    "MCCB, MCB, TPN protection": "এমসিসিবি, এমসিবি, টিপিএন সুরক্ষা",
    "International quality components": "আন্তর্জাতিক মানের কম্পোনেন্ট",
    "Need a specific configuration?": "নির্দিষ্ট কনফিগারেশন প্রয়োজন?",
    "Share your load, voltage, and site constraints. We'll specify the right equipment and quote supply, installation, and support together.": "আপনার লোড, ভোল্টেজ ও সাইটের সীমাবদ্ধতা জানান। আমরা সঠিক সরঞ্জাম নির্ধারণ করে সরবরাহ, স্থাপন ও সহায়তার একত্রিত কোটেশন দেব।",

    /* Projects page */
    "Power delivered, on site": "সাইটে বিদ্যুৎ সরবরাহ",
    "A selection of installations and service work across industrial, commercial, and residential sectors. Filter by sector to see relevant work.": "শিল্প, বাণিজ্যিক ও আবাসিক খাতজুড়ে নির্বাচিত স্থাপন ও সেবা কাজ। প্রাসঙ্গিক কাজ দেখতে খাত অনুযায়ী ফিল্টার করুন।",
    "Have a project in mind?": "কোনো প্রকল্প ভাবছেন?",
    "From a single genset to a full substation, we scope, supply, and commission - then keep it running.": "একটি জেনসেট থেকে সম্পূর্ণ সাব-স্টেশন পর্যন্ত, আমরা পরিকল্পনা, সরবরাহ ও কমিশনিং করি — এরপর সচল রাখি।"
  };

  /* Build normalized dictionary once */
  var DICT = {};
  Object.keys(RAW).forEach(function (k) { DICT[norm(k)] = RAW[k]; });

  /* Attributes we also translate */
  var ATTR_TARGETS = ["placeholder"];

  function skip(node) {
    var p = node.nodeType === 1 ? node : node.parentNode;
    if (!p) return true;
    var tag = p.nodeName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "IFRAME") return true;
    if (p.closest && p.closest("[data-no-i18n]")) return true;
    return false;
  }

  function eachTextNode(fn) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return skip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(fn);
  }

  function toBnNode(n) {
    var src = (n.__en != null) ? n.__en : n.nodeValue;
    var t = DICT[norm(src)];
    if (!t) return;
    if (n.__en == null) n.__en = n.nodeValue;
    var m = src.match(/^(\s*)([\s\S]*?)(\s*)$/);
    n.nodeValue = m[1] + t + m[3];
  }
  function toEnNode(n) {
    if (n.__en != null) n.nodeValue = n.__en;
  }

  function eachAttr(fn) {
    ATTR_TARGETS.forEach(function (attr) {
      var els = document.body.querySelectorAll("[" + attr + "]");
      Array.prototype.forEach.call(els, function (el) {
        if (el.closest("[data-no-i18n]")) return;
        fn(el, attr);
      });
    });
  }
  function toBnAttr(el, attr) {
    var key = "__en_" + attr;
    var src = (el[key] != null) ? el[key] : el.getAttribute(attr);
    var t = DICT[norm(src)];
    if (!t) return;
    if (el[key] == null) el[key] = el.getAttribute(attr);
    el.setAttribute(attr, t);
  }
  function toEnAttr(el, attr) {
    var key = "__en_" + attr;
    if (el[key] != null) el.setAttribute(attr, el[key]);
  }

  function current() {
    return document.documentElement.getAttribute("data-lang") === "bn" ? "bn" : "en";
  }
  function store(l) { try { localStorage.setItem(LANG_KEY, l); } catch (e) {} }
  function stored() { try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; } }

  function apply(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.lang = (lang === "bn") ? "bn" : "en";
    if (lang === "bn") {
      eachTextNode(toBnNode);
      eachAttr(toBnAttr);
    } else {
      eachTextNode(toEnNode);
      eachAttr(toEnAttr);
    }
  }
  window.bpsApplyLang = apply;

  /* Toggle button (delegated — works for header + mobile menu) */
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-lang-toggle]")) {
      var next = current() === "bn" ? "en" : "bn";
      store(next);
      apply(next);
    }
  });

  /* Boot */
  var lang = (stored() === "bn") ? "bn" : "en";
  document.documentElement.setAttribute("data-lang", lang);
  function run() { apply(current()); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
  // Re-apply after everything (incl. late-injected content) is present
  window.addEventListener("load", function () { apply(current()); });
})();
