/**
 * Yugandhar & Swetha — Wedding Invitation Interactive Script
 * Lightweight, mobile-first enhancements for animations, countdown,
 * photo lightbox, and user-initiated instrumental wedding music.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Navbar Scroll Effect, Auto-Close Mobile Menu & Back-to-Top
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('mainNav');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navCollapseEl = document.getElementById('navbarLinks');

  function handleScrollState() {
    const y = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle('scrolled', y > 40);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', y > 420);
    }
  }

  window.addEventListener('scroll', handleScrollState, { passive: true });
  handleScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // Close mobile navbar menu cleanly after selecting a section link
  if (navCollapseEl && typeof bootstrap !== 'undefined') {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, { toggle: false });
    navCollapseEl.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992 && navCollapseEl.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. Floating Flower Petals & Subtle Gold Particles (Hero Section)
     ------------------------------------------------------------------------ */
  function initPetals() {
    const container = document.getElementById('petalsContainer');
    if (!container || prefersReducedMotion) return;

    const petalCount = window.innerWidth < 576 ? 10 : 16;
    const colors = [
      'rgba(232, 201, 135, 0.72)', // Soft gold
      'rgba(244, 198, 178, 0.65)', // Warm blush rose
      'rgba(218, 146, 136, 0.58)', // Marigold-rose tint
      'rgba(255, 240, 210, 0.65)'  // Ivory jasmine
    ];

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      const size = 9 + Math.random() * 9;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.25}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.background = colors[i % colors.length];
      petal.style.animationDuration = `${9 + Math.random() * 7}s`;
      petal.style.animationDelay = `${-Math.random() * 12}s`;
      petal.style.setProperty('--drift', `${(Math.random() - 0.5) * 110}px`);
      petal.style.setProperty('--spin', `${180 + Math.random() * 320}deg`);
      container.appendChild(petal);
    }
  }

  function initGoldParticles() {
    const canvas = document.getElementById('goldParticlesCanvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles = [];
    let animId = null;
    let width = 0;
    let height = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      const count = width < 576 ? 22 : 38;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.15 - Math.random() * 0.35,
        alpha: 0.25 + Math.random() * 0.55
      }));
    }

    function render() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 201, 135, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(render);
    }

    // Pause animation when hero is scrolled out of view to save mobile battery
    const heroSection = document.getElementById('hero');
    if ('IntersectionObserver' in window && heroSection) {
      const heroObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          if (!animId) render();
        } else if (animId) {
          window.cancelAnimationFrame(animId);
          animId = null;
        }
      });
      heroObserver.observe(heroSection);
    } else {
      render();
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
  }

  initPetals();
  initGoldParticles();

  /* ------------------------------------------------------------------------
     4. Live Wedding Countdown Timer (10 December 2026, 8:34 PM IST)
     ------------------------------------------------------------------------ */
  const targetTimestamp = new Date('2026-12-10T20:34:00+05:30').getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');
  const cdGrid = document.getElementById('countdownGrid');
  const cdCelebration = document.getElementById('countdownCelebration');

  function setTimerUnit(el, value) {
    if (!el) return;
    const formatted = String(value).padStart(2, '0');
    if (el.textContent !== formatted) {
      el.textContent = formatted;
      el.classList.remove('tick');
      // Force reflow for subtle tick animation
      void el.offsetWidth;
      el.classList.add('tick');
    }
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTimestamp - now;

    if (diff <= 0) {
      setTimerUnit(cdDays, 0);
      setTimerUnit(cdHours, 0);
      setTimerUnit(cdMinutes, 0);
      setTimerUnit(cdSeconds, 0);
      if (cdGrid) cdGrid.classList.add('opacity-75');
      if (cdCelebration) cdCelebration.classList.remove('d-none');
      return false;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setTimerUnit(cdDays, days);
    setTimerUnit(cdHours, hours);
    setTimerUnit(cdMinutes, minutes);
    setTimerUnit(cdSeconds, seconds);
    return true;
  }

  if (updateCountdown()) {
    const timerInterval = window.setInterval(() => {
      if (!updateCountdown()) {
        window.clearInterval(timerInterval);
      }
    }, 1000);
  }

  /* ------------------------------------------------------------------------
     5. Couple Photo Gallery Lightbox
     ------------------------------------------------------------------------ */
  const galleryFrames = Array.from(document.querySelectorAll('.gallery-frame'));
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const btnClose = document.getElementById('lightboxClose');
  const btnPrev = document.getElementById('lightboxPrev');
  const btnNext = document.getElementById('lightboxNext');

  const photos = galleryFrames.map((frame) => {
    const img = frame.querySelector('img');
    const captionEl = frame.querySelector('.gallery-caption');
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      caption: captionEl ? captionEl.textContent.trim() : ''
    };
  });

  let activeIndex = 0;
  let lastFocusedEl = null;

  function showPhoto(index) {
    if (!photos.length || !lightboxImg) return;
    activeIndex = (index + photos.length) % photos.length;
    const item = photos[activeIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightboxCounter) lightboxCounter.textContent = `${activeIndex + 1} / ${photos.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement;
    showPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (btnClose) btnClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  galleryFrames.forEach((frame, idx) => {
    frame.addEventListener('click', () => openLightbox(idx));
    frame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (btnClose) btnClose.addEventListener('click', closeLightbox);
  if (btnPrev) btnPrev.addEventListener('click', () => showPhoto(activeIndex - 1));
  if (btnNext) btnNext.addEventListener('click', () => showPhoto(activeIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target && e.target.getAttribute('data-close') === 'true') {
        closeLightbox();
      }
    });

    // Touch swipe support for mobile gallery lightbox
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      const diffX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diffX) > 45) {
        showPhoto(diffX > 0 ? activeIndex - 1 : activeIndex + 1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(activeIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(activeIndex + 1);
  });

  /* ------------------------------------------------------------------------
     6. Background Wedding Music (Autoplay + Mobile First-Interaction Fallback)
     Attempts immediate autoplay of audio/wedding-song.mp3 on load, and if a
     mobile browser blocks unmuted autoplay, starts on the first tap/gesture.
     ------------------------------------------------------------------------ */
  const weddingAudio = document.getElementById('weddingAudio');
  const navMusicBtn = document.getElementById('navMusicBtn');
  const floatingMusicBtn = document.getElementById('floatingMusicBtn');

  let isPlaying = false;
  let userPaused = false;
  let fadeTimer = null;

  function fadeVolumeTo(targetVolume, durationMs, onComplete) {
    if (!weddingAudio) return;
    if (fadeTimer) window.clearInterval(fadeTimer);

    const startVolume = weddingAudio.volume;
    const steps = 15;
    const stepTime = Math.max(15, Math.floor(durationMs / steps));
    let currentStep = 0;

    fadeTimer = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      weddingAudio.volume = Math.max(0, Math.min(1, startVolume + (targetVolume - startVolume) * progress));
      if (progress >= 1) {
        window.clearInterval(fadeTimer);
        fadeTimer = null;
        if (typeof onComplete === 'function') onComplete();
      }
    }, stepTime);
  }

  function removeAutoplayUnlockListeners() {
    document.removeEventListener('pointerdown', handleFirstInteraction, true);
    document.removeEventListener('touchstart', handleFirstInteraction, true);
    document.removeEventListener('click', handleFirstInteraction, true);
    document.removeEventListener('keydown', handleFirstInteraction, true);
  }

  function startWeddingMusic(isAutoAttempt) {
    if (!weddingAudio) return;
    if (isAutoAttempt && userPaused) return;

    weddingAudio.volume = isAutoAttempt ? 0.85 : 0.05;
    const playPromise = weddingAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          isPlaying = true;
          syncMusicButtons();
          removeAutoplayUnlockListeners();
          if (!isAutoAttempt) {
            fadeVolumeTo(0.85, 700);
          }
        })
        .catch(() => {
          isPlaying = false;
          syncMusicButtons();
        });
    } else {
      isPlaying = true;
      syncMusicButtons();
      removeAutoplayUnlockListeners();
      if (!isAutoAttempt) {
        fadeVolumeTo(0.85, 700);
      }
    }
  }

  function stopWeddingMusic() {
    if (!weddingAudio) return;
    userPaused = true;
    removeAutoplayUnlockListeners();
    fadeVolumeTo(0, 350, () => {
      weddingAudio.pause();
      isPlaying = false;
      syncMusicButtons();
    });
  }

  function syncMusicButtons() {
    if (navMusicBtn) {
      navMusicBtn.classList.toggle('is-playing', isPlaying);
      navMusicBtn.setAttribute('aria-pressed', String(isPlaying));
      navMusicBtn.setAttribute('aria-label', isPlaying ? 'Pause wedding music' : 'Play wedding music');
      const label = navMusicBtn.querySelector('.music-label');
      if (label) label.textContent = isPlaying ? 'Pause' : 'Music';
    }
    if (floatingMusicBtn) {
      floatingMusicBtn.classList.toggle('is-playing', isPlaying);
      floatingMusicBtn.setAttribute('aria-pressed', String(isPlaying));
      floatingMusicBtn.setAttribute('aria-label', isPlaying ? 'Pause wedding music' : 'Play wedding music');
      floatingMusicBtn.innerHTML = isPlaying
        ? '<i class="bi bi-pause-fill" aria-hidden="true"></i>'
        : '<i class="bi bi-play-fill" aria-hidden="true"></i>';
    }
  }

  function toggleMusic() {
    if (!weddingAudio) return;
    if (isPlaying && !weddingAudio.paused) {
      stopWeddingMusic();
    } else {
      userPaused = false;
      startWeddingMusic(false);
    }
  }

  function handleFirstInteraction(e) {
    if (userPaused) {
      removeAutoplayUnlockListeners();
      return;
    }
    // Let dedicated Play/Pause buttons handle their own click without double-toggling
    if (
      (navMusicBtn && navMusicBtn.contains(e.target)) ||
      (floatingMusicBtn && floatingMusicBtn.contains(e.target))
    ) {
      return;
    }
    if (weddingAudio && weddingAudio.paused) {
      startWeddingMusic(true);
    }
  }

  if (weddingAudio) {
    weddingAudio.addEventListener('play', () => {
      isPlaying = true;
      syncMusicButtons();
      removeAutoplayUnlockListeners();
    });
    weddingAudio.addEventListener('pause', () => {
      isPlaying = false;
      syncMusicButtons();
    });

    // Attempt autoplay immediately on load; attach first-gesture fallback if blocked by browser
    if (!weddingAudio.paused) {
      isPlaying = true;
      syncMusicButtons();
    } else {
      startWeddingMusic(true);
      document.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
      document.addEventListener('touchstart', handleFirstInteraction, { capture: true, passive: true });
      document.addEventListener('click', handleFirstInteraction, { capture: true });
      document.addEventListener('keydown', handleFirstInteraction, { capture: true });
    }
  }

  if (navMusicBtn) navMusicBtn.addEventListener('click', toggleMusic);
  if (floatingMusicBtn) floatingMusicBtn.addEventListener('click', toggleMusic);
})();
