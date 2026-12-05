(function () {
  'use strict';

  var root = document.documentElement;

  /* Language toggle: reveals Hindi translations (.alt) across section headings */
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isShowing = root.classList.toggle('show-alt');
      langToggle.setAttribute('aria-pressed', isShowing ? 'true' : 'false');
    });
  }

  /* Demo enquiry form: never submits or stores data */
  var demoForm = document.querySelector('form[data-demo-form]');
  if (demoForm) {
    var statusEl = demoForm.querySelector('.form-status');
    demoForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (statusEl) {
        statusEl.textContent =
          'Demo only: nothing was sent. On the live site this opens WhatsApp with your details filled in.';
      }
    });
  }

  /* Subtle scroll-reveal via IntersectionObserver (skipped if reduced motion or unsupported) */
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var revealNodes = document.querySelectorAll('[data-reveal]');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealNodes.length > 0) {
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
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }
})();
