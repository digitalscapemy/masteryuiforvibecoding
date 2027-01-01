// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 760, '#a9c4d6', '#d9e3e2', '#f8e6d2')); for (let i = 0; i < 46; i++) { const x = hs(i, 1) * W, y = 60 + 380 * hs(i, 2), r = 90 + 190 * hs(i, 3); tr(g, x, y, 0, 1.7, 0.5, () => ci(g, 0, 0, r, rg(g, 0, 0, r, `rgba(255,255,255,${0.35 * hs(i, 4)})`, [0.8, `rgba(255,255,255,${0.2 * hs(i, 4)})`], 'rgba(255,255,255,0)'))); } const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 690 - 90 * fb(x * 0.004, 4)]); pl(g, [...p, [W, 760], [0, 760]], 'rgba(120,150,170,.5)'); });
const sea = (y0, y1, f, a, k) => { const p = []; for (let x = -20; x <= W + 20; x += 24) p.push([x, y0 + a * Math.sin(x * 0.012 + TAU * k * t) + a * 0.5 * Math.sin(x * 0.027 - TAU * t)]); pl(c, [...p, [W + 20, y1], [-20, y1]], f); cu(c, p, null, 'rgba(255,255,255,.5)', 2.5); };
const tide = 24 * wave(t, 1), wl = 850 - tide; sea(740 - tide * 0.4, 1080, lg(c, 0, 740, 0, 1080, '#a9c6cb', '#6f9fae'), 3, 1);
st(c, 'houses', (g) => {
  const C = ['#c65b48', '#5f8fa0', '#d9a860', '#7d9b7a', '#b87a68', '#8c86a8']; let x = 300;
  for (let i = 0; i < 7; i++) { const w = 210 + 50 * hs(i, 3), h = 120 + 40 * hs(i, 5), y = 690 - h + (i % 2) * 8, f = C[i % 6]; for (let q = 0; q < 5; q++) { const px = x + 12 + (q * (w - 24)) / 4; ln(g, px, 690, px + 3, 960, '#5a4a48', 9); ln(g, px - 2, 690, px + 1, 960, 'rgba(255,240,220,.25)', 3); } ln(g, x + 14, 720, x + w - 20, 800, 'rgba(90,74,72,.7)', 4); ln(g, x + w - 20, 720, x + 14, 800, 'rgba(90,74,72,.7)', 4);
    pl(g, [[x, y], [x + w - 8, y + 2], [x + w - 6, 692], [x, 692]], f); g.save(); g.globalAlpha = 0.35; for (let q = 0; q < 12; q++) re(g, x, y + q * (h / 12), w - 8, 2, '#3a2c30'); for (let q = 0; q < 8; q++) ci(g, x + hs(q, i) * w, y + hs(i, q + 4) * h, 20 + 20 * hs(q, 9), q % 2 ? 'rgba(255,255,255,.22)' : 'rgba(60,30,40,.16)'); g.restore();
    pl(g, [[x - 26, y + 8], [x + 26, y - 62], [x + w - 30, y - 64], [x + w + 20, y + 8]], i % 2 ? '#8a5f54' : '#6f6f78'); for (let q = 0; q < 14; q++) ln(g, x + 30 + (q * (w - 64)) / 13, y - 60, x - 18 + (q * (w + 30)) / 13, y + 4, 'rgba(40,25,30,.28)', 3); pl(g, [[x - 26, y + 8], [x + 26, y - 62], [x + 60, y - 62], [x + 20, y + 8]], 'rgba(255,255,255,.16)');
    rr(g, x + w * 0.16, y + 34, w * 0.2, h * 0.34, 2, '#3b3a46'); rr(g, x + w * 0.58, y + 26, w * 0.2, h - 30, 2, '#4a3030'); g.strokeStyle = '#f4e8d4'; g.lineWidth = 4; g.strokeRect(x + w * 0.16, y + 34, w * 0.2, h * 0.34); ln(g, x + w * 0.26, y + 34, x + w * 0.26, y + 34 + h * 0.34, '#f4e8d4', 3); if (i % 2 === 0) { re(g, x + w * 0.55, y + 26, 6, h * 0.5, '#d33b2c'); re(g, x + w * 0.79, y + 26, 6, h * 0.5, '#d33b2c'); } x += w + 6; }
  re(g, 250, 688, W, 17, '#8b6a56'); for (let i = 0; i < 70; i++) ln(g, 250 + i * 25, 688, 250 + i * 25, 705, 'rgba(50,30,25,.4)', 2); pl(g, [[250, 688], [250, 705], [60, 860], [60, 838]], '#7a5b4a'); for (let i = 0; i < 9; i++) ln(g, 250 - i * 21, 692 + i * 17, 250 - i * 21, 708 + i * 17, '#d8bfa0', 4);
});
sea(wl, 1080, lg(c, 0, 840, 0, 1080, 'rgba(118,168,180,.86)', 'rgba(60,112,134,.97)'), 6, 2);
for (const [x, y, s, f, p] of [[560, 900, 1, '#3f7f96', 0], [1290, 930, 1.25, '#c4523f', 0.4], [170, 960, 1.1, '#d6a651', 0.7]]) tr(c, x, y - tide * 1.3, 0.05 * wave(t, 2, p), s, s, () => { el(c, 6, 36, 128, 12, 0, 'rgba(30,60,80,.35)'); pl(c, [[-130, -26], [-100, 30], [92, 30], [142, -34], [96, -12], [-96, -10]], f); pl(c, [[-130, -26], [-96, -10], [96, -12], [142, -34], [138, -24], [98, -2], [-98, 0]], '#f6ead4'); rr(c, -46, -52, 76, 44, 5, '#efe2c8'); rr(c, -54, -60, 92, 11, 5, '#7d4f45'); rr(c, -34, -42, 24, 20, 2, '#5c7c8b'); rr(c, -4, -42, 24, 20, 2, '#5c7c8b'); el(c, 110, -16, 7, 5, 0, '#fff'); ci(c, 112, -16, 2.6, '#222'); });
sea(1010 - tide, 1080, 'rgba(50,98,122,.55)', 9, 2);
for (let i = 0; i < 60; i++) { const x = hs(i, 1) * W, y = wl + 14 + hs(i, 2) * 210; op(c, 0.3 + 0.3 * wave(t, 2, hs(i, 3)), () => rr(c, x + 16 * wave(t, 1, hs(i, 6)), y, 30 + 70 * hs(i, 4), 3, 2, '#eef8f6')); }
st(c, 'paper', (g) => { spk(g, 14000, 9, '#6b6256', 0.12, 2.4); spk(g, 9000, 11, '#fff', 0.3, 2.4); });
};

/** Rumah jeti atas tiang, air pasang naik turun mengangkat bot. */
export const X0823ClanJetty: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
