(() => {
  const one = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // Keep directory links usable both on a web host and in the unzipped folder.
  if (location.protocol === 'file:') {
    all('a[href]').forEach((a) => {
      const url = new URL(a.href);
      if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
        url.pathname += 'index.html';
        a.href = url.href;
      }
    });
  }

  const nav = one('.nav');
  const toggle = one('.toggle');
  const links = one('#links');
  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.inert = !open;
  }
  toggle.addEventListener('click', () => setOpen(links.inert));
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) || e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !links.inert) {
      setOpen(false);
      toggle.focus();
    }
  });
  nav.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
  });

  all('[data-roll]').forEach((label) => {
    const title = label.textContent;
    label.parentElement.setAttribute('aria-label', title);
    label.setAttribute('aria-hidden', 'true');
    label.replaceChildren(
      ...[...title].map((char, i) => {
        const span = document.createElement('span');
        span.style.setProperty('--n', i);
        span.textContent = char === ' ' ? '\u00a0' : char;
        return span;
      }),
    );
  });

  const form = one('form');
  form?.querySelectorAll('input,textarea').forEach((field) => {
    field.addEventListener('input', () => {
      field.setCustomValidity(field.value && !field.value.trim() ? 'Please enter a value.' : '');
      one('.mail-status').hidden = true;
    });
  });
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const info = new FormData(form);
    const name = info
      .get('name')
      .trim()
      .replace(/[\r\n]+/g, ' ');
    const message = info.get('message').trim();
    const body = message + '\n\n' + name + '\n' + info.get('email');
    one('.mail-status').hidden = false;
    // Keep the form and the fallback address in view if there is no mail handler.
    const draft = document.createElement('iframe');
    draft.hidden = true;
    draft.title = 'Open email application';
    draft.src =
      form.action +
      '?subject=' +
      encodeURIComponent('Portfolio inquiry from ' + name) +
      '&body=' +
      encodeURIComponent(body);
    document.body.append(draft);
    setTimeout(() => draft.remove(), 30000);
  });

  if ('IntersectionObserver' in window && !reduced.matches) {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target;
          node.classList.add('visible');
          node.classList.remove('waiting');
          watcher.unobserve(node);
        }
      },
      { rootMargin: '0px 0px 28px' },
    );
    for (const el of all('[data-reveal]')) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add('waiting');
      watcher.observe(el);
      el.addEventListener('focusin', () => el.classList.remove('waiting'));
    }
  }

  const portrait = one('.portrait');
  const landing = one('.portrait-landing');
  const hero = one('.hero');
  const statement = one('.statement');
  const quick = one('.quick');
  const text = one('.statement p');
  let words = [];
  if (text) {
    const line = document.createElement('span');
    const original = text.textContent;
    words = original.split(' ').map((word) => {
      const el = document.createElement('span');
      el.textContent = word;
      line.append(el, ' ');
      return el;
    });
    text.setAttribute('aria-label', original);
    line.setAttribute('aria-hidden', 'true');
    line.style.background = 'none';
    text.replaceChildren(line);
  }

  let sizes;
  function measure() {
    // The landing slot moves with the biography at each responsive breakpoint.
    // Measure the original layout, independent of the current animated transform.
    const target = landing?.getBoundingClientRect();
    const parent = portrait?.offsetParent.getBoundingClientRect();
    sizes = {
      height: hero?.offsetHeight,
      path: portrait && {
        x: target.left + target.width / 2 - (parent.left + parent.width / 2),
        y: target.top - parent.top - portrait.offsetTop,
        ratio: target.width / portrait.offsetWidth,
      },
      start: statement?.offsetTop,
      end: one('footer').offsetTop,
      blocks: all(
        '.bio-right,.section-top .action,.contact-panel,.meta,.aside,.detail-links,.notes-grid,.background-grid,.skills,.work-grid,.detail>.cover,.footer-row',
      ).map((node) => {
        const r = node.getBoundingClientRect();
        return { top: r.top + scrollY, bottom: r.bottom + scrollY, right: r.right };
      }),
    };
    update();
  }
  function update() {
    const y = window.scrollY,
      height = window.innerHeight;
    if (portrait) {
      if (!reduced.matches) {
        const t = clamp(y / sizes.height);
        const progress = t * t * (3 - 2 * t);
        const path = sizes.path;
        const scale = 1 + (path.ratio - 1) * progress;
        portrait.style.transform = `translate3d(${path.x * progress}px, ${path.y * t}px, 0) scale(${scale})`;
        hero.style.setProperty('--caption', 1 - clamp(t * 12));
        // Complete the turn even if someone stops scrolling halfway through.
        if (t > 0.42) portrait.classList.add('turned');
        if (t < 0.32) portrait.classList.remove('turned');
      } else {
        portrait.style.transform = '';
        portrait.classList.remove('turned');
        portrait.style.removeProperty('--yaw');
        portrait.style.removeProperty('--pitch');
        hero.style.removeProperty('--caption');
      }
      if (!reduced.matches && y > sizes.start - height && y < sizes.start + height * 1.6) {
        const t = clamp((y - sizes.start + height * 0.35) / (height * 0.87));
        words.forEach((w, i) =>
          w.style.setProperty('--stop', clamp((t * (words.length + 2) - i) / 2) * 130 - 4 + '%'),
        );
      }
    }
    const covered = sizes.blocks.some(
      (b) => b.right > innerWidth - 182 && b.top < y + height - 66 && b.bottom > y + height - 145,
    );
    quick.classList.toggle('clear', covered || y + height > sizes.end + 100);
    pending = false;
  }
  let pending = false;
  if (portrait) {
    const resetTilt = () => {
      portrait.style.removeProperty('--yaw');
      portrait.style.removeProperty('--pitch');
    };
    document.addEventListener(
      'pointermove',
      (event) => {
        if (reduced.matches || event.pointerType !== 'mouse' || !sizes || scrollY > sizes.start) return;
        const r = portrait.getBoundingClientRect();
        const dx = (event.clientX - r.left) / r.width - 0.5;
        const dy = (event.clientY - r.top) / r.height - 0.5;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 0.95) return resetTilt();
        portrait.style.setProperty('--yaw', dx * 13 + 'deg');
        portrait.style.setProperty('--pitch', dy * -10 + 'deg');
      },
      { passive: true },
    );
    document.documentElement.addEventListener('pointerleave', resetTilt);
  }
  addEventListener(
    'scroll',
    () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  addEventListener('resize', measure);
  addEventListener('pageshow', measure);
  reduced.addEventListener('change', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  document.fonts.ready.then(measure);
  measure();
})();
