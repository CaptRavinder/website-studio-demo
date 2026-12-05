(function () {
  'use strict';

  var root = document.documentElement;

  /* 1. Bilingual Hindi toggle */
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isShown = root.classList.toggle('show-alt');
      langToggle.setAttribute('aria-pressed', isShown ? 'true' : 'false');
    });
  }

  /* 2. Demo reservation / enquiry form (no network, no storage) */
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

  /* 3. Progressive scroll reveal */
  var prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var revealItems = document.querySelectorAll('[data-reveal]');

  if (!prefersReduced && 'IntersectionObserver' in window && revealItems.length) {
    root.classList.add('reveal-ready');

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.08
      }
    );

    revealItems.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });
  }
})();
