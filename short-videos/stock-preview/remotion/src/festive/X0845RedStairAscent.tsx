// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#8f0f17', '#c9202a', '#e0453a')); const g0 = 0.85 + 0.15 * wave(t, 2); ci(c, 960, 330, 900, rg(c, 960, 330, 900, `rgba(255,190,90,${0.75 * g0})`, 'rgba(240,80,50,.35)', 'rgba(220,40,40,0)'));
for (let i = 0; i < 5; i++) { const q = fr(i / 5 + t * (i % 2 ? 1 : -1)), x = -300 + q * 2520; ruyi(c, x, 250 + i * 60, 0.7 + 0.25 * (i % 3), 'rgba(255,150,100,.2)', 'rgba(255,205,140,.35)', 4, i % 2 ? 1 : -1); }
const O = t * 8, K = (x, n, r) => { const z = n * 0.62 + 1.25 + (r ? 0 : 0), y = n * 0.235 - 1.35; return [960 + (x * 900) / z, 600 - (y * 900) / z]; };
const GX = 66; { const a = K(-3.5, GX), b = K(3.5, GX), s = (b[0] - a[0]) / 7, y = a[1]; c.save(); c.translate(960, y + 3); c.scale(s / 24, s / 24); ci(c, 0, -110, 420, rg(c, 0, -110, 420, `rgba(255,235,160,${g0})`, 'rgba(255,190,90,0)')); rr(c, -96, -190, 192, 200, 4, '#a8141c'); rr(c, -66, -166, 132, 176, [66, 66, 0, 0], '#fff3c4'); roof(c, 0, -182, 330, 66, 30, 0.55, '#f2b33c'); roof(c, 0, -190, 300, 50, 26, 0.58, '#ffd676'); c.restore(); }
const nf = Math.floor(O), f = O - nf;
for (let i = 65; i >= 0; i--) { const n = i - f, id = (i + nf) % 8, a = sm(66, 8, i), fog = (h) => mc(h, '#f7a75a', sm(6, 62, n)); if (n < -1.1) continue; const n1 = Math.max(n, -1.4), A = K(-3.5, n1), B = K(3.5, n1), yT = (m, z) => 600 - ((m * 0.235 - 1.35 + 0.235) * 900) / (z * 0.62 + 1.25), zz = n * 0.62 + 1.25, zz2 = (n + 1) * 0.62 + 1.25; if (zz < 0.3) continue; const y0 = 600 - ((n * 0.235 - 1.35) * 900) / zz, y1 = 600 - ((n * 0.235 - 1.115) * 900) / zz, y2 = 600 - ((n * 0.235 - 1.115) * 900) / zz2, w1 = 3150 / zz, w2 = 3150 / zz2;
  pl(c, [[960 - w1, y1], [960 + w1, y1], [960 + w2, y2], [960 - w2, y2]], fog('#ee5140')); pl(c, [[960 - w1, y0], [960 + w1, y0], [960 + w1, y1], [960 - w1, y1]], lg(c, 0, y1, 0, y0, fog('#b81c26'), fog('#8f1019'))); ln(c, 960 - w1, y1, 960 + w1, y1, fog('#ff8f6a'), 9 / zz + 0.5);
  const cw = 0.26; pl(c, [[960 - w1 * cw, y1], [960 + w1 * cw, y1], [960 + w2 * cw, y2], [960 - w2 * cw, y2]], fog('#f7c257')); pl(c, [[960 - w1 * cw, y0], [960 + w1 * cw, y0], [960 + w1 * cw, y1], [960 - w1 * cw, y1]], fog('#c9862c'));
  if (id % 4 === 0) for (const s of [-1, 1]) { const x = 960 + s * w1 * 0.93, u = 900 / zz; rr(c, x - 0.16 * u, y1 - 1.0 * u, 0.32 * u, 1.0 * u, 0.03 * u, fog('#c9202a')); rr(c, x - 0.2 * u, y1 - 1.08 * u, 0.4 * u, 0.1 * u, 0.03 * u, fog('#f7c257')); ci(c, x, y1 - 1.28 * u, 0.2 * u, rg(c, x - 0.05 * u, y1 - 1.34 * u, 0.3 * u, fog('#fff0bc'), fog('#f2a93a'))); } }
for (let i = 0; i < 46; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2))), x = hs(i, 2) * W; op(c, 0.8 * Math.sin(q * Math.PI), () => ci(c, x + 40 * wave(t, 1, hs(i, 4)), 1080 - q * 1000, 2 + 4 * hs(i, 3), '#ffe3a0')); }
};

/** Kamera mendaki tangga merah tanpa hujung ke pintu emas bercahaya. */
export const X0845RedStairAscent: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
