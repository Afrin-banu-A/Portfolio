/* =========================================================
   AFRIN.DEV – ABOUT PAGE INTERACTIONS
   1. Light / Dark theme toggle (synced cleanly with data-theme)
   2. Mobile navigation drawer toggle
   3. Section reveal animations (respecting prefers-reduced-motion)
   4. Subtle cosmic particle background
   ========================================================= */

(function () {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const canvas = document.getElementById('aboutParticles');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     1. LIGHT / DARK THEME TOGGLE
     ------------------------------------------------------- */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (!themeToggle) return;

    const isLight = theme === 'light';
    const sunIcon = themeToggle.querySelector('.sun-icon');
    const moonIcon = themeToggle.querySelector('.moon-icon');

    themeToggle.setAttribute('aria-pressed', String(isLight));
    if (sunIcon) sunIcon.classList.toggle('active', isLight);
    if (moonIcon) moonIcon.classList.toggle('active', !isLight);
  }

  try {
    const savedTheme = localStorage.getItem('afrin-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme);
    }
  } catch (err) {
    // Ignore storage access errors in restricted contexts
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem('afrin-theme', next);
      } catch (err) {
        // Ignore storage write errors
      }
    });
  }

  /* -------------------------------------------------------
     2. MOBILE NAVIGATION MENU TOGGLE
     ------------------------------------------------------- */
  if (mobileMenuBtn && navLinks) {
    function setMenuOpen(open) {
      mobileMenuBtn.classList.toggle('is-open', open);
      navLinks.classList.toggle('is-open', open);
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    }

    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = navLinks.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
        setMenuOpen(false);
        mobileMenuBtn.focus();
      }
    });
  }

  /* -------------------------------------------------------
     3. SMOOTH SECTION FADE-IN ON SCROLL
     ------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* -------------------------------------------------------
     4. SUBTLE FLOATING COSMIC PARTICLES
     ------------------------------------------------------- */
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    const colors = ['#C3A6FF', '#9D6BFF', '#398BFF', '#F1EDFF'];
    let particles = [];
    let width = 0;
    let height = 0;

    function initParticles() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 28 : 55;
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.6 + 0.5,
          vy: -(Math.random() * 0.22 + 0.06),
          vx: (Math.random() - 0.5) * 0.14,
          alpha: Math.random() * 0.45 + 0.18,
          color: colors[Math.floor(Math.random() * colors.length)]
        };
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute('data-theme') === 'light';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.globalAlpha = isLight ? p.alpha * 0.45 : p.alpha;
        ctx.fillStyle = isLight ? '#7548D8' : p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawParticles);
    }

    initParticles();
    window.addEventListener('resize', initParticles);
    requestAnimationFrame(drawParticles);
  }
})();

