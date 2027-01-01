// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Pantulan air: lapisan st() dibalikkan pada garis y0, dihiris dan digoyang. */
const refl = (c, key, y0, h, t, amp, alpha = 0.6, k = 2, sq = 1) => { const o = memo[key], s = 5; c.save(); for (let y = 0; y < h; y += s) { const src = y0 - y / sq - s / sq; if (src < 0) break; c.globalAlpha = alpha * (1 - (0.55 * y) / h); const q = y / h, dx = amp * (0.25 + q) * (Math.sin(y * 0.16 + TAU * k * t) + 0.5 * Math.sin(y * 0.067 - TAU * t)); c.drawImage(o, 0, src * 2, W * 2, (s / sq) * 2, dx, y0 + y, W, s + 0.5); } c.restore(); };



const draw = (c, t) => {
st(c, 'sky', (g) => { re(g, 0, 0, W, 640, lg(g, 0, 0, 0, 640, '#cfe0ea', '#eef3ee', '#fbf1de')); for (let i = 0; i < 20; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * 420, r = 120 + 200 * hs(i, 3); tr(g, x, y, 0, 1.8, 0.5, () => ci(g, 0, 0, r, rg(g, 0, 0, r, 'rgba(255,255,255,.4)', [0.86, 'rgba(255,255,255,.3)'], 'rgba(255,255,255,0)'))); } });
st(c, 'peak', (g) => { const PK = (j, n, h, w, f1, f2, y0) => { for (let i = 0; i < n; i++) { const x = ((i + 0.5 * hs(i, j)) / n) * (W + 200) - 60, hh = h * (0.55 + 0.6 * hs(j, i)), ww = w * (0.7 + 0.5 * hs(i, j + 3)), p = []; for (let q = 0; q <= 26; q++) { const u = q / 26 * 2 - 1, e = (1 - Math.abs(u) ** 2.6) * hh * (1 + 0.12 * Math.sin(u * 7 + i)) + 10 * hs(q, i); p.push([x + u * ww, y0 - Math.max(0, e)]); } cu(g, [[x - ww, y0 + 4], ...p, [x + ww, y0 + 4]], lg(g, 0, y0 - hh, 0, y0, f1, f2)); g.save(); g.clip(); for (let q = 0; q < 12; q++) { const px = x + (hs(q, i) - 0.5) * ww * 1.7, py = y0 - hh * hs(i, q + 2) * 0.9; cu(g, [[px, py], [px + 6, py + hh * 0.16], [px - 4, py + hh * 0.34]], null, `rgba(20,60,64,${0.13 * (j + 1) * hs(q, 5)})`, 6 + 14 * hs(q, 6)); } g.restore(); } }; PK(0, 9, 250, 120, 'rgba(140,172,186,.75)', 'rgba(222,232,228,.1)', 640); PK(1, 7, 330, 130, 'rgba(86,138,142,.9)', 'rgba(206,224,212,.25)', 640); const S = (x, h, w) => { const p = []; for (let q = 0; q <= 30; q++) { const u = q / 30 * 2 - 1; p.push([x + u * w, 640 - Math.max(0, (1 - Math.abs(u) ** 2.4) * h * (1 + 0.1 * Math.sin(u * 8)) + 12 * hs(q, x))]); } cu(g, [[x - w, 644], ...p, [x + w, 644]], lg(g, 0, 640 - h, 0, 640, '#2f6f6a', '#5f9c84', '#a9c9a4')); g.save(); g.clip(); for (let q = 0; q < 24; q++) { const px = x + (hs(q, x) - 0.5) * w * 1.8, py = 640 - h * hs(x, q); cu(g, [[px, py], [px + 8, py + 46], [px - 5, py + 100]], null, `rgba(12,48,52,${0.3 * hs(q, 1)})`, 6 + 15 * hs(q, 2)); ci(g, px + 20, py + 30, 14 * hs(q, 7), 'rgba(140,186,120,.35)'); } g.restore(); }; S(170, 470, 190); S(430, 300, 130); S(1710, 520, 200); S(1470, 250, 120); for (let i = 0; i < 130; i++) { const x = hs(i, 20) * W; if (x > 620 && x < 1300 && hs(i, 21) > 0.25) continue; const h = 14 + 24 * hs(i, 22); el(g, x, 640 - h * 0.4, 20, h, 0, ['#4f8a62', '#6fa874', '#3a7458'][i % 3]); } });
const mist = (y, a, r, d) => { for (let i = 0; i < 5; i++) { const q = fr(i / 5 + d * t), x = -700 + q * 3320; tr(c, x, y + 30 * (hs(i, r) - 0.5), 0, 1, 0.16, () => ci(c, 0, 0, r, rg(c, 0, 0, r, `rgba(255,253,246,${a})`, 'rgba(255,253,246,0)'))); } }; mist(560, 0.75, 620, 1);
re(c, 0, 640, W, 440, lg(c, 0, 640, 0, 1080, '#e3eadb', '#b9d3cc', '#7fb0ae')); refl(c, 'peak', 640, 440, t, 7, 0.55, 2, 0.85); mist(648, 0.85, 560, -1); for (let i = 0; i < 46; i++) { const y = 690 + 380 * hs(i, 2) ** 1.3, x = fr(hs(i, 1) + 0.02 * wave(t, 1, hs(i, 3))) * W; op(c, 0.35 + 0.3 * wave(t, 1 + (i % 2), hs(i, 4)), () => rr(c, x, y, 50 + 150 * hs(i, 5), 3, 2, '#fbfdf8')); }
const X = -360 + fr(t + 0.5) * (W + 720), Y = 860 + 4 * wave(t, 3), a = 0.008 * wave(t, 2); for (let i = 1; i < 7; i++) for (const s of [0, 1]) ln(c, X - 150 - i * 62, Y + 14 + s * i * 11, X - 236 - i * 80, Y + 17 + s * i * 14, `rgba(255,255,255,${0.75 - i * 0.11})`, 3.5); tr(c, X, Y + 50, 0, 1, -0.5, () => op(c, 0.28, () => { for (let i = 0; i < 7; i++) ln(c, -200, -i * 5, 210, -i * 5, '#5b5a34', 6); })); tr(c, X, Y, a, 1, 1, () => { for (let i = 0; i < 8; i++) { const y = -12 + i * 6, x0 = -216 + i * 7, p = [[x0 - 10, y - 2], [x0 + 60, y + 2], [x0 + 300, y + 2], [x0 + 390, y - 8], [x0 + 440, y - 34]]; cu(c, p, null, '#7a6a34', 9); cu(c, p.map(([m, n]) => [m, n - 2]), null, ['#c9b468', '#b59f54', '#d9c67c'][i % 3], 5.5); for (let q = 1; q < 6; q++) ln(c, x0 + q * 62, y - 3, x0 + q * 62, y + 5, 'rgba(80,66,26,.6)', 2.4); } for (const x of [-130, 20, 140]) ln(c, x - 6, -18, x + 42, 34, '#7d5530', 7); pl(c, [[-60, -22], [20, -22], [20, -50], [-60, -50]], '#a87a44', '#6b4722', 3); ln(c, -60, -50, -60, -84, '#8a5f34', 7); ln(c, 20, -50, 20, -78, '#8a5f34', 7); ln(c, -66, -82, 26, -78, '#8a5f34', 7); c.beginPath(); c.moveTo(66, -18); c.quadraticCurveTo(70, -58, 96, -58); c.quadraticCurveTo(122, -58, 126, -18); c.closePath(); fs(c, '#b98a4a', '#7d5530', 3); ln(c, -170, -14, 190, -124, '#9c8a46', 7); });
};

/** Rakit buluh kosong hanyut antara puncak karst dengan pantulan cat air. */
export const X0912KarstRaftRiver: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
