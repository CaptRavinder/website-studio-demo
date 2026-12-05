(function () {
  'use strict';

  var root = document.documentElement;

  /* 1. Bilingual Arabic toggle */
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

  /* 3. Subtle scroll-reveal (only when IntersectionObserver exists and reduced motion is not requested) */
  var revealItems = document.querySelectorAll('[data-reveal]');
  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealItems.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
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

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
