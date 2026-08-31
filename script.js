/* ============================================================
   VOLTRA — Interactions
   ============================================================ */
(function () {
  'use strict';

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- Load state ---------- */
  window.addEventListener('load', () => {
    requestAnimationFrame(() => {
      document.body.classList.add('is-loaded');

      // Stagger the hero entrance
      const heroFades = document.querySelectorAll('[data-hero-fade]');
      heroFades.forEach((el, i) => {
        el.style.setProperty('--hero-delay', `${1.4 + i * 0.15}s`);
      });

      // After the wordmark fade-in completes, release its transition so the scroll effect stays instant
      setTimeout(() => {
        const w = document.getElementById('heroWord');
        if (w) w.style.transition = 'none';
      }, 2200);

      // Size the car to match the wordmark once fonts are ready
      const sizeCar = () => {
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => requestAnimationFrame(matchCarWidth));
        } else {
          requestAnimationFrame(matchCarWidth);
        }
      };
      sizeCar();
    });
  });

  /* ---------- Scroll progress + nav state ---------- */
  const progressBar = document.getElementById('scrollProgress');
  const nav = document.getElementById('siteNav');

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    if (nav) nav.classList.toggle('scrolled', y > 40);

    updateHero(y);
    updateBattery();
    updateParallax();
  }

  /* ---------- Hero: wordmark rises as you scroll ---------- */
  const heroWord = document.getElementById('heroWord');
  const heroBg = document.querySelector('[data-hero-tilt]');
  const HERO_WORD_OPACITY = 1;

  function updateHero(y) {
    if (!heroWord) return;
    const p = clamp(y / window.innerHeight, 0, 1.2);
    heroWord.style.transform = `translateY(-${p * 120}px)`;
    heroWord.style.opacity = String(HERO_WORD_OPACITY * Math.max(0, 1 - p * 0.9));
  }

  /* ---------- Hero: car width matches the wordmark width ---------- */
  function matchCarWidth() {
    if (!heroWord || !heroBg) return;
    const wordWidth = heroWord.getBoundingClientRect().width;
    const maxW = window.innerWidth * 0.92;
    heroBg.style.width = `${Math.min(wordWidth + 150, maxW)}px`;
  }

  window.addEventListener('resize', () => {
    if (window.requestAnimationFrame) requestAnimationFrame(matchCarWidth);
    else matchCarWidth();
  });

  /* ---------- Hero: backdrop tilts toward the cursor ---------- */
  const heroEl = document.querySelector('.hero');

  if (heroBg && window.matchMedia('(pointer: fine)').matches) {
    let tiltRAF = null;
    heroEl.addEventListener('mousemove', (e) => {
      if (tiltRAF) cancelAnimationFrame(tiltRAF);
      tiltRAF = requestAnimationFrame(() => {
        const r = heroEl.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -3;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 3;
        heroBg.style.transform =
          `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.02)`;
      });
    });
    heroEl.addEventListener('mouseleave', () => {
      heroBg.style.transform = '';
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('[data-reveal], .philosophy-quote');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- Counters ---------- */
  const counterEls = document.querySelectorAll('.stat-value[data-count], .spec-value[data-count]');

  const counterRAF = new WeakMap();

  function runCounter(el) {
    if (counterRAF.has(el)) cancelAnimationFrame(counterRAF.get(el));
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const dur = 1800;
    const start = performance.now();
    const format = (n) => `${el.dataset.prefix || ''}${n.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${el.dataset.suffix || ''}`;

    function tick(now) {
      const t = clamp((now - start) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = format(target * eased);
      if (t < 1) {
        counterRAF.set(el, requestAnimationFrame(tick));
      } else {
        counterRAF.delete(el);
      }
    }
    counterRAF.set(el, requestAnimationFrame(tick));
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (!entry.isIntersecting) return;
        el.textContent = '0';
        runCounter(el);
      });
    },
    { threshold: 0.5 }
  );

  counterEls.forEach((el) => counterObserver.observe(el));

  /* ---------- Battery sticky story ---------- */
  const batteryPin = document.querySelector('.battery-pin');
  const batteryStage = document.querySelector('.battery-stage');
  const batteryFill = document.getElementById('batteryFill');
  const batteryPct = document.getElementById('batteryPct');
  const bStages = [...document.querySelectorAll('.b-stage')];
  const bSpecs = [...document.querySelectorAll('.bspec')];

  function updateBattery() {
    if (!batteryPin || !batteryFill || !batteryPct) return;
    const rect = batteryPin.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = batteryPin.offsetHeight - vh;
    let p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
    if (rect.top > 0) p = 0;

    const pct = Math.round(10 + p * 90);
    batteryFill.style.height = `${pct}%`;
    if (batteryPct.firstChild) batteryPct.firstChild.textContent = pct;

    // Current stage = highest threshold reached
    let active = bStages[0];
    for (const s of bStages) {
      if (pct >= parseInt(s.dataset.stage, 10)) active = s;
    }
    bStages.forEach((s) => s.classList.toggle('is-active', s === active));

    if (batteryStage) {
      batteryStage.classList.toggle('charging', pct > 10 && pct < 100);
    }

    // Specs follow the same thresholds
    const activePct = parseInt(active.dataset.stage, 10);
    bSpecs.forEach((s) =>
      s.classList.toggle('is-active', parseInt(s.dataset.spec, 10) === activePct)
    );
  }

  /* ---------- Parallax ---------- */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const pyCache = new WeakMap();

  function updateParallax() {
    const vh = window.innerHeight;
    parallaxEls.forEach((el) => {
      const factor = parseFloat(el.dataset.parallax || '0.08');
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - vh / 2;
      let py = -center * factor;

      if (el.tagName === 'IMG') {
        const parent = el.closest('.model-media-inner');
        const target = parent || el;
        target.style.setProperty('--py', `${py}px`);
      } else {
        // Smooth-follow with a little lerp
        const cur = pyCache.get(el) || py;
        const next = lerp(cur, py, 0.18);
        pyCache.set(el, next);
        el.style.transform = `translate3d(0, ${next}px, 0)`;
      }
    });
  }

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function toggleMenu(force) {
    const open = force !== undefined ? force : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (navToggle) navToggle.addEventListener('click', () => toggleMenu());
  mobileMenu.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => toggleMenu(false))
  );

  /* ---------- Testimonials carousel ---------- */
  const carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    const track = carousel.querySelector('[data-carousel-track]');
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    let index = 0;
    let startX = 0;

    const go = (i) => {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
    };

    prevBtn.addEventListener('click', () => go(index - 1));
    nextBtn.addEventListener('click', () => go(index + 1));

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
    });
    carousel.tabIndex = -1;

    carousel.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ---------- Newsletter ---------- */
  const form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.hidden = true;
      document.getElementById('newsletterOk').hidden = false;
    });
  }

  /* ---------- Section nav highlighting ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu nav a:not(.btn)');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.style.color = link.getAttribute('href') === `#${entry.target.id}` ? 'var(--accent)' : '';
        });
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((s) => spyObserver.observe(s));

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateBattery);
  onScroll();
  updateBattery();
})();
