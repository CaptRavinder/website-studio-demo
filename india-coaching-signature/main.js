/* Meridian Scholars Academy — Interactive behaviour (no cookies, no storage, no external calls) */
(function () {
  'use strict';

  var root = document.documentElement;

  /* 1. Bilingual Hindi subtitle toggle */
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isShown = root.classList.toggle('show-alt');
      langToggle.setAttribute('aria-pressed', isShown ? 'true' : 'false');
    });
  }

  /* 2. Demo enquiry form (never transmits or stores data) */
  var demoForms = document.querySelectorAll('form[data-demo-form]');
  demoForms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var status = form.querySelector('.form-status');
      if (status) {
        status.textContent =
          'Demo only: nothing was sent. On the live site this opens WhatsApp with your details filled in.';
      }
    });
  });

  /* 3. Subtle scroll-reveal via IntersectionObserver (respects prefers-reduced-motion) */
  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var revealTargets = document.querySelectorAll('[data-reveal]');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
    root.classList.add('reveal-ready');

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -6% 0px'
      }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
