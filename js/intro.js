/* =========================================================
   AFRIN.DEV – CINEMATIC ASTRONAUT EXPLORATION INTRO
   Handles:
   1. Deep-space starfield & cosmic particle canvas
   2. Timed solar-system & astronaut arrival sequence (~5.1s)
   3. Astronaut waving animation behind center CTA
   4. Cosmic portal transition to home.html
   ========================================================= */

(function () {
  'use strict';

  const body = document.body;
  const canvas = document.getElementById('cosmosCanvas');
  const exploreBtn = document.getElementById('exploreBtn');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isTransitioning = false;
  let warpSpeedMultiplier = 1;

  /* -------------------------------------------------------
     1. DEEP-SPACE STARFIELD & COSMIC PARTICLE CANVAS
     ------------------------------------------------------- */
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const starColors = ['#F1EDFF', '#C3A6FF', '#9D6BFF', '#398BFF'];
    let stars = [];
    let width = 0;
    let height = 0;

    function createStar() {
      return {
        x: (Math.random() - 0.5) * width * 1.4,
        y: (Math.random() - 0.5) * height * 1.4,
        z: Math.random() * width + 1,
        radius: Math.random() * 1.65 + 0.4,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        twinkleOffset: Math.random() * Math.PI * 2
      };
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 115 : 220;
      stars = Array.from({ length: count }, createStar);
    }

    function drawStaticStars() {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = cx + (s.x / s.z) * (width * 0.48);
        const sy = cy + (s.y / s.z) * (width * 0.48);
        if (sx < 0 || sx > width || sy < 0 || sy > height) continue;
        ctx.globalAlpha = 0.7;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    let lastTime = performance.now();
    function animateStars(now) {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const baseSpeed = 1.45 * warpSpeedMultiplier * dt;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const prevZ = s.z;
        s.z -= baseSpeed;

        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * width * 1.4;
          s.y = (Math.random() - 0.5) * height * 1.4;
          s.z = width;
          continue;
        }

        const scale = width * 0.52;
        const sx = cx + (s.x / s.z) * scale;
        const sy = cy + (s.y / s.z) * scale;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

        const depthRatio = 1 - s.z / width;
        const twinkle = 0.65 + 0.35 * Math.sin(now * 0.0022 + s.twinkleOffset);
        const size = Math.max(0.5, s.radius * (0.4 + depthRatio * 1.55));

        ctx.globalAlpha = Math.min(1, depthRatio * 1.15 * twinkle);
        ctx.fillStyle = s.color;

        if (warpSpeedMultiplier > 2.5) {
          const px = cx + (s.x / prevZ) * scale;
          const py = cy + (s.y / prevZ) * scale;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = size;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(animateStars);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (prefersReducedMotion) {
      drawStaticStars();
    } else {
      requestAnimationFrame(animateStars);
    }
  }

  /* -------------------------------------------------------
     2. ANIMATION SEQUENCE (~5.1s TO BUTTON & WAVE REVEAL)
     ------------------------------------------------------- */
  function startSequence() {
    if (prefersReducedMotion) {
      body.classList.add('scene-1', 'scene-2', 'scene-3', 'scene-4', 'is-waving');
      return;
    }

    // Step 1–2: Deep space, stars & nebula awaken
    requestAnimationFrame(function () {
      body.classList.add('is-playing', 'scene-1');
    });

    // Step 3–5: Solar system planets, orbital paths, astronaut & satellites enter
    window.setTimeout(function () {
      body.classList.add('scene-2');
      warpSpeedMultiplier = 2.0;
    }, 900);

    // Step 6: Astronaut settles into centered zero-gravity float
    window.setTimeout(function () {
      body.classList.add('scene-3');
      warpSpeedMultiplier = 0.95;
    }, 4100);

    // Step 7–8: Center button reveals suddenly & astronaut raises hand to wave hello
    window.setTimeout(function () {
      body.classList.add('scene-4', 'is-waving');
      warpSpeedMultiplier = 0.7;
    }, 5100);
  }

  /* -------------------------------------------------------
     3. COSMIC PORTAL TRANSITION TO HOME.HTML
     ------------------------------------------------------- */
  function enterUniverse(event) {
    if (event) {
      event.preventDefault();
    }
    if (isTransitioning) return;
    isTransitioning = true;

    const destination = (exploreBtn && exploreBtn.getAttribute('href')) || 'home.html';

    if (prefersReducedMotion) {
      window.location.href = destination;
      return;
    }

    warpSpeedMultiplier = 15;
    body.classList.add('is-transitioning');

    window.setTimeout(function () {
      window.location.href = destination;
    }, 680);
  }

  if (exploreBtn) {
    exploreBtn.addEventListener('click', enterUniverse);
  }

  // Accessible keyboard shortcut (Enter / Space) so keyboard users can enter without waiting
  document.addEventListener('keydown', function (event) {
    if ((event.key === 'Enter' || event.key === ' ') && document.activeElement !== exploreBtn) {
      event.preventDefault();
      enterUniverse();
    }
  });

  startSequence();
})();
