/* =========================================================
   WeldRose — main.js
   Interakcje strony: preloader, nagłówek, menu mobilne,
   animacje wejścia, iskry w hero, galeria, formularz, cookies.
   Bez zewnętrznych bibliotek. Wszystkie funkcje działają
   również, gdy część elementów nie występuje na danej podstronie.
   ========================================================= */
(() => {
  'use strict';

  const doc = document.documentElement;
  const body = document.body;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const rand = (min, max) => min + Math.random() * (max - min);
  const randInt = (min, max) => Math.floor(rand(min, max + 1));

  /* ---------- 1. Rok w stopce ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  /* ---------- 2. Preloader ---------- */
  const preloader = $('#preloader');
  let preloaderDone = false;
  const finishLoading = () => {
    if (preloaderDone) return;
    preloaderDone = true;
    doc.classList.add('is-loaded');
    if (!preloader) return;
    if (prefersReduced) { preloader.hidden = true; return; }
    preloader.classList.add('is-hidden');
    window.setTimeout(() => { preloader.hidden = true; }, 650);
  };
  if (prefersReduced || !preloader) {
    finishLoading();
  } else {
    const startedAt = performance.now();
    const scheduleFinish = () => {
      const wait = Math.max(0, 680 - (performance.now() - startedAt));
      window.setTimeout(finishLoading, wait);
    };
    if (document.readyState === 'complete') scheduleFinish();
    else window.addEventListener('load', scheduleFinish, { once: true });
    window.setTimeout(finishLoading, 2800);
  }

  /* ---------- 3. Nagłówek, pasek postępu, przycisk do góry ---------- */
  const header = $('#siteHeader');
  const progress = $('#scrollProgress');
  const toTop = $('#toTop');
  const hero = $('#hero');
  const heroWatermark = hero ? $('.hero-watermark', hero) : null;
  let scrollTicking = false;

  const updateOnScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progress) {
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / max));
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (toTop) toTop.classList.toggle('is-visible', y > 620);
    if (hero && heroWatermark && !prefersReduced) {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0) {
        const shift = Math.min(140, Math.max(0, -rect.top * 0.16));
        heroWatermark.style.transform = `translate(-50%, calc(-50% + ${shift.toFixed(1)}px)) rotate(-3deg)`;
      }
    }
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 4. Menu mobilne ---------- */
  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');
  let menuOpen = false;

  const setMenu = (open) => {
    if (!navToggle || !mobileMenu) return;
    menuOpen = open;
    mobileMenu.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    try { mobileMenu.inert = !open; } catch (err) { /* starsze przeglądarki */ }
    body.classList.toggle('no-scroll', open);
    if (open) {
      window.setTimeout(() => { const firstLink = $('a', mobileMenu); if (firstLink) firstLink.focus({ preventScroll: true }); }, 260);
    }
  };
  if (navToggle && mobileMenu) {
    try { mobileMenu.inert = true; } catch (err) { /* ignoruj */ }
    navToggle.addEventListener('click', () => setMenu(!menuOpen));
    $$('a', mobileMenu).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (!menuOpen) return;
      if (event.key === 'Escape') { setMenu(false); navToggle.focus(); return; }
      if (event.key === 'Tab') {
        const items = [navToggle, ...$$('a, button', mobileMenu)].filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', () => { if (menuOpen && window.innerWidth > 1020) setMenu(false); });
  }

  /* ---------- 5. Animacje wejścia, liczniki, os timeline ---------- */
  $$('[data-stagger]').forEach((group) => {
    const step = parseFloat(group.dataset.stagger) || 90;
    $$('.reveal', group).forEach((el, index) => {
      if (!el.style.getPropertyValue('--delay')) el.style.setProperty('--delay', `${((index * step) / 1000).toFixed(2)}s`);
    });
  });

  const revealEls = $$('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const counters = $$('[data-count]');
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (prefersReduced) { el.textContent = String(target); return; }
    const duration = 1300;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(tick);
      else el.textContent = String(target);
    };
    window.requestAnimationFrame(tick);
  };
  if (counters.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      counters.forEach((el) => { el.textContent = el.dataset.count; });
    } else {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.45 });
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  const timelines = $$('[data-timeline]');
  if (timelines.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      timelines.forEach((el) => el.classList.add('is-visible'));
    } else {
      const tlObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.18 });
      timelines.forEach((el) => tlObserver.observe(el));
    }
  }

  /* ---------- 6. Efekt 3D i świetlna plama na kartach ---------- */
  if (finePointer && !prefersReduced) {
    $$('[data-tilt]').forEach((card) => {
      const max = parseFloat(card.dataset.tiltMax) || 4.5;
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.setProperty('--ry', `${((px - 0.5) * max * 2).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - py) * max * 2).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '0%');
      });
    });
  }

  /* ---------- 7. Poświata kursora ---------- */
  const cursorGlow = $('#cursorGlow');
  if (cursorGlow && finePointer && !prefersReduced) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;
    let glowActive = false;
    let glowLoopStarted = false;
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!glowActive) {
        glowActive = true;
        curX = targetX; curY = targetY;
        cursorGlow.classList.add('is-on');
      }
      if (!glowLoopStarted) {
        glowLoopStarted = true;
        const loop = () => {
          curX += (targetX - curX) * 0.11;
          curY += (targetY - curY) * 0.11;
          cursorGlow.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
          window.requestAnimationFrame(loop);
        };
        window.requestAnimationFrame(loop);
      }
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursorGlow.classList.remove('is-on'));
  }

  /* ---------- 8. Iskry spawalnicze w hero (canvas) ---------- */
  if (hero) {
    const canvas = $('#sparkCanvas');
    const art = $('.hero-art', hero);

    // Delikatny parallax grafiki przy ruchu myszy
    if (art && finePointer && !prefersReduced) {
      hero.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = hero.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        art.style.setProperty('--ry', (nx * 6).toFixed(2) + 'deg');
        art.style.setProperty('--rx', (-ny * 4).toFixed(2) + 'deg');
        art.style.setProperty('--px', (nx * 10).toFixed(1) + 'px');
        art.style.setProperty('--py', (ny * 10).toFixed(1) + 'px');
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        art.style.setProperty('--ry', '0deg');
        art.style.setProperty('--rx', '0deg');
        art.style.setProperty('--px', '0px');
        art.style.setProperty('--py', '0px');
      });
    }

    if (canvas && canvas.getContext) {
      const ctx = canvas.getContext('2d');
      let width = 0;
      let height = 0;
      let dpr = 1;
      let running = false;
      let rafId = null;
      let lastTime = 0;
      let nextBurst = 350;
      let lastPointerSpark = 0;
      let inView = true;
      const sparks = [];
      const embers = [];
      const pointer = { x: 0, y: 0, active: false };
      const maxSparks = () => (width < 640 ? 150 : 320);
      const targetEmbers = () => (width < 640 ? 26 : 46);

      const weldPoint = () => {
        if (!art) return { x: width * 0.68, y: height * 0.72 };
        const hr = hero.getBoundingClientRect();
        const ar = art.getBoundingClientRect();
        return {
          x: ar.left - hr.left + ar.width * 0.385,
          y: ar.top - hr.top + ar.height * 0.94
        };
      };

      const resizeCanvas = () => {
        const rect = hero.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, Math.round(rect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const spawnSparks = (x, y, count, power = 1) => {
        const cap = maxSparks();
        for (let i = 0; i < count; i++) {
          const angle = rand(-Math.PI * 0.88, -Math.PI * 0.12);
          const speed = rand(70, 360) * power;
          sparks.push({
            x: x + rand(-5, 5),
            y: y + rand(-4, 4),
            vx: Math.cos(angle) * speed * rand(0.35, 1),
            vy: Math.sin(angle) * speed * rand(0.45, 1),
            life: 0,
            max: rand(0.38, 1.05),
            size: rand(0.75, 2.05),
            hue: rand(16, 44)
          });
        }
        if (sparks.length > cap) sparks.splice(0, sparks.length - cap);
      };

      const spawnEmber = (prefill) => {
        embers.push({
          x: rand(0, width),
          y: prefill ? rand(0, height) : height + rand(4, 24),
          vx: rand(-16, 16),
          vy: rand(-42, -15),
          life: prefill ? rand(0, 4) : 0,
          max: rand(4.5, 9),
          size: rand(0.7, 2),
          phase: rand(0, Math.PI * 2)
        });
        if (embers.length > targetEmbers() + 8) embers.shift();
      };

      const drawGlow = (now) => {
        const wp = weldPoint();
        if (wp.x < -140 || wp.x > width + 140 || wp.y < -140 || wp.y > height + 140) return;
        const flicker = 0.74 + 0.18 * Math.sin(now * 0.021) + 0.1 * Math.sin(now * 0.057 + 1.3);
        const radius = 136 * flicker * (width < 640 ? 0.82 : 1);
        const grad = ctx.createRadialGradient(wp.x, wp.y, 0, wp.x, wp.y, radius);
        grad.addColorStop(0, `rgba(255,255,255,${(0.42 * flicker).toFixed(3)})`);
        grad.addColorStop(0.14, `rgba(160,210,255,${(0.34 * flicker).toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(255,122,46,${(0.17 * flicker).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255,80,20,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, radius, 0, Math.PI * 2);
        ctx.fill();
      };

      const drawFrame = (now) => {
        if (!running) return;
        const dt = Math.min(0.04, (now - lastTime) / 1000 || 0.016);
        lastTime = now;
        ctx.clearRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'lighter';

        const wp = weldPoint();
        drawGlow(now);

        // Salwy iskier z miejsca spawania
        nextBurst -= dt * 1000;
        const mobileFactor = width < 640 ? 0.6 : 1;
        if (nextBurst <= 0 && wp.x > -80 && wp.x < width + 80 && wp.y > -80 && wp.y < height + 80) {
          spawnSparks(wp.x, wp.y, Math.round(randInt(9, 19) * mobileFactor), 1);
          nextBurst = rand(650, 1500);
        }
        if (Math.random() < dt * 14 * mobileFactor && wp.y < height + 40) {
          spawnSparks(wp.x, wp.y, randInt(1, 3), 0.72);
        }

        // Iskry
        ctx.lineCap = 'round';
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += dt;
          if (s.life >= s.max) { sparks.splice(i, 1); continue; }
          s.vy += 540 * dt;
          s.vx *= (1 - 1.15 * dt);
          s.vy *= (1 - 0.35 * dt);
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          const t = 1 - s.life / s.max;
          const alpha = Math.min(1, t * 1.7) * 0.92;
          ctx.strokeStyle = `hsla(${s.hue.toFixed(0)}, 100%, ${(60 + 22 * t).toFixed(0)}%, ${alpha.toFixed(3)})`;
          ctx.lineWidth = s.size * (0.45 + 0.55 * t);
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 0.032, s.y - s.vy * 0.032);
          ctx.stroke();
        }

        // Iskry za kursorem (subtelny ślad)
        if (pointer.active && now - lastPointerSpark > 95 && sparks.length < maxSparks() - 10) {
          lastPointerSpark = now;
          sparks.push({
            x: pointer.x + rand(-3, 3),
            y: pointer.y + rand(-3, 3),
            vx: rand(-26, 26),
            vy: rand(-46, 8),
            life: 0,
            max: rand(0.4, 0.8),
            size: rand(0.6, 1.3),
            hue: rand(18, 40)
          });
        }

        // Łagodne unoszące się iskry w tle
        if (embers.length < targetEmbers() && Math.random() < dt * 8) spawnEmber(false);
        for (let i = embers.length - 1; i >= 0; i--) {
          const e = embers[i];
          e.life += dt;
          if (e.life >= e.max) { embers.splice(i, 1); continue; }
          e.x += (e.vx + Math.sin(now * 0.001 + e.phase) * 12) * dt;
          e.y += e.vy * dt;
          const a = Math.sin(Math.PI * (e.life / e.max)) * 0.62;
          ctx.fillStyle = `rgba(255, ${randInt(130, 185)}, 74, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalCompositeOperation = 'source-over';
        rafId = window.requestAnimationFrame(drawFrame);
      };

      const startSparks = () => {
        if (prefersReduced || running) return;
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      };
      const stopSparks = () => {
        running = false;
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = null;
      };

      resizeCanvas();

      if (prefersReduced) {
        // Statyczna, delikatna kompozycja iskier
        const wp = weldPoint();
        drawGlow(1200);
        for (let i = 0; i < 38; i++) {
          const angle = rand(-Math.PI * 0.88, -Math.PI * 0.12);
          const dist = rand(12, width < 640 ? 130 : 210);
          const x = wp.x + Math.cos(angle) * dist;
          const y = wp.y + Math.sin(angle) * dist + rand(0, 60);
          ctx.fillStyle = `rgba(255, ${randInt(130, 200)}, 80, ${rand(0.18, 0.55).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, rand(0.7, 1.8), 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        for (let i = 0; i < targetEmbers(); i++) spawnEmber(true);
        hero.addEventListener('pointermove', (event) => {
          if (event.pointerType !== 'mouse') return;
          const rect = hero.getBoundingClientRect();
          pointer.x = event.clientX - rect.left;
          pointer.y = event.clientY - rect.top;
          pointer.active = true;
        }, { passive: true });
        hero.addEventListener('pointerleave', () => { pointer.active = false; });

        if ('IntersectionObserver' in window) {
          const canvasObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              inView = entry.isIntersecting;
              if (inView && !document.hidden) startSparks();
              else stopSparks();
            });
          }, { threshold: 0.02 });
          canvasObserver.observe(hero);
        } else {
          startSparks();
        }
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) stopSparks();
          else if (inView) startSparks();
        });
        let resizeTimer = null;
        window.addEventListener('resize', () => {
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => { resizeCanvas(); }, 160);
        });
      }
    }
  }

  /* ---------- 9. Blokada przewijania (wspólna dla nakładek) ---------- */
  let lightboxOpen = false;
  let cookieModalOpen = false;
  const syncScrollLock = () => {
    body.classList.toggle('no-scroll', menuOpen || lightboxOpen || cookieModalOpen);
  };

  /* ---------- 10. Realizacje: filtry i lightbox ---------- */
  const worksGrid = $('#worksGrid');
  const filterButtons = $$('[data-filter]');
  const worksCount = $('#worksCount');
  const plural = (n, one, few, many) => {
    if (n === 1) return one;
    const mod10 = n % 10;
    const mod100 = n % 100;
    return (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) ? few : many;
  };
  const tiles = worksGrid ? $$('.work-tile', worksGrid) : [];
  const totalWorks = tiles.length;

  const updateWorksCount = (visible, filter) => {
    if (!worksCount) return;
    if (filter === 'all') {
      worksCount.textContent = `Wszystkie realizacje: ${visible} ${plural(visible, 'materiał', 'materiały', 'materiałów')}`;
    } else {
      worksCount.textContent = `Widoczne: ${visible} z ${totalWorks} ${plural(totalWorks, 'materiał', 'materiały', 'materiałów')}`;
    }
  };

  const applyFilter = (filter, announce = true) => {
    if (!worksGrid) return;
    let visible = 0;
    tiles.forEach((tile) => {
      const show = filter === 'all' || tile.dataset.category === filter;
      tile.classList.toggle('is-hidden', !show);
      if (show) visible += 1;
    });
    worksGrid.dataset.visible = String(visible);
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (announce) updateWorksCount(visible, filter);
  };

  if (worksGrid) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });
    updateWorksCount(totalWorks, 'all');
  }

  const highlightTileFromHash = () => {
    if (!worksGrid || !location.hash) return;
    let id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch (err) { /* zostaw bez zmian */ }
    const target = tiles.find((tile) => tile.id === id);
    if (!target) return;
    applyFilter(target.dataset.category);
    tiles.forEach((tile) => tile.classList.remove('is-target'));
    target.classList.add('is-target');
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
    window.setTimeout(() => target.classList.remove('is-target'), 2400);
  };
  if (worksGrid) {
    highlightTileFromHash();
    window.addEventListener('hashchange', highlightTileFromHash);
  }

  const lightbox = $('#lightbox');
  if (lightbox && tiles.length) {
    const lbImg = $('#lightboxImg');
    const lbVideo = $('#lightboxVideo');
    const lbMedia = $('.lightbox-media', lightbox);
    const lbTag = $('#lightboxTag');
    const lbTitle = $('#lightboxTitle');
    const lbDesc = $('#lightboxDesc');
    const lbCounter = $('#lightboxCounter');
    const lbPrev = $('#lightboxPrev');
    const lbNext = $('#lightboxNext');
    const lbDialog = $('.lightbox-dialog', lightbox);
    let lbList = [];
    let lbIndex = 0;
    let lbLastFocus = null;
    let lbCloseTimer = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchOnVideo = false;

    const setLightboxBackdrop = (src) => {
      if (!lbMedia || !src) return;
      try { lbMedia.style.setProperty('--lb-photo', `url("${new URL(src, document.baseURI).href}")`); } catch (err) { /* ignoruj */ }
    };
    const pauseLightboxVideo = () => {
      if (!lbVideo) return;
      try { if (!lbVideo.paused) lbVideo.pause(); } catch (err) { /* ignoruj */ }
    };
    const resetLightboxVideo = () => {
      if (!lbVideo) return;
      pauseLightboxVideo();
      lbVideo.removeAttribute('src');
      lbVideo.removeAttribute('poster');
      lbVideo.removeAttribute('aria-label');
      while (lbVideo.firstChild) lbVideo.removeChild(lbVideo.firstChild);
      try { lbVideo.load(); } catch (err) { /* ignoruj */ }
      lbVideo.hidden = true;
    };

    const fillLightbox = () => {
      const tile = lbList[lbIndex];
      if (!tile) return;
      const isVideo = tile.dataset.media === 'video' && tile.dataset.video && lbVideo;
      if (isVideo) {
        if (lbImg) { lbImg.hidden = true; lbImg.removeAttribute('alt'); }
        lbVideo.hidden = false;
        pauseLightboxVideo();
        lbVideo.poster = tile.dataset.poster || '';
        lbVideo.setAttribute('aria-label', `${tile.dataset.title || 'Realizacja WeldRose'}, film`);
        lbVideo.src = tile.dataset.video;
        try { lbVideo.load(); } catch (err) { /* ignoruj */ }
        setLightboxBackdrop(tile.dataset.poster || '');
        try {
          const playPromise = lbVideo.play();
          if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => { /* autoplay zablokowany, użytkownik może kliknąć play */ });
        } catch (err) { /* ignoruj */ }
      } else {
        resetLightboxVideo();
        const img = $('img', tile);
        if (img && lbImg) {
          const src = img.getAttribute('src') || img.currentSrc;
          lbImg.hidden = false;
          lbImg.src = src;
          lbImg.alt = img.getAttribute('alt') || '';
          setLightboxBackdrop(src);
        }
      }
      lbTag.textContent = tile.dataset.catLabel || '';
      lbTitle.textContent = tile.dataset.title || '';
      lbDesc.textContent = tile.dataset.desc || '';
      const total = lbList.length;
      const pad = (value) => String(value).padStart(2, '0');
      lbCounter.innerHTML = `${pad(lbIndex + 1)} <small>/ ${pad(total)}</small>`;
      const multi = total > 1;
      if (lbPrev) lbPrev.hidden = !multi;
      if (lbNext) lbNext.hidden = !multi;
    };
    const stepLightbox = (direction) => {
      if (!lbList.length) return;
      lbIndex = (lbIndex + direction + lbList.length) % lbList.length;
      fillLightbox();
    };
    const openLightbox = (tile, trigger) => {
      lbList = tiles.filter((item) => !item.classList.contains('is-hidden'));
      lbIndex = Math.max(0, lbList.indexOf(tile));
      if (!lbList.length) return;
      lbLastFocus = trigger || tile;
      window.clearTimeout(lbCloseTimer);
      fillLightbox();
      lightbox.hidden = false;
      lightboxOpen = true;
      syncScrollLock();
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => lightbox.classList.add('is-open'));
      });
      const closeBtn = $('.lightbox-close', lightbox);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    };
    const closeLightbox = () => {
      if (!lightboxOpen) return;
      lightboxOpen = false;
      pauseLightboxVideo();
      lightbox.classList.remove('is-open');
      syncScrollLock();
      lbCloseTimer = window.setTimeout(() => {
        resetLightboxVideo();
        lightbox.hidden = true;
      }, 360);
      if (lbLastFocus && typeof lbLastFocus.focus === 'function') lbLastFocus.focus({ preventScroll: true });
    };

    tiles.forEach((tile) => {
      tile.addEventListener('click', () => openLightbox(tile, tile));
    });
    $$('[data-lightbox-close]', lightbox).forEach((el) => el.addEventListener('click', closeLightbox));
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (event) => {
      if (!lightboxOpen) return;
      if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); return; }
      const onVideo = Boolean(lbVideo && (document.activeElement === lbVideo || lbVideo.contains(document.activeElement)));
      if (event.key === 'ArrowLeft') { if (onVideo) return; event.preventDefault(); stepLightbox(-1); return; }
      if (event.key === 'ArrowRight') { if (onVideo) return; event.preventDefault(); stepLightbox(1); return; }
      if (event.key === 'Tab' && lbDialog) {
        const items = $$('a[href], button:not([disabled]):not([hidden]), video[controls]:not([hidden]), [tabindex]:not([tabindex="-1"])', lbDialog).filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !lbDialog.contains(document.activeElement))) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !lbDialog.contains(document.activeElement))) {
          event.preventDefault(); first.focus();
        }
      }
    });

    if (lbDialog) {
      lbDialog.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 1) return;
        touchOnVideo = Boolean(lbVideo && lbVideo.contains(event.target));
        if (touchOnVideo) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      }, { passive: true });
      lbDialog.addEventListener('touchend', (event) => {
        if (!lightboxOpen || touchOnVideo || !event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) stepLightbox(dx < 0 ? 1 : -1);
      }, { passive: true });
    }
  }

  /* ---------- 11. Formularz kontaktowy (nowa wiadomość w Gmailu) ---------- */
  const contactForm = $('#contactForm');
  if (contactForm) {
    const serviceNames = {
      bramy: 'Bramy i ogrodzenia',
      balustrady: 'Balustrady balkonowe',
      schody: 'Schody i zadaszenia',
      konstrukcje: 'Konstrukcje stalowe',
      ogrodzenia: 'Ogrodzenia i furtki',
      projekty: 'Indywidualne projekty'
    };
    const fieldName = $('#fName');
    const fieldPhone = $('#fPhone');
    const fieldEmail = $('#fEmail');
    const fieldService = $('#fService');
    const fieldMessage = $('#fMessage');
    const fieldConsent = $('#fConsent');
    const statusBox = $('#formStatus');
    const GMAIL_TO = 'weldrose.matysiak@gmail.com';
    let lastGmailUrl = '';
    let lastBody = '';
    let copyResetTimer = null;
    const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Wstępny wybór usługi z adresu ?usluga=...
    try {
      const requested = new URLSearchParams(window.location.search).get('usluga');
      if (requested && fieldService && Object.prototype.hasOwnProperty.call(serviceNames, requested)) {
        fieldService.value = requested;
      }
    } catch (err) { /* starsze przeglądarki */ }

    const setFieldError = (field, message) => {
      if (!field) return;
      const wrap = field.closest('.form-field') || field.closest('.checkbox');
      const errorEl = field.id ? document.getElementById(`${field.id}Error`) : null;
      if (wrap) wrap.classList.toggle('has-error', Boolean(message));
      if (errorEl && errorEl.classList.contains('field-error')) errorEl.textContent = message || '';
      if (field.getAttribute('role') !== 'checkbox' && field.type !== 'checkbox') {
        if (message) field.setAttribute('aria-invalid', 'true');
        else field.removeAttribute('aria-invalid');
      }
    };
    const clearFieldError = (field) => setFieldError(field, '');

    [fieldName, fieldPhone, fieldEmail, fieldMessage].forEach((field) => {
      if (field) field.addEventListener('input', () => clearFieldError(field));
    });
    if (fieldConsent) fieldConsent.addEventListener('change', () => { if (fieldConsent.checked) setFieldError(fieldConsent, ''); });

    const validateContactForm = () => {
      const errors = [];
      const name = fieldName ? fieldName.value.trim() : '';
      const phoneRaw = fieldPhone ? fieldPhone.value.trim() : '';
      const email = fieldEmail ? fieldEmail.value.trim() : '';
      const message = fieldMessage ? fieldMessage.value.trim() : '';
      const phoneDigits = phoneRaw.replace(/[\s().-]/g, '');

      if (name.length < 2) {
        setFieldError(fieldName, 'Podaj imię lub nazwę, żebyśmy wiedzieli, jak się zwracać.');
        errors.push(fieldName);
      } else clearFieldError(fieldName);

      let phoneError = '';
      if (phoneRaw && !/^\+?\d{9,15}$/.test(phoneDigits)) {
        phoneError = 'Numer telefonu wygląda na niepełny. Wpisz co najmniej 9 cyfr.';
      }
      let emailError = '';
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        emailError = 'Adres e-mail wygląda na niepoprawny. Sprawdź, czy nie ma literówki.';
      }
      if (!phoneRaw && !email) {
        phoneError = 'Zostaw telefon lub adres e-mail, żebyśmy mogli odpowiedzieć.';
        emailError = 'Zostaw telefon lub adres e-mail, żebyśmy mogli odpowiedzieć.';
      }
      setFieldError(fieldPhone, phoneError);
      setFieldError(fieldEmail, emailError);
      if (phoneError) errors.push(fieldPhone);
      if (emailError && fieldEmail !== errors[errors.length - 1]) errors.push(fieldEmail);

      if (message.length < 10) {
        setFieldError(fieldMessage, 'Opisz krótko, czego dotyczy zapytanie (co najmniej 10 znaków).');
        errors.push(fieldMessage);
      } else clearFieldError(fieldMessage);

      if (fieldConsent && !fieldConsent.checked) {
        setFieldError(fieldConsent, 'Potwierdź, że rozumiesz, jak działa formularz.');
        errors.push(fieldConsent);
      } else if (fieldConsent) {
        setFieldError(fieldConsent, '');
      }

      return { errors, name, phoneRaw, email, message };
    };

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validateContactForm();
      if (result.errors.length) {
        if (statusBox) { statusBox.hidden = true; statusBox.innerHTML = ''; }
        const first = result.errors[0];
        if (first) first.focus({ preventScroll: false });
        return;
      }
      const serviceKey = fieldService ? fieldService.value : '';
      const serviceLabel = serviceNames[serviceKey] || 'Ogólne zapytanie';
      const subject = serviceKey ? `Zapytanie ze strony WeldRose: ${serviceLabel}` : 'Zapytanie ze strony WeldRose';
      const lines = [
        'Dzień dobry,',
        '',
        `nazywam się ${result.name}.`,
        `Usługa: ${serviceLabel}`,
        `Telefon: ${result.phoneRaw || 'nie podano'}`,
        `E-mail: ${result.email || 'nie podano'}`,
        '',
        result.message,
        '',
        'Wiadomość przygotowana w formularzu na stronie WeldRose.'
      ];
      lastBody = lines.join('\r\n');
      lastGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(GMAIL_TO)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastBody)}`;

      let gmailWindow = null;
      try { gmailWindow = window.open(lastGmailUrl, '_blank'); } catch (err) { gmailWindow = null; }
      if (gmailWindow) {
        try { gmailWindow.opener = null; } catch (err) { /* ignoruj */ }
      }

      if (statusBox) {
        statusBox.classList.remove('is-error');
        statusBox.innerHTML =
          '<strong>Gotowe! Otwieramy Gmaila w nowej karcie.</strong>' +
          '<span>Nowa wiadomość do WeldRose powinna otworzyć się w nowej karcie Gmaila. Do wysłania potrzebne jest konto Google: zaloguj się, sprawdź treść i kliknij „Wyślij”. Jeśli karta się nie otworzyła, użyj przycisku „Otwórz w Gmailu” albo skopiuj treść i wyślij ją ręcznie na adres <a href="mailto:weldrose.matysiak@gmail.com">weldrose.matysiak@gmail.com</a>. Strona nie zapisuje danych formularza na serwerze.</span>' +
          `<div class="form-status__actions"><a class="btn btn-necessary btn-sm" id="openGmailBtn" href="${escapeAttr(lastGmailUrl)}" target="_blank" rel="noopener noreferrer">Otwórz w Gmailu</a><button class="btn btn-necessary btn-sm" type="button" id="copyMessageBtn">Skopiuj treść wiadomości</button></div>`;
        statusBox.hidden = false;
        statusBox.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
      }

      const copyBtn = $('#copyMessageBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const done = (ok) => {
            window.clearTimeout(copyResetTimer);
            copyBtn.textContent = ok ? 'Skopiowano treść!' : 'Nie udało się skopiować';
            copyResetTimer = window.setTimeout(() => { copyBtn.textContent = 'Skopiuj treść wiadomości'; }, 2800);
          };
          const fallbackCopy = () => {
            let ok = false;
            try {
              const helper = document.createElement('textarea');
              helper.value = lastBody;
              helper.setAttribute('readonly', '');
              helper.style.position = 'fixed';
              helper.style.opacity = '0';
              document.body.appendChild(helper);
              helper.select();
              ok = document.execCommand('copy');
              document.body.removeChild(helper);
            } catch (err) { ok = false; }
            done(ok);
          };
          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(lastBody).then(() => done(true)).catch(fallbackCopy);
          } else {
            fallbackCopy();
          }
        });
      }
    });
  }

  /* ---------- 12. Polityki: podświetlanie spisu treści ---------- */
  const tocLinks = $$('.policy-toc a');
  if (tocLinks.length) {
    const setActiveToc = (id) => {
      tocLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const tocBlocks = tocLinks.map((link) => {
      const id = (link.getAttribute('href') || '').replace('#', '');
      return id ? document.getElementById(id) : null;
    }).filter(Boolean);

    tocLinks.forEach((link) => link.addEventListener('click', () => {
      const id = (link.getAttribute('href') || '').replace('#', '');
      if (id) setActiveToc(id);
    }));

    if (tocBlocks.length) {
      const initialId = (location.hash || '').slice(1);
      setActiveToc(tocBlocks.some((block) => block.id === initialId) ? initialId : tocBlocks[0].id);
      if ('IntersectionObserver' in window) {
        const tocObserver = new IntersectionObserver((entries) => {
          const visible = entries.filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) setActiveToc(visible[0].target.id);
        }, { rootMargin: '-120px 0px -62% 0px', threshold: 0 });
        tocBlocks.forEach((block) => tocObserver.observe(block));
      }
    }
  }

  /* ---------- 13. FAQ: jedna otwarta odpowiedź naraz ---------- */
  const faqItems = $$('.faq-item');
  if (faqItems.length) {
    faqItems.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        faqItems.forEach((other) => { if (other !== item && other.open) other.open = false; });
      });
    });
  }

  /* ---------- 14. Cookies i pamięć lokalna ---------- */
  const CONSENT_KEY = 'weldrose_cookie_consent';
  const CONSENT_VERSION = 1;
  const CONSENT_MONTHS = 12;
  const cookieBanner = $('#cookieBanner');
  const cookieModal = $('#cookieModal');
  let cookieLastFocus = null;
  let cookieCloseTimer = null;
  let cookieToastTimer = null;

  const readConsent = () => {
    try {
      const raw = window.localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (err) { return null; }
  };
  const isConsentValid = (record) => Boolean(
    record &&
    record.version === CONSENT_VERSION &&
    record.necessary === true &&
    typeof record.analytics === 'boolean' &&
    typeof record.marketing === 'boolean' &&
    typeof record.expires === 'string' &&
    Date.parse(record.expires) > Date.now()
  );
  const saveConsent = (choice) => {
    const now = new Date();
    const expires = new Date(now.getTime());
    expires.setMonth(expires.getMonth() + CONSENT_MONTHS);
    const record = {
      version: CONSENT_VERSION,
      choice: choice === 'all' ? 'all' : 'necessary',
      necessary: true,
      analytics: false,
      marketing: false,
      savedAt: now.toISOString(),
      expires: expires.toISOString()
    };
    try { window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record)); } catch (err) { /* prywatny tryb lub zablokowana pamięć */ }
    return record;
  };
  const showToast = (text) => {
    let toast = $('#cookieToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cookieToast';
      toast.className = 'cookie-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    window.clearTimeout(cookieToastTimer);
    window.requestAnimationFrame(() => toast.classList.add('is-visible'));
    cookieToastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  };
  const hideBanner = () => {
    if (!cookieBanner || cookieBanner.hidden) return;
    cookieBanner.classList.remove('is-visible');
    body.classList.remove('has-cookie-banner');
    window.setTimeout(() => { if (!cookieBanner.classList.contains('is-visible')) cookieBanner.hidden = true; }, 450);
  };
  const showBanner = () => {
    if (!cookieBanner) return;
    cookieBanner.hidden = false;
    body.classList.add('has-cookie-banner');
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => cookieBanner.classList.add('is-visible'));
    });
  };

  const focusableIn = (container) => $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
    .filter((el) => el.offsetParent !== null && !el.hidden);

  const openCookieModal = () => {
    if (!cookieModal || cookieModalOpen) return;
    cookieLastFocus = document.activeElement;
    window.clearTimeout(cookieCloseTimer);
    cookieModal.hidden = false;
    cookieModalOpen = true;
    syncScrollLock();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => cookieModal.classList.add('is-open'));
    });
    const closeBtn = $('.modal-close', cookieModal);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };
  const closeCookieModal = (restoreFocus = true) => {
    if (!cookieModal || !cookieModalOpen) return;
    cookieModalOpen = false;
    cookieModal.classList.remove('is-open');
    syncScrollLock();
    cookieCloseTimer = window.setTimeout(() => { cookieModal.hidden = true; }, 380);
    if (restoreFocus && cookieLastFocus && typeof cookieLastFocus.focus === 'function') {
      cookieLastFocus.focus({ preventScroll: true });
    }
  };

  $$('[data-cookie-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.cookieChoice;
      saveConsent(choice);
      const fromModal = cookieModalOpen;
      hideBanner();
      if (fromModal) closeCookieModal(false);
      showToast(choice === 'all' ? 'Zapisano: wszystkie kategorie (opcjonalne są wyłączone).' : 'Zapisano: tylko niezbędne pliki cookies i pamięć lokalna.');
    });
  });
  $$('[data-cookie-settings]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      openCookieModal();
    });
  });
  if (cookieModal) {
    $$('[data-cookie-close]', cookieModal).forEach((el) => el.addEventListener('click', () => closeCookieModal(true)));
    document.addEventListener('keydown', (event) => {
      if (!cookieModalOpen) return;
      if (event.key === 'Escape') { event.preventDefault(); closeCookieModal(true); return; }
      if (event.key === 'Tab') {
        const dialog = $('.cookie-modal-dialog', cookieModal);
        if (!dialog) return;
        const items = focusableIn(dialog);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          event.preventDefault(); first.focus();
        }
      }
    });
  }

  const existingConsent = readConsent();
  if (isConsentValid(existingConsent)) {
    // Wybór zapisany i nadal ważny: baner pozostaje ukryty.
    if (cookieBanner) cookieBanner.hidden = true;
    body.classList.remove('has-cookie-banner');
  } else {
    window.setTimeout(showBanner, 650);
  }
})();
