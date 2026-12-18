/* =====================================================================
   YOUR LINKS: paste your real links between the quotes below.
   Every button on the site that points at one of these fills itself in.
   Leave a link empty ("") and its buttons show as "coming soon".
   ===================================================================== */
window.ERADOK_LINKS = {
  // Donations
  kofi:      "",   // e.g. "https://ko-fi.com/eradok"
  paypal:    "",   // e.g. "https://paypal.me/eradok"
  sponsors:  "",   // e.g. "https://github.com/sponsors/Eradok"

  // Stores
  itch:        "",   // your itch.io profile, e.g. "https://eradok.itch.io"
  itch_chess:  "",   // the chess game's itch.io page
  itch_infect: "",   // the infection game's itch.io page
  itch_cards:  "",   // Card Table's itch.io page
  gumroad:     "",   // your Gumroad profile or a product link

  // Socials
  youtube:  "",
  twitter:  "",
  bluesky:  "",
  discord:  "",
  github:   "https://github.com/Eradok",

  // Contact
  email:    ""     // e.g. "hello@example.com" (shown on the About page)
};

(function () {
  var L = window.ERADOK_LINKS;

  // Theme: remembers light or dark.
  var saved = localStorage.getItem("eradok-theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", function () {
    // Fill in links
    document.querySelectorAll("[data-link]").forEach(function (a) {
      var key = a.getAttribute("data-link");
      var url = L[key];
      if (key === "email" && url) url = "mailto:" + url;
      if (url) {
        a.href = url;
        if (!url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
      } else {
        a.removeAttribute("href");
        a.classList.add("soon");
        a.title = "Link coming soon";
        var s = a.querySelector("[data-soon]");
        if (s) s.textContent = s.getAttribute("data-soon");
      }
    });
    document.querySelectorAll("[data-text]").forEach(function (el) {
      var v = L[el.getAttribute("data-text")];
      if (v) el.textContent = v;
    });

    // Theme toggle
    var t = document.querySelector(".theme");
    if (t) {
      var sync = function () {
        t.textContent = document.documentElement.getAttribute("data-theme") === "light" ? "☾" : "☀";
      };
      sync();
      t.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("eradok-theme", next);
        sync();
      });
    }

    // Project filter tabs
    document.querySelectorAll(".tabs").forEach(function (tabs) {
      var grid = document.querySelector(tabs.getAttribute("data-for"));
      tabs.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        tabs.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
        var f = b.getAttribute("data-filter");
        grid.querySelectorAll(".card").forEach(function (c) {
          c.style.display = f === "all" || (" " + c.getAttribute("data-kind") + " ").indexOf(" " + f + " ") >= 0 ? "" : "none";
        });
      });
    });

    // Fade sections in as you scroll
    var els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.08 });
      els.forEach(function (el) { io.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add("in"); });
    }

    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
