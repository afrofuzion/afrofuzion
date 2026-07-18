/* ============================================================================
   AFROFUZION — site behaviour
   Vanilla JS, no dependencies. Sparse motion (§3.3), a11y first (§6.3).
   ========================================================================== */
(function () {
  "use strict";

  /* -------------------------------------------------------------- CONFIG */
  /* Single source for values that are still TBD in the briefing. Fill these
     in and every wired CTA / link upgrades automatically. Bracketed
     placeholders are never invented (§0). */
  var SITE = {
    contactEmail: "", // TBD — public booking/contact address
    instagram: "https://www.instagram.com/we.are.afrofuzion/", // @we.are.afrofuzion
    soundcloud: "", // TBD — Mix-Reihe (§4.3 / §8)
  };

  var doc = document;
  var root = doc.documentElement;

  /* ------------------------------------------------------- LANGUAGE TOGGLE */
  var LANG_KEY = "afro-lang";
  function applyLang(lang) {
    if (lang !== "en") lang = "de";
    root.setAttribute("lang", lang);
    doc.querySelectorAll("[data-only]").forEach(function (el) {
      var show = el.getAttribute("data-only") === lang;
      if (show) el.removeAttribute("data-lang-hide");
      else el.setAttribute("data-lang-hide", "");
    });
    doc.querySelectorAll(".langtoggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
  }

  var stored;
  try {
    stored = localStorage.getItem(LANG_KEY);
  } catch (e) {}
  applyLang(stored || root.getAttribute("lang") || "de");

  doc.addEventListener("click", function (e) {
    var btn = e.target.closest(".langtoggle button");
    if (!btn) return;
    applyLang(btn.getAttribute("data-lang"));
  });

  /* ------------------------------------------------------------ MOBILE NAV */
  var nav = doc.querySelector(".nav");
  var burger = doc.querySelector(".nav__burger");
  if (nav && burger) {
    burger.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", String(!open));
      burger.setAttribute("aria-expanded", String(!open));
    });
    // Close on link click (mobile) and on Escape.
    nav.querySelectorAll(".nav__link").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.setAttribute("data-open", "false");
        burger.setAttribute("aria-expanded", "false");
      });
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.getAttribute("data-open") === "true") {
        nav.setAttribute("data-open", "false");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* ------------------------------------------------------- CTA / MAILTO WIRING */
  function buildMailto(subject, body) {
    var url = "mailto:" + encodeURIComponent(SITE.contactEmail);
    var params = [];
    if (subject) params.push("subject=" + encodeURIComponent(subject));
    if (body) params.push("body=" + encodeURIComponent(body));
    if (params.length) url += "?" + params.join("&");
    return url;
  }

  doc.querySelectorAll("[data-cta]").forEach(function (el) {
    var subject = el.getAttribute("data-subject") || "";
    if (SITE.contactEmail) {
      el.setAttribute("href", buildMailto(subject, el.getAttribute("data-body") || ""));
      el.removeAttribute("aria-disabled");
      // Drop the adjacent "email TBD" note if present.
      var note = el.parentNode && el.parentNode.querySelector("[data-cta-note]");
      if (note) note.remove();
    } else {
      el.setAttribute("aria-disabled", "true");
      el.setAttribute("href", "#");
      el.addEventListener("click", function (e) {
        e.preventDefault();
      });
    }
  });

  // Social / external links that depend on config.
  doc.querySelectorAll("[data-href]").forEach(function (el) {
    var key = el.getAttribute("data-href");
    if (SITE[key]) {
      el.setAttribute("href", SITE[key]);
      el.removeAttribute("aria-disabled");
    } else {
      el.setAttribute("aria-disabled", "true");
    }
  });

  /* ------------------------------------------------------ NEWSLETTER FORM */
  var nl = doc.querySelector("[data-newsletter]");
  if (nl) {
    nl.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = nl.querySelector('input[type="email"]');
      var status = nl.querySelector("[data-nl-status]");
      var val = input ? input.value.trim() : "";
      if (!val) return;
      if (SITE.contactEmail) {
        window.location.href = buildMailto(
          "VERTEILER / Anmeldung",
          "Bitte in den Verteiler aufnehmen: " + val
        );
      } else if (status) {
        // No backend / address yet — acknowledge without pretending to store.
        status.textContent =
          "Verteiler-Anbindung folgt (TBD). Notiert: " + val;
        status.removeAttribute("hidden");
        input.value = "";
      }
    });
  }

  /* --------------------------------------------------- CULTURE KIPPSCHALTER */
  /* Hero toggle that swaps the slogan between "We unite UK culture" and
     "We unite Afro-Caribbean culture". Animation lives in CSS (and is disabled
     under prefers-reduced-motion via the global rule). */
  var cultureClaim = doc.querySelector(".hero-claim");
  if (cultureClaim) {
    var swBtn = cultureClaim.querySelector(".culture-switch");
    var swOpts = cultureClaim.querySelectorAll(".culture-swap__opt");
    var swEnds = cultureClaim.querySelectorAll(".culture-switch__end");
    var swLive = cultureClaim.querySelector("[data-culture-live]");

    var setCulture = function (culture) {
      var isAC = culture === "ac";
      if (swBtn) swBtn.setAttribute("aria-checked", String(isAC));
      swOpts.forEach(function (o) {
        o.setAttribute("aria-hidden", String(o.getAttribute("data-culture") !== culture));
      });
      swEnds.forEach(function (e) {
        e.setAttribute("data-active", String(e.getAttribute("data-culture") === culture));
      });
      if (swLive) {
        swLive.textContent = "We unite " + (isAC ? "Afro-Caribbean" : "UK") + " culture";
      }
    };

    if (swBtn) {
      swBtn.addEventListener("click", function () {
        setCulture(swBtn.getAttribute("aria-checked") === "true" ? "uk" : "ac");
      });
    }
    swEnds.forEach(function (e) {
      e.addEventListener("click", function () {
        setCulture(e.getAttribute("data-culture"));
      });
    });
    setCulture("uk"); // default: UK on the left
  }

  /* ------------------------------------------------------- SCROLL REVEAL */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = doc.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  }

  /* --------------------------------------------------------- CURRENT YEAR */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
