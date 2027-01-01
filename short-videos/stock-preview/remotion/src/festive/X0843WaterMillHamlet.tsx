// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const wood = (g, shape, f, a, x, y, R) => { g.save(); g.beginPath(); shape(); g.fillStyle = f; g.fill(); g.clip(); g.translate(x, y); g.rotate(a); for (let j = -R; j < R; j += 7) { const p = []; for (let i = -R; i <= R; i += 24) p.push([i, j + 9 * Math.sin(i * 0.008 + j * 0.05) + 5 * Math.sin(i * 0.021 + j * 0.3)]); cu(g, p, null, hs(j, x) > 0.5 ? 'rgba(50,22,8,.24)' : 'rgba(255,235,200,.2)', 1 + 3 * hs(j, 3)); } g.restore(); g.beginPath(); shape(); g.strokeStyle = 'rgba(40,18,8,.8)'; g.lineWidth = 3; g.stroke(); };
const po = (g, p) => () => { p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); };

const draw = (c, t) => {
st(c, 'bg', (g) => { wood(g, () => g.rect(0, 0, W, 700), '#e8c894', 0.02, 960, 350, 1000); wood(g, () => g.arc(1420, 300, 120, 0, TAU), '#c9572f', 0.5, 1420, 300, 130); wood(g, po(g, [[0, 620], [240, 360], [420, 500], [700, 290], [980, 560], [1180, 430], [1500, 600], [1700, 470], [1920, 600], [1920, 800], [0, 800]]), '#b98a5a', 0.3, 900, 600, 1100); wood(g, po(g, [[0, 700], [420, 590], [900, 690], [1400, 620], [1920, 710], [1920, 1080], [0, 1080]]), '#8f6a3c', -0.06, 960, 800, 1100);
  wood(g, po(g, [[150, 890], [150, 520], [640, 520], [640, 890]]), '#d9a86a', 1.57, 400, 700, 400); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = 156 + i * 97 + (j % 2) * 20, y = 740 + j * 37; wood(g, () => g.roundRect(x, y, 88, 33, 10), ['#8d7a66', '#a69178', '#76624e'][(i + j) % 3], 0.2, x + 40, y + 16, 60); }
  wood(g, po(g, [[90, 540], [220, 360], [580, 360], [710, 540]]), '#5b3420', 1.3, 400, 450, 400); for (let i = 1; i < 13; i++) ln(g, 220 + i * 27.7, 362, 90 + i * 47.7, 538, 'rgba(30,12,6,.45)', 4); wood(g, po(g, [[200, 372], [200, 348], [600, 348], [600, 372]]), '#3b2014', 0, 400, 360, 220); wood(g, () => g.rect(230, 580, 100, 92), '#4a2a1a', 0, 280, 620, 80); ln(g, 280, 580, 280, 672, '#d9a86a', 6); ln(g, 230, 626, 330, 626, '#d9a86a', 6); wood(g, () => g.rect(440, 600, 110, 290), '#7a3a22', 1.57, 495, 740, 180); ci(g, 530, 750, 7, '#e8c894');
  wood(g, po(g, [[640, 470], [1060, 440], [1060, 470], [640, 502]]), '#6b4226', 0, 850, 470, 240); wood(g, () => g.rect(700, 490, 18, 120), '#5b3420', 1.57, 709, 550, 70); });
const cx = 1010, cy = 720, R = 236;
if (!memo.wh) { const o = document.createElement('canvas'); o.width = o.height = 1200; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.translate(300, 300); for (const r of [R, R - 52]) { wood(g, () => { g.arc(0, 0, r, 0, TAU); g.arc(0, 0, r - 24, 0, TAU, true); }, '#7a4a2a', 0.4, 0, 0, 260); } for (let i = 0; i < 8; i++) { g.save(); g.rotate((i / 8) * TAU); wood(g, () => g.rect(0, -9, R - 10, 18), '#a8703f', 0, 120, 0, 130); g.restore(); } for (let i = 0; i < 16; i++) { g.save(); g.rotate((i / 16) * TAU); wood(g, () => g.rect(R - 62, -8, 100, 16), i % 2 ? '#c98f55' : '#b67b45', 0, R, 0, 60); g.restore(); } wood(g, () => g.arc(0, 0, 36, 0, TAU), '#4a2a1a', 0, 0, 0, 40); ci(g, 0, 0, 12, '#d9a86a'); memo.wh = o; }
const flow = (p, n, sp, w, L) => { for (let i = 0; i < n; i++) { const q = fr(i / n + sp * t), m = (u) => { const k = cl(u) * (p.length - 1), a = Math.min(p.length - 2, Math.floor(k)); return [mx(p[a][0], p[a + 1][0], k - a), mx(p[a][1], p[a + 1][1], k - a)]; }, o = (hs(i, 3) - 0.5) * w; const a = m(q), b = m(q + L); c.strokeStyle = ['#f6e7c6', '#dcc39a', '#fff6e0', '#c9a777'][i % 4]; c.lineWidth = 5; op(c, Math.sin(cl(q) * Math.PI) ** 0.4, () => { c.beginPath(); c.moveTo(a[0], a[1] + o); c.lineTo(b[0], b[1] + o); c.stroke(); }); } };
pl(c, [[640, 478], [1062, 448], [1120, 470], [1210, 600], [1240, 760], [1240, 960], [1180, 960], [1170, 760], [1130, 600], [1060, 482], [640, 504]], '#cdb184'); flow([[640, 484], [1060, 454]], 26, 4, 14, 0.12);
c.save(); c.translate(cx, cy); c.rotate((TAU / 8) * t * 2); c.drawImage(memo.wh, -300, -300, 600, 600); c.restore();
for (let i = 0; i < 44; i++) { const q = fr(hs(i, 5) + t * 3), x = mx(1055, 1215, Math.sqrt(q)) + (hs(i, 2) - 0.5) * 36, y = 452 + 480 * q * q, v = 20 + 46 * q; ln(c, x, y, x + 9 * (1 - q), y + v, ['#fff6e0', '#e6d2aa', '#cdb184'][i % 3], 6); }
pl(c, [[640, 925], [900, 905], [1920, 925], [1920, 1080], [0, 1080], [0, 950]], '#a98a5e'); st(c, 'bank', (g) => { wood(g, po(g, [[0, 880], [640, 880], [760, 940], [640, 1010], [0, 1030]]), '#6f4f2c', 0.1, 300, 940, 420); wood(g, () => g.rect(1000, 700, 22, 250), '#4a2a1a', 1.57, 1010, 820, 140); ci(g, 1010, 720, 15, '#2b160c'); });
for (let i = 0; i < 60; i++) { const q = fr(hs(i, 6) + t * 2), y = 950 + 125 * hs(i, 7), x = 720 + q * 1300, w = 60 + 110 * hs(i, 8); op(c, Math.sin(q * Math.PI), () => rr(c, x, y + 5 * Math.sin(q * 20 + i), w, 6, 3, ['#e6d2aa', '#7d6138', '#f6e7c6', '#c9a777'][i % 4])); }
};

/** Kincir air kayu berputar di sebelah rumah batu, gaya marquetry kayu. */
export const X0843WaterMillHamlet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
