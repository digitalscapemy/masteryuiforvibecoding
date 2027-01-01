// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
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
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#5b0f24', '#7d1730', '#3a0818')); for (let i = 0; i < 9; i++) { const p = [[-60, 120 + i * 130], [500, 40 + i * 140], [1100, 170 + i * 120], [1980, 40 + i * 136]]; cu(g, p, null, i % 2 ? 'rgba(255,140,160,.06)' : 'rgba(20,0,8,.24)', 74); } for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(255,170,190,${0.07 * hs(i, 1)})`; g.fillRect(hs(i, 2) * W, hs(i, 3) * H, 1.5, 3); } });
const G1 = '#f5cd66', G2 = '#8d5c14', W1 = (p, w = 5) => { cu(c, p.map(([x, y]) => [x + 6, y + 10]), null, 'rgba(20,0,6,.45)', w); cu(c, p, null, G2, w); cu(c, p, null, G1, w * 0.68); cu(c, p.map(([x, y]) => [x - 0.8, y - 1.4]), null, '#fff3c0', w * 0.22); }, pr = (x, y, r) => { ci(c, x + 4, y + 7, r, 'rgba(20,0,6,.4)'); ci(c, x, y, r, rg(c, x - r * 0.3, y - r * 0.35, r * 1.5, '#fff', '#f6e8e4', '#b58f8f')); }, sp = (x, y, r, n, d, w, a = 0) => { spi(c, x, y, r, n, d, G2, w, a); spi(c, x, y, r, n, d, G1, w * 0.66, a); };
W1([[1820, 1010], [1500, 830], [1120, 620], [830, 455]], 25); W1([[1790, 1040], [1470, 856], [1100, 642], [820, 480]], 15); for (let i = 0; i < 5; i++) { const k = i / 5; }
const fan = (x, y, a, L, n) => { for (let i = -n; i <= n; i++) { const b = a + i * 0.27, l = L * (1 - Math.abs(i) * 0.06), p = (r, s) => [x + Math.cos(b) * r - Math.sin(b) * s, y + Math.sin(b) * r + Math.cos(b) * s]; W1([p(0, 0), p(l * 0.4, -L * 0.13), p(l * 0.8, -L * 0.1), p(l, 0), p(l * 0.8, L * 0.1), p(l * 0.4, L * 0.13), p(0, 0)], 6); sp(...p(l * 0.66, 0), L * 0.075, 1.5, i % 2 ? 1 : -1, 3.6, b); W1([p(l * 0.14, 0), p(l * 0.3, 0), p(l * 0.52, 0)], 3.4); pr(...p(l + 11, 0), 8); } };
fan(740, 450, -2.3, 230, 5); for (const [x, y, r, f] of [[740, 455, 92, '#d8344a'], [905, 380, 62, '#2f9aa8'], [650, 610, 58, '#2f9aa8']]) { ci(c, x + 8, y + 14, r * 1.05, 'rgba(20,0,6,.45)'); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + x; c.save(); c.translate(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6); c.rotate(a); el(c, 0, 0, r * 0.46, r * 0.28, 0, lg(c, -r * 0.4, 0, r * 0.4, 0, sh(f, 0.4), f, sh(f, -0.3)), G1, 5); ln(c, -r * 0.3, 0, r * 0.3, 0, 'rgba(255,240,190,.7)', 2); c.restore(); } ci(c, x, y, r * 0.3, G1, G2, 3); pr(x, y, r * 0.2); }
const fly = (bx2, by, L, a0, s, p, f) => { const a = a0 + 0.1 * wave(t, 6, p) + 0.06 * wave(t, 10, p * 2) + 0.04 * wave(t, 1, p), N = 15, q = []; for (let i = 0; i <= N * 5; i++) { const k = i / (N * 5), an = a0 + (a - a0) * k * 1.4, r = L * k; q.push([bx2 + Math.cos(an) * r - Math.sin(an) * 7 * Math.sin(i * 1.26), by + Math.sin(an) * r + Math.cos(an) * 7 * Math.sin(i * 1.26)]); } W1(q, 3.6); const [x, y] = q[q.length - 1], w = 0.72 + 0.28 * wave(t, 8, p); tr(c, x, y, a + Math.PI / 2, s, s, () => { for (const m of [-1, 1]) { c.save(); c.scale(m * w, 1); for (const [d, o] of [['M4 -4 C40 -80 130 -96 150 -58 C146 -14 70 6 4 4 Z', 1], ['M4 6 C60 8 104 40 88 80 C66 108 20 70 4 12 Z', 0]]) { const P = new Path2D(d); c.fillStyle = lg(c, 0, -60, 150, 60, mc(f, f, 0, 0.75), mc('#fff3c0', f, 0.4, 0.5)); c.fill(P); c.strokeStyle = G2; c.lineWidth = 6; c.stroke(P); c.strokeStyle = G1; c.lineWidth = 3.8; c.stroke(P); } spi(c, 96, -50, 26, 1.7, 1, G1, 4); spi(c, 52, -26, 15, 1.5, -1, G1, 3.4); spi(c, 54, 48, 20, 1.6, -1, G1, 3.6); c.restore(); cu(c, [[m * 2, -26], [m * 16, -62], [m * 38, -70]], null, G1, 3.4); ci(c, m * 39, -70, 5, '#fff3c0'); } el(c, 0, 0, 8, 32, 0, G1, G2, 2.5); ci(c, 0, -32, 9, '#d8344a', G1, 2.5); }); };
fly(905, 350, 190, -0.9, 0.86, 0, '#4fb5d9'); fly(690, 370, 170, -1.75, 0.72, 0.35, '#f27a92'); fly(600, 560, 150, 3.0, 0.62, 0.7, '#8fd06a');
for (let i = 0; i < 7; i++) { let x = 560 + i * 62, y = 640 - 30 * Math.sin((i / 6) * Math.PI) + i * 4, a = 0; const n = 7 + [0, 2, 4, 5, 4, 2, 0][i]; for (let j = 0; j < n; j++) { a = 0.08 * wave(t, 2, i * 0.07 - j * 0.02) + 0.03 * wave(t, 7, i * 0.21 + j * 0.03); const nx = x + Math.sin(a) * 25, ny = y + Math.cos(a) * 25; W1([[x, y], [(x + nx) / 2, (y + ny) / 2], [nx, ny]], 2.8); if (j % 3 === 2) ci(c, nx, ny, 8, rg(c, nx - 2, ny - 3, 10, '#ff9aa8', '#d8344a')); else pr(nx, ny, 8.5); x = nx; y = ny; } pa(c, `M${x} ${y + 6} q-15 22 0 40 q15 -18 0 -40`, '#2f9aa8', G1, 4); }
for (let i = 0; i < 14; i++) { const a = pulse(t, hs(i, 1), 0.022); if (a > 0.05) { const x = 420 + 760 * hs(i, 2), y = 160 + 620 * hs(i, 3), s = 40 * a; op(c, a, () => pl(c, [[x, y - s], [x + s * 0.12, y - s * 0.12], [x + s, y], [x + s * 0.12, y + s * 0.12], [x, y + s], [x - s * 0.12, y + s * 0.12], [x - s, y], [x - s * 0.12, y - s * 0.12]], '#fffbe8')); } }
};

/** Cucuk sanggul emas dengan rama-rama berspring dan rambu bergetar. */
export const X0900FiligreeHairpin: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
