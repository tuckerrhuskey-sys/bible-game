// The map itself: an SVG you can pan, pinch, and tap. Coordinates are map kilometres (proj.js).
//
//   const map = new MapView({ modern, onTap })
//   map.el                      put this in the page
//   map.fit(bounds) / map.show(viewName)   bounds = [x0, y0, x1, y1] in km
//   map.setMarks([{ id, xy, label, cls, region, r }])   dots (or region labels) with labels
//   map.overlay(nodes)          extra SVG drawn above the land (routes, highlights); [] clears
//   onTap({ xy, mark })         a tap (not a drag); mark = the nearest dot within reach, if any
import { LAND, LAKES, RIVERS, BORDERS } from '../../data/map/shapes.js';
import { project, WIDTH, HEIGHT } from './proj.js';
import { MODERN } from './modern.js';

const NS = 'http://www.w3.org/2000/svg';
export const svg = (tag, attrs = {}, ...kids) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) el.setAttribute(k, v);
  for (const c of kids.flat()) if (c != null) el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return el;
};

// Named views, as lat/lon boxes: [south, west, north, east].
const LL = {
  world: [24, 10, 43.5, 50],
  core: [27, 24, 39.5, 47],
  italy: [34.5, 10, 43.2, 21],
  aegean: [34.3, 19.5, 42.3, 33.5],
  east: [28.5, 36.5, 40.5, 50],
  egypt: [25.2, 28.5, 32.6, 36.8],
  levant: [29.0, 33.0, 34.6, 38.6],
  land: [29.9, 33.9, 33.7, 36.9],
  galilee: [32.35, 34.9, 33.45, 36.1],
};
const toKm = ([s, w, n, e]) => { const [x0, y0] = project(n, w); const [x1, y1] = project(s, e); return [x0, y0, x1, y1]; };
export const VIEWS = Object.fromEntries(Object.entries(LL).map(([k, v]) => [k, toKm(v)]));
const area = (b) => (b[2] - b[0]) * (b[3] - b[1]);
// The smallest named view that holds a point comfortably.
export function viewFor(xy) {
  let best = 'world';
  for (const [k, b] of Object.entries(VIEWS)) {
    const mx = (b[2] - b[0]) * 0.1, my = (b[3] - b[1]) * 0.1;
    if (xy[0] > b[0] + mx && xy[0] < b[2] - mx && xy[1] > b[1] + my && xy[1] < b[3] - my && area(b) < area(VIEWS[best])) best = k;
  }
  return best;
}
// A box around some points, with padding, at least minKm across.
export function boundsOf(points, { pad = 0.18, minKm = 120 } = {}) {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  let [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = Math.max(x1 - x0, minKm), hgt = Math.max(y1 - y0, minKm * 0.8);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return [cx - (w / 2) * (1 + pad * 2), cy - (hgt / 2) * (1 + pad * 2), cx + (w / 2) * (1 + pad * 2), cy + (hgt / 2) * (1 + pad * 2)];
}

export class MapView {
  constructor({ modern = false, onTap = null, tall = false } = {}) {
    this.onTap = onTap;
    this.marks = [];
    this.modern = modern;
    this.view = { x: 0, y: 0, w: WIDTH };
    this.el = document.createElement('div');
    this.el.className = `mp-wrap ${tall ? 'tall' : ''}`;
    this.svg = svg('svg', { class: 'mp-svg', role: 'img', 'aria-label': 'Map of the Bible lands', preserveAspectRatio: 'xMidYMid slice' });
    this.gBase = svg('g', {},
      svg('rect', { x: -2000, y: -2000, width: WIDTH + 4000, height: HEIGHT + 4000, class: 'mp-sea' }),
      svg('path', { d: LAND, class: 'mp-land' }),
      svg('path', { d: LAKES, class: 'mp-lake' }),
      svg('path', { d: RIVERS, class: 'mp-river' }));
    this.gModern = svg('g', { class: 'mp-modern' }, svg('path', { d: BORDERS, class: 'mp-border' }));
    this.modernLabels = MODERN.map(([name, lat, lon]) => {
      const [x, y] = project(lat, lon);
      const t = svg('text', { x, y, class: 'mp-mlabel' }, name);
      this.gModern.append(t);
      return t;
    });
    this.gOver = svg('g', {});
    this.gMarks = svg('g', {});
    this.svg.append(this.gBase, this.gModern, this.gOver, this.gMarks);
    this.gModern.style.display = modern ? '' : 'none';
    const zoomBtn = (label, f, title) => { const b = document.createElement('button'); b.className = 'mp-zbtn'; b.type = 'button'; b.textContent = label; b.title = title; b.setAttribute('aria-label', title); b.onclick = (e) => { e.stopPropagation(); f(); }; return b; };
    const ctl = document.createElement('div');
    ctl.className = 'mp-zoom';
    ctl.append(zoomBtn('+', () => this.zoomBy(0.6), 'Zoom in'), zoomBtn('−', () => this.zoomBy(1 / 0.6), 'Zoom out'));
    this.el.append(this.svg, ctl);
    this.bindPointers();
    this.ro = new ResizeObserver(() => this.apply());
    this.ro.observe(this.el);
    this.home = [0, 0, WIDTH, HEIGHT];
  }

  destroy() { this.ro.disconnect(); }
  size() { const r = this.el.getBoundingClientRect(); return { pw: r.width || 360, ph: r.height || 300 }; }
  setModern(on) { this.modern = on; this.gModern.style.display = on ? '' : 'none'; this.apply(); }

  // ---------- view ----------
  fit(b, { home = true } = {}) {
    const { pw, ph } = this.size();
    const bw = b[2] - b[0], bh = b[3] - b[1];
    const w = Math.max(bw, (bh * pw) / ph);
    this.view = { x: (b[0] + b[2]) / 2 - w / 2, y: (b[1] + b[3]) / 2 - ((w * ph) / pw) / 2, w };
    if (home) this.home = b;
    this.apply();
  }
  show(name) { this.fit(VIEWS[name] || VIEWS.world); }
  reset() { this.fit(this.home); }
  zoomBy(f, cx, cy) {
    const { pw, ph } = this.size();
    const v = this.view;
    const h = (v.w * ph) / pw;
    if (cx == null) { cx = v.x + v.w / 2; cy = v.y + h / 2; }
    const w = Math.min(WIDTH * 1.2, Math.max(12, v.w * f));
    const k = w / v.w;
    this.view = { x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k, w };
    this.apply();
  }
  clamp() {
    const { pw, ph } = this.size();
    const v = this.view, h = (v.w * ph) / pw;
    const mx = v.w * 0.4, my = h * 0.4;
    v.x = Math.min(Math.max(v.x, -mx), WIDTH - v.w + mx);
    v.y = Math.min(Math.max(v.y, -my), HEIGHT - h + my);
  }
  kmPerPx() { return this.view.w / this.size().pw; }
  toMap(clientX, clientY) {
    const r = this.svg.getBoundingClientRect();
    const k = this.view.w / r.width;
    return [this.view.x + (clientX - r.left) * k, this.view.y + (clientY - r.top) * k];
  }
  apply() {
    this.clamp();
    const { pw, ph } = this.size();
    const v = this.view;
    this.svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${(v.w * ph) / pw}`);
    const k = v.w / pw;
    this.svg.style.setProperty('--k', k);
    this.svg.style.fontSize = `${12.5 * k}px`;
    for (const t of this.modernLabels) t.setAttribute('font-size', 11 * k);
    this.layoutMarks(k);
    this.scaleOverlay(k);
    this.onView?.(k);
  }
  // Overlay dots and labels keep a steady size on screen too.
  scaleOverlay(k) {
    for (const c of this.gOver.querySelectorAll('.mp-pin-dot')) c.setAttribute('r', 7 * k);
    for (const c of this.gOver.querySelectorAll('.mp-ring')) c.setAttribute('r', 15 * k);
    for (const c of this.gOver.querySelectorAll('.mp-stop')) c.setAttribute('r', 4.5 * k);
    for (const t of this.gOver.querySelectorAll('text')) {
      const ax = +t.dataset.x, ay = +t.dataset.y;
      t.setAttribute('font-size', 13 * k);
      t.setAttribute('x', ax + 10 * k);
      t.setAttribute('y', ay + 4.5 * k);
    }
  }

  // ---------- marks ----------
  setMarks(marks) {
    this.gMarks.replaceChildren();
    this.marks = marks.map((m) => {
      const g = svg('g', { class: `mp-mark ${m.cls || ''} ${m.region ? 'region' : ''}`, 'data-id': m.id });
      const [x, y] = m.xy;
      if (!m.region) g.append(svg('circle', { cx: x, cy: y, class: 'mp-dot' }));
      let text = null;
      if (m.label) { text = svg('text', { x, y, class: 'mp-label' }, m.label); g.append(text); }
      this.gMarks.append(g);
      return { ...m, g, text };
    });
    this.apply();
  }
  // Dots keep a steady size on screen; labels that would overlap a more important one are hidden.
  layoutMarks(k) {
    // Every dot is an obstacle, so labels don't sit on top of other places.
    const boxes = this.marks.filter((m) => !m.region).map((m) => { const r = (m.big ? 7 : 5.5) * k; return [m.xy[0] - r, m.xy[1] - r, m.xy[0] + r, m.xy[1] + r, m]; });
    const order = [...this.marks].sort((a, b) => (b.pri || 0) - (a.pri || 0));
    for (const m of order) {
      const [x, y] = m.xy;
      const dot = m.g.firstChild?.tagName === 'circle' ? m.g.firstChild : null;
      if (dot) dot.setAttribute('r', (m.big ? 7 : 5.5) * k);
      if (!m.text) continue;
      const fs = (m.region ? 13 : 12.5) * k;
      const w = m.label.length * fs * 0.56, h = fs * 1.2;
      const lx = m.region ? x - w / 2 : x + 8 * k, ly = m.region ? y - h / 2 : y - h / 2;
      m.text.setAttribute('x', m.region ? x : x + 8 * k);
      m.text.setAttribute('y', y + fs * 0.35);
      m.text.setAttribute('font-size', fs);
      const box = [lx, ly, lx + w, ly + h];
      const hit = !m.always && boxes.some((b) => b[4] !== m && box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
      m.text.style.display = hit ? 'none' : '';
      if (!hit) boxes.push(box);
    }
  }
  overlay(nodes) { this.gOver.replaceChildren(...nodes.flat().filter(Boolean)); this.scaleOverlay(this.kmPerPx()); }
  nearestMark(xy, px = 26) {
    const reach = px * this.kmPerPx();
    let best = null, bd = Infinity;
    for (const m of this.marks) {
      if (m.region || m.noTap) continue;
      const d = Math.hypot(m.xy[0] - xy[0], m.xy[1] - xy[1]);
      if (d < bd) { bd = d; best = m; }
    }
    return bd <= reach ? best : null;
  }

  // ---------- touch, mouse, wheel ----------
  bindPointers() {
    const pts = new Map();
    let start = null, pinch = null, moved = false;
    const s = this.svg;
    s.addEventListener('pointerdown', (e) => {
      s.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { start = { x: e.clientX, y: e.clientY, t: Date.now(), v: { ...this.view } }; moved = false; }
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), v: { ...this.view }, mid: this.toMap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) };
        moved = true;
      }
    });
    s.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size >= 2 && pinch) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
        this.view = { ...pinch.v };
        this.zoomBy(pinch.d / d, pinch.mid[0], pinch.mid[1]);
        // keep the midpoint under the fingers
        const now = this.toMap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
        this.view.x += pinch.mid[0] - now[0];
        this.view.y += pinch.mid[1] - now[1];
        this.apply();
      } else if (start) {
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) > 6) moved = true;
        if (moved) {
          const k = start.v.w / this.svg.getBoundingClientRect().width;
          this.view = { ...start.v, x: start.v.x - dx * k, y: start.v.y - dy * k };
          this.apply();
        }
      }
    });
    const end = (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 1) { const [p] = [...pts.values()]; start = { x: p[0], y: p[1], t: Date.now(), v: { ...this.view } }; return; }
      if (pts.size === 0) {
        if (!moved && start && e.type === 'pointerup' && this.onTap) {
          const xy = this.toMap(e.clientX, e.clientY);
          this.onTap({ xy, mark: this.nearestMark(xy) });
        }
        start = null;
      }
    };
    s.addEventListener('pointerup', end);
    s.addEventListener('pointercancel', end);
    s.addEventListener('wheel', (e) => {
      e.preventDefault();
      const [cx, cy] = this.toMap(e.clientX, e.clientY);
      this.zoomBy(e.deltaY > 0 ? 1.18 : 1 / 1.18, cx, cy);
    }, { passive: false });
    s.addEventListener('dblclick', (e) => { const [cx, cy] = this.toMap(e.clientX, e.clientY); this.zoomBy(0.5, cx, cy); });
  }
}

// ---------- overlay pieces ----------
// A pin where the right answer is, with a label.
export const pin = (xy, label, cls = 'good') => svg('g', { class: `mp-pin ${cls}` },
  svg('circle', { cx: xy[0], cy: xy[1], class: 'mp-pin-dot' }),
  label ? svg('text', { x: xy[0], y: xy[1], 'data-x': xy[0], 'data-y': xy[1], class: 'mp-pin-label' }, label) : null);
// A dashed line, e.g. from your tap to the right spot.
export const dash = (a, b, cls = '') => svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: `mp-dash ${cls}` });
// A route through points.
export const route = (points, cls = '') => svg('polyline', { points: points.map((p) => p.join(',')).join(' '), class: `mp-route ${cls}` });
// A small dot for a stop on a route.
export const stop = (xy) => svg('circle', { cx: xy[0], cy: xy[1], class: 'mp-stop' });
// A soft circle over a region.
export const blob = (xy, r, cls = '') => svg('circle', { cx: xy[0], cy: xy[1], r, class: `mp-blob ${cls}` });
// A pulsing ring to point something out.
export const ring = (xy) => svg('circle', { cx: xy[0], cy: xy[1], class: 'mp-ring' });
