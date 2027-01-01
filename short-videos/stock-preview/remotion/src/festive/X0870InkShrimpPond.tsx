// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f8f3e6', '#f2ebd8', '#ebe2cb')); for (let i = 0; i < 700; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, a = hs(i, 3) * TAU, l = 14 + 30 * hs(i, 4); cu(g, [[x, y], [x + Math.cos(a) * l * 0.5 + 5, y + Math.sin(a) * l * 0.5], [x + Math.cos(a + 0.5) * l, y + Math.sin(a + 0.5) * l]], null, 'rgba(150,120,70,.13)', 1.5); } spk(g, 9000, 7, '#8a744a', 0.12, 2); });
const ink = (a) => `rgba(38,42,46,${a})`, pud = (x, y, a, b, r, o) => { for (const [k, q] of [[1, 0.32], [0.86, 0.3], [0.55, 0.4]]) el(c, x, y, a * k, b * k, r, ink(o * q)); el(c, x, y, a, b, r, null, ink(o * 0.5), 2.2); };
const shrimp = (X, Y, s, dir, ph, al) => { const d = fr(t + ph), surge = d * 0 + 90 * Math.sin(TAU * (t + ph)), f = wave(t, 2, ph), cx = X + Math.cos(dir) * surge, cy = Y + Math.sin(dir) * surge; c.save(); c.globalAlpha = al; c.translate(cx, cy); c.rotate(dir); c.scale(s, s); let x = 0, y = 0, a = Math.PI; const SG = []; for (let i = 0; i < 7; i++) { a -= (0.12 + 0.1 * (0.5 + 0.5 * f)) * (i > 1 ? 1.25 : 0.4); const L = [58, 46, 42, 38, 34, 32, 26][i]; SG.push([x + Math.cos(a) * L * 0.5, y - Math.sin(a) * L * 0.5 * -1, a, L]); x += Math.cos(a) * L * 0.8; y += Math.sin(a) * L * 0.8; }
  for (let i = 0; i < 5; i++) { const g0 = SG[i], sw = 0.5 * Math.sin(TAU * (6 * t + i * 0.13 + ph)); for (let q = 0; q < 2; q++) { const bx2 = g0[0] + q * 12, by = g0[1] + 24, an = 1.9 + sw + q * 0.2; cu(c, [[bx2, by - 8], [bx2 + Math.cos(an) * 24, by + Math.sin(an) * 24], [bx2 + Math.cos(an + 0.5) * 52, by + Math.sin(an + 0.5) * 50]], null, ink(0.55), 5 - q); } }
  for (let q = -1; q < 3; q++) el(c, x + Math.cos(a + q * 0.34 - 0.2) * 40, y + Math.sin(a + q * 0.34 - 0.2) * 40, 42, 10, a + q * 0.34 - 0.2, ink(0.3), ink(0.5), 2); for (let i = 6; i >= 0; i--) { const [sx, sy, sa, L] = SG[i]; pud(sx, sy, L * 0.72, 33 - i * 3.1, sa, 0.95); cu(c, [[sx + 4, sy - 26 + i * 3], [sx - 6, sy], [sx + 2, sy + 24 - i * 3]], null, ink(0.5), 3); }
  pud(56, -4, 76, 36, -0.04, 1); el(c, 50, -6, 46, 13, 0, ink(0.62)); pl(c, [[96, -24], [188, -34], [110, -8]], ink(0.55)); for (const m of [-1, 1]) { ci(c, 116, -10 + m * 20, 9, ink(0.95)); ln(c, 100, -8 + m * 14, 116, -10 + m * 20, ink(0.7), 4); }
  for (let q = 0; q < 6; q++) { const p = [], m = q % 2 ? 1 : -1, l = 300 + q * 46; for (let i = 0; i <= 18; i++) { const k = i / 18; p.push([120 + l * k * Math.cos(m * k * (0.5 + q * 0.16)), m * (10 + l * 0.52 * k * k + q * 7 * k) + 30 * k * Math.sin(TAU * (2 * t + ph - k * 0.8) + q)]); } cu(c, p, null, ink(0.75), 2.6 - q * 0.2); }
  for (const m of [-1, 1]) { const o2 = 0.16 * wave(t, 2, ph + 0.2 * m), P = [[86, m * 20], [150, m * (58 + 40 * o2)], [236, m * (62 + 90 * o2)], [306, m * (36 + 120 * o2)]]; for (let i = 0; i < 3; i++) { ln(c, ...P[i], ...P[i + 1], ink(0.62), 11 - i * 1.5); ln(c, ...P[i], ...P[i + 1], ink(0.35), 5); ci(c, ...P[i + 1], 7, ink(0.6)); } const e = P[3], cw = 0.12 + 0.12 * (0.5 + 0.5 * wave(t, 4, ph)); for (const w of [-1, 1]) cu(c, [e, [e[0] + 36, e[1] - m * 8 + w * 60 * cw], [e[0] + 82, e[1] - m * 22 + w * 20 * cw]], null, ink(0.85), 8); } c.restore(); };
shrimp(330, 850, 0.62, -0.55, 0.62, 0.45); shrimp(1000, 860, 0.8, 2.9, 0.35, 0.7); shrimp(480, 300, 1.02, 0.34, 0, 1); shrimp(660, 620, 1.12, -0.32, 0.2, 1);
for (let i = 0; i < 5; i++) { const x = 1520 + i * 52, sw = wave(t, 1, i * 0.1) * 26, p = []; for (let q = 0; q <= 12; q++) { const k = q / 12; p.push([x - 190 * k * k * (0.4 + i * 0.16) + sw * k * k, 1100 - 420 * k * (0.7 + 0.12 * i)]); } for (let q = 1; q < 13; q++) ln(c, ...p[q - 1], ...p[q], ink(0.42 - q * 0.02), 17 * (1 - q / 15)); }
pa(c, 'M1716 850 h74 v74 h-74 z', '#b8322a'); blos(c, 1753, 887, 29, 0.3, '#f8f3e6', '#b8322a');
};

/** Udang dakwat lut sinar meluncur, sesungut dan kaki beralun. */
export const X0870InkShrimpPond: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
