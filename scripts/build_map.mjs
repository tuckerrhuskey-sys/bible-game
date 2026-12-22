// Builds data/map/shapes.js (the map's coastlines, lakes, rivers, and modern borders) from
// Natural Earth 1:10m data (public domain, naturalearthdata.com). Run:
//   node scripts/build_map.mjs <folder with ne_10m_land, ne_10m_lakes,
//     ne_10m_rivers_lake_centerlines, ne_10m_admin_0_boundary_lines_land .geojson>
// The files come from github.com/nvkelso/natural-earth-vector/tree/master/geojson.
// Coordinates are projected with the same formula as js/map/proj.js and kept to 0.1 km.
import fs from 'node:fs';
import path from 'node:path';
import { project, CLIP as BOX } from '../js/map/proj.js';

const dir = process.argv[2];
if (!dir) { console.error('usage: node scripts/build_map.mjs <natural earth geojson folder>'); process.exit(1); }
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, `${f}.geojson`), 'utf8'));

// Finer detail around the Holy Land and the Nile delta, coarser further out.
const fine = ([lon, lat]) => lon > 33.6 && lon < 37 && lat > 29 && lat < 34.6;
const tol = (p) => (fine(p) ? 0.25 : 1.4);

function clipRing(ring) {
  // Sutherland–Hodgman against the lon/lat box, with a small margin.
  const m = 0.3;
  const edges = [
    [(p) => p[0] >= BOX.west - m, (a, b) => { const x = BOX.west - m; return [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]; }],
    [(p) => p[0] <= BOX.east + m, (a, b) => { const x = BOX.east + m; return [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]; }],
    [(p) => p[1] >= BOX.south - m, (a, b) => { const y = BOX.south - m; return [a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y]; }],
    [(p) => p[1] <= BOX.north + m, (a, b) => { const y = BOX.north + m; return [a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y]; }],
  ];
  let pts = ring;
  for (const [inside, cut] of edges) {
    if (!pts.length) break;
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const ia = inside(a), ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) out.push(cut(a, b));
    }
    pts = out;
  }
  return pts;
}
function clipLine(line) {
  const m = 0.3, runs = [];
  let cur = [];
  for (const p of line) {
    if (p[0] >= BOX.west - m && p[0] <= BOX.east + m && p[1] >= BOX.south - m && p[1] <= BOX.north + m) cur.push(p);
    else { if (cur.length > 1) runs.push(cur); cur = []; }
  }
  if (cur.length > 1) runs.push(cur);
  return runs;
}
// Douglas–Peucker on projected points; t = tolerance in km, by location.
function simplify(pts, closed) {
  if (pts.length < 3) return pts;
  const P = pts.map((p) => ({ xy: project(p[1], p[0]), t: tol(p) }));
  const keep = new Uint8Array(P.length);
  keep[0] = keep[P.length - 1] = 1;
  const stack = [[0, P.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop();
    const [ax, ay] = P[s].xy, [bx, by] = P[e].xy;
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1e-9;
    let best = -1, bi = -1;
    for (let i = s + 1; i < e; i++) {
      const [px, py] = P[i].xy;
      const d = L < 1e-6 ? Math.hypot(px - ax, py - ay) : Math.abs(dy * px - dx * py + bx * ay - by * ax) / L;
      const over = d - Math.min(P[i].t, P[s].t, P[e].t);
      if (over > best) { best = over; bi = i; }
    }
    if (best > 0) { keep[bi] = 1; stack.push([s, bi], [bi, e]); }
  }
  const out = P.filter((_, i) => keep[i]).map((p) => p.xy);
  return closed && out.length < 3 ? [] : out;
}
const area = (xy) => { let a = 0; for (let i = 0; i < xy.length; i++) { const [x1, y1] = xy[i], [x2, y2] = xy[(i + 1) % xy.length]; a += x1 * y2 - x2 * y1; } return Math.abs(a / 2); };
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const d = (xy, closed) => {
  let s = `M${f1(xy[0][0])} ${f1(xy[0][1])}`;
  let px = Math.round(xy[0][0] * 10), py = Math.round(xy[0][1] * 10);
  for (let i = 1; i < xy.length; i++) {
    const x = Math.round(xy[i][0] * 10), y = Math.round(xy[i][1] * 10);
    if (x === px && y === py) continue;
    s += `l${(x - px) / 10} ${(y - py) / 10}`;
    px = x; py = y;
  }
  return closed ? `${s}z` : s;
};

function polygons(geo, { minArea = 3, keep = () => true } = {}) {
  const parts = [];
  for (const ft of geo.features) {
    if (!keep(ft.properties)) continue;
    const polys = ft.geometry.type === 'Polygon' ? [ft.geometry.coordinates] : ft.geometry.type === 'MultiPolygon' ? ft.geometry.coordinates : [];
    for (const poly of polys) {
      for (const ring of poly) {
        const c = clipRing(ring.slice(0, -1));
        if (c.length < 3) continue;
        const xy = simplify([...c, c[0]], true).slice(0, -1);
        if (xy.length < 3) continue;
        const big = fine(c[0]) ? 0.3 : minArea;
        if (area(xy) < big) continue;
        parts.push(d(xy, true));
      }
    }
  }
  return parts.join('');
}
function lines(geo, keep) {
  const out = [];
  for (const ft of geo.features) {
    if (!keep(ft.properties)) continue;
    const ls = ft.geometry.type === 'LineString' ? [ft.geometry.coordinates] : ft.geometry.type === 'MultiLineString' ? ft.geometry.coordinates : [];
    for (const l of ls) for (const run of clipLine(l)) { const xy = simplify(run, false); if (xy.length > 1) out.push(d(xy, false)); }
  }
  return out.join('');
}

const LAKES = new Set(['Sea of Galilee', 'Dead Sea', 'Lake Van', 'Lake Urmia', 'Great Bitter Lake', 'Lake Tuz']);
const RIVERS = /^(Nile|Rosetta Branch|Damietta Branch|Jordan|Tigris|Dicle|Euphrates|Firat|Al Furat|Shatt al Arab|Tevere|Karkheh|Murat)$/;

const land = polygons(read('ne_10m_land'));
const lakes = polygons(read('ne_10m_lakes'), { minArea: 0, keep: (p) => LAKES.has(p.name) });
const rivers = lines(read('ne_10m_rivers_lake_centerlines'), (p) => RIVERS.test(p.name || ''));
const borders = lines(read('ne_10m_admin_0_boundary_lines_land'), () => true);

const out = `// GENERATED by scripts/build_map.mjs from Natural Earth (public domain). Don't edit by hand.
// SVG path data in map kilometres (see js/map/proj.js). Today's coastlines and rivers.
export const LAND = ${JSON.stringify(land)};
export const LAKES = ${JSON.stringify(lakes)};
export const RIVERS = ${JSON.stringify(rivers)};
export const BORDERS = ${JSON.stringify(borders)};
`;
fs.writeFileSync(new URL('../data/map/shapes.js', import.meta.url), out);
console.log(`shapes.js: ${(out.length / 1024).toFixed(0)} KB (land ${(land.length / 1024).toFixed(0)}, lakes ${(lakes.length / 1024).toFixed(0)}, rivers ${(rivers.length / 1024).toFixed(0)}, borders ${(borders.length / 1024).toFixed(0)})`);
