/* mcsoko.com — progressive enhancement only.
   Everything below is optional: the page is fully usable without it. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- Header: opaque once scrolled ------------------------------------ */
  var header = document.querySelector('[data-header]');
  if (header) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile navigation ----------------------------------------------- */
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-nav]');
  var scrim = document.querySelector('[data-nav-scrim]');
  var iconOpen = document.querySelector('[data-nav-icon-open]');
  var iconClose = document.querySelector('[data-nav-icon-close]');
  var toggleLabel = document.querySelector('[data-nav-toggle-label]');

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (scrim) scrim.hidden = !open;
    if (iconOpen) iconOpen.hidden = open;
    if (iconClose) iconClose.hidden = !open;
    if (toggleLabel) toggleLabel.textContent = open ? 'Close menu' : 'Open menu';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });

    if (scrim) scrim.addEventListener('click', function () { setNav(false); });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        toggle.focus();
      }
    });

    // Keep state sane when crossing the desktop breakpoint.
    var desktop = window.matchMedia('(min-width: 861px)');
    var syncNav = function (event) { if (event.matches) setNav(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', syncNav);
    else if (desktop.addListener) desktop.addListener(syncNav);
  }

  /* ---- Scroll spy: highlight the current section ------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    var watched = [];

    navLinks.forEach(function (link) {
      var id = link.getAttribute('data-nav-link');
      var section = document.getElementById(id);
      if (!section) return;
      byId[id] = link;
      watched.push(section);
    });

    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
      });

      var best = null;
      var bestRatio = 0;
      Object.keys(visible).forEach(function (id) {
        if (visible[id] > bestRatio) { bestRatio = visible[id]; best = id; }
      });

      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', best !== null && link.getAttribute('data-nav-link') === best);
      });
    }, {
      rootMargin: '-25% 0px -45% 0px',
      threshold: [0, 0.15, 0.4, 0.75, 1]
    });

    watched.forEach(function (section) { spy.observe(section); });
  }

  /* ---- Reveal on scroll ------------------------------------------------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  function revealAll() {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  }

  if (!revealables.length) {
    /* nothing to do */
  } else if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var reveal = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealables.forEach(function (el) { reveal.observe(el); });

    // Safety net: never leave content invisible.
    window.setTimeout(revealAll, 4000);
  }

  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener('change', function (event) { if (event.matches) revealAll(); });
  }

  /* ---- Footer year ------------------------------------------------------ */
  var yearEl = document.querySelector('[data-current-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}());
