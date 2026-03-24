/**
 * Aryan Joshi — Portfolio
 * aryan-script.js  |  v2.0
 *
 * MODULES
 *  1. Custom Cursor
 *  2. Navbar Scroll Behaviour
 *  3. Scroll Reveal (IntersectionObserver)
 *  4. Smooth Anchor Scrolling
 *  5. Active Nav Link Highlight
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. CUSTOM CURSOR ─────────────────── */
  const cursor = document.getElementById('cursor');

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });

  const hoverTargets = document.querySelectorAll(
    'a, button, .service-card, .project-row, .testimonial-card, ' +
    '.process-step, .nav-cta, .eh-feature-card, .slide-btn, .slide-dot'
  );
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
  });

  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });


  /* ── 2. NAVBAR SCROLL ─────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });


  /* ── 3. SCROLL REVEAL ─────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.09 });
  revealEls.forEach(el => revealObserver.observe(el));


  /* ── 4. SMOOTH ANCHOR SCROLLING ──────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = (navbar ? navbar.offsetHeight : 80) + 20;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });


  /* ── 5. ACTIVE NAV LINK ───────────────── */
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href').replace('#', '') === current) {
        link.style.color = 'var(--gold)';
      }
    });
  }, { passive: true });

});

/**
 * EcoHaven Project Page
 * ecohaven-script.js  |  v1.0
 *
 * MODULES
 *  1. Slideshow (prev / next / dots / keyboard / auto-advance / touch)
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── SLIDESHOW ─────────────────────────── */
  const slides    = document.querySelectorAll('.slide');
  const dots      = document.querySelectorAll('.slide-dot');
  const prevBtn   = document.getElementById('slidePrev');
  const nextBtn   = document.getElementById('slideNext');

  if (!slides.length) return;

  let current   = 0;
  let autoTimer = null;
  const DELAY   = 5000;   // 5 s auto-advance

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  /* Auto-advance */
  function startAuto() {
    stopAuto();
    autoTimer = setInterval(next, DELAY);
  }
  function stopAuto() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  }

  /* Buttons */
  nextBtn && nextBtn.addEventListener('click', () => { next(); startAuto(); });
  prevBtn && prevBtn.addEventListener('click', () => { prev(); startAuto(); });

  /* Dot clicks */
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.index));
      startAuto();
    });
  });

  /* Keyboard */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { next(); startAuto(); }
    if (e.key === 'ArrowLeft')  { prev(); startAuto(); }
  });

  /* Touch / swipe */
  let touchStartX = 0;
  const slideshowEl = document.querySelector('.slideshow-wrap');
  if (slideshowEl) {
    slideshowEl.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    slideshowEl.addEventListener('touchend', e => {
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) {
        delta < 0 ? next() : prev();
        startAuto();
      }
    }, { passive: true });

    /* Pause on hover */
    slideshowEl.addEventListener('mouseenter', stopAuto);
    slideshowEl.addEventListener('mouseleave', startAuto);
  }

  /* Start */
  startAuto();

});