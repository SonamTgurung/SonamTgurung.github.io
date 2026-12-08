// river.js — draws one river down the whole page, from the lake in the banner to the footer.
// It meanders irregularly, widens downstream, and its water streaks run faster in the
// middle than near the banks. It redraws itself whenever the page changes size or tab.
// Colours are in css/style.css (section 10). Nothing to change here when you edit text.

(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- build the SVG once ----
  const svg = el('svg', { class: 'river', 'aria-hidden': 'true' });
  const defs = el('defs');
  const grad = el('linearGradient', { id: 'river-grad', x1: 0, x2: 0, gradientUnits: 'userSpaceOnUse' });
  const clip = el('clipPath', { id: 'river-clip' });
  const clipPath = el('path');
  const blur = el('filter', { id: 'river-blur', x: '-50%', width: '200%' });
  blur.appendChild(el('feGaussianBlur', { stdDeviation: 5 }));
  clip.appendChild(clipPath);
  const fadeGrad = el('linearGradient', { id: 'river-fadegrad', x1: 0, x2: 0, gradientUnits: 'userSpaceOnUse' });
  fadeGrad.innerHTML = '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/>';
  const mask = el('mask', { id: 'river-mask', maskUnits: 'userSpaceOnUse' });
  const maskRect = el('rect', { x: -50, y: 0, fill: 'url(#river-fadegrad)' });
  mask.appendChild(maskRect);
  defs.append(grad, clip, blur, fadeGrad, mask);

  const glow  = el('path', { class: 'river-glow', filter: 'url(#river-blur)' });
  const banks = el('path', { class: 'river-banks' });
  const water = el('path', { class: 'river-water', fill: 'url(#river-grad)' });
  const shine = el('path', { class: 'river-shine' });
  const fade  = el('g', { mask: 'url(#river-mask)' });
  fade.append(glow, banks, water, shine);

  // water streaks: [position across the river (-1 bank .. 0 middle .. 1 bank), dash, gap, seconds per cycle, opacity]
  // middle streaks are quicker and brighter than those near the banks, as in a real river
  const lanes = [[0.05, 5, 41, 1.2, .8], [-0.3, 3, 53, 1.7, .55], [0.38, 4, 47, 1.8, .55], [-0.62, 2, 37, 2.7, .35], [0.66, 2, 43, 2.9, .35], [-0.08, 9, 97, 1.4, .45]];
  const streakGroup = el('g', { 'clip-path': 'url(#river-clip)' });
  const streaks = lanes.map(([, dash, gap, secs, alpha]) => {
    const p = el('path', { class: 'river-streak', 'stroke-dasharray': `${dash} ${gap}`, opacity: alpha });
    if (!reduceMotion) {
      p.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -(dash + gap) }],
                { duration: secs * 1000, iterations: Infinity });
    }
    streakGroup.appendChild(p);
    return p;
  });
  fade.appendChild(streakGroup);
  svg.append(defs, fade);
  document.body.appendChild(svg);

  // ---- draw (and redraw) to fit the page ----
  function draw() {
    const wrap = document.querySelector('.panel:not([hidden]) > .wrap');
    const hero = document.querySelector('.hero');
    if (!wrap) return;
    const lane = parseFloat(getComputedStyle(wrap).paddingLeft) || 76;

    const foot = document.querySelector('.footer');   // the river ends at the bottom of the footer
    const H = foot ? foot.offsetTop + foot.offsetHeight : document.body.offsetHeight;
    const left = wrap.getBoundingClientRect().left + scrollX;
    Object.assign(svg.style, { left: left + 'px', width: lane + 'px', height: H + 'px' });
    svg.setAttribute('viewBox', `0 0 ${lane} ${H}`);

    // the river appears out of the lake in the banner, then runs to the bottom of the page
    const start = hero ? hero.offsetHeight * 0.74 : 0;
    const mid = lane / 2;
    const wMax = lane * 0.26, wMin = 2;
    const swing = Math.max(0, mid - wMax / 2 - 5);

    const pts = [];
    for (let y = start; y <= H + 6; y += 6) {
      const t = (y - start) / (H - start);
      // big slow bends, plus smaller wiggles, so no two bends look the same
      const x = mid + swing * (0.62 * Math.sin(y / 230 + 0.6) + 0.26 * Math.sin(y / 97 + 2.1) + 0.12 * Math.sin(y / 41 + 4));
      pts.push({ x, y, w: wMin + (wMax - wMin) * Math.pow(t, 0.55) });
    }
    pts.forEach((p, i) => {                            // unit normal at each point
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      p.nx = -dy / len; p.ny = dx / len;
    });

    const ribbon = extra => {                          // closed shape between the two banks
      const l = pts.map(p => `${(p.x + p.nx * (p.w / 2 + extra)).toFixed(1)} ${(p.y + p.ny * (p.w / 2 + extra)).toFixed(1)}`);
      const r = pts.map(p => `${(p.x - p.nx * (p.w / 2 + extra)).toFixed(1)} ${(p.y - p.ny * (p.w / 2 + extra)).toFixed(1)}`).reverse();
      return `M${l.join('L')}L${r.join('L')}Z`;
    };
    const line = f => 'M' + pts.map(p => `${(p.x + p.nx * p.w / 2 * f).toFixed(1)} ${p.y.toFixed(1)}`).join('L');

    glow.setAttribute('d', ribbon(9));
    banks.setAttribute('d', ribbon(3.5));
    water.setAttribute('d', ribbon(0));
    clipPath.setAttribute('d', ribbon(0));
    shine.setAttribute('d', ribbon(-0.38 * wMax));
    streaks.forEach((s, i) => s.setAttribute('d', line(lanes[i][0])));

    // water colour: light where it leaves the lake, deeper downstream; fades in at the source
    const o = v => Math.min(1, Math.max(0, v / H)).toFixed(4);
    grad.setAttribute('y1', 0); grad.setAttribute('y2', H);
    grad.innerHTML =
      `<stop offset="${o(start)}" stop-color="#9fdcf2"/>` +
      `<stop offset="${o(start + 160)}" stop-color="#7fcbe8"/>` +
      `<stop offset="${o(start + (H - start) * 0.45)}" stop-color="#3f9fcb"/>` +
      `<stop offset="1" stop-color="#226f98"/>`;
    // fade the whole river in over its first 150 px, so it seems to emerge from the lake
    fadeGrad.setAttribute('y1', start); fadeGrad.setAttribute('y2', start + 150);
    Object.entries({ width: lane + 100, height: H }).forEach(([k, v]) => maskRect.setAttribute(k, v));
  }

  function el(name, attrs = {}) {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  let queued = false;
  const redraw = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  new ResizeObserver(redraw).observe(document.body);
  addEventListener('resize', redraw);
  addEventListener('hashchange', redraw);
  redraw();
})();
