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
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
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



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#aee8df', '#4fb9bb', '#1b7a8c', '#0e4f68')); for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 800 + j * 80 - 150 * fb(x * 0.004 + j * 5, j)]); pl(g, [...p, [W, H], [0, H]], ['rgba(40,140,150,.5)', 'rgba(20,105,125,.6)', 'rgba(10,76,98,.8)'][j]); } }); for (let i = 0; i < 6; i++) op(c, 0.26 + 0.14 * wave(t, 1, i * 0.21), () => pl(c, [[260 + i * 250, -20], [350 + i * 250, -20], [180 + i * 330, 1080], [-60 + i * 320, 1080]], lg(c, 0, 0, 0, 1000, 'rgba(240,255,245,.65)', 'rgba(240,255,245,0)')));
const fan = (x, y, h, f, ph, n) => { const br = (x0, y0, a, l, w, d) => { if (d > n) return; const s = 0.035 * (d + 1) * wave(t, 1, ph - d * 0.07) + 0.012 * d * wave(t, 2, ph + d * 0.1), A = a + s, X = x0 + Math.cos(A) * l, Y = y0 + Math.sin(A) * l; c.strokeStyle = d > n - 2 ? sh(f, 0.28) : f; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + Math.cos(a) * l * 0.5, y0 + Math.sin(a) * l * 0.5, X, Y); c.stroke(); if (d === n) ci(c, X, Y, w * 0.95, sh(f, 0.55)); const k = hs(d * 7 + Math.round(a * 20), x); br(X, Y, a - 0.36 - 0.16 * k, l * 0.8, w * 0.7, d + 1); br(X, Y, a + 0.3 + 0.18 * (1 - k), l * 0.76, w * 0.68, d + 1); if (d < 2) br(X, Y, a + 0.02, l * 0.7, w * 0.6, d + 1); }; br(x, y, -Math.PI / 2, h * 0.27, h * 0.06, 0); };
op(c, 0.5, () => { fan(1160, 960, 560, '#1f8f9c', 0.1, 5); fan(520, 970, 460, '#2f9fa4', 0.5, 5); });
const school = (n, y, am, r, f, sp, p) => { for (let i = 0; i < n; i++) { const q = fr(hs(i, n) * 0.34 + p + sp * t), dir = sp > 0 ? 1 : -1, x = -140 + q * 2200, yy = y + (hs(n, i) - 0.5) * 190 + am * Math.sin(q * 7 + hs(i, 3)), wg = 6 * wave(t, 10, hs(i, 4)); tr(c, x, yy, dir * 0.16 * Math.cos(q * 7), dir * r, r, () => { pa(c, 'M26 0 Q6 -16 -20 -2 Q6 16 26 0', f); pl(c, [[-16, -1], [-36, -13 + wg], [-31, 0], [-36, 12 + wg]], sh(f, 0.25)); ci(c, 15, -2, 2.6, '#16323c'); el(c, 4, -4, 12, 2.6, -0.1, 'rgba(255,255,255,.5)'); }); } }; school(26, 430, 40, 0.8, '#ffd36a', 1, 0);
fan(1600, 1040, 820, '#d8352f', 0.2, 6); fan(260, 1050, 620, '#e0583c', 0.6, 5); fan(1290, 1070, 380, '#f08a7c', 0.85, 5); school(18, 660, 50, 1.25, '#ff9d4a', -1, 0.4);
for (let i = 0; i < 13; i++) { const x = 560 + i * 54, L = 170 + 170 * hs(i, 7), p = []; for (let q = 0; q <= 12; q++) { const k = q / 12; p.push([x + (30 * wave(t, 1, k * 0.5 + i * 0.05) + 12 * wave(t, 2, k)) * k, 1090 - L * k]); } for (let q = 1; q < 13; q++) ln(c, ...p[q - 1], ...p[q], ['#2f8f6a', '#57b07a', '#1f7460'][i % 3], 19 * (1 - q / 14)); }
st(c, 'fl', (g) => { const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 1034 - 40 * fb(x * 0.006, 8)]); pl(g, [...p, [W, H], [0, H]], lg(g, 0, 1000, 0, 1080, '#e9d7b0', '#b59a70')); for (let i = 0; i < 60; i++) el(g, hs(i, 1) * W, 1046 + 30 * hs(i, 2), 9 + 12 * hs(i, 3), 6, 0, ['#fff3d8', '#d39a7c', '#f7c9b8'][i % 3]); }); for (let i = 0; i < 34; i++) { const q = fr(hs(i, 31) + t * (1 + (i % 2))), x = [300, 980, 1500][i % 3] + 50 * (hs(i, 32) - 0.5) + 14 * Math.sin(q * 18 + i), y = 1030 - q * 1100, r = 4 + 9 * hs(i, 33); op(c, Math.sin(q * Math.PI) ** 0.5, () => { ci(c, x, y, r, 'rgba(255,255,255,.16)', 'rgba(255,255,255,.75)', 2); ci(c, x - r * 0.3, y - r * 0.3, r * 0.25, '#fff'); }); }
};

/** Terumbu karang merah beralun lembut, ikan kecil melintas. */
export const X0909CoralReefSpring: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
