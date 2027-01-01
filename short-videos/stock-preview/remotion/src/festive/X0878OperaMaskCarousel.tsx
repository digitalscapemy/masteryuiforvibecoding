// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };

const MC = [['#d3222a', '#fff6ea', '#16141c', '#f2b63c'], ['#1d57a8', '#fff6ea', '#16141c', '#e8482f'], ['#f2b02e', '#16141c', '#fff6ea', '#d3222a'], ['#f6f0e6', '#16141c', '#d3222a', '#1d57a8'], ['#1c7f5c', '#fff6ea', '#16141c', '#f2b63c']];
const mask = (i) => oc('mk' + i, 300, 400, (g) => { g.translate(150, 200); const [a, b, d, e] = MC[i], S = (f) => { f(1); f(-1); }; const face = () => { g.beginPath(); g.moveTo(0, -178); g.bezierCurveTo(92, -178, 134, -110, 128, -20); g.bezierCurveTo(122, 80, 74, 164, 0, 182); g.bezierCurveTo(-74, 164, -122, 80, -128, -20); g.bezierCurveTo(-134, -110, -92, -178, 0, -178); g.closePath(); }; face(); g.fillStyle = a; g.fill(); g.save(); g.clip(); pa(g, 'M0 -190 C40 -120 26 -70 0 -40 C-26 -70 -40 -120 0 -190', b); S((s) => { if (i % 2 === 0) { pa(g, `M${s * 16} -92 C${s * 60} -130 ${s * 110} -120 ${s * 140} -150 L${s * 140} -96 C${s * 100} -84 ${s * 60} -80 ${s * 20} -66 Z`, d); pa(g, `M${s * 16} 10 C${s * 60} 50 ${s * 110} 40 ${s * 140} 0 L${s * 140} 90 C${s * 80} 96 ${s * 30} 70 ${s * 16} 10`, b); } else { pa(g, `M${s * 14} -74 C${s * 40} -150 ${s * 96} -150 ${s * 126} -108 C${s * 90} -116 ${s * 60} -96 ${s * 30} -60 Z`, d); spi(g, s * 78, 62, 40, 1.8, s, d, 12, s > 0 ? 3.6 : -0.4); } pa(g, `M${s * 18} -34 C${s * 40} -74 ${s * 92} -70 ${s * 118} -40 C${s * 92} 2 ${s * 44} 4 ${s * 18} -34`, i === 2 ? '#fff6ea' : d); el(g, s * 64, -35, 27, 12, s * 0.06, '#06060a'); pa(g, `M${s * 20} 96 C${s * 50} 70 ${s * 90} 90 ${s * 112} 130 L${s * 70} 190 L${s * 10} 190 Z`, i % 2 ? e : d); }); pa(g, 'M-22 24 C-34 54 -16 66 0 62 C16 66 34 54 22 24 C12 -10 -12 -10 -22 24', b); S((s) => ci(g, s * 11, 54, 6, d)); pa(g, 'M-46 104 C-20 86 20 86 46 104 C20 130 -20 130 -46 104', '#06060a'); pa(g, 'M-46 104 C-20 86 20 86 46 104', null, e, 9); for (let q = 0; q < 3; q++) ci(g, 0, -150 + q * 30, 9 - q * 2, e); g.fillStyle = lg(g, -130, 0, 130, 0, 'rgba(0,0,0,.26)', [0.3, 'rgba(255,255,255,.14)'], [0.62, 'rgba(0,0,0,0)'], 'rgba(0,0,0,.34)'); g.fillRect(-150, -200, 300, 400); g.restore(); face(); g.strokeStyle = '#16141c'; g.lineWidth = 5; g.stroke(); });

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#f6c453'); for (let i = 0; i < 5; i++) re(g, i * 384, 0, 192, H, 'rgba(255,255,255,.1)'); re(g, 0, 900, W, 180, '#b5262a'); re(g, 0, 900, W, 14, '#16141c'); for (let i = 0; i < 24; i++) { ruyi(g, 40 + i * 82, 1010, 0.22, '#f6c453', '#b5262a', 2); } spk(g, 7000, 3, '#6b2a10', 0.12, 2); });
MC.forEach((m, i) => { const x = 232 + i * 364, u = fr(t * 2 - i * 0.1), a = Math.PI * 2 * sm(0.1, 0.72, u), co = Math.cos(a), y = 520 - 26 * Math.sin(Math.PI * sm(0.1, 0.72, u)); el(c, x, 905, 92, 16, 0, '#16141c'); ln(c, x, 900, x, y + 130, '#16141c', 15); ln(c, x - 3, 900, x - 3, y + 130, '#8a4a2a', 5); tr(c, x, y, 0, 1.17 * Math.max(0.03, Math.abs(co)), 1.17, () => { if (co > 0) c.drawImage(mask(i), -150, -200, 300, 400); else { c.beginPath(); c.moveTo(0, -178); c.bezierCurveTo(92, -178, 134, -110, 128, -20); c.bezierCurveTo(122, 80, 74, 164, 0, 182); c.bezierCurveTo(-74, 164, -122, 80, -128, -20); c.bezierCurveTo(-134, -110, -92, -178, 0, -178); c.closePath(); fs(c, '#d9a878', '#16141c', 5); ln(c, 0, -160, 0, 170, '#9c6a44', 16); ln(c, -120, -30, 120, -30, '#9c6a44', 12); } }); });
};

/** Lima topeng opera berwarna di atas tiang berpusing bergilir. */
export const X0878OperaMaskCarousel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
