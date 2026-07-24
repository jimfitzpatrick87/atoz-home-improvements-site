/* A to Z Home Improvements - small progressive enhancements.
   ASCII-only comments (workspace rule). No dependencies.
   The page is fully usable with JavaScript disabled. */
(function () {
  "use strict";

  // ---- Mobile navigation toggle -------------------------------------------
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close the menu after a nav link is tapped (mobile only).
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a") && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---- Visual-only estimate form ------------------------------------------
  // The form never sends or stores data. It only shows an honest message.
  var form = document.getElementById("estimate-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent =
        "Online estimate requests are not enabled in this preview. " +
        "Please call, text, or email A to Z.";
    });
  }

  // ---- Footer year --------------------------------------------------------
  var year = document.getElementById("footer-year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // ---- Motion-safe scroll reveal ------------------------------------------
  // Only runs when the visitor has not asked for reduced motion and the
  // browser supports IntersectionObserver. Otherwise content stays visible.
  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".section-head, .card, .hero-copy, .hero-media, .about-media, .ba-slot, .estimate-form"
    );
    if (targets.length) {
      document.body.classList.add("reveal-ready");
      targets.forEach(function (el) {
        el.classList.add("reveal");
        // Stagger cards within the same grid so a row sweeps in, rather than
        // every element firing the identical entrance at once. Cap the delay so
        // late siblings never lag noticeably behind the scroll.
        if (el.classList.contains("card") && el.parentElement) {
          var siblings = el.parentElement.querySelectorAll(".card");
          var index = Array.prototype.indexOf.call(siblings, el);
          var step = Math.min(index, 5) * 55;
          el.style.setProperty("--reveal-delay", step + "ms");
        }
      });

      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        // Fire as the top edge enters so the fade is near-complete by the time
        // the element is fully in view (avoids the fast-scroll mid-fade).
        { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
      );

      targets.forEach(function (el) {
        observer.observe(el);
      });
    }
  }
})();
