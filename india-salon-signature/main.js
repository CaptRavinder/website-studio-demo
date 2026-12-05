/* Atelier Mehr Salon — Progressive Interactions (no cookies, no storage, no network calls) */
(function () {
  'use strict';

  var root = document.documentElement;

  // 1. Language toggle: toggles Hindi section subtitles via html.show-alt
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isShowing = root.classList.toggle('show-alt');
      langToggle.setAttribute('aria-pressed', isShowing ? 'true' : 'false');
    });
  }

  // 2. Demo booking/enquiry form: never submits, sends, or stores data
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

  // 3. Subtle scroll-reveal via IntersectionObserver (respects prefers-reduced-motion)
  var revealNodes = document.querySelectorAll('[data-reveal]');
  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    revealNodes.length > 0 &&
    !prefersReducedMotion &&
    typeof IntersectionObserver === 'function'
  ) {
    root.classList.add('reveal-ready');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.08
      }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }
})();
