/* Tekfound System — site interactions (vanilla, progressive enhancement). */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel) as NodeListOf<T>) as T[];

/* ---------------- Header: scrolled / hide-on-scroll-down ---------------- */
function initHeader() {
  const html = document.documentElement;
  let lastY = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    html.classList.toggle('header-scrolled', y > 24);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (!html.classList.contains('menu-open')) {
      if (goingDown && y > 420) html.classList.add('header-hidden');
      else if (goingUp || y < 200) html.classList.remove('header-hidden');
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

/* ---------------- Mobile menu ---------------- */
function initMenu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!btn || !menu) return;
  const html = document.documentElement;
  const label = btn.querySelector('.visually-hidden');
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    html.classList.toggle('menu-open', open);
    if (label) label.textContent = open ? 'Close menu' : 'Open menu';
    if (open) menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      set(false);
      btn.focus();
    }
  });
  window.matchMedia('(min-width: 1180px)').addEventListener('change', (e) => e.matches && set(false));
}

/* ---------------- Live "open now" status (IST) ---------------- */
function initOpenStatus() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const day = days.indexOf(get('weekday'));
  const hour = parseInt(get('hour'), 10) + parseInt(get('minute'), 10) / 60;
  const open = day >= 1 && day <= 6 && hour >= 9 && hour < 18;
  let text: string;
  if (open) text = 'Open now · until 6 PM IST';
  else if (day >= 1 && day <= 6 && hour < 9) text = 'Closed · opens today 9 AM IST';
  else if (day === 6 || day === 0) text = 'Closed · opens Monday 9 AM IST';
  else text = 'Closed · opens tomorrow 9 AM IST';
  $$('[data-open-dot]').forEach((el) => el.classList.toggle('is-closed', !open));
  $$('[data-open-label]').forEach((el) => (el.textContent = text));
}

/* ---------------- Split headings into animated words ---------------- */
function splitWords(root: Element, cls: string, inner: boolean, counter = { i: 0 }) {
  Array.from(root.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? '';
      if (!text.trim()) return;
      const frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach((chunk) => {
        if (!chunk) return;
        if (/^\s+$/.test(chunk)) {
          frag.appendChild(document.createTextNode(' '));
          return;
        }
        const w = document.createElement('span');
        w.className = cls;
        w.style.setProperty('--i', String(counter.i++));
        if (inner) {
          const s = document.createElement('span');
          s.textContent = chunk;
          w.appendChild(s);
        } else w.textContent = chunk;
        frag.appendChild(w);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      splitWords(node as Element, cls, inner, counter);
    }
  });
  return counter.i;
}

/* ---------------- Reveal on scroll ---------------- */
function initReveal() {
  $$('[data-split]').forEach((el) => {
    if (el.dataset.splitDone) return;
    // keep accessible text intact for screen readers
    el.setAttribute('aria-label', el.textContent?.replace(/\s+/g, ' ').trim() ?? '');
    splitWords(el, 'w', true);
    $$('.w', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
    el.dataset.splitDone = '1';
  });
  const targets = $$('[data-reveal], [data-split]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  targets.forEach((el) => io.observe(el));
}

/* ---------------- Scroll progress (--p) for scroll-driven scenes ---------------- */
function initScrollScenes() {
  const scenes = $$('[data-scroll-scene]');
  const scrubs = $$('[data-scrub-text]');
  scrubs.forEach((el) => {
    const count = splitWords(el, 'sw', false);
    el.dataset.words = String(count);
    $$('.accent .sw, .gold .sw', el).forEach((w) => w.classList.add('gold'));
  });
  if (!scenes.length && !scrubs.length) return;

  let ticking = false;
  const vh = () => window.innerHeight;
  const update = () => {
    const h = vh();
    scenes.forEach((el) => {
      const r = el.getBoundingClientRect();
      const mode = el.dataset.scrollScene;
      let p: number;
      if (mode === 'through') {
        // 0 when the element enters at the bottom, 1 when it leaves at the top
        p = (h - r.top) / (h + r.height);
      } else if (mode === 'line') {
        // progress of the viewport's centre line through the element (timelines)
        p = (h * 0.55 - r.top) / Math.max(1, r.height);
      } else if (mode === 'center') {
        // 0 when top hits bottom of viewport, 1 when bottom reaches the middle
        p = (h - r.top) / (r.height + h * 0.5);
      } else {
        // sticky scenes: 0 at top of element, 1 when its end reaches the viewport bottom
        p = -r.top / Math.max(1, r.height - h);
      }
      p = Math.min(1, Math.max(0, p));
      el.style.setProperty('--p', p.toFixed(4));
      const steps = Number(el.dataset.steps || 0);
      if (steps) {
        const step = Math.min(steps - 1, Math.floor(p * steps));
        if (el.dataset.step !== String(step)) el.dataset.step = String(step);
      }
    });
    scrubs.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (h * 0.85 - r.top) / (r.height + h * 0.35)));
      const n = Number(el.dataset.words || 0);
      const on = Math.round(p * n);
      $$('.sw', el).forEach((w, i) => w.classList.toggle('on', i < on));
    });
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* ---------------- Pointer tilt (hero board) ---------------- */
function initTilt() {
  if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
  $$('[data-tilt]').forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', x.toFixed(3));
        el.style.setProperty('--my', y.toFixed(3));
      });
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
    });
  });
}

/* ---------------- Odometer counters ---------------- */
function initCounters() {
  const els = $$('[data-odometer]');
  if (!els.length) return;
  els.forEach((el) => {
    const value = el.dataset.odometer ?? el.textContent ?? '';
    el.setAttribute('aria-label', value);
    el.textContent = '';
    [...value].forEach((ch, idx) => {
      if (/\d/.test(ch)) {
        const col = document.createElement('span');
        col.className = 'odo__col';
        col.setAttribute('aria-hidden', 'true');
        const strip = document.createElement('span');
        strip.className = 'odo__strip';
        strip.style.setProperty('--n', ch);
        strip.style.setProperty('--k', String(idx));
        strip.innerHTML = Array.from({ length: 10 }, (_, d) => `<span>${d}</span>`).join('');
        col.appendChild(strip);
        el.appendChild(col);
      } else {
        const s = document.createElement('span');
        s.className = 'odo__sym';
        s.setAttribute('aria-hidden', 'true');
        s.textContent = ch;
        el.appendChild(s);
      }
    });
  });
  if (reduceMotion) {
    els.forEach((el) => el.classList.add('is-on'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-on');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.4 },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------------- Auto-sliding carousel (testimonials) ---------------- */
function initSliders() {
  $$('[data-slider]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-slider-track]');
    const slides = $$('[data-slide]', root);
    const dots = $$('[data-slider-dot]', root);
    const prev = root.querySelector<HTMLButtonElement>('[data-slider-prev]');
    const next = root.querySelector<HTMLButtonElement>('[data-slider-next]');
    const live = root.querySelector<HTMLElement>('[data-slider-live]');
    if (!track || slides.length < 2) return;
    const interval = Number(root.dataset.interval || 6500);
    let i = 0;
    let timer = 0;
    let paused = false;
    const go = (n: number, user = false) => {
      i = (n + slides.length) % slides.length;
      track.style.setProperty('--i', String(i));
      slides.forEach((s, k) => {
        s.classList.toggle('is-active', k === i);
        s.setAttribute('aria-hidden', String(k !== i));
        s.inert = k !== i;
      });
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      root.style.setProperty('--progress-key', String(Date.now()));
      root.classList.remove('is-ticking');
      void root.offsetWidth;
      root.classList.add('is-ticking');
      if (user && live) live.textContent = `Testimonial ${i + 1} of ${slides.length}`;
      schedule();
    };
    const schedule = () => {
      window.clearTimeout(timer);
      if (!paused && !reduceMotion) timer = window.setTimeout(() => go(i + 1), interval);
    };
    root.style.setProperty('--interval', `${interval}ms`);
    prev?.addEventListener('click', () => go(i - 1, true));
    next?.addEventListener('click', () => go(i + 1, true));
    dots.forEach((d, k) => d.addEventListener('click', () => go(k, true)));
    const pause = (v: boolean) => {
      paused = v;
      root.classList.toggle('is-paused', v);
      if (v) window.clearTimeout(timer);
      else schedule();
    };
    root.addEventListener('pointerenter', () => pause(true));
    root.addEventListener('pointerleave', () => pause(false));
    root.addEventListener('focusin', () => pause(true));
    root.addEventListener('focusout', () => pause(false));
    // swipe
    let sx = 0;
    track.addEventListener('pointerdown', (e) => (sx = e.clientX), { passive: true });
    track.addEventListener(
      'pointerup',
      (e) => {
        const dx = e.clientX - sx;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1), true);
      },
      { passive: true },
    );
    // pause when off-screen
    new IntersectionObserver(([e]) => pause(!e.isIntersecting)).observe(root);
    go(0);
  });
}

/* ---------------- Tabs ---------------- */
function initTabs() {
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$<HTMLButtonElement>('[role="tab"]', root);
    const panels = $$('[role="tabpanel"]', root);
    const select = (idx: number, focus = false) => {
      tabs.forEach((t, k) => {
        const on = k === idx;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      panels.forEach((p, k) => (p.hidden = k !== idx));
      root.style.setProperty('--tab', String(idx));
      // re-run reveal for newly shown content
      panels[idx]?.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
      window.dispatchEvent(new Event('scroll'));
    };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => select(k));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') select((k + 1) % tabs.length, true);
        if (e.key === 'ArrowLeft') select((k - 1 + tabs.length) % tabs.length, true);
      });
    });
    const hash = location.hash.replace('#', '');
    const fromHash = tabs.findIndex((t) => t.dataset.hash === hash);
    select(fromHash >= 0 ? fromHash : 0);
  });
}

/* ---------------- Filters (gallery / portfolio / blog) ---------------- */
function initFilters() {
  $$('[data-filter-group]').forEach((group) => {
    const target = document.querySelector(group.dataset.filterGroup!);
    if (!target) return;
    const btns = $$<HTMLButtonElement>('[data-filter]', group);
    const items = $$('[data-cat]', target);
    btns.forEach((b) =>
      b.addEventListener('click', () => {
        const f = b.dataset.filter!;
        btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        items.forEach((it) => {
          const show = f === 'all' || (it.dataset.cat ?? '').split('|').includes(f);
          it.hidden = !show;
          if (show) it.classList.add('is-in');
        });
      }),
    );
  });
}

/* ---------------- Lightbox (images + videos) ---------------- */
function initLightbox() {
  const items = $$<HTMLAnchorElement>('[data-lightbox]');
  if (!items.length) return;
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Media viewer');
  dlg.innerHTML = `
    <div class="lightbox__stage" data-lb-stage></div>
    <p class="lightbox__cap" data-lb-cap></p>
    <button class="lightbox__btn lightbox__close" data-lb-close aria-label="Close viewer">✕</button>
    <button class="lightbox__btn lightbox__prev" data-lb-prev aria-label="Previous">‹</button>
    <button class="lightbox__btn lightbox__next" data-lb-next aria-label="Next">›</button>`;
  document.body.appendChild(dlg);
  const stage = dlg.querySelector<HTMLElement>('[data-lb-stage]')!;
  const cap = dlg.querySelector<HTMLElement>('[data-lb-cap]')!;
  let list: HTMLAnchorElement[] = [];
  let idx = 0;
  const render = () => {
    const a = list[idx];
    const type = a.dataset.lightbox;
    stage.innerHTML = '';
    if (type === 'video') {
      const v = document.createElement('video');
      v.src = a.href;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      if (a.dataset.poster) v.poster = a.dataset.poster;
      stage.appendChild(v);
    } else {
      const img = document.createElement('img');
      img.src = a.href;
      img.alt = a.querySelector('img')?.alt ?? '';
      img.decoding = 'async';
      stage.appendChild(img);
    }
    cap.textContent = a.dataset.caption ?? '';
    dlg.classList.toggle('is-single', list.length < 2);
  };
  const open = (a: HTMLAnchorElement) => {
    const group = a.dataset.group;
    list = items.filter((x) => (group ? x.dataset.group === group : true) && !x.closest('[hidden]'));
    idx = Math.max(0, list.indexOf(a));
    render();
    dlg.showModal();
    document.documentElement.classList.add('lb-open');
  };
  const close = () => {
    stage.innerHTML = '';
    dlg.close();
  };
  dlg.addEventListener('close', () => {
    stage.innerHTML = '';
    document.documentElement.classList.remove('lb-open');
  });
  items.forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      open(a);
    }),
  );
  dlg.querySelector('[data-lb-close]')!.addEventListener('click', close);
  dlg.querySelector('[data-lb-prev]')!.addEventListener('click', () => {
    idx = (idx - 1 + list.length) % list.length;
    render();
  });
  dlg.querySelector('[data-lb-next]')!.addEventListener('click', () => {
    idx = (idx + 1) % list.length;
    render();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) close();
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') (dlg.querySelector('[data-lb-next]') as HTMLButtonElement).click();
    if (e.key === 'ArrowLeft') (dlg.querySelector('[data-lb-prev]') as HTMLButtonElement).click();
  });
}

/* ---------------- Inline videos: play when visible ---------------- */
function initAutoVideos() {
  const vids = $$<HTMLVideoElement>('video[data-autoplay]');
  if (!vids.length || reduceMotion) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
    { threshold: 0.25 },
  );
  vids.forEach((v) => io.observe(v));
}

/* ---------------- Process timeline progress ---------------- */
function initSpotlight() {
  // cursor-follow glow on cards
  if (window.matchMedia('(pointer: coarse)').matches) return;
  $$('[data-spotlight]').forEach((el) =>
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--sx', `${e.clientX - r.left}px`);
      el.style.setProperty('--sy', `${e.clientY - r.top}px`);
    }),
  );
}

function boot() {
  initHeader();
  initMenu();
  initOpenStatus();
  initReveal();
  initScrollScenes();
  initTilt();
  initCounters();
  initSliders();
  initTabs();
  initFilters();
  initLightbox();
  initAutoVideos();
  initSpotlight();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
