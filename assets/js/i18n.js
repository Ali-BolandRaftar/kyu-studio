/* ==========================================================================
   i18n — ready for bilingual (fa / en).
   Text is keyed with `data-i18n="key"` in the HTML.
   To add a language: add another object to DICT with the same keys.
   To add a string: put it in the HTML with a key and add it to every language.
   ========================================================================== */
(function () {
  var DICT = {
    fa: {
      "meta.title": "کیو استودیو | بازی‌های مستقل",
      "meta.description":
        "کیو استودیو یک استودیوی مستقل بازی‌سازی است. با زالزالک، بازی پازلی واژه‌سازی برای اندروید، آشنا شو.",

      "a11y.skip": "رفتن به محتوای اصلی",
      "theme.label": "تغییر حالت روشن و تاریک",
      "language.label": "تغییر زبان سایت",
      "menu.label": "باز کردن منو",
      "nav.label": "منوی اصلی",
      "social.label": "شبکه‌های اجتماعی",
      "lightbox.label": "نمایش بزرگ تصویر",
      "lightbox.close": "بستن تصویر",
      "brand.studio": "استودیو",

      "nav.home": "خونه",
      "nav.about": "استودیو",
      "nav.game": "بازی‌ها",
      "nav.media": "تصاویر",
      "nav.contact": "تماس",

      "hero.eyebrow": "یه استودیوی مستقل بازی‌سازی",
      "hero.title": "کیو استودیو",
      "hero.tagline": "ایده‌های تازه، بازی‌هایی برای برگشتن.",
      "hero.lead":
        "ما توی کیو استودیو بازی‌های جورواجور می‌سازیم؛ از ایده‌های کوچیک شروع می‌کنیم و سعی می‌کنیم هر کدوم رو به تجربه‌ای دوست‌داشتنی و به‌یادموندنی تبدیل کنیم.",
      "hero.ctaPrimary": "بیا زالزالک رو ببین",
      "hero.ctaSecondary": "بیشتر با ما آشنا شو",
      "hero.legalLabel": "شرکت توسعه افزار پویان چکاوک",
      "hero.chip1": "بازی‌های متنوع",
      "hero.chip2": "ایده‌های تازه",
      "hero.chip3": "جزئیات دوست‌داشتنی",

      "marquee.1": "بازی‌های جورواجور",
      "marquee.2": "ایده‌های تازه",
      "marquee.3": "تجربهٔ خوش‌دست",
      "marquee.4": "ساخته‌شده با دقت",

      "about.eyebrow": "یه کم دربارهٔ ما",
      "about.title": "از ایده‌های کوچیک تا بازی‌های دوست‌داشتنی",
      "about.lead":
        "ما یه استودیوی مستقل بازی‌سازی هستیم و خودمون رو به یک سبک خاص محدود نمی‌کنیم. هر ایده حال‌وهوای خودش رو داره؛ کار ما اینه که پیداش کنیم و به یه بازی خوش‌ساخت تبدیلش کنیم.",
      "about.card1.title": "هر ایده، یه بازی",
      "about.card1.text":
        "به یک ژانر نمی‌چسبیم؛ می‌ذاریم هر ایده مسیر و شکل خودش رو پیدا کنه.",
      "about.card2.title": "جزئیات مهمن",
      "about.card2.text": "از حس کنترل تا واکنش‌های کوچیک، ریزه‌کاری‌ها بازی رو زنده می‌کنن.",
      "about.card3.title": "با آزمون و تغییر",
      "about.card3.text":
        "ایده‌ها رو می‌سازیم، بازی می‌کنیم و دست‌کاری‌شون می‌کنیم تا حس هر بازی درست از آب دربیاد.",

      "game.eyebrow": "یکی از بازی‌هامون",
      "game.title": "زالزالک",
      "game.tag1": "پازل واژه",
      "game.tag3": "برای اندروید",
      "game.lead":
        "زالزالک یه بازی پازلیِ واژه‌سازی برای اندرویده: با حروف فارسی واژه بساز، امتیاز بگیر و توی مسیر به ایستگاه‌های جایزه برس. هر روز Seed ثابتی داره؛ پس اگه باختی، می‌تونی همون چالش رو دوباره امتحان کنی.",
      "game.runs":
        "سه طول ران داری: کوتاه، متوسط و بلند. هرچه ران بلندتر باشه، فرصت ارتقای حروف بیشتری می‌گیری: به‌ترتیب یک، دو یا سه بار. جایزه‌ها هم در طول مسیر و با رسیدن به چک‌پوینت‌ها می‌رسن؛ مثلاً صفحه‌ات تا ۲۰ خونه بزرگ‌تر می‌شه یا می‌تونی حروف رو کپی یا عوض کنی.",
      "game.companion":
        "یه ربات انیمیشنیِ کائوموجی هم کنارت می‌مونه؛ راهنمایی‌ت می‌کنه، به جواب‌هات واکنش نشون می‌ده و تشویقت می‌کنه. هر وقت خواستی می‌تونی خاموشش کنی.",
      "game.relics":
        "روز آخر سکه‌های بیشتری می‌گیری؛ بعداً باهاشون عتیقه می‌خری و برای بازی‌های بعدی همراهت می‌بری.",
      "game.cta": "بیا یه نگاهی بنداز",
      "game.iconAlt": "آیکون زالزالک، بازی پازلی واژه‌سازی",

      "media.eyebrow": "یه نگاه به بازی",
      "media.title": "هر روز، یه چالش تازه",
      "media.lead":
        "چند قاب از صفحه‌ها و انتخاب‌هایی که شکل هر ران رو عوض می‌کنن.",
      "media.shot1cap": "واژه بساز و توی چالش روزانه پیش برو",
      "media.shot2cap": "در چک‌پوینت‌ها جایزه‌ات رو انتخاب کن",
      "media.shot3cap": "حروف رو ارتقا بده و برای واژه‌های بعدی آماده شو",
      "media.shot1alt": "صفحهٔ بازی زالزالک با حروف فارسی و نوار پیشرفت روزانه",
      "media.shot2alt": "صفحهٔ انتخاب جایزه در زالزالک",
      "media.shot3alt": "صفحهٔ ارتقای حروف در زالزالک",
      "media.shot1zoom": "بزرگ‌نمایی صفحهٔ بازی زالزالک",
      "media.shot2zoom": "بزرگ‌نمایی جایزه‌های زالزالک",
      "media.shot3zoom": "بزرگ‌نمایی ارتقای حروف زالزالک",

      "contact.eyebrow": "حرفی، ایده‌ای؟",
      "contact.title": "خوشحال می‌شیم ازت بشنویم",
      "contact.lead":
        "برای همکاری، پرسش یا گپ دربارهٔ بازی‌ها، برامون ایمیل بفرست.",
      "contact.cta": "hello@kyustudio.ir",
      "social.instagram": "اینستاگرام کیو استودیو",
      "social.instagramTitle": "اینستاگرام",
      "social.telegram": "تلگرام کیو استودیو",
      "social.telegramTitle": "تلگرام",
      "social.x": "ایکس کیو استودیو",
      "social.xTitle": "ایکس",

      "footer.legal": "شرکت توسعه افزار پویان چکاوک",
      "footer.rights": "© تمام حقوق این وب‌سایت محفوظ است.",
    },

    en: {
      "meta.title": "Kyu Studio | Indie Games",
      "meta.description":
        "Kyu Studio is an independent game studio making a variety of games. Meet Zolzalak, a Persian word puzzle for Android.",

      "a11y.skip": "Skip to main content",
      "theme.label": "Toggle light / dark mode",
      "language.label": "Change website language",
      "menu.label": "Open menu",
      "nav.label": "Main navigation",
      "social.label": "Social media",
      "lightbox.label": "View image enlarged",
      "lightbox.close": "Close image",
      "brand.studio": "Studio",

      "nav.home": "Home",
      "nav.about": "Studio",
      "nav.game": "Games",
      "nav.media": "Screenshots",
      "nav.contact": "Contact",

      "hero.eyebrow": "An independent game studio",
      "hero.title": "Kyu Studio",
      "hero.tagline": "Fresh ideas, games worth coming back to.",
      "hero.lead":
        "At Kyu Studio, we make all kinds of games. We start with a little idea and try to turn each one into a thoughtful, memorable experience.",
      "hero.ctaPrimary": "Meet Zolzalak",
      "hero.ctaSecondary": "Get to know us",
      "hero.legalLabel": "Pouyan Chakavak Software Development Co.",
      "hero.chip1": "Many kinds of games",
      "hero.chip2": "Fresh ideas",
      "hero.chip3": "Thoughtful details",

      "marquee.1": "All kinds of games",
      "marquee.2": "Fresh ideas",
      "marquee.3": "Easy to pick up",
      "marquee.4": "Made with care",

      "about.eyebrow": "A little about us",
      "about.title": "From little ideas to lovely games",
      "about.lead":
        "We're an independent game studio, and we don't stick to just one genre. Every idea has its own feel; our job is to find it and shape it into a game that feels right.",
      "about.card1.title": "Every idea, its own game",
      "about.card1.text":
        "We don't force every idea into one genre. We let each one find its own direction.",
      "about.card2.title": "Details matter",
      "about.card2.text": "From how controls feel to tiny reactions, the little touches bring a game to life.",
      "about.card3.title": "Try, tweak, repeat",
      "about.card3.text":
        "We build an idea, play it, and keep shaping it until the experience feels just right.",

      "game.eyebrow": "One of our games",
      "game.title": "Zolzalak",
      "game.tag1": "Word puzzle",
      "game.tag3": "For Android",
      "game.lead":
        "Zolzalak is a Persian word puzzle for Android. Make words with the letter tiles, score points, and reach reward checkpoints along the way. Each day has a fixed seed, so if you lose, you can give that same challenge another go.",
      "game.runs":
        "Pick a short, medium, or long run. Longer runs give you more chances to upgrade letters: one, two, or three upgrades, respectively. Rewards arrive at progress checkpoints, too, including board expansions up to 20 spaces or ways to copy and swap letters.",
      "game.companion":
        "An animated kaomoji robot is there to guide and cheer you on, reacting to your answers as you play. Rather play on your own? You can turn it off any time.",
      "game.relics":
        "On the final day, you can earn extra coins. Save them for relics you can take with you into future games.",
      "game.cta": "Take a look inside",
      "game.iconAlt": "Zolzalak, a word puzzle game",

      "media.eyebrow": "A peek inside",
      "media.title": "A new challenge each day",
      "media.lead":
        "A few snapshots of the boards and choices that shape each run.",
      "media.shot1cap": "Make words and work through the daily challenge",
      "media.shot2cap": "Choose your reward at each checkpoint",
      "media.shot3cap": "Upgrade letters for the words ahead",
      "media.shot1alt": "Zolzalak gameplay with Persian letters and the daily progress bar",
      "media.shot2alt": "Zolzalak reward selection screen",
      "media.shot3alt": "Zolzalak letter upgrade screen",
      "media.shot1zoom": "Enlarge Zolzalak gameplay screenshot",
      "media.shot2zoom": "Enlarge Zolzalak rewards screenshot",
      "media.shot3zoom": "Enlarge Zolzalak letter upgrade screenshot",

      "contact.eyebrow": "Contact",
      "contact.title": "We'd love to hear from you",
      "contact.lead":
        "Got a question, an idea, or want to work together? Drop us an email.",
      "contact.cta": "hello@kyustudio.ir",
      "social.instagram": "Kyu Studio on Instagram",
      "social.instagramTitle": "Instagram",
      "social.telegram": "Kyu Studio on Telegram",
      "social.telegramTitle": "Telegram",
      "social.x": "Kyu Studio on X",
      "social.xTitle": "X",

      "footer.legal": "Pouyan Chakavak Software Development Co.",
      "footer.rights": "© All rights reserved on this website.",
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
