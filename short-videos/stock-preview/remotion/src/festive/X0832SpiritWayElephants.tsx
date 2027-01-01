// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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

const ele = (g, x, y, s, d, tone) => tr(g, x, y, 0, s * d, s, () => { const body = () => { g.beginPath(); g.moveTo(-118, 0); g.lineTo(-114, -96); g.bezierCurveTo(-130, -190, -70, -232, 10, -222); g.bezierCurveTo(40, -250, 92, -256, 118, -214); g.bezierCurveTo(150, -180, 150, -130, 146, -70); g.bezierCurveTo(146, -30, 160, -22, 176, -30); g.lineTo(178, -10); g.bezierCurveTo(140, 6, 118, -20, 116, -74); g.lineTo(108, -112); g.bezierCurveTo(96, -96, 84, -92, 78, -90); g.lineTo(80, 0); g.lineTo(26, 0); g.lineTo(22, -70); g.quadraticCurveTo(-20, -56, -60, -70); g.lineTo(-62, 0); g.closePath(); }; el(g, 20, 8, 190, 20, 0, 'rgba(30,45,35,.35)'); rr(g, -150, -4, 310, 46, 5, sh(tone, -0.1)); rr(g, -150, -4, 310, 11, 4, sh(tone, 0.3)); body(); g.fillStyle = lg(g, -80, -250, 60, 20, sh(tone, 0.42), tone, sh(tone, -0.5)); g.fill(); g.save(); g.clip(); const q = mulberry32(Math.round(x)); for (let i = 0; i < 2600; i++) { const a = -140 + 330 * q(), b = -250 + 260 * q(), k = (b + 250) / 260 * 0.6 + (a > 20 ? 0.25 : 0.1); if (q() < k) ci(g, a, b, 1 + q(), `rgba(25,38,34,${0.5})`); else if (q() > 0.75) ci(g, a, b, 1.1, 'rgba(255,255,240,.5)'); } g.restore(); body(); g.strokeStyle = 'rgba(30,42,38,.65)'; g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(52, -216); g.bezierCurveTo(10, -190, 20, -120, 62, -110); g.bezierCurveTo(86, -130, 88, -190, 70, -216); g.closePath(); g.fillStyle = lg(g, 20, -200, 80, -110, sh(tone, 0.3), sh(tone, -0.3)); g.fill(); g.stroke(); ci(g, 104, -178, 5, '#26332e'); cu(g, [[112, -120], [136, -108], [152, -122]], null, '#efeadb', 9); ln(g, -116, -150, -128, -80, 'rgba(30,42,38,.65)', 6); });

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 760, '#dfe9d8', '#f6f1da', '#dfe4cb')); ci(g, 960, 430, 520, rg(g, 960, 430, 520, 'rgba(255,250,220,1)', 'rgba(255,246,210,0)')); for (let j = 5; j > 0; j--) for (const s of [-1, 1]) { const k = 1 / j, x = 960 + s * (160 + 760 * k), h = 260 + 560 * k; for (let i = 0; i < 46; i++) ci(g, x + s * 60 * k + (hs(i, j) - 0.5) * 460 * k, 560 - h * (0.35 + 0.65 * hs(j, i)), (22 + 50 * hs(i, 4)) * (0.35 + k), mc('#cfdcc0', '#4f7350', k * (0.5 + 0.5 * hs(i, 7)))); pl(g, [[x - 12 * k, 560 + 60 * k], [x - 7 * k, 560 - h * 0.5], [x + 7 * k, 560 - h * 0.5], [x + 14 * k, 560 + 60 * k]], mc('#c9d2ba', '#4b4a3a', k)); } re(g, 0, 560, W, 520, lg(g, 0, 560, 0, 1080, '#d9ddb9', '#9db27a', '#6f8c56')); pl(g, [[930, 560], [990, 560], [1560, 1080], [360, 1080]], lg(g, 0, 560, 0, 1080, '#f3eed9', '#cfc6ac', '#a89f86')); re(g, 0, 470, W, 170, lg(g, 0, 470, 0, 640, 'rgba(250,247,226,0)', 'rgba(250,247,226,.95)', 'rgba(250,247,226,0)')); for (let i = 1; i < 12; i++) { const k = (i / 12) ** 2; ln(g, 930 - 570 * k, 560 + 520 * k, 990 + 570 * k, 560 + 520 * k, 'rgba(90,84,66,.35)', 1 + 3 * k); } for (let i = -2; i < 3; i++) ln(g, 960 + i * 10, 560, 960 + i * 200, 1080, 'rgba(90,84,66,.25)', 2); spk(g, 9000, 4, '#3a4a30', 0.14, 2.2); });
const mist = (y, h, n, a, d) => { for (let i = 0; i < n; i++) { const q = fr(i / n + hs(i, y) * 0.1 + d * t); op(c, a * (0.7 + 0.3 * hs(i, 2)), () => tr(c, -600 + q * 3120, y + 40 * (hs(i, 5) - 0.5), 0, 1, h / 560, () => ci(c, 0, 0, 560, rg(c, 0, 0, 560, 'rgba(252,250,236,.95)', 'rgba(252,250,236,0)')))); } };
[0.24, 0.38, 0.62, 1.05].forEach((k, i) => { st(c, 'e' + i, (g) => { const T = mc('#dfe3d2', '#8d958c', sm(0.1, 0.9, k)); for (const s of [-1, 1]) ele(g, 960 + s * (70 + 690 * k), 562 + 375 * k, k * 1.28, -s, '#' + hx(T).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')); }); mist(580 + 330 * k, 70 + 120 * k, 4, 0.6 - i * 0.1, i % 2 ? 1 : -1); });
for (let i = 0; i < 4; i++) op(c, 0.3 + 0.2 * wave(t, 1, i * 0.27), () => pl(c, [[700 + i * 170, -10], [790 + i * 170, -10], [560 + i * 330, 1080], [300 + i * 300, 1080]], lg(c, 0, 0, 0, 900, 'rgba(255,250,214,.7)', 'rgba(255,250,214,0)')));
for (let i = 0; i < 20; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2))), x = hs(i, 2) * W + 60 * Math.sin(q * 9 + i), y = -30 + q * 1140; el(c, x, y, 10, 5 * Math.cos(q * 22 + i), q * 12 + i, ['#d9a441', '#b9843a', '#8fa35a'][i % 3]); }
};

/** Jalan kebesaran berbaris gajah batu, kabus pagi bergerak antara arca. */
export const X0832SpiritWayElephants: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
