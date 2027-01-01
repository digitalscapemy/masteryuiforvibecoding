// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#9fa3d4', '#e6a9bc', '#ffcfae', '#ffe9d2')); const g1 = 0.5 + 0.5 * wave(t, 1); ci(c, 1350, 520, 620, rg(c, 1350, 520, 620, `rgba(255,236,196,${0.65 + 0.3 * g1})`, 'rgba(255,220,190,0)')); ci(c, 1350, 520, 74, '#fff8e4');
const mist = (y, r, n, a, sp) => { for (let i = 0; i < n; i++) { const q = fr(i / n + hs(i, y) * 0.1 + sp * t); tr(c, -700 + q * 3320, y + 60 * (hs(i, 3) - 0.5), 0, 1, 0.24, () => ci(c, 0, 0, r, rg(c, 0, 0, r, `rgba(255,250,246,${a})`, 'rgba(255,246,240,0)'))); } };
st(c, 'far', (g) => { for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 16) p.push([x, 660 + j * 40 - 200 * fb(x * 0.0028 + j * 5, j)]); pl(g, [...p, [W, 900], [0, 900]], lg(g, 0, 480, 0, 880, ['rgba(190,170,200,.5)', 'rgba(205,170,190,.5)', 'rgba(220,185,190,.6)'][j], 'rgba(255,240,232,0)')); } });
mist(700, 640, 5, 0.75, 1);
const row = (s, base, sp, off, tint, al2) => { const d = 420 * s; for (let i = -1; i < W / d + 2; i++) { const x = (i - fr(t * sp + off)) * d + d * 0.5, M = (v) => mc(sh('#eaded8', v), '#f0c3c0', tint), y = base; tr(c, x, y, 0, s, s, () => {
  const col = (x0, x1, y0, y1) => re(c, x0, y0, x1 - x0, y1 - y0, lg(c, x0, 0, x1, 0, M(-0.26), M(0.1), [0.62, M(0.95)], M(-0.12)));
  re(c, 40, -226, 420 - 80, 40, lg(c, 0, -226, 0, -186, M(0.9), M(-0.05), M(-0.3))); rr(c, 44, -150, 332, 176, 6, lg(c, 0, -150, 0, 26, M(0.15), M(-0.14))); rr(c, 62, -134, 296, 144, 8, lg(c, 0, -134, 0, 10, M(-0.16), M(0.2))); ruyi(c, 206, -50, 0.72, M(0.55), M(-0.32), 5); for (const q of [110, 300]) { ci(c, q, -168, 15, M(0.3)); ci(c, q, -168, 8, M(-0.3)); }
  col(-42, 42, -250, 40); rr(c, -52, -262, 104, 20, 7, lg(c, -52, 0, 52, 0, M(-0.2), [0.62, M(0.9)], M(-0.15))); c.save(); c.globalAlpha *= 0.55; for (let q = 0; q < 3; q++) { ln(c, -22, -220 + q * 74, 22, -220 + q * 74, M(-0.3), 4); ln(c, -22, -168 + q * 74, 22, -168 + q * 74, M(-0.3), 4); } c.restore();
  c.beginPath(); c.moveTo(-46, -262); c.bezierCurveTo(-66, -330, -50, -420, 0, -470); c.bezierCurveTo(50, -420, 66, -330, 46, -262); c.closePath(); c.fillStyle = lg(c, -58, 0, 58, 0, M(-0.24), M(0.15), [0.64, M(0.98)], M(-0.1)); c.fill(); c.save(); c.clip(); for (const [a, b, r, dr2] of [[-20, -300, 26, 1], [24, -312, 24, -1], [0, -358, 28, 1], [-26, -366, 18, -1], [22, -398, 20, -1], [-6, -428, 18, 1]]) { spi(c, a + 2, b + 3, r, 1.6, dr2, M(0.9), 4); spi(c, a, b, r, 1.6, dr2, M(-0.36), 4); } c.restore(); }); } re(c, 0, base + 24 * s, W, 60 * s, lg(c, 0, base + 24 * s, 0, base + 84 * s, mc('#fffaf4', '#f7d9d2', tint), mc('#d9c8c0', '#f0cfca', tint))); };
op(c, 0.75, () => row(0.52, 800, 2, 0.3, 0.55)); mist(800, 560, 5, 0.8, -1); row(1.12, 1000, 1, 0, 0.06); mist(1040, 620, 5, 0.7, 1);
};

/** Tiang pagar marmar berukir awan bergerak menyusur dalam kabus subuh. */
export const X0844BalustradeClouds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
