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
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'sky', (g) => re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#7b1f3a', '#d4472f', '#f58a3c', '#ffd07a')));
const sy = 520 + 26 * wave(t, 1); ci(c, 1230, sy, 560, rg(c, 1230, sy, 560, 'rgba(255,240,190,.6)', 'rgba(255,200,120,0)')); ci(c, 1230, sy, 300, '#ffe9ac');
for (let i = 0; i < 9; i++) { const q = fr(i / 9 + t * (i % 3 === 0 ? 2 : 1)), w = 380 + 420 * hs(i, 2), x = -w + q * (W + 2 * w), y = 170 + i * 72; c.fillStyle = `rgba(${150 - i * 4},${40 + i * 5},52,${0.3 + 0.03 * i})`; c.beginPath(); c.ellipse(x, y, w, 11 + 9 * hs(i, 4), 0, 0, TAU); c.ellipse(x + w * 0.25, y - 13, w * 0.5, 12, 0, 0, TAU); c.fill(); }
for (let i = 0; i < 8; i++) { const q = fr(i * 0.027 + t), x = W + 120 - q * (W + 400), y = 260 + Math.abs(i - 3.5) * 24 - 70 * Math.sin(q * 3), f = 15 * wave(t, 9, i * 0.11); cu(c, [[x - 32, y - 8 - f], [x - 12, y - 11], [x, y + 3], [x + 12, y - 11], [x + 32, y - 8 - f]], null, '#4a1226', 5); }
st(c, 'roof', (g) => {
  const D = '#250a1c', Y = (x) => 905 - 0.00027 * (x - 260) ** 2 * (x < 1500 ? 1 : 1) + 110 * Math.exp(-(((x - 60) / 300) ** 2)) * -0.9, p = []; for (let x = 60; x <= W + 20; x += 15) p.push([x, Y(x)]);
  pl(g, [...p, [W + 20, 1100], [430, 1100], [250, 1010], [110, 930]], D); cu(g, p, null, D, 46); cu(g, p.map(([x, y]) => [x, y - 24]), null, '#5a1a30', 4); cu(g, p.map(([x, y]) => [x, y + 30]), null, '#4d152b', 4);
  for (let i = 0; i < 26; i++) { const x = 330 + i * 64, y = Y(x) + 40; ln(g, x, y, x - 90 + i * 3, 1100, '#3d1126', 15); }
  const body = (x, s, k) => tr(g, x, Y(x) - 22, -Math.atan(0.00054 * (x - 260)) , s, s, () => { g.fillStyle = D; rr(g, -44, -14, 92, 18, 5, D); g.beginPath(); g.moveTo(40, -10); g.quadraticCurveTo(52, -62, 20, -84); g.quadraticCurveTo(10, -98, -6, -100); g.lineTo(-22, -70); g.quadraticCurveTo(-30, -30, -36, -10); g.closePath(); g.fill(); ci(g, -14, -112, 21, D); pl(g, [[-22, -106], [-54, -104], [-50, -92], [-22, -92]], D); if (k % 3 === 0) { pl(g, [[-14, -130], [-2, -160], [6, -126]], D); pl(g, [[-26, -126], [-22, -152], [-10, -130]], D); } else if (k % 3 === 1) { pl(g, [[-8, -128], [24, -164], [10, -116]], D); } else { for (let q = 0; q < 5; q++) ci(g, -2 + q * 7, -126 + q * 11, 12, D); } cu(g, [[34, -20], [76, -34], [70, -84], [46, -96], [54, -74]], null, D, 12); cu(g, [[-30, -12], [-40, -44], [-22, -60]], null, D, 12); });
  for (let i = 0; i < 8; i++) body(330 + i * 128, 0.94 + i * 0.045, i);
  tr(g, 190, Y(190) - 16, 0.3, 1, 1, () => { g.fillStyle = D; rr(g, -40, -14, 92, 18, 5, D); el(g, 4, -46, 42, 32, -0.3, D); ci(g, -32, -78, 17, D); ci(g, 20, -98, 15, D); pl(g, [[6, -70], [34, -70], [26, -110], [12, -110]], D); pl(g, [[12, -110], [20, -136], [28, -110]], D); cu(g, [[40, -50], [78, -66], [80, -104]], null, D, 14); });
  tr(g, 1470, Y(1470) - 20, -0.55, 1.5, 1.5, () => { g.fillStyle = D; g.beginPath(); g.moveTo(-60, 10); g.quadraticCurveTo(-90, -60, -40, -90); g.lineTo(-74, -112); g.quadraticCurveTo(-20, -130, 4, -104); g.quadraticCurveTo(0, -160, 50, -170); g.quadraticCurveTo(20, -140, 40, -110); g.quadraticCurveTo(80, -60, 60, 10); g.fill(); ci(g, -20, -84, 6, '#f58a3c'); });
});
};

/** Barisan patung haiwan di rabung bumbung, langit senja bergerak. */
export const X0821RidgeBeasts: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
