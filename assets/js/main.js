/* ==========================================================================
   Kyu Studio — interactions
   theme toggle · language toggle · mobile menu · reveal on scroll · scroll spy
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme ---------- */
  var themeToggle = document.getElementById("theme-toggle");
  function setTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("kyu-theme", theme);
    } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#faf8f7" : "#0d0d10");
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(root.dataset.theme === "light" ? "dark" : "light");
    });
  }

  /* ---------- Language ---------- */
  var langToggle = document.getElementById("lang-toggle");
  var langLabel = document.getElementById("lang-label");
  var yearEl = document.getElementById("year");
  var currentLang = "fa";
  try {
    currentLang = localStorage.getItem("kyu-lang") || "fa";
  } catch (e) {}
  if (currentLang !== "fa" && currentLang !== "en") currentLang = "fa";

  function toLocalDigits(value) {
    if (currentLang !== "fa") return String(value);
    var fa = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    return String(value).replace(/[0-9]/g, function (d) {
      return fa[+d];
    });
  }
  function updateYear() {
    if (yearEl) yearEl.textContent = toLocalDigits(new Date().getFullYear());
  }
  function updateLangLabel() {
    if (langLabel) langLabel.textContent = currentLang === "fa" ? "EN" : "فا";
  }
  function setLang(lang) {
    currentLang = lang;
    try {
      localStorage.setItem("kyu-lang", lang);
    } catch (e) {}
    if (window.KYU_I18N) window.KYU_I18N.apply(lang);
    updateLangLabel();
    updateYear();
  }

  if (window.KYU_I18N) window.KYU_I18N.apply(currentLang);
  updateLangLabel();
  updateYear();
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      setLang(currentLang === "fa" ? "en" : "fa");
    });
  }

  /* ---------- Screenshot lightbox ---------- */
  var lightbox = document.getElementById("image-lightbox");
  var lightboxImage = lightbox ? lightbox.querySelector("img") : null;
  var lightboxClose = lightbox
    ? lightbox.querySelector(".lightbox-close")
    : null;
  if (lightbox && lightboxImage) {
    document.querySelectorAll("[data-lightbox]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var image = link.querySelector("img");
        lightboxImage.src = link.href;
        lightboxImage.alt = image ? image.alt : "";
        lightbox.showModal();
      });
    });
    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        lightbox.close();
      });
    }
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
  }

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("primary-nav");
  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("click", function (e) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        closeMenu();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = Math.min(i, 4) * 90 + "ms";
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Scroll spy ---------- */
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll("a")) : [];
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (section) {
      spy.observe(section);
    });
  }
})();
