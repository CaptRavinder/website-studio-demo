(function () {
  'use strict';

  var root = document.documentElement;

  /* 1. Language toggle: shows or hides Arabic (.alt) lines */
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isShown = root.classList.toggle('show-alt');
      langToggle.setAttribute('aria-pressed', isShown ? 'true' : 'false');
    });
  }

  /* 2. Demo booking/enquiry form */
  var demoForm = document.querySelector('form[data-demo-form]');
  if (demoForm) {
    var statusEl = demoForm.querySelector('.form-status');
    demoForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (statusEl) {
        statusEl.textContent = 'Demo only: nothing was sent. On the live site this opens WhatsApp with your details filled in.';
      }
    });
  }

  /* 3. Subtle scroll-reveal via IntersectionObserver */
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealNodes = document.querySelectorAll('[data-reveal]');

  if (!prefersReduced && 'IntersectionObserver' in window && revealNodes.length > 0) {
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
        threshold: 0.1,
        rootMargin: '0px 0px -28px 0px'
      }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  /* 4. Subtle header hairline refinement on scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
