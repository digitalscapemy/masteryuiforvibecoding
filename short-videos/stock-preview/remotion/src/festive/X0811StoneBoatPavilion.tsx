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
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };
/** Pantulan air: lapisan st() dibalikkan pada garis y0, dihiris dan digoyang. */
const refl = (c, key, y0, h, t, amp, alpha = 0.6, k = 2, sq = 1) => { const o = memo[key], s = 5; c.save(); for (let y = 0; y < h; y += s) { const src = y0 - y / sq - s / sq; if (src < 0) break; c.globalAlpha = alpha * (1 - (0.55 * y) / h); const q = y / h, dx = amp * (0.25 + q) * (Math.sin(y * 0.16 + TAU * k * t) + 0.5 * Math.sin(y * 0.067 - TAU * t)); c.drawImage(o, 0, src * 2, W * 2, (s / sq) * 2, dx, y0 + y, W, s + 0.5); } c.restore(); };



const draw = (c, t) => {
st(c, 'sky', (g) => { re(g, 0, 0, W, 660, lg(g, 0, 0, 0, 660, '#dcebe4', '#f4f1dd', '#f9e3c5')); for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 24) p.push([x, 560 + j * 34 - (90 - j * 22) * (0.5 + 0.5 * Math.sin(x * 0.0035 + j * 1.9)) - 20 * Math.sin(x * 0.011 + j)]); pl(g, [...p, [W, 660], [0, 660]], ['#bcd6cf', '#9cc2b7', '#7bab9b'][j]); } for (let i = 0; i < 120; i++) { const x = i * 16.3; el(g, x, 652 - 8 * hs(i, 1), 16, 9 + 15 * hs(i, 2), 0, ['#6a9b83', '#5b8d77', '#7cab8c'][i % 3]); } re(g, 0, 650, W, 430, lg(g, 0, 650, 0, 1080, '#b9dccf', '#6fae9f', '#2f7a72')); spk(g, 5000, 2, '#50705f', 0.12, 2); });
st(c, 'boat', (g) => {
  const m = '#f2ede2', d = '#c9c0ae';
  g.beginPath(); g.moveTo(420, 560); g.quadraticCurveTo(500, 610, 520, 660); g.lineTo(1390, 660); g.quadraticCurveTo(1450, 600, 1530, 540); g.lineTo(1500, 590); g.lineTo(1400, 590); g.lineTo(560, 590); g.lineTo(490, 575); g.closePath(); g.fillStyle = lg(g, 0, 540, 0, 660, '#fffaf0', d, '#9d9684'); g.fill();
  for (let i = 0; i < 7; i++) ln(g, 590 + i * 120, 592, 590 + i * 120, 658, 'rgba(120,110,90,.4)', 2); ln(g, 515, 625, 1420, 625, 'rgba(120,110,90,.35)', 2);
  for (let i = 0; i < 18; i++) { re(g, 560 + i * 48, 556, 12, 36, m); ci(g, 566 + i * 48, 552, 8, '#fffdf6'); } re(g, 556, 564, 836, 8, '#fffdf6'); re(g, 556, 586, 850, 10, d);
  const fl = (x0, n, w, y, h, cl2) => { for (let i = 0; i < n; i++) { const x = x0 + i * w; rr(g, x, y, w - 14, h, [w / 2, w / 2, 0, 0], cl2[i % cl2.length]); g.save(); g.beginPath(); g.roundRect(x, y, w - 14, h, [w / 2, w / 2, 0, 0]); g.clip(); ln(g, x + w / 2 - 7, y, x + w / 2 - 7, y + h, m, 5); ln(g, x, y + h * 0.5, x + w, y + h * 0.5, m, 5); pl(g, [[x, y], [x + 24, y], [x - 20, y + h], [x - 50, y + h]], 'rgba(255,255,255,.35)'); g.restore(); rr(g, x, y, w - 14, h, [w / 2, w / 2, 0, 0], null, '#b5452f', 5); } };
  re(g, 660, 430, 610, 160, m); fl(678, 8, 74, 452, 132, ['#e2664a', '#e9b64a', '#3f93a0', '#62a86d']); re(g, 640, 412, 650, 22, d); re(g, 640, 408, 650, 9, '#fffdf6');
  re(g, 760, 290, 410, 122, m); fl(776, 6, 66, 304, 102, ['#3f93a0', '#e2664a', '#62a86d', '#e9b64a']); for (let i = 0; i < 14; i++) re(g, 648 + i * 49.5, 384, 7, 26, '#b5452f'); re(g, 644, 382, 116, 6, '#b5452f'); re(g, 1172, 382, 116, 6, '#b5452f');
  roof(g, 965, 292, 560, 116, 44, 0.5, '#62767a'); for (let i = -10; i <= 10; i++) ln(g, 965 + i * 13, 180, 965 + i * 24, 280, 'rgba(40,55,60,.5)', 4); rr(g, 815, 166, 300, 16, 8, '#4e6064'); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(965 + s * 140, 172); g.quadraticCurveTo(965 + s * 178, 166, 965 + s * 172, 132); g.strokeStyle = '#4e6064'; g.lineWidth = 11; g.stroke(); }
});
refl(c, 'boat', 660, 420, t, 9, 0.62, 2);
for (let i = 0; i < 90; i++) { const y = 668 + 400 * hs(i, 2) ** 1.4, q = fr(hs(i, 1) + t * (i % 2 ? 1 : -1) * 0 + 0.012 * wave(t, 1, hs(i, 4))), w = (30 + 130 * hs(i, 3)) * (0.5 + (y - 660) / 420); op(c, 0.28 + 0.24 * wave(t, 1 + (i % 2), hs(i, 5)), () => rr(c, q * (W + 200) - 150, y, w, 3, 2, '#f7fff4')); }
for (let b = 0; b < 15; b++) { const x0 = 1500 + b * 32, L = 300 + 330 * hs(b, 8), p = []; for (let i = 0; i <= 22; i++) { const k = i / 22; p.push([x0 - 30 * k + (wave(t, 1, hs(b, 1) * 0.3 - k * 0.25) * 34 + 18 * wave(t, 2, k)) * k * k, -20 + L * k]); } cu(c, p, null, '#8a9a55', 2.4); for (let i = 3; i < 23; i++) for (const s of [-1, 1]) { const [x, y] = p[i]; el(c, x + s * 7, y + 6, 13, 3.6, Math.PI / 2 - s * 0.45, i % 2 ? '#9dbd58' : '#7ea748'); } }
};

/** Wakaf batu berbentuk perahu atas tasik, pantulan beriak. */
export const X0811StoneBoatPavilion: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
