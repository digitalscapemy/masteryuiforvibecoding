// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#d7e2d6', '#eef0de', '#c9d9c9')); ci(c, 620, 330, 300, rg(c, 620, 330, 300, '#fffbea', 'rgba(255,250,228,0)')); ci(c, 620, 330, 78, '#fffdf2');
const reed = (key, n, y, h, f, sp, lean, dir) => { const p0 = fr(t * sp); for (let i = -1; i <= n; i++) { const id = ((i % n) + n) % n, x = ((i - dir * 0 + (dir > 0 ? 1 - p0 : p0) * 0) / n) * W + 30 * hs(id, n), l = h * (0.6 + 0.5 * hs(id, h)), s = (26 * wave(t, 1, id / n * 2) + 10 * wave(t, 2, id / n * 3)) * (l / 400) + lean * (hs(id, 3) - 0.5) * 120, q = bz([x, y], [x, y - l * 0.4], [x + s * 0.4, y - l * 0.75], [x + s, y - l], 10); cu(c, q, null, f, h / 62); if (id % 3 === 0) { const e = q[10], d = q[8]; ln(c, ...d, ...e, f, h / 20); } for (const u of [3, 5]) { const a = q[u], m = id % 2 ? 1 : -1; pa(c, `M${a[0]} ${a[1]} Q${a[0] + m * l * 0.1} ${a[1] - l * 0.2} ${a[0] + m * l * 0.26 + s * 0.3} ${a[1] - l * 0.1} Q${a[0] + m * l * 0.1} ${a[1] - l * 0.13} ${a[0]} ${a[1]}`, f); } } };
const mist = (y, a, d) => { for (let i = 0; i < 4; i++) { const q = fr(i / 4 + d * t), x = -600 + q * 3120; tr(c, x, y, 0, 1, 0.2, () => ci(c, 0, 0, 600, rg(c, 0, 0, 600, `rgba(244,246,232,${a})`, 'rgba(244,246,232,0)'))); } };
const hill = []; for (let x = 0; x <= W; x += 16) hill.push([x, 600 - 120 * fb(x * 0.004, 9)]); pl(c, [...hill, [W, 700], [0, 700]], '#c0d2c4'); mist(620, 0.9, 1); reed('a', 46, 700, 260, '#a9c0ae', 1, 0.3, 1); re(c, 0, 690, W, 390, lg(c, 0, 690, 0, 1080, '#c3d5c9', '#8fb0a2', '#5f8a7e')); mist(700, 0.85, -1); reed('b', 30, 770, 360, '#7fa18e', 1, 0.6, 1); mist(790, 0.7, 1);
const X = 1010, step = fr(t * 2), sw = (p) => { const q = fr(t * 2 + p); return q < 0.55 ? {x: mx(52, -52, q / 0.55), y: 0} : {x: mx(-52, 52, sm(0, 1, (q - 0.55) / 0.45)), y: Math.sin(((q - 0.55) / 0.45) * Math.PI) * 74}; }, bob = 7 * wave(t, 4);
for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t * 2), x = X + (i % 2 ? 1 : -1) * 30 - q * 60; op(c, (1 - q) * 0.8, () => { el(c, x, 872, 30 + 190 * q, 5 + 26 * q, 0, null, '#eef6ee', 4); }); }
const cr = (dx, dy, mono) => { const F = (f) => mono ?? f; c.save(); c.translate(X + dx, 870 + dy + bob); for (const [p, k] of [[0.5, 1], [0, 0]]) { const s = sw(p), hx2 = k ? 6 : -8, kx = hx2 + s.x * 0.35 + 22, ky = -150 - s.y * 0.6, fx = hx2 + s.x, fy = -s.y - bob; cu(c, [[hx2, -268], [kx, ky - 20], [kx, ky]], null, F(k ? '#37474a' : '#22323a'), 8); ln(c, kx, ky, fx, fy, F(k ? '#37474a' : '#22323a'), 7); if (s.y > 4) for (const e of [-0.5, 0, 0.5]) ln(c, fx, fy, fx + 18 * Math.cos(1.2 + e), fy + 22, F('#22323a'), 4); } c.beginPath(); c.moveTo(92, -336); c.bezierCurveTo(40, -392, -80, -356, -150, -284); c.bezierCurveTo(-80, -238, 30, -226, 88, -270); c.closePath(); fs(c, F('#fdfcf2')); pa(c, 'M-40 -292 C-90 -290 -150 -270 -196 -196 L-160 -214 L-168 -178 L-130 -214 L-126 -186 L-90 -230 Z', F('#22323a')); pa(c, 'M50 -338 C0 -360 -70 -336 -110 -300 C-60 -276 10 -280 50 -338', F('#e9ece0')); const nod = 12 * Math.sin(TAU * 4 * t + 1), nk = bz([80, -316], [150, -350], [70, -440], [140 + nod, -500], 18); cu(c, nk, null, F('#fdfcf2'), 24); cu(c, nk.slice(5, 17), null, F('#22323a'), 20); const [a, b] = nk[18]; el(c, a + 6, b - 4, 23, 17, 0.1, F('#fdfcf2')); el(c, a + 4, b - 15, 15, 8, 0, F('#cf3f31')); pl(c, [[a + 24, b - 12], [a + 92, b + 4], [a + 24, b + 4]], F('#7d7f5c')); ci(c, a + 14, b - 6, 3.4, '#111'); c.restore(); }; cr(12, 16, 'rgba(40,70,60,.2)'); cr(0, 0);
mist(890, 0.6, 1); reed('c', 17, 1100, 520, '#3f6f62', 1, 1, 1); reed('d', 9, 1130, 660, '#234f47', 1, 1.3, 1);
};

/** Bangau melangkah perlahan di paya gelagah berlapis kabus. */
export const X0904CraneMarshMist: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
