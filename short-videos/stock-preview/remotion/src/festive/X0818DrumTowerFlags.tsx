// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#f4c766'); tr(c, 700, 760, (TAU / 18) * t, 1, 1, () => { for (let i = 0; i < 18; i++) { c.rotate(TAU / 18); pl(c, [[0, 0], [1700, -148], [1700, 148]], '#f8d98c'); } });
ci(c, 700, 420, 250, '#ee7a3e'); 
for (let i = 0; i < 5; i++) { const x = -300 + fr(i / 5 + t) * 2500, y = 170 + 300 * hs(i, 3); c.fillStyle = '#fff3d4'; rr(c, x, y, 320, 34, 17, '#fff3d4'); rr(c, x + 60, y - 30, 170, 40, 20, '#fff3d4'); rr(c, x - 50, y + 26, 200, 26, 13, '#fff3d4'); }
const flag = (x, y, s, f, ph) => { ln(c, x, y, x, y - 150 * s, '#4b1f24', 7 * s); const a = [], b = []; for (let i = 0; i <= 14; i++) { const k = i / 14, w = 15 * k * Math.sin(k * 7 - TAU * (3 * t + ph)) * s; a.push([x + k * 128 * s, y - 146 * s + w + k * 14 * s]); b.push([x + k * 128 * s * (1 - 0.1 * Math.sin(k * 3)), y - 78 * s + w - k * 10 * s]); } pl(c, [...a, ...b.reverse()], f); ci(c, x, y - 152 * s, 7 * s, '#f4c766'); };
for (const [x, y, s, p] of [[332, 762, 1.1, 0], [520, 762, 0.9, 0.3], [885, 762, 0.9, 0.55], [1062, 762, 1.1, 0.8]]) flag(x, y, s, p > 0.2 && p < 0.7 ? '#1f7a72' : '#c93a2c', p);
st(c, 'tower', (g) => {
  pl(g, [[260, 1080], [310, 760], [1090, 760], [1140, 1080]], '#b3472f'); pl(g, [[780, 1080], [800, 760], [1090, 760], [1140, 1080]], '#8d3026'); for (let j = 0; j < 9; j++) { const y = 790 + j * 34; ln(g, 306 - j * 5.4, y, 1094 + j * 5.4, y, 'rgba(70,20,20,.35)', 3); for (let i = 0; i < 17; i++) ln(g, 320 + i * 46 + (j % 2) * 23, y, 320 + i * 46 + (j % 2) * 23, y + 34, 'rgba(70,20,20,.25)', 3); }
  for (let i = 0; i < 15; i++) re(g, 304 + i * 53.5, 736, 32, 28, '#b3472f'); g.beginPath(); g.moveTo(600, 1080); g.lineTo(600, 940); g.arc(700, 940, 100, Math.PI, 0); g.lineTo(800, 1080); g.fillStyle = '#4b1f24'; g.fill(); g.beginPath(); g.arc(700, 940, 112, Math.PI, 0); g.strokeStyle = '#f2b25a'; g.lineWidth = 14; g.stroke(); g.beginPath(); g.moveTo(640, 1080); g.lineTo(640, 950); g.arc(700, 950, 60, Math.PI, 0); g.lineTo(760, 1080); g.fillStyle = '#f8d98c'; g.fill();
  const lvl = (w, y, h, rw, rh, n) => { re(g, 700 - w / 2, y, w, h, '#f4dfae'); re(g, 700, y, w / 2, h, '#e0bd80'); for (let i = 0; i <= n; i++) re(g, 700 - w / 2 + (w * i) / n - 9, y, 18, h, i > n / 2 ? '#94281f' : '#c93a2c'); for (let i = 0; i < n; i++) if (i !== (n - 1) / 2) { const a = 700 - w / 2 + (w * (i + 0.5)) / n; rr(g, a - 20, y + 30, 40, h - 54, 4, '#1f7a72'); ln(g, a, y + 30, a, y + h - 24, '#f4dfae', 4); ln(g, a - 20, y + h / 2, a + 20, y + h / 2, '#f4dfae', 4); } roof(g, 700, y + 8, rw, rh, rh * 0.5, 0.56, '#1f5c5b'); g.save(); g.beginPath(); g.rect(700, 0, 600, y + 20); g.clip(); roof(g, 700, y + 8, rw, rh, rh * 0.5, 0.56, '#14403f'); g.restore(); for (let i = -9; i <= 9; i++) ln(g, 700 + i * rw * 0.03, y - rh + 8, 700 + i * rw * 0.044, y - 6, 'rgba(255,240,200,.16)', 4); };
  lvl(560, 590, 148, 840, 112, 7); ci(g, 700, 664, 46, '#8d3026'); ci(g, 700, 664, 36, '#f8e6bd'); ci(g, 700, 664, 15, '#c93a2c'); re(g, 440, 476, 520, 10, '#f2b25a'); lvl(430, 372, 108, 680, 120, 5); rr(g, 500, 240, 400, 18, 8, '#14403f'); for (const s of [-1, 1]) cu(g, [[700 + s * 190, 250], [700 + s * 222, 240], [700 + s * 206, 200]], null, '#14403f', 14); ci(g, 700, 228, 15, '#f2b25a');
  spk(g, 9000, 6, '#3a1010', 0.18, 2.4);
});
};

/** Menara gendang kota gaya poster perjalanan, bendera kosong berkibar. */
export const X0818DrumTowerFlags: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
