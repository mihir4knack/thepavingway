/* THE PAVINGWAY — scroll-triggered entrance choreography */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) return;
  root.classList.add("pw-motion-enabled");

  var sectionIds = [
    "features020-7", "features24-8", "features020-9", "article02-f",
    "gallery04-c", "people5-d", "article11-g", "list01-h", "list01-i", "footer4-j"
  ];

  function addReveal(el, direction, delay) {
    if (!el || el.dataset.pwReveal === "1") return;
    el.dataset.pwReveal = "1";
    el.classList.add("pw-reveal");
    if (direction) el.classList.add(direction);
    if (delay) el.style.setProperty("--pw-delay", delay + "ms");
  }

  sectionIds.forEach(function (id, sectionIndex) {
    var section = document.getElementById(id);
    if (!section) return;

    var heading = section.querySelector(".mbr-section-title, h1, h2");
    var subtitle = section.querySelector(".mbr-section-subtitle, .mbr-section-text");
    addReveal(heading, "pw-from-left", 0);
    if (subtitle && subtitle !== heading) addReveal(subtitle, null, 90);

    var cards = section.querySelectorAll(
      ".item, .card-wrapper, .embla__slide, .gallery-item, .list-group-item"
    );
    cards.forEach(function (card, i) {
      addReveal(card, (i % 3 === 0 ? "pw-from-left" : (i % 3 === 2 ? "pw-from-right" : null)), Math.min(i * 110, 440));
    });

    if (!cards.length) {
      var content = section.querySelectorAll(".mbr-text, .image-wrapper, .mbr-section-btn, .list");
      content.forEach(function (el, i) {
        if (el !== heading && el !== subtitle) addReveal(el, i % 2 ? null : "pw-from-right", Math.min(i * 100, 350));
      });
    }
  });

  /* Animate navigation links only on initial load; leave sticky behaviour untouched. */
  var observer = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("pw-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" }) : null;

  if (observer) {
    document.querySelectorAll(".pw-reveal").forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll(".pw-reveal").forEach(function (el) { el.classList.add("pw-visible"); });
  }

  /* Reveal a section immediately if it is already in view on page load. */
  window.addEventListener("load", function () {
    document.querySelectorAll(".pw-reveal").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * .92 && r.bottom > 0) el.classList.add("pw-visible");
    });
  }, { once: true });
})();
