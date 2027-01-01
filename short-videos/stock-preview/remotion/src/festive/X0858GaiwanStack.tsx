// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#cdeee2', '#e4f5e9', '#fbe9dc')); re(g, 0, 870, W, 210, lg(g, 0, 870, 0, 1080, '#f9cdb5', '#f2b59a')); ci(g, 560, 420, 330, 'rgba(255,255,255,.34)'); });
const C = [['#ff9f8f', '#fff4ea'], ['#7cc8b8', '#fff4ea'], ['#ffd07a', '#fff4ea'], ['#a8b6ee', '#fff4ea'], ['#f6b2c8', '#fff4ea']]; shad(c, 1230, 920, 260, 36, '150,70,50', 0.45);
c.translate(1230, 905); c.scale(0.84, 0.84); c.translate(-1230, -905); let px = 1230, py = 905, an = 0; const sw = (i) => 0.05 * wave(t, 1, i * 0.05) + 0.022 * wave(t, 2, i * 0.11);
const blob = (shape, f, x0, x1, y0, y1) => { c.beginPath(); shape(); c.fillStyle = lg(c, x0, y0, x1, y1, sh(f, 0.5), [0.35, f], sh(f, -0.2)); c.fill(); c.save(); c.clip(); c.lineWidth = 16; c.strokeStyle = 'rgba(255,255,255,.28)'; c.beginPath(); shape(); c.translate(7, 7); c.stroke(); c.restore(); };
for (let i = 0; i < 5; i++) { an += sw(i); const s = 1 - i * 0.07, [f, w] = C[i], lift = i === 4 ? 46 * (0.5 - 0.5 * Math.cos(TAU * 2 * t)) : 5 + 5 * wave(t, 2, i * 0.2); c.save(); c.translate(px, py); c.rotate(an); c.scale(s, s);
  blob(() => c.ellipse(0, -12, 142, 20, 0, 0, TAU), w, -140, 140, -30, 10); blob(() => { c.moveTo(-46, -22); c.lineTo(46, -22); c.lineTo(52, -8); c.lineTo(-52, -8); c.closePath(); }, f, -50, 50, -22, -8);
  blob(() => { c.moveTo(-112, -130); c.bezierCurveTo(-104, -60, -76, -20, -40, -20); c.lineTo(40, -20); c.bezierCurveTo(76, -20, 104, -60, 112, -130); c.closePath(); }, f, -110, 110, -130, -10); for (let q = -2; q < 3; q++) blos(c, q * 42, -84 + Math.abs(q) * 3, 15, q + i, w, '#ffe08a'); el(c, -74, -92, 10, 27, 0.35, 'rgba(255,255,255,.5)'); el(c, 0, -130, 112, 17, 0, w); el(c, 0, -129, 99, 12, 0, i === 4 ? '#b5713c' : sh(f, -0.25));
  const la = i === 4 ? -0.16 * (0.5 - 0.5 * Math.cos(TAU * 2 * t)) : 0; c.translate(0, -lift); c.rotate(la); blob(() => { c.moveTo(-96, -134); c.bezierCurveTo(-86, -166, -40, -182, 0, -182); c.bezierCurveTo(40, -182, 86, -166, 96, -134); c.quadraticCurveTo(0, -118, -96, -134); c.closePath(); }, f, -96, 96, -182, -120); blob(() => c.roundRect(-24, -196, 48, 18, 9), w, -24, 24, -196, -178); el(c, -44, -162, 21, 6, -0.3, 'rgba(255,255,255,.55)'); if (i === 4) { c.restore(); c.save(); c.translate(px, py); c.rotate(an); c.scale(s, s); for (let q = 0; q < 3; q++) { const p = []; for (let e = 0; e <= 18; e++) { const k = e / 18; p.push([-30 + q * 30 + 17 * Math.sin(k * 8 - TAU * 2 * t + q), -140 - k * 130]); } for (let e = 1; e < 19; e++) ln(c, ...p[e - 1], ...p[e], `rgba(255,255,255,${0.55 * Math.sin((e / 19) * Math.PI)})`, 10); } }
  c.restore(); const d = (198 + lift * (i === 4 ? 0 : 1)) * s - 5; px += Math.sin(an) * d; py -= Math.cos(an) * d; }
c.setTransform(2, 0, 0, 2, 0, 0); for (let i = 0; i < 9; i++) { const q = fr(i / 9 + t), x = 140 + hs(i, 1) * 800; op(c, 0.85 * Math.sin(q * Math.PI), () => tr(c, x, 1000 - q * 900, TAU * q * (i % 2 ? 1 : -1), 1, 1, () => { el(c, 0, 0, 22, 9, 0, ['#7cc8b8', '#9ad6a8'][i % 2]); ln(c, -18, 0, 18, 0, 'rgba(255,255,255,.7)', 2.5); })); }
};

/** Menara cawan teh bertutup berayun seimbang, tutup terangkat beralun. */
export const X0858GaiwanStack: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
