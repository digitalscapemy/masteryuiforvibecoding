// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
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
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#f5d9a8', '#fbeed2', '#fdf8ec')); ci(g, 420, 260, 110, '#fff'); for (let i = 0; i < 5; i++) ci(g, 420, 260, 140 + i * 50, 'rgba(255,255,255,.14)'); re(g, 0, 960, W, 120, lg(g, 0, 960, 0, 1080, '#d9b684', '#b88c5c')); for (let i = 0; i < 9; i++) { const x = 90 + i * 220; g.beginPath(); g.ellipse(x, 1010, 62, 16, 0, 0, TAU); if (i % 3 === 1) { rr(g, x - 64, 1004, 128, 80, 12, '#8a5a3a'); el(g, x, 1006, 64, 17, 0, '#6b4028'); el(g, x, 1008, 54, 12, 0, '#1b3a8a'); } } spk(g, 7000, 5, '#8a6030', 0.12, 2); });
const MO = [(x, y, s) => blos(c, x, y, s, 0.3, '#eef4fb', '#1f4aa0', 6), (x, y, s) => { ci(c, x, y, s * 0.8, null, '#eef4fb', 5); ci(c, x, y, s * 0.4, '#eef4fb'); }, (x, y, s) => { for (let q = 0; q < 8; q++) ci(c, x + Math.cos((q / 8) * TAU) * s * 0.75, y + Math.sin((q / 8) * TAU) * s * 0.75, s * 0.15, '#eef4fb'); ci(c, x, y, s * 0.2, '#eef4fb'); }, (x, y, s) => { pl(c, [[x, y - s], [x + s * 0.6, y], [x, y + s], [x - s * 0.6, y]], null, '#eef4fb', 5); ci(c, x, y, s * 0.2, '#eef4fb'); }];
const sheet = (x0, w, y0, h, f, n, d, mo) => { const P = (u, v) => { const a = v ** 1.3, q = TAU * (v * 0.9 + u * 0.35 - t * 2 + n * 0.23); return [x0 + u * w + a * (38 * d * Math.sin(q) + 46 * d * (0.6 + 0.4 * wave(t, 1, n * 0.3))), y0 + v * h - a * 24 * d * Math.sin(q + 1)]; }; const C2 = 16; op(c, 0.2, () => { const a = [], b = []; for (let i = 0; i <= 12; i++) { a.push(P(0, i / 12)); b.push(P(1, i / 12)); } pl(c, [...a, ...b.reverse()].map(([x, y]) => [x + 20, y + 20]), '#3a2a1a'); });
  for (let i = 0; i < C2; i++) { const u0 = i / C2, u1 = (i + 1.05) / C2, a = [], b = []; for (let j = 0; j <= 18; j++) { a.push(P(u0, j / 18)); b.push(P(Math.min(1, u1), j / 18)); } const st2 = []; for (let j = 0; j <= 10; j++) { const v = j / 10, s = Math.cos(TAU * (v * 0.9 + u0 * 0.35 - t * 2 + n * 0.23)) * v + 0.35 * Math.sin(u0 * 15 + n + v * 2); st2.push([v, sh(f, s * 0.24)]); } pl(c, [...a, ...b.reverse()], lg(c, 0, y0, 0, y0 + h, ...st2)); }
  const R = Math.round(h / 105), Q = Math.max(2, Math.round(w / 100)); for (let j = 0; j < R; j++) for (let i = 0; i < Q; i++) { const [x, y] = P((i + 0.5) / Q, (j + 0.6) / R); op(c, 0.9, () => MO[mo](x, y, 31)); } for (const v of [0.04, 0.965]) { const p = []; for (let i = 0; i <= 12; i++) p.push(P(i / 12, v)); cu(c, p, null, '#eef4fb', 6); } };
const pole = (x, y, w2) => { ln(c, x, y, x + 14, 985, '#9c7a3e', 15); ln(c, x - 3, y, x + 11, 985, '#e0bf7c', 5); ln(c, x + w2, y, x + w2 - 14, 985, '#9c7a3e', 15); ln(c, x + w2 - 3, y, x + w2 - 17, 985, '#e0bf7c', 5); ln(c, x - 40, y + 14, x + w2 + 40, y + 14, '#9c7a3e', 15); ln(c, x - 40, y + 10, x + w2 + 40, y + 10, '#e0bf7c', 5); };
pole(900, 250, 860); sheet(960, 210, 262, 470, '#4f7fd0', 0, 0.7, 1); sheet(1210, 220, 262, 540, '#2f5fb8', 1, 0.7, 2); sheet(1470, 230, 262, 440, '#6f9ae0', 2, 0.7, 3);
pole(620, 130, 1230); sheet(680, 300, 144, 700, '#1f4aa0', 3, 1, 0); sheet(1030, 330, 144, 640, '#16357d', 4, 1, 3); sheet(1420, 320, 144, 740, '#2456b4', 5, 1, 0);
};

/** Helaian kain celup nila di ampaian tinggi mengembung ditiup angin. */
export const X0861DyedClothYard: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
