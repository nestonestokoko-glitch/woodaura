import { SIGNATURE_DATA } from './signature-data.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const MARK_LEAD_MS = 320;
const MARK_DRAW_MS = 560;
const UNDERLINE_MS = 460;
const HOLD_MS = 520;
const REVEAL_MS = 780;

function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  if (parent) parent.appendChild(node);
  return node;
}

// Organic hand-writing curve: quick decisive departure, smooth flowing middle, poised settle
function easePen(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? 2 * t * t * (1.25 - 0.5 * t)
    : 1 - Math.pow(-2 * t + 2, 2.2) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}

function buildSignatureSvg(container) {
  const svg = el('svg', {
    class: 'intro-signature-svg',
    viewBox: SIGNATURE_DATA.viewBox,
    fill: 'none',
    role: 'img',
    'aria-label': 'WoodAura',
    preserveAspectRatio: 'xMidYMid meet',
  });

  const defs = el('defs', {}, svg);

  // Delicate ink-nib radial glow matching studio white + #0052ff accent
  const nibGrad = el('radialGradient', { id: 'intro-nib-glow', cx: '50%', cy: '50%', r: '50%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#ffffff', 'stop-opacity': '0.95' }, nibGrad);
  el('stop', { offset: '36%', 'stop-color': '#7ba5ff', 'stop-opacity': '0.42' }, nibGrad);
  el('stop', { offset: '100%', 'stop-color': '#0052ff', 'stop-opacity': '0' }, nibGrad);

  // Soft ink halo blur behind the handwritten strokes for subtle optical depth
  const strokeLayer = el('g', { class: 'intro-strokes' }, svg);
  const strokes = [];

  SIGNATURE_DATA.strokes.forEach((s, index) => {
    const maskId = `wa-mask-${index}`;
    const mask = el('mask', { id: maskId, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 820, height: 210 }, defs);
    const centerPath = el('path', {
      d: s.centerD,
      fill: 'none',
      stroke: '#ffffff',
      'stroke-width': '13',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      opacity: '0',
    }, mask);

    const group = el('g', { mask: `url(#${maskId})` }, strokeLayer);
    el('path', {
      d: s.ribbonD,
      fill: '#ffffff',
      'fill-rule': 'nonzero',
    }, group);

    strokes.push({ ...s, maskPath: centerPath });
  });

  // Architectural brand-blue hairline underline
  const u = SIGNATURE_DATA.underline;
  const underlineLine = el('line', {
    class: 'intro-underline',
    x1: u.x1,
    y1: u.y,
    x2: u.x2,
    y2: u.y,
    stroke: '#0052ff',
    'stroke-width': '2.6',
    'stroke-linecap': 'round',
    opacity: '0',
  }, svg);

  // Live stylus/pen-nib pinpoint gliding along active stroke tip
  const nibGroup = el('g', { class: 'intro-nib', opacity: '0', 'pointer-events': 'none' }, svg);
  el('circle', { cx: 0, cy: 0, r: 12, fill: 'url(#intro-nib-glow)' }, nibGroup);
  el('circle', { cx: 0, cy: 0, r: 2.9, fill: '#ffffff' }, nibGroup);

  container.replaceChildren(svg);
  return { svg, strokes, underlineLine, nibGroup };
}

function shouldSkipInitially() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hash = window.location.hash;
  const isDeepLink = Boolean(hash && hash !== '#home' && hash !== '#');
  return prefersReduced || isDeepLink;
}

export function initIntro() {
  const root = document.documentElement;
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;

  const markBadge = overlay.querySelector('.intro-mark-badge');
  const markRoof = overlay.querySelector('.intro-mark-roof');
  const markW = overlay.querySelector('.intro-mark-w');
  const signatureHost = overlay.querySelector('#intro-signature-host');
  const subtitle = overlay.querySelector('.intro-subtitle');
  const locationLine = overlay.querySelector('.intro-location');
  const progressFill = overlay.querySelector('.intro-progress-fill');
  const skipBtn = overlay.querySelector('#intro-skip');
  const replayBtn = document.getElementById('replay-intro');

  let rafId = 0;
  let revealTimer = 0;
  let active = false;
  let parts = null;

  // Measure and initialize brand mark SVG strokes
  const roofLen = markRoof.getTotalLength();
  const wLen = markW.getTotalLength();
  const markStrokes = [
    { el: markRoof, len: roofLen },
    { el: markW, len: wLen },
  ];

  function resetMark() {
    markBadge.style.transform = 'scale(0.84)';
    markBadge.style.opacity = '0';
    markStrokes.forEach(({ el: node, len }) => {
      node.style.strokeDasharray = `${len + 2} ${len + 12}`;
      node.style.strokeDashoffset = `${len + 2}`;
      node.style.opacity = '0';
    });
  }

  function finishImmediately() {
    cancelAnimationFrame(rafId);
    clearTimeout(revealTimer);
    active = false;
    overlay.classList.remove('is-visible', 'is-revealing');
    overlay.classList.add('is-done');
    overlay.setAttribute('aria-hidden', 'true');
    root.classList.remove('intro-active', 'intro-revealing');
    root.classList.add('intro-done');
  }

  function triggerReveal() {
    if (!active) return;
    cancelAnimationFrame(rafId);
    active = false;
    overlay.classList.add('is-revealing');
    overlay.setAttribute('aria-hidden', 'true');
    root.classList.remove('intro-active');
    root.classList.add('intro-revealing');

    // Focus stays undisturbed unless user clicked Skip while inside overlay
    if (overlay.contains(document.activeElement)) {
      document.activeElement.blur();
    }

    clearTimeout(revealTimer);
    revealTimer = window.setTimeout(() => {
      overlay.classList.remove('is-visible', 'is-revealing');
      overlay.classList.add('is-done');
      root.classList.remove('intro-revealing');
      root.classList.add('intro-done');
    }, REVEAL_MS);
  }

  function buildTimeline(strokes) {
    let cursor = MARK_LEAD_MS;
    const schedule = strokes.map((s) => {
      const start = cursor;
      const end = start + s.dur;
      cursor = end + s.pause;
      const exactLen = s.maskPath.getTotalLength();
      s.exactLen = exactLen;
      s.maskPath.setAttribute('stroke-dasharray', `${exactLen + 3} ${exactLen + 18}`);
      s.maskPath.setAttribute('stroke-dashoffset', `${exactLen + 3}`);
      s.maskPath.setAttribute('opacity', '0');
      return { ...s, start, end };
    });

    const writingEnd = cursor;
    const underlineStart = writingEnd - 220;
    const underlineEnd = underlineStart + UNDERLINE_MS;
    const subtitleStart = underlineStart + 80;
    const totalTimeline = Math.max(writingEnd, underlineEnd) + HOLD_MS;
    return { schedule, underlineStart, underlineEnd, subtitleStart, totalTimeline };
  }

  function playIntro() {
    cancelAnimationFrame(rafId);
    clearTimeout(revealTimer);

    // Build SVG fresh for clean replay states
    parts = buildSignatureSvg(signatureHost);
    const { strokes, underlineLine, nibGroup } = parts;
    const underlineLen = Math.hypot(
      SIGNATURE_DATA.underline.x2 - SIGNATURE_DATA.underline.x1,
      0,
    );

    underlineLine.setAttribute('stroke-dasharray', `${underlineLen + 2} ${underlineLen + 12}`);
    underlineLine.setAttribute('stroke-dashoffset', `${underlineLen + 2}`);
    underlineLine.setAttribute('opacity', '0');
    nibGroup.setAttribute('opacity', '0');

    resetMark();
    subtitle.classList.remove('is-in');
    locationLine.classList.remove('is-in');
    progressFill.style.transform = 'scaleX(0)';

    overlay.classList.remove('is-done', 'is-revealing');
    overlay.classList.add('is-visible');
    overlay.setAttribute('aria-hidden', 'false');
    root.classList.remove('intro-done', 'intro-revealing');
    root.classList.add('intro-active');

    const { schedule, underlineStart, underlineEnd, subtitleStart, totalTimeline } = buildTimeline(strokes);
    const startTime = performance.now();
    active = true;
    let subtitleShown = false;

    function tick(now) {
      if (!active) return;
      const elapsed = now - startTime;

      // 1. Mark badge scale-in & architectural line sketch
      const badgeP = easeOutCubic(elapsed / 260);
      markBadge.style.opacity = badgeP.toFixed(3);
      markBadge.style.transform = `scale(${(0.84 + 0.16 * badgeP).toFixed(4)})`;

      const roofP = easeOutCubic((elapsed - 60) / (MARK_DRAW_MS * 0.52));
      if (roofP > 0.001) {
        markRoof.style.opacity = '1';
        markRoof.style.strokeDashoffset = `${(roofLen + 2) * (1 - roofP)}`;
      }
      const wP = easeOutCubic((elapsed - 200) / (MARK_DRAW_MS * 0.62));
      if (wP > 0.001) {
        markW.style.opacity = '1';
        markW.style.strokeDashoffset = `${(wLen + 2) * (1 - wP)}`;
      }

      // 2. Calligraphic handwriting strokes + live nib tracking
      let activeNib = null;
      for (let i = 0; i < schedule.length; i += 1) {
        const s = schedule[i];
        if (elapsed < s.start) {
          continue;
        }
        const raw = Math.min(1, (elapsed - s.start) / s.dur);
        const p = easePen(raw);
        if (raw > 0) {
          s.maskPath.setAttribute('opacity', '1');
          s.maskPath.setAttribute('stroke-dashoffset', `${(s.exactLen + 3) * (1 - p)}`);
        }
        if (raw > 0 && raw < 1) {
          const pt = s.maskPath.getPointAtLength(Math.min(s.exactLen, p * s.exactLen));
          // Gently soften nib right at stroke entry and exit
          const alpha = Math.min(1, raw * 8, (1 - raw) * 7 + 0.25);
          activeNib = { x: pt.x, y: pt.y, alpha };
        }
      }

      if (activeNib) {
        nibGroup.setAttribute('transform', `translate(${activeNib.x.toFixed(1)} ${activeNib.y.toFixed(1)})`);
        nibGroup.setAttribute('opacity', activeNib.alpha.toFixed(3));
      } else {
        nibGroup.setAttribute('opacity', '0');
      }

      // 3. Brand-blue architectural underline sweep
      if (elapsed >= underlineStart) {
        const up = easeOutCubic((elapsed - underlineStart) / (underlineEnd - underlineStart));
        underlineLine.setAttribute('opacity', '1');
        underlineLine.setAttribute('stroke-dashoffset', `${(underlineLen + 2) * (1 - up)}`);
      }

      // 4. INTERIOS & PUNPUN · PATNA tracked reveal
      if (!subtitleShown && elapsed >= subtitleStart) {
        subtitleShown = true;
        subtitle.classList.add('is-in');
        locationLine.classList.add('is-in');
      }

      // 5. Minimal progress track
      const overall = Math.min(1, elapsed / totalTimeline);
      progressFill.style.transform = `scaleX(${overall.toFixed(4)})`;

      if (elapsed >= totalTimeline) {
        triggerReveal();
        return;
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  skipBtn.addEventListener('click', () => triggerReveal());

  document.addEventListener('keydown', (event) => {
    if (active && event.key === 'Escape') {
      triggerReveal();
    }
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      try {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } catch {
        window.scrollTo(0, 0);
      }
      playIntro();
    });
  }

  if (shouldSkipInitially()) {
    finishImmediately();
  } else {
    playIntro();
  }
}
