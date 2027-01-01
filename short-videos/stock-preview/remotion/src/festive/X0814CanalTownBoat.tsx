// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };
/** Pantulan air: lapisan st() dibalikkan pada garis y0, dihiris dan digoyang. */
const refl = (c, key, y0, h, t, amp, alpha = 0.6, k = 2, sq = 1) => { const o = memo[key], s = 5; c.save(); for (let y = 0; y < h; y += s) { const src = y0 - y / sq - s / sq; if (src < 0) break; c.globalAlpha = alpha * (1 - (0.55 * y) / h); const q = y / h, dx = amp * (0.25 + q) * (Math.sin(y * 0.16 + TAU * k * t) + 0.5 * Math.sin(y * 0.067 - TAU * t)); c.drawImage(o, 0, src * 2, W * 2, (s / sq) * 2, dx, y0 + y, W, s + 0.5); } c.restore(); };



const draw = (c, t) => {
const INK = '#22304a';
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 560, '#2f5c8f', '#8fb4c9', '#f3e3c3')); for (let i = 0; i < 260; i++) { const y = i * 2.3; ln(g, 0, y, W, y + 3, `rgba(20,40,80,${0.05 * hs(i, 1)})`, 1); } });
st(c, 'town', (g) => {
  let x = -40; for (let i = 0; i < 11; i++) { const w = 150 + 90 * hs(i, 3), h = 170 + 130 * hs(i, 5), y = 640 - h, two = h > 235; re(g, x, y, w, h + 10, '#f7efdc'); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x, y, w, h + 10);
    roof(g, x + w / 2, y + 6, w + 46, 58, 16, 0.62, '#33415c', INK, 4); for (let q = -6; q <= 6; q++) ln(g, x + w / 2 + q * w * 0.05, y - 48, x + w / 2 + q * w * 0.078, y + 2, '#5f7090', 3); rr(g, x + w * 0.16, y - 62, w * 0.68, 12, 4, INK);
    const wy = two ? y + 50 : y + 46; for (let q = 0; q < 2; q++) { const wx = x + w * (0.16 + q * 0.42); re(g, wx, wy, w * 0.26, 54, '#b04a34'); for (let a = 1; a < 4; a++) { ln(g, wx + (w * 0.26 * a) / 4, wy, wx + (w * 0.26 * a) / 4, wy + 54, '#f3d9a4', 2.5); ln(g, wx, wy + a * 13.5, wx + w * 0.26, wy + a * 13.5, '#f3d9a4', 2.5); } g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(wx, wy, w * 0.26, 54); }
    if (two) { re(g, x + w * 0.3, 640 - 104, w * 0.4, 110, '#6d3a2c'); g.strokeRect(x + w * 0.3, 640 - 104, w * 0.4, 110); ln(g, x + w * 0.5, 536, x + w * 0.5, 644, INK, 3); for (let s = 0; s < 4; s++) re(g, x + w * 0.24 - s * 5, 640 + s * 9, w * 0.52 + s * 10, 9, s % 2 ? '#c9bca0' : '#e0d4b8'); }
    for (let q = 0; q < 10; q++) ln(g, x + 8 + hs(i, q) * (w - 30), y + 20 + hs(q, i) * (h - 30), x + 22 + hs(i, q) * (w - 30), y + 20 + hs(q, i) * (h - 30), 'rgba(90,80,60,.25)', 2); x += w + (i % 3 === 2 ? 34 : 0); }
  for (const [tx, ty] of [[520, 636], [1500, 636]]) { cu(g, [[tx, ty], [tx - 14, ty - 120], [tx + 24, ty - 210], [tx - 6, ty - 300]], null, INK, 15); for (let i = 0; i < 34; i++) el(g, tx + (hs(i, tx) - 0.5) * 210, ty - 300 + (hs(tx, i) - 0.5) * 150, 40, 22, 0, ['#4d7a62', '#3b6655', '#6b9670'][i % 3], INK, 2); }
  re(g, 0, 640, W, 28, '#a69a84'); for (let i = 0; i < 46; i++) { g.strokeStyle = INK; g.lineWidth = 2.5; g.strokeRect(i * 42, 640, 42, 28); }
});
re(c, 0, 668, W, 412, lg(c, 0, 668, 0, 1080, '#5d93a5', '#2f6486', '#173a63')); refl(c, 'town', 668, 330, t, 8, 0.42, 2);
for (let j = 0; j < 15; j++) { const y = 690 + j * j * 1.85, p = []; for (let x = -40; x <= W + 40; x += 30) p.push([x, y + (2 + j * 0.45) * Math.sin(x * 0.02 + j * 2 + TAU * t * (j % 2 ? 1 : -1))]); cu(c, p, null, j % 3 ? 'rgba(230,240,230,.4)' : 'rgba(15,35,70,.55)', 1.5 + j * 0.2); }
const X = -420 + fr(t + 0.45) * (W + 840), Y = 872 + 5 * wave(t, 3);
for (let i = 1; i < 7; i++) for (const s of [0, 1]) ln(c, X - 130 - i * 62, Y + 26 + s * i * 15, X - 210 - i * 78, Y + 30 + s * i * 19, `rgba(240,248,240,${0.7 - i * 0.1})`, 4);
el(c, X, Y + 52, 330, 20, 0, 'rgba(10,25,55,.4)');
tr(c, X, Y, 0.012 * wave(t, 3, 0.2), 1, 1, () => { c.beginPath(); c.moveTo(-320, -52); c.quadraticCurveTo(-240, 44, -150, 46); c.lineTo(190, 46); c.quadraticCurveTo(290, 30, 345, -40); c.quadraticCurveTo(200, 2, 0, 4); c.quadraticCurveTo(-200, 2, -320, -52); fs(c, '#6e4128', INK, 5); for (let i = 0; i < 3; i++) ln(c, -220 + i * 30, 12 + i * 11, 230 - i * 20, 12 + i * 11, 'rgba(30,20,30,.5)', 3); c.beginPath(); c.moveTo(-130, 8); c.quadraticCurveTo(-120, -106, 10, -106); c.quadraticCurveTo(140, -106, 150, 8); c.closePath(); fs(c, '#c69a58', INK, 5); c.save(); c.clip(); for (let i = -9; i < 11; i++) { ln(c, i * 30, -120, i * 30 + 120, 20, 'rgba(70,45,25,.5)', 3); ln(c, i * 30 + 120, -120, i * 30, 20, 'rgba(70,45,25,.5)', 3); } c.restore(); ln(c, -250, -14, -335 + 24 * wave(t, 4), 76, INK, 9); ci(c, 205, -18, 20, '#d9a441', INK, 4); });
};

/** Sampan berbumbung melintas terusan pekan air gaya cetakan blok kayu. */
export const X0814CanalTownBoat: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
