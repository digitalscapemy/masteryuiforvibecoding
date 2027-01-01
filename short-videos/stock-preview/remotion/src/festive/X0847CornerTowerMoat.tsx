// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };
/** Ambil warna piksel daripada lukisan kecil: (u,v 0..1) -> [r,g,b,a]. */
const samp = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(w / W, h / H); g.lineCap = 'round'; fn(g); memo[key] = g.getImageData(0, 0, w, h).data; } const d = memo[key]; return (x, y) => { const i = (Math.min(h - 1, Math.max(0, Math.floor((y / H) * h))) * w + Math.min(w - 1, Math.max(0, Math.floor((x / W) * w)))) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; }; };

const PIC = (q) => { re(q, 0, 0, W, 640, lg(q, 0, 0, 0, 640, '#39306b', '#7b4f8f', '#d9787e', '#f9b76a')); for (let i = 0; i < 12; i++) el(q, 200 + 1700 * hs(i, 1), 120 + 330 * hs(i, 2), 200, 17, 0, ['#f5a06a', '#b0608f', '#ffd18a'][i % 3]); re(q, 0, 520, W, 120, lg(q, 0, 520, 0, 640, '#8d7a8a', '#5a4b68')); for (let i = 0; i < 48; i++) re(q, i * 42, 506, 24, 20, '#7d6b80'); re(q, 1080, 440, 420, 200, '#7c6a80'); for (let i = 0; i < 11; i++) re(q, 1080 + i * 40, 428, 22, 18, '#8d7a8a');
  re(q, 1150, 340, 280, 90, '#a83a38'); for (let i = 0; i < 8; i++) re(q, 1160 + i * 34, 352, 18, 66, '#ffcf6a'); roof(q, 1290, 346, 460, 64, 40, 0.6, '#e6a53c', '#6b3a2a', 6); roof(q, 1130, 350, 150, 54, 26, 0.3, '#d8922e'); roof(q, 1450, 350, 150, 54, 26, 0.3, '#d8922e'); re(q, 1200, 246, 180, 50, '#a83a38'); for (let i = 0; i < 5; i++) re(q, 1208 + i * 34, 254, 18, 34, '#ffcf6a'); roof(q, 1290, 252, 330, 60, 34, 0.5, '#f2b548', '#6b3a2a', 6); roof(q, 1290, 196, 230, 84, 30, 0.12, '#e6a53c', '#6b3a2a', 6); ci(q, 1290, 106, 13, '#ffe39a'); for (let i = 0; i < 40; i++) ci(q, 60 + 300 * hs(i, 4), 330 + 230 * hs(i, 5), 44, ['#4a3f6b', '#5f4a78', '#7b5a80'][i % 3]); };
const SB = rn(7, 2600, (r) => [r() * W, 655 + r() * 430, r(), r(), r()]);

const draw = (c, t) => {
const S = samp('pic', 480, 270, PIC), stroke = (g, x, y, a, L, w, q, h) => { g.strokeStyle = `rgb(${cl(q[0] + h, 0, 255) | 0},${cl(q[1] + h, 0, 255) | 0},${cl(q[2] + h * 0.8, 0, 255) | 0})`; g.lineWidth = w; const dx = Math.cos(a) * L, dy = Math.sin(a) * L; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); g.stroke(); };
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#5a4170'); const r = mulberry32(3); for (let p = 0; p < 3; p++) { const n = [5200, 11000, 15000][p]; for (let i = 0; i < n; i++) { const x = r() * W, y = r() * 650; if (p === 2 && (x < 960 || x > 1620 || y < 80) && r() < 0.6) continue; const q = S(x, y), sky = y < 500 && !(x > 1020 && x < 1560 && y > 90), a = sky ? 0.12 * Math.sin(x * 0.004) + 0.5 * Math.sin(y * 0.01 + x * 0.003) + (r() - 0.5) * 0.3 : p === 2 ? (r() > 0.5 ? 0 : 1.57) + (r() - 0.5) * 0.4 : (r() - 0.5) * 1.2; stroke(g, x, y, a, [24, 13, 5.5][p] * (sky ? 1.2 : 0.8), [15, 8, 4.4][p], q, (r() - 0.5) * 44); } } });
re(c, 0, 645, W, 435, lg(c, 0, 645, 0, 1080, '#8a5a80', '#4b3a70', '#261f4c')); SB.forEach(([x, y, a, b, h], i) => { const d = y - 645, sx = x + (10 + d * 0.06) * Math.sin(d * 0.09 + TAU * 2 * t) + 8 * wave(t, 1, b), q = S(sx, 640 - d * 1.02), k = 1 - d / 900, l = 0.14 * wave(t, 1 + (i % 2), a), px = x + 16 * wave(t, 1, a); stroke(c, px, y, 0.04 * (h - 0.5), 12 + 20 * b + d * 0.02, 5 + d * 0.02, [q[0] * k, q[1] * k, q[2] * k + 12], (h - 0.5) * 40 + 120 * Math.max(0, l)); });
for (let b = 0; b < 13; b++) { const x0 = -20 + b * 30, L = 380 + 340 * hs(b, 8), p = []; for (let i = 0; i <= 20; i++) { const k = i / 20; p.push([x0 + 34 * k + (wave(t, 1, hs(b, 1) * 0.3 - k * 0.25) * 36 + 16 * wave(t, 2, k)) * k * k, -20 + L * k]); } cu(c, p, null, '#3b3358', 3); for (let i = 2; i < 21; i++) { const [x, y] = p[i]; for (const s of [-1, 1]) ln(c, x, y, x + s * 11, y + 17, ['#7d8f5c', '#a8a860', '#566b58'][(i + b) % 3], 6); } }
};

/** Menara penjuru berbumbung rumit di tepi parit, pantulan sapuan berus bergerak. */
export const X0847CornerTowerMoat: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
