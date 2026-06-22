// Procedural organic flow-field pattern generator -> seamless tileable SVG.
// Thick rounded strands that meander along a smooth noise field, like the
// reference "marble / squiggle" art. Tiles seamlessly by wrapping coordinates
// (the field is periodic, and strands wrap modulo the tile size).

const W = 760, H = 760;          // tile size (bigger canvas -> larger lines)
const STROKE = 34;               // line thickness (thicker, bolder strands)
const STEP = 11;                 // integration step (bigger -> smoother flow)
const STEPS = 200;               // length of each strand (longer, flowing)
const SEEDS = 26;                // fewer strands -> more open / airy
const RNG_SEED = 11;

// --- tiny seeded RNG (mulberry32) ---
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(RNG_SEED);

// --- periodic value-noise so the field tiles ---
// grid of random gradients on a torus; bilinear-smooth interpolation.
const GRID = 2; // very few cells -> largest, smoothest, most sweeping curves
const grad = [];
for (let i = 0; i < GRID * GRID; i++) {
  const a = rand() * Math.PI * 2;
  grad.push([Math.cos(a), Math.sin(a)]);
}
function smooth(t) { return t * t * (3 - 2 * t); }
function angleAt(x, y) {
  // map x,y in [0,W)/[0,H) to grid space, wrapping
  const gx = (x / W) * GRID, gy = (y / H) * GRID;
  const x0 = Math.floor(gx), y0 = Math.floor(gy);
  const fx = gx - x0, fy = gy - y0;
  const g = (ix, iy) => grad[((iy % GRID + GRID) % GRID) * GRID + ((ix % GRID + GRID) % GRID)];
  const dot = (gg, dx, dy) => gg[0] * dx + gg[1] * dy;
  const n00 = dot(g(x0, y0), fx, fy);
  const n10 = dot(g(x0 + 1, y0), fx - 1, fy);
  const n01 = dot(g(x0, y0 + 1), fx, fy - 1);
  const n11 = dot(g(x0 + 1, y0 + 1), fx - 1, fy - 1);
  const u = smooth(fx), v = smooth(fy);
  const nx = n00 * (1 - u) + n10 * u;
  const ny = n01 * (1 - u) + n11 * u;
  const n = ny * v + nx * (1 - v);          // ~[-1,1]
  return n * Math.PI * 0.9;                  // very gentle turns -> smoothest flowing lines
}

function wrap(v, m) { return ((v % m) + m) % m; }

// trace one strand; split into segments when it wraps the edge so paths
// don't draw a long line across the tile.
function strand(sx, sy) {
  const segs = [];
  let cur = [];
  let x = sx, y = sy;
  let px = x, py = y;
  for (let i = 0; i < STEPS; i++) {
    const a = angleAt(x, y);
    const nx = x + Math.cos(a) * STEP;
    const ny = y + Math.sin(a) * STEP;
    const wx = wrap(nx, W), wy = wrap(ny, H);
    // detect a wrap jump
    if (Math.abs(wx - wrap(px, W)) > W / 2 || Math.abs(wy - wrap(py, H)) > H / 2) {
      if (cur.length > 1) segs.push(cur);
      cur = [];
    }
    cur.push([wx, wy]);
    px = nx; py = ny;
    x = nx; y = ny;
  }
  if (cur.length > 1) segs.push(cur);
  return segs;
}

function toPath(pts) {
  // smooth catmull-rom-ish via quadratic midpoints
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  return d;
}

const paths = [];
for (let i = 0; i < SEEDS; i++) {
  const segs = strand(rand() * W, rand() * H);
  for (const s of segs) if (s.length > 2) paths.push(toPath(s));
}

const COLOR = process.argv[2] || "#ece5d8";
const body = paths.map(d => `<path d='${d}'/>`).join("");
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}'><g fill='none' stroke='${COLOR}' stroke-width='${STROKE}' stroke-linecap='round' stroke-linejoin='round'>${body}</g></svg>`;
process.stdout.write(svg);
