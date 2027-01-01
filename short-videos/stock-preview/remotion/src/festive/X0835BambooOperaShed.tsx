// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };

const K = cam(-0.5, 0.2, 46, 2500, 960, 600);
const PO = (() => { const o = [], a = (p, q, l) => o.push({p, q, l}); const X = [-7, -4.6, -2.3, 0, 2.3, 4.6, 7], Z = [-3.5, -1.2, 1.2, 3.5]; for (const x of X) for (const z of Z) a([x, -4.4, z], [x, 2.2 + (1 - Math.abs(x) / 9) * 2.3, z], 0); for (const y of [-2.2, -0.2, 2.2]) { for (const z of Z) a([-7.4, y, z], [7.4, y, z], 1); for (const x of X) a([x, y, -3.9], [x, y, 3.9], 1); } for (let i = 0; i < 6; i++) { a([X[i], -4.4, -3.5], [X[i + 1], -2.2, -3.5], 2); a([X[i + 1], -2.2, 3.5], [X[i], -4.4, 3.5], 2); } for (const z of Z) { a([-7.9, 2, z], [0, 5, z], 3); a([7.9, 2, z], [0, 5, z], 3); } for (const k of [0.02, 0.33, 0.66, 1]) for (const s of [-1, 1]) a([s * 7.9 * (1 - k), 2 + 3 * k, -4.2], [s * 7.9 * (1 - k), 2 + 3 * k, 4.2], 4); return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#d8ecf2', '#f5f3e2', '#e5dcb9')); const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 690 - 150 * fb(x * 0.0035, 6)]); pl(g, [...p, [W, 800], [0, 800]], '#bcd6d6'); for (let i = 0; i < 24; i++) re(g, i * 82, 730 - 130 * hs(i, 4), 60, 200, `rgba(150,180,190,${0.3 + 0.2 * hs(i, 2)})`); pl(g, [[0, 800], [W, 770], [W, 1080], [0, 1080]], '#d9cc9c'); g.save(); g.translate(970, 905); g.scale(1, 0.22); ci(g, 0, 0, 620, rg(g, 0, 0, 620, 'rgba(80,70,30,.5)', 'rgba(80,70,30,0)')); g.restore(); spk(g, 6000, 3, '#6a6030', 0.14, 2); });
t = fr(t + 0.5); const n = PO.length, B = t < 0.5 ? 0 : 1, items = PO.map((o, i) => { const a = 0.02 + (i / n) * 0.3, e = 0.66 + (1 - i / n) * 0.24, k = sm(a, a + 0.05, t) * (1 - sm(e, e + 0.05, t)); const p = K(o.p), q = K(o.q); return {p, q, k, z: (p[2] + q[2]) / 2, i, l: o.l}; }).filter((o) => o.k > 0.01).sort((a, b) => b.z - a.z);
const deck = hd(t, 0.3, 0.38, 0.6, 0.68), sheet = (a, f) => { if (deck < 0.01) return; op(c, deck, () => pl(c, a.map((v) => K(v)), f, 'rgba(70,50,20,.5)', 3)); };
const drop = (1 - deck) * 2.4; sheet([[-7, -2.1, -3.5], [7, -2.1, -3.5], [7, -2.1, 3.5], [-7, -2.1, 3.5]], '#c98f4f'); sheet([[-4.6, -2.1, -3.4], [4.6, -2.1, -3.4], [4.6, 2.1, -3.4], [-4.6, 2.1, -3.4]], '#b73a2b');
for (const {p, q, k, z, i, l} of items) { const w = [13, 10, 8, 10, 8][l] * 46 / z * (0.92 + 0.1), dy = (1 - k) * -260, d = cl((z - 38) / 16), f = mc('#dfb04e', '#a5b88e', d); op(c, k, () => { const a = [p[0], p[1] + dy], b = [q[0], q[1] + dy]; ln(c, ...a, ...b, 'rgba(95,70,20,.9)', w + 4); ln(c, ...a, ...b, f, w); ln(c, a[0] - 1.5, a[1] - 2, b[0] - 1.5, b[1] - 2, 'rgba(255,245,200,.6)', w * 0.28); const m = Math.max(3, Math.floor(Math.hypot(a[0] - b[0], a[1] - b[1]) / 52)); for (let e = 1; e < m; e++) { const u = e / m; ci(c, mx(a[0], b[0], u), mx(a[1], b[1], u), w * 0.62, 'rgba(120,88,30,.75)'); } }); }
for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { const a = r / 3, b = (r + 0.94) / 3; sheet([[s * 8 * (1 - a), 2.15 + 3 * a + drop, -4.1], [s * 8 * (1 - b), 2.15 + 3 * b + drop, -4.1], [s * 8 * (1 - b), 2.15 + 3 * b + drop, 4.1], [s * 8 * (1 - a), 2.15 + 3 * a + drop, 4.1]], s > 0 ? `rgba(70,130,165,${0.86})` : 'rgba(120,175,200,.86)'); }
for (let i = 0; i < 7; i++) { const p = K([-6.9 + i * 2.3, 2.1, 4.1]); op(c, deck, () => { const s = 9 * wave(t, 4, i * 0.14); pl(c, [[p[0] - 32, p[1]], [p[0] + 32, p[1]], [p[0] + s, p[1] + 56]], i % 2 ? '#d8432f' : '#f2b83e'); }); }
};

/** Rangka teater buluh terbina batang demi batang kemudian dibuka semula. */
export const X0835BambooOperaShed: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
