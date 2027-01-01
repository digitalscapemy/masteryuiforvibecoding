// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f3e2b8', '#c9d09a', '#7fa382')); for (let i = 0; i < 70; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, r = 60 + 140 * hs(i, 3); ci(g, x, y, r, ['rgba(255,246,214,.16)', 'rgba(90,130,96,.14)', 'rgba(226,160,96,.13)'][i % 3]); } for (let i = 0; i < 9; i++) { const x = 30 + i * 240; cu(g, [[x, -20], [x + 26, 400], [x - 20, 1100]], null, 'rgba(92,110,80,.28)', 46 + 40 * hs(i, 4)); } });
const lf = (x, y, a, s, f) => tr(c, x, y, a, s, s, () => { pa(c, 'M0 0 Q36 -26 96 0 Q36 26 0 0', f); ln(c, 6, 0, 84, 0, 'rgba(255,255,255,.3)', 3); }); const F1 = '#c9582c', F2 = '#3f2620', F3 = '#fbeedb';
const fur = (p, w, f, l = 15, sd = 1) => { for (let i = 1; i < p.length; i++) { const a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]), W0 = typeof w === 'function' ? w(i / p.length) : w; for (let q = 0; q < 7; q++) { const u = hs(i * 9 + q, sd) * 2 - 1, x = mx(p[i - 1][0], p[i][0], hs(q, i)) - Math.sin(a) * W0 * u, y = mx(p[i - 1][1], p[i][1], hs(q, i)) + Math.cos(a) * W0 * u, b = a + u * 0.6; ln(c, x, y, x + Math.cos(b) * l, y + Math.sin(b) * l, f(hs(i, q + 4), i), 2.6); } } };
const tA = 0.34 * wave(t, 2), TP = []; { let x = 560, y = 560, a = 1.9; TP.push([x, y]); for (let i = 0; i < 26; i++) { const k = i / 26; a += -0.022 + (tA * 0.11) * (0.3 + k) + 0.012 * Math.sin(TAU * 2 * t - k * 4); x += Math.cos(a) * 15.5; y += Math.sin(a) * 15.5; TP.push([x, y]); } } const tw = (k) => 27 + 24 * Math.sin(Math.PI * (k * 0.86 + 0.08)); for (let i = 1; i < TP.length; i++) ln(c, ...TP[i - 1], ...TP[i], Math.floor(i / 3.2) % 2 ? '#e9a46a' : '#b5481f', tw(i / 26) * 2); fur(TP, tw, (h, i) => Math.floor(i / 3.2) % 2 ? mc('#e9a46a', '#fbe0b8', h) : mc('#b5481f', '#7a2c14', h), 20, 3);
st(c, 'br', (g) => { const P = [[-40, 720], [300, 650], [700, 640], [1100, 610], [1360, 560], [1560, 470]]; cu(g, P.map(([x, y]) => [x + 6, y + 18]), null, 'rgba(50,40,20,.3)', 92); cu(g, P, null, '#6b4a34', 88); cu(g, P.map(([x, y]) => [x, y - 14]), null, '#8a6246', 46); for (let i = 0; i < 90; i++) { const u = hs(i, 5), x = -20 + u * 1500, y = 690 - u * 180 + (hs(i, 6) - 0.5) * 60; cu(g, [[x, y], [x + 40, y - 5], [x + 90, y - 9]], null, hs(i, 7) > 0.5 ? 'rgba(50,30,20,.3)' : 'rgba(210,170,130,.3)', 3); } for (let i = 0; i < 240; i++) { const u = hs(i, 8), x = -20 + u * 1420, y = 658 - u * 130 - 20 * hs(i, 9) + (u > 0.7 ? -(u - 0.7) * 120 : 0); ci(g, x, y, 7 + 9 * hs(i, 10), ['#7f9a4a', '#98b35c', '#66823c'][i % 3]); } cu(g, [[1360, 560], [1440, 640], [1560, 690]], null, '#6b4a34', 24); });
const b = 0.018 * wave(t, 2, 0.1); tr(c, 820, 610, 0, 1, 1 + b, () => { c.beginPath(); c.moveTo(-290, 10); c.bezierCurveTo(-330, -130, -180, -190, -40, -176); c.bezierCurveTo(80, -170, 190, -140, 210, -40); c.lineTo(200, 26); c.closePath(); c.fillStyle = lg(c, 0, -190, 0, 30, '#dd7038', F1, '#93381a'); c.fill(); for (let i = 0; i < 420; i++) { const x = -290 + 480 * hs(i, 11), top = -178 * Math.sin(Math.PI * cl((x + 330) / 560)) ** 0.6, y = mx(top + 8, 10, hs(i, 12)); ln(c, x, y, x - 17, y + 9, mc('#8f3518', '#f09a5c', hs(i, 13), 0.7), 2.6); } });
for (const [x, y, a] of [[640, 640, 0.15], [1010, 618, -0.06]]) tr(c, x, y, a + 0.05 * wave(t, 2, x), 1, 1, () => { rr(c, -36, -30, 72, 150, 34, F2); for (let i = 0; i < 40; i++) ln(c, -30 + 60 * hs(i, 1), -20 + 120 * hs(i, 2), -32 + 60 * hs(i, 1), 0 + 120 * hs(i, 2), 'rgba(120,80,66,.6)', 2.4); for (let q = -1; q < 2; q++) ln(c, q * 19, 102, q * 20, 124, '#1b0f0c', 7); });
tr(c, 1030, 540, 0.1 + 0.012 * wave(t, 2, 0.15), 1, 1 + b * 0.5, () => { for (const s of [-1, 1]) { const tw2 = 0.24 * pulse(t, 0.34, 0.012) * (s > 0 ? 1 : 0); tr(c, s * 98, -92, s * 0.5 + tw2, 1, 1, () => { pa(c, 'M-46 30 Q-50 -52 0 -84 Q50 -52 46 30 Z', F3); pa(c, 'M-28 26 Q-30 -32 0 -56 Q30 -32 28 26 Z', F2); }); } el(c, 0, 0, 158, 116, 0, F1); for (let i = 0; i < 240; i++) { const a = hs(i, 1) * TAU, r = Math.sqrt(hs(i, 2)), x = Math.cos(a) * r * 150, y = Math.sin(a) * r * 108; ln(c, x, y, x + Math.cos(a) * 15, y + Math.sin(a) * 15, mc('#8f3518', '#f09a5c', hs(i, 3), 0.7), 2.6); } for (const s of [-1, 1]) { el(c, s * 92, 34, 50, 42, s * -0.5, F3); pa(c, `M${s * 34} -66 Q${s * 66} -88 ${s * 98} -52 Q${s * 66} -46 ${s * 34} -66`, F3); pa(c, `M${s * 54} 0 Q${s * 70} 40 ${s * 56} 92 Q${s * 40} 46 ${s * 40} 4 Z`, '#8f3518'); cu(c, [[s * 42, -8], [s * 62, 6], [s * 84, -10]], null, F2, 8); } el(c, 0, 48, 58, 44, 0, F3); el(c, 0, 28, 20, 14, 0, '#1b0f0c'); cu(c, [[0, 42], [-12, 62], [-28, 56]], null, F2, 4.5); cu(c, [[0, 42], [12, 62], [28, 56]], null, F2, 4.5); for (const s of [-1, 1]) for (let q = 0; q < 3; q++) ln(c, s * 46, 46 + q * 9, s * 116, 36 + q * 18, 'rgba(255,255,255,.75)', 2.4); });
for (let i = 0; i < 3; i++) { const q = fr(i / 3 + t); op(c, 0.8 * Math.sin(q * Math.PI), () => ci(c, 1180 + 110 * q + 16 * Math.sin(q * 9), 430 - 190 * q, 9 + 15 * q, null, '#fffaf0', 5)); } for (const [x, y, a, s, f, p] of [[1560, 470, -0.9, 1.5, '#4f7a4a', 0], [1560, 470, -0.2, 1.6, '#6a9a58', 0.2], [1560, 470, 0.5, 1.4, '#3f6a44', 0.4], [1560, 690, 0.1, 1.4, '#6a9a58', 0.6], [1560, 690, 0.8, 1.2, '#4f7a4a', 0.8], [1440, 530, -1.4, 1.1, '#6a9a58', 0.5]]) lf(x, y, a + 0.06 * wave(t, 2, p), s, f);
st(c, 'fl', (g) => { const r = mulberry32(6); for (let i = 0; i < 30000; i++) { const x = r() * W, y = r() * H, a = r() * 3; g.strokeStyle = r() > 0.5 ? `rgba(255,250,235,${0.12 * r()})` : `rgba(50,30,20,${0.1 * r()})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke(); } });
};

/** Panda merah tidur di dahan dengan ekor berbelang berayun. */
export const X0934RedPandaTail: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
