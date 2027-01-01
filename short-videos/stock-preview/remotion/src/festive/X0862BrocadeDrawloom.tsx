// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
const PW = 384, PH = 300, tex = oc('br', PW, PH, (g) => { re(g, 0, 0, PW, PH, '#b3202a'); for (const [x, y, f] of [[192, 90, 1], [0, 240, -1], [384, 240, -1]]) { ruyi(g, x, y, 0.95, '#f2c65a', '#8d1620', 7, f); ruyi(g, x + 40 * f, y - 92, 0.45, '#2f9a8c', '#f6e2a8', 5, -f); blos(g, x - 110 * f, y - 66, 25, 0.3, '#f7a9a0', '#f2c65a'); } for (let y = 0; y < PH; y += 3) re(g, 0, y, PW, 1.1, 'rgba(60,0,10,.3)'); for (let x = 0; x < PW; x += 4) re(g, x, 0, 1, PH, 'rgba(255,235,200,.13)'); });
const fell = 520, off = fr(t) * PH; re(c, 0, 0, W, H, '#2a1210'); re(c, 0, 0, W, fell, lg(c, 0, 0, 0, fell, '#3a1a14', '#6b2e22')); const sh1 = Math.sin(TAU * 4 * t) > 0 ? 1 : -1, op1 = 26 * Math.sin(TAU * 4 * t);
const beat = Math.abs(Math.sin(TAU * 4 * t)) ** 12, by = 330 + 168 * (1 - sm(0, 0.5, Math.abs(Math.sin(TAU * 4 * t))));
c.lineCap = 'butt'; for (let i = 0; i < 240; i++) { const x = i * 8 + 4, a = i % 2 ? op1 : -op1, g0 = i % 12 < 2; c.strokeStyle = g0 ? '#f6d98a' : i % 2 ? '#d8404a' : '#a51f2c'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, -5); c.lineTo(x, 130 + a * 1.2); c.lineTo(x, 300 + a); c.lineTo(x, fell); c.stroke(); }
re(c, 0, 96, W, 34, lg(c, 0, 96, 0, 130, '#c98a54', '#7a4828')); for (let i = 0; i < 48; i++) ln(c, i * 40 + 20, 130, i * 40 + 20, 205 + op1 * (i % 2 ? 1 : -1), 'rgba(250,240,215,.55)', 2.4);
const q = 0.5 - 0.5 * Math.cos(TAU * 2 * t), sx = -230 + q * (W + 460); ln(c, sx < 960 ? 0 : W, fell - 4, sx, 410, '#ffe39a', 4); tr(c, sx, 408, 0, 1, 1, () => { el(c, 8, 40, 190, 20, 0, 'rgba(20,0,5,.5)'); c.beginPath(); c.moveTo(-205, 0); c.quadraticCurveTo(-110, -46, 0, -46); c.quadraticCurveTo(110, -46, 205, 0); c.quadraticCurveTo(110, 46, 0, 46); c.quadraticCurveTo(-110, 46, -205, 0); c.fillStyle = lg(c, 0, -46, 0, 46, '#efb77c', '#b06c38', '#6b3a1c'); c.fill(); rr(c, -92, -24, 184, 48, 22, '#4a2413'); rr(c, -72, -18, 144, 36, 17, lg(c, 0, -18, 0, 18, '#fff0b8', '#f2c65a', '#a8741c')); for (let i = 0; i < 24; i++) ln(c, -66 + i * 5.7, -16, -62 + i * 5.7, 16, 'rgba(130,80,10,.45)', 1.5); });
re(c, 0, by - 4, W, 42, lg(c, 0, by - 4, 0, by + 38, '#e0a56c', '#a8683a', '#6b3d20')); for (let i = 0; i < 240; i++) ln(c, i * 8, by + 38, i * 8, by + 74, 'rgba(235,225,205,.6)', 1.6); re(c, 0, by + 72, W, 14, '#8a5530');
c.save(); c.beginPath(); c.rect(0, fell, W, H - fell); c.clip(); for (let x = 0; x < W; x += PW) for (let y = -PH; y < H - fell + PH; y += PH) c.drawImage(tex, x, fell + y + off, PW, PH); re(c, 0, fell, W, H - fell, lg(c, 0, fell, 0, H, 'rgba(30,0,8,.5)', [0.12, 'rgba(255,220,180,.05)'], [0.55, 'rgba(255,230,190,.2)'], 'rgba(30,0,8,.42)')); c.restore(); re(c, 0, fell - 4, W, 8, '#f8e6b4');
c.fillStyle = lg(c, 0, 0, W, 0, 'rgba(20,4,4,.62)', [0.25, 'rgba(20,4,4,0)'], [0.75, 'rgba(20,4,4,0)'], 'rgba(20,4,4,.62)'); c.fillRect(0, 0, W, H);
};

/** Torak meluncur di alat tenun, corak brokat awan tumbuh baris demi baris. */
export const X0862BrocadeDrawloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
