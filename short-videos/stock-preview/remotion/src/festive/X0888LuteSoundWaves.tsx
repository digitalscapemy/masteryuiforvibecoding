// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#0b1f26', '#0f3a42', '#0b1f26')); const X = 640, Y = 690, G = '#e9b957';
c.save(); c.beginPath(); c.rect(0, 0, W, 860); c.clip(); for (let i = 0; i < 48; i++) { const a = Math.PI + (i / 47) * Math.PI, b = 0.5 + 0.5 * Math.sin(TAU * (3 * t - i / 8)); pl(c, [[X, Y], [X + Math.cos(a - 0.014) * 1700, Y + Math.sin(a - 0.014) * 1700], [X + Math.cos(a + 0.014) * 1700, Y + Math.sin(a + 0.014) * 1700]], `rgba(233,185,87,${0.05 + 0.13 * b})`); } for (let i = 0; i < 13; i++) { const q = fr(i / 13 + t * 2), r = 210 + q * 1350; op(c, 0.9 * Math.sin(q * Math.PI) ** 0.6, () => { c.beginPath(); const am = 24 * (1 - q) + 4; for (let s = 0; s <= 150; s++) { const a = Math.PI + (s / 150) * Math.PI, R = r + am * Math.sin(a * 22 + i * 2.4 + TAU * 2 * t) * Math.sin((s / 150) * Math.PI); c.lineTo(X + Math.cos(a) * R, Y + Math.sin(a) * R); } c.strokeStyle = i % 3 ? G : '#57b8a8'; c.lineWidth = 2 + 6 * (1 - q); c.stroke(); }); } c.restore();
for (let j = 0; j < 5; j++) { const y = 800 + j * 58; for (let i = -1; i < 9; i++) { const w = 300 - j * 8, x = i * w + (j % 2) * w * 0.5 - 30 + (j % 2 ? -1 : 1) * 16 * wave(t, 1), R = w * 0.56; for (let q = 0; q < 5; q++) { const r = R * (1 - q * 0.19) + 3 * wave(t, 2, i * 0.13 + j * 0.2 + q * 0.1); c.beginPath(); c.arc(x, y + R * 0.72, Math.max(2, r), Math.PI, 0); c.closePath(); c.fillStyle = q % 2 ? '#14555c' : ['#0b2a33', '#0f3a42', '#0c303a'][j % 3]; c.fill(); c.strokeStyle = G; c.lineWidth = q ? 2.5 : 5; c.stroke(); } } }
const s = 1 + 0.008 * wave(t, 6); tr(c, X, 590, 0.02 * wave(t, 2), s, s, () => { c.save(); c.shadowColor = 'rgba(0,10,15,.7)'; c.shadowBlur = 50; c.shadowOffsetX = 18; c.shadowOffsetY = 22; const bd = () => { c.beginPath(); c.moveTo(-36, -250); c.bezierCurveTo(-60, -130, -182, -40, -182, 130); c.bezierCurveTo(-182, 270, -80, 316, 0, 316); c.bezierCurveTo(80, 316, 182, 270, 182, 130); c.bezierCurveTo(182, -40, 60, -130, 36, -250); c.closePath(); }; bd(); c.fillStyle = '#7d3418'; c.fill(); c.restore(); bd(); c.fillStyle = lg(c, -182, 0, 182, 0, '#f2c46a', '#e0a24a', '#b06c2c'); c.fill(); c.save(); c.clip(); for (let i = -7; i < 8; i++) cu(c, [[i * 8, -250], [i * 22, 0], [i * 27, 320]], null, 'rgba(110,55,15,.16)', 3); pl(c, [[0, -260], [200, -260], [200, 330], [0, 330]], 'rgba(90,35,8,.14)'); c.restore(); bd(); c.strokeStyle = '#3a140a'; c.lineWidth = 11; c.stroke(); c.strokeStyle = G; c.lineWidth = 4; c.stroke(); pl(c, [[-30, -240], [30, -240], [24, -430], [-24, -430]], '#3a140a'); for (let i = 0; i < 5; i++) pl(c, [[-34, -236 + i * 40], [34, -236 + i * 40], [26, -262 + i * 40], [-26, -262 + i * 40]], i % 2 ? '#f4e6c4' : '#57b8a8', '#3a140a', 2); for (let i = 0; i < 11; i++) { const y = -24 + i * 19, w = 46 + i * 4; rr(c, -w, y, w * 2, 7, 3, '#f4e6c4', '#3a140a', 1.5); } pl(c, [[-26, -430], [26, -430], [40, -470], [22, -520], [-22, -520], [-40, -470]], '#3a140a', G, 4); blos(c, 0, -474, 20, 0, G, '#c9432f'); for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { rr(c, d > 0 ? 30 : -96, -410 + i * 46, 66, 15, 7, '#3a140a', G, 2); ci(c, d * 100, -402 + i * 46, 11, G); } for (const d of [-1, 1]) { pa(c, `M${d * 74} 150 C${d * 44} 130 ${d * 44} 200 ${d * 74} 186`, null, '#3a140a', 9); } rr(c, -92, 228, 184, 22, 9, '#3a140a', G, 3); for (let i = 0; i < 4; i++) { const x = -27 + i * 18, a = 5 * Math.exp(-fr(t * 4 - i / 4) * 4) * Math.sin(TAU * 40 * t + i), p = []; for (let j = 0; j <= 20; j++) p.push([x * (0.6 + 0.4 * (j / 20)) + a * Math.sin((j / 20) * Math.PI), -430 + j * 33.4]); cu(c, p, null, '#fff6dc', 2.6); } });
st(c, 'fr', (g) => { g.strokeStyle = '#e9b957'; g.lineWidth = 6; g.strokeRect(34, 34, W - 68, H - 68); g.lineWidth = 2; g.strokeRect(50, 50, W - 100, H - 100); for (const [x, y, a] of [[34, 34, 0], [W - 34, 34, 1], [W - 34, H - 34, 2], [34, H - 34, 3]]) { g.save(); g.translate(x, y); g.rotate((a * TAU) / 4); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(0, 0, 30 + i * 24, 0, TAU / 4); g.lineWidth = i ? 3 : 8; g.stroke(); } g.restore(); } });
};

/** Kecapi pir art deco memancarkan gelombang yang menjadi bukit. */
export const X0888LuteSoundWaves: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
