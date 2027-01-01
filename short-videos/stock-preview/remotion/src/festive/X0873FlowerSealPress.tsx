// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const PS = Array.from({length: 12}, (_, i) => [1010 + (i % 4) * 232, 250 + Math.floor(i / 4) * 290]);

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#c5dcd2', '#a9cabd')); g.save(); g.shadowColor = 'rgba(30,70,60,.35)'; g.shadowBlur = 50; g.shadowOffsetY = 20; re(g, 860, 70, 1000, 950, '#faf4e6'); g.restore(); g.save(); g.beginPath(); g.rect(860, 70, 1000, 950); g.clip(); for (let i = 0; i < 500; i++) { const x = 860 + hs(i, 1) * 1000, y = 70 + hs(i, 2) * 950; ln(g, x, y, x + 24 * (hs(i, 3) - 0.5), y + 24 * (hs(i, 4) - 0.5), 'rgba(160,130,80,.2)', 1.4); } g.restore(); shad(g, 300, 860, 250, 60, '20,60,50', 0.5); ci(g, 290, 800, 165, lg(g, 130, 640, 450, 960, '#f4f7f6', '#c9d5d4')); ci(g, 290, 800, 150, '#2a62b0'); ci(g, 290, 800, 140, '#f4f7f6'); ci(g, 290, 800, 122, rg(g, 250, 760, 170, '#e8483a', '#c22420', '#8f1414')); for (let i = 0; i < 40; i++) el(g, 290 + Math.cos(i * 2.4) * Math.sqrt(i) * 17, 800 + Math.sin(i * 2.4) * Math.sqrt(i) * 17, 15, 8, i, 'rgba(255,150,130,.2)'); spk(g, 5000, 4, '#2a5a4a', 0.1, 2); });
t = fr(t + 0.72); const T = 0.78, n = 12, f = t / T * n, fade = 1 - sm(0.88, 0.97, t);
const pr = (x, y, i, a) => op(c, a, () => tr(c, x, y, (i % 2 ? 0.05 : -0.04), 1, 1, () => { const R0 = '#c62a22'; rr(c, -86, -86, 172, 172, 12, null, R0, 9); for (let q = 0; q < 8; q++) { const e = (q / 8) * TAU; el(c, Math.cos(e) * 42, Math.sin(e) * 42, 25, 13, e, R0); } ci(c, 0, 0, 13, R0); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) spi(c, sx * 62, sy * 62, 15, 1.2, sx * sy, R0, 5, 0.6); for (let q = 0; q < 46; q++) ci(c, (hs(q, i) - 0.5) * 168, (hs(i, q) - 0.5) * 168, 1 + 2.3 * hs(q, i + 9), '#faf4e6'); }));
for (let i = 0; i < 12; i++) if (f > i + 0.5) pr(PS[i][0], PS[i][1], i, 0.93 * fade);
const idx = Math.min(11, Math.floor(f)), u = f - idx, home = [300, 560], out = f >= n ? sm(0, 0.1, t - T) : 0, prev = idx ? PS[idx - 1] : home, tg = PS[idx]; let x = mx(prev[0], tg[0], sm(0.02, 0.36, u)), y = mx(prev[1], tg[1], sm(0.02, 0.36, u)), z = u < 0.5 ? 1 - sm(0.36, 0.5, u) * 1 : sm(0.55, 0.78, u); if (idx === 0) z = u < 0.5 ? 1 - sm(0.36, 0.5, u) : sm(0.55, 0.78, u); if (f >= n) { x = mx(PS[11][0], home[0], out); y = mx(PS[11][1], home[1], out); z = 1; }
const hgt = 120 * z; rr(c, x - 78 + hgt * 0.5, y - 78 + hgt * 0.62, 172, 172, 20, `rgba(50,60,50,${0.34 - 0.12 * z})`); const s = 1 + 0.1 * z; tr(c, x, y - hgt * 0.35, 0, s, s, () => { const w = 88, h = 300; pl(c, [[-w, w], [w, w], [w + 26, w - 32], [w + 26, w - 32 - h], [w, -h + w], [w, w]], '#3f8f76'); pl(c, [[w, w], [w + 26, w - 32], [w + 26, w - 32 - h], [w, w - h]], lg(c, 0, w - h, 0, w, '#5fae92', '#2f7a62')); pl(c, [[-w, w - h], [w, w - h], [w + 26, w - 32 - h], [-w + 26, w - 32 - h]], '#c9f0dc'); rr(c, -w, w - h, w * 2, h, 5, lg(c, -w, w - h, w, w, '#a9e2c6', [0.3, '#76c4a2'], [0.6, '#8fd6b6'], '#4d9f82')); for (let i = 0; i < 5; i++) cu(c, [[-w, w - h + 40 + i * 50], [-20, w - h + 20 + i * 62], [30, w - h + 74 + i * 44], [w, w - h + 50 + i * 56]], null, 'rgba(230,255,242,.32)', 5 + 4 * hs(i, 2)); rr(c, -w, w - 20, w * 2, 20, 3, '#c62a22'); const ty = w - h - 16; c.beginPath(); c.moveTo(-58, ty + 6); c.bezierCurveTo(-80, ty - 60, -40, ty - 110, 10, ty - 104); c.bezierCurveTo(70, ty - 100, 92, ty - 50, 74, ty + 4); c.closePath(); c.fillStyle = lg(c, -60, ty - 100, 80, ty, '#d5f5e6', '#7ccaa8', '#4d9f82'); c.fill(); spi(c, 10, ty - 50, 34, 1.7, 1, '#3f8f76', 7, 2); rr(c, -w + 12, w - h + 12, 15, h - 46, 7, 'rgba(255,255,255,.45)'); });
};

/** Mohor jed menekan bergilir, meninggalkan cap bunga merah pada kertas. */
export const X0873FlowerSealPress: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
