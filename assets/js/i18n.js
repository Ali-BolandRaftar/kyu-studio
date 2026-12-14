/* ==========================================================================
   i18n — ready for bilingual (fa / en).
   Text is keyed with `data-i18n="key"` in the HTML.
   To add a language: add another object to DICT with the same keys.
   To add a string: put it in the HTML with a key and add it to every language.
   ========================================================================== */
(function () {
  var DICT = {
    fa: {
      "meta.title": "کیو استودیو | بازی‌سازی کژوال",
      "meta.description":
        "کیو استودیو (Kyu Studio) استودیوی بازی‌سازی مستقل و سازندهٔ بازی کژوال «زالزالک». بازی‌های کوچک، لحظه‌های بزرگ.",

      "a11y.skip": "پرش به محتوا",
      "theme.label": "تغییر حالت روشن/تاریک",
      "brand.studio": "استودیو",

      "nav.home": "خانه",
      "nav.about": "درباره",
      "nav.game": "بازی",
      "nav.media": "رسانه",
      "nav.contact": "تماس",

      "hero.eyebrow": "استودیو بازی‌سازی مستقل",
      "hero.title": "کیو استودیو",
      "hero.tagline": "بازی‌های کوچک، لحظه‌های بزرگ.",
      "hero.lead":
        "ما در کیو استودیو بازی‌های کژوال و سرگرم‌کننده می‌سازیم؛ از یک ایدهٔ ساده تا تجربه‌ای که دوست داری دوباره و دوباره بازی کنی.",
      "hero.ctaPrimary": "بازی زالزالک را ببین",
      "hero.ctaSecondary": "دربارهٔ استودیو",
      "hero.legalLabel": "شرکت توسعه افزار پویان چکاوک",
      "hero.chip1": "کلمه‌ای",
      "hero.chip2": "روگ‌لایک",
      "hero.chip3": "کژوال",

      "marquee.1": "بازی کژوال",
      "marquee.2": "طراحی ساده",
      "marquee.3": "تجربهٔ روان",
      "marquee.4": "ایده‌های تازه",

      "about.eyebrow": "دربارهٔ ما",
      "about.title": "استودیویی کوچک با ایده‌های بزرگ",
      "about.lead":
        "کیو استودیو یک تیم مستقل ایرانی است که روی بازی‌های کژوال تمرکز دارد. باور داریم بازی خوب لازم نیست پیچیده باشد؛ باید ساده، خوش‌دست و لذت‌بخش باشد.",
      "about.card1.title": "طراحی کژوال",
      "about.card1.text":
        "بازی‌هایی که در چند ثانیه یاد می‌گیری و ساعت‌ها سرگرم می‌مانی.",
      "about.card2.title": "روایت خلاق",
      "about.card2.text": "هر بازی یک دنیای کوچک با شخصیت و حال‌وهوای خودش.",
      "about.card3.title": "تجربهٔ روان",
      "about.card3.text":
        "عملکرد سبک، رابط تمیز و جزئیاتی که حس خوب می‌سازند.",

      "game.eyebrow": "بازی ما",
      "game.title": "زالزالک",
      "game.tag1": "کلمه‌ای",
      "game.tag2": "روگ‌لایک",
      "game.tag3": "کژوال",
      "game.lead":
        "زالزالک یک بازی کلمه‌ای با چاشنی روگ‌لایک است؛ هر دور یک چالش تازه، هر انتخاب یک مسیر متفاوت. جزئیات کامل بازی به‌زودی همین‌جا منتشر می‌شود.",
      "game.cta": "تصاویر و تریلر",

      "media.eyebrow": "رسانه",
      "media.title": "نگاهی به بازی",
      "media.lead":
        "جای اسکرین‌شات‌ها و تریلر بازی. بعداً تصاویر نهایی را جایگزین می‌کنیم.",
      "media.shot1": "اسکرین‌شات ۱",
      "media.shot1cap": "نمای بازی",
      "media.shot2": "اسکرین‌شات ۲",
      "media.shot2cap": "لحظه‌ای از گیم‌پلی",
      "media.shot3": "اسکرین‌شات ۳",
      "media.shot3cap": "جزئیات هنری",
      "media.trailerLabel": "تریلر بازی",
      "media.trailerNote": "به‌زودی",
      "media.trailercap": "تریلر معرفی",

      "contact.eyebrow": "تماس",
      "contact.title": "بیا با هم بازی بسازیم",
      "contact.lead":
        "برای همکاری، پرسش یا هر ایده‌ای دربارهٔ بازی‌ها با ما در تماس باش.",
      "contact.cta": "hello@kyustudio.ir",

      "footer.legal": "شرکت توسعه افزار پویان چکاوک",
      "footer.rights": "© تمامی حقوق محفوظ است.",
    },

    en: {
      "meta.title": "Kyu Studio | Casual Game Development",
      "meta.description":
        "Kyu Studio — an independent game studio and creator of the casual word-roguelike game Zolzalak. Small games, big moments.",

      "a11y.skip": "Skip to content",
      "theme.label": "Toggle light / dark mode",
      "brand.studio": "Studio",

      "nav.home": "Home",
      "nav.about": "About",
      "nav.game": "Game",
      "nav.media": "Media",
      "nav.contact": "Contact",

      "hero.eyebrow": "Independent game studio",
      "hero.title": "Kyu Studio",
      "hero.tagline": "Small games, big moments.",
      "hero.lead":
        "At Kyu Studio we build casual, delightful games — from a simple idea to an experience you'll want to play again and again.",
      "hero.ctaPrimary": "See Zolzalak",
      "hero.ctaSecondary": "About the studio",
      "hero.legalLabel": "Pouyan Chakavak Software Development Co.",
      "hero.chip1": "Word",
      "hero.chip2": "Roguelike",
      "hero.chip3": "Casual",

      "marquee.1": "Casual games",
      "marquee.2": "Simple design",
      "marquee.3": "Smooth play",
      "marquee.4": "Fresh ideas",

      "about.eyebrow": "About us",
      "about.title": "A small studio with big ideas",
      "about.lead":
        "Kyu Studio is an independent Iranian team focused on casual games. We believe a good game doesn't need to be complex — just simple, comfortable, and fun.",
      "about.card1.title": "Casual design",
      "about.card1.text":
        "Games you learn in seconds and enjoy for hours.",
      "about.card2.title": "Creative narrative",
      "about.card2.text":
        "Every game is a small world with its own character and mood.",
      "about.card3.title": "Smooth experience",
      "about.card3.text":
        "Light performance, a clean interface, and the little details that feel right.",

      "game.eyebrow": "Our game",
      "game.title": "Zolzalak",
      "game.tag1": "Word",
      "game.tag2": "Roguelike",
      "game.tag3": "Casual",
      "game.lead":
        "Zolzalak is a word game with a roguelike twist — every run is a new challenge and every choice a different path. Full details are coming soon.",
      "game.cta": "Screenshots & trailer",

      "media.eyebrow": "Media",
      "media.title": "A look at the game",
      "media.lead":
        "Placeholders for screenshots and the trailer. We'll swap in the final media later.",
      "media.shot1": "Screenshot 1",
      "media.shot1cap": "Game view",
      "media.shot2": "Screenshot 2",
      "media.shot2cap": "A gameplay moment",
      "media.shot3": "Screenshot 3",
      "media.shot3cap": "Art details",
      "media.trailerLabel": "Game trailer",
      "media.trailerNote": "Coming soon",
      "media.trailercap": "Announce trailer",

      "contact.eyebrow": "Contact",
      "contact.title": "Let's build games together",
      "contact.lead":
        "For collaboration, questions, or any idea about games — get in touch.",
      "contact.cta": "hello@kyustudio.ir",

      "footer.legal": "Pouyan Chakavak Software Development Co.",
      "footer.rights": "© All rights reserved.",
    },
  };

  function apply(lang) {
    var d = DICT[lang] || DICT.fa;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!el.hasAttribute("data-fallback")) {
        el.setAttribute("data-fallback", el.textContent);
      }
      var value = d[key];
      el.textContent = value != null ? value : el.getAttribute("data-fallback");
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr")
        .split(",")
        .forEach(function (pair) {
          var parts = pair.split(":");
          if (parts.length < 2) return;
          var attr = parts[0].trim();
          var key = parts[1].trim();
          if (d[key] != null) el.setAttribute(attr, d[key]);
        });
    });

    var isEn = lang === "en";
    document.documentElement.lang = isEn ? "en" : "fa";
    document.documentElement.dir = isEn ? "ltr" : "rtl";

    if (d["meta.title"]) document.title = d["meta.title"];
    var meta = document.querySelector('meta[name="description"]');
    if (meta && d["meta.description"]) meta.setAttribute("content", d["meta.description"]);
  }

  window.KYU_I18N = { dict: DICT, apply: apply };
})();
