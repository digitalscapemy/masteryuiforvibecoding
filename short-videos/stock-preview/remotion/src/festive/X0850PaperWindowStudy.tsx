// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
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
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'wall', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#232f4c', '#33415f', '#2a3550')); for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) rr(g, i * 104 - (j % 2) * 52, j * 56, 99, 51, 3, `rgba(170,190,230,${0.02 + 0.05 * hs(i, j)})`); });
const fl = 0.93 + 0.04 * wave(t, 3) + 0.03 * wave(t, 7, 0.3); re(c, 420, 150, 1080, 760, '#f4c67a'); re(c, 420, 150, 1080, 760, rg(c, 1120, 640, 900, `rgba(255,240,190,${fl})`, 'rgba(255,205,120,.5)', 'rgba(205,120,50,.55)'));
cp(c, () => c.rect(420, 150, 1080, 760), () => {
  const SHW = 'rgba(112,58,28,', br = (x, y, a, l, w, d, ph) => { if (d > 5) return; const s = 0.022 * d * wave(t, 1, ph) + 0.01 * d * wave(t, 2, ph * 2), A = a + s, X = x + Math.cos(A) * l, Y = y + Math.sin(A) * l; ln(c, x, y, X, Y, SHW + '.62)', w); if (d > 1) for (let i = 0; i < 2; i++) { const u = 0.35 + 0.45 * i; blos(c, mx(x, X, u) + 8 * (i ? 1 : -1), mx(y, Y, u) - 8, 15 - d, ph * 9 + i, SHW + '.5)', SHW + '.2)'); } br(X, Y, a - 0.42 + 0.3 * (hs(d, x) - 0.5), l * 0.76, w * 0.66, d + 1, ph + 0.13); if (d < 4) br(X, Y, a + 0.55 + 0.3 * (hs(x, d) - 0.5), l * 0.64, w * 0.55, d + 1, ph + 0.31); };
  br(390, 560, -0.52, 230, 25, 0, 0.1); br(400, 760, -0.18, 130, 15, 1, 0.5);
  const D = 'rgba(92,44,22,.82)'; re(c, 420, 850, 1080, 70, D); c.fillStyle = D; c.beginPath(); c.moveTo(1052, 850); c.bezierCurveTo(1000, 800, 1020, 716, 1100, 712); c.lineTo(1190, 712); c.bezierCurveTo(1270, 716, 1290, 800, 1240, 850); c.closePath(); c.fill(); rr(c, 1096, 694, 98, 20, 8, D); ci(c, 1145, 684, 12, D); cu(c, [[1262, 796], [1306, 786], [1330, 726], [1350, 718]], null, D, 20); c.lineWidth = 13; c.strokeStyle = D; c.beginPath(); c.arc(1145, 712, 92, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); for (const x of [880, 956]) { c.beginPath(); c.moveTo(x - 32, 796); c.lineTo(x + 32, 796); c.quadraticCurveTo(x + 28, 850, x, 850); c.quadraticCurveTo(x - 28, 850, x - 32, 796); c.fill(); }
  for (const [x, y, s] of [[1352, 706, 1], [880, 786, 0.6], [956, 786, 0.6]]) for (let j = 0; j < 2; j++) { const p = []; for (let i = 0; i <= 26; i++) { const k = i / 26; p.push([x + (26 * Math.sin(k * 8 - TAU * 2 * t + j * 2) * k + j * 16 * k) * s * 1.5, y - k * 300 * s]); } for (let i = 1; i < p.length; i++) { const k = i / 26; ln(c, ...p[i - 1], ...p[i], `rgba(140,76,38,${0.26 * Math.sin(k * Math.PI)})`, (8 + 26 * k) * s); } } });
st(c, 'frame', (g) => { const F = (x, y, w, h) => { re(g, x + 5, y + 7, w, h, 'rgba(70,30,10,.28)'); re(g, x, y, w, h, '#5a2f1f'); re(g, x, y, w, Math.min(h, 3), '#8a5236'); }; for (let i = 1; i < 6; i++) F(420 + i * 180 - 5, 150, 10, 760); for (let j = 1; j < 4; j++) F(420, 150 + j * 190 - 5, 1080, 10); for (const [x, y] of [[600, 340], [1320, 340], [600, 720], [1320, 720]]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.lineWidth = 9; g.strokeStyle = '#5a2f1f'; g.strokeRect(-62, -62, 124, 124); g.restore(); } g.lineWidth = 40; g.strokeStyle = '#4a2418'; g.strokeRect(400, 130, 1120, 800); g.lineWidth = 7; g.strokeStyle = '#8a5236'; g.strokeRect(424, 154, 1072, 752); g.strokeRect(378, 108, 1164, 844); re(g, 340, 945, 1240, 34, '#4a2418'); const p = []; for (let x = 330; x <= 1590; x += 15) p.push([x, 944 - 16 - 10 * Math.sin(x * 0.02) - 8 * Math.sin(x * 0.051)]); pl(g, [...p, [1594, 958], [326, 958]], '#eaf1fb'); const q = []; for (let x = 360; x <= 1560; x += 15) q.push([x, 106 - 12 - 8 * Math.sin(x * 0.017 + 1)]); pl(g, [...q, [1560, 116], [360, 116]], '#eaf1fb'); });
ci(c, 960, 560, 1100, rg(c, 960, 560, 1100, 'rgba(255,190,100,.16)', 'rgba(255,170,90,0)'));
for (let i = 0; i < 190; i++) { const z = hs(i, 4), q = fr(hs(i, 1) + t * (1 + Math.floor(z * 2.5))), x = fr(hs(i, 2) + 0.03 * wave(t, 1, hs(i, 5)) + 0.05 * q) * (W + 60) - 30; ci(c, x, q * 1130 - 25, 2 + 5 * z, `rgba(240,246,255,${0.5 + 0.45 * z})`); }
};

/** Bayang dahan dan set teh di balik tingkap berkertas pada malam bersalji. */
export const X0850PaperWindowStudy: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
