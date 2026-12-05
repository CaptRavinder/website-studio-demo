/* Sable Roastery and Café — Signature Interactions (Vanilla JS, zero tracking) */
(function () {
  'use strict';

  var root = document.documentElement;

  /* 1. Arabic language toggle (.show-alt on <html> + aria-pressed) */
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isShown = root.classList.toggle('show-alt');
      langToggle.setAttribute('aria-pressed', isShown ? 'true' : 'false');
    });
  }

  /* 2. Demo booking/enquiry form (never sends or stores data) */
  var demoForms = document.querySelectorAll('form[data-demo-form]');
  for (var i = 0; i < demoForms.length; i++) {
    demoForms[i].addEventListener('submit', function (event) {
      event.preventDefault();
      var statusEl = event.currentTarget.querySelector('.form-status');
      if (statusEl) {
        statusEl.textContent =
          'Demo only: nothing was sent. On the live site this opens WhatsApp with your details filled in.';
      }
    });
  }

  /* 3. Progressive scroll reveal via IntersectionObserver */
  var revealItems = document.querySelectorAll('[data-reveal]');
  var prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    revealItems.length > 0 &&
    !prefersReduced &&
    'IntersectionObserver' in window
  ) {
    root.classList.add('reveal-ready');

    var observer = new IntersectionObserver(
      function (entries, obs) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add('is-visible');
            obs.unobserve(entries[j].target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px'
      }
    );

    var viewportHeight = window.innerHeight || 800;
    for (var k = 0; k < revealItems.length; k++) {
      var rect = revealItems[k].getBoundingClientRect();
      if (rect.top < viewportHeight * 0.96) {
        revealItems[k].classList.add('is-visible');
      } else {
        observer.observe(revealItems[k]);
      }
    }
  }
})();
