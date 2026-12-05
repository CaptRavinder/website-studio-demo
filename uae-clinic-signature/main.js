(function () {
  'use strict';

  var root = document.documentElement;

  /* Bilingual Arabic toggle (no storage, no cookies) */
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isShown = root.classList.toggle('show-alt');
      langToggle.setAttribute('aria-pressed', isShown ? 'true' : 'false');
    });
  }

  /* Demo enquiry form handler (nothing sent or stored) */
  var demoForms = document.querySelectorAll('form[data-demo-form]');
  demoForms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var status = form.querySelector('.form-status');
      if (status) {
        status.textContent = 'Demo only: nothing was sent. On the live site this opens WhatsApp with your details filled in.';
      }
    });
  });

  /* Subtle scroll-reveal driven by IntersectionObserver */
  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var revealItems = document.querySelectorAll('[data-reveal]');
    if (revealItems.length > 0) {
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
          rootMargin: '0px 0px -24px 0px'
        }
      );

      revealItems.forEach(function (el) {
        observer.observe(el);
      });
    }
  }
})();
