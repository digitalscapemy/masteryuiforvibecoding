// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#06100f', '#0b1e1b', '#12352f')); for (let i = -12; i <= 12; i++) { const a = -Math.PI / 2 + i * 0.118, l = 0.5 + 0.5 * Math.cos(TAU * (t * 1 - Math.abs(i) / 12)); ln(c, 960 + 200 * Math.cos(a), 1010 + 200 * Math.sin(a), 960 + 1500 * Math.cos(a), 1010 + 1500 * Math.sin(a), mc('#d9a038', '#000', 0, 0.1 + 0.3 * l), 3); }
const tw = (x, w, top, n, k) => { for (let s = n - 1; s >= 0; s--) { const ww = w * (0.34 + 0.66 * (s / (n - 1 || 1))), y = top + (s * (n > 4 ? 62 : 70)), sg = lg(c, x - ww / 2, 0, x + ww / 2, 0, '#0c4a3f', '#2fa585', '#8fe0bd', '#2fa585', '#0a3f36'); void k; re(c, x - ww / 2, y, ww, H - y, sg); re(c, x - ww / 2, y, ww, H - y, lg(c, 0, y, 0, H, 'rgba(0,0,0,0)', 'rgba(3,20,18,.75)')); re(c, x - ww / 2 - 6, y, ww + 12, 11, lg(c, x - ww / 2, 0, x + ww / 2, 0, '#9c6618', '#fff0b4', '#b57c20')); re(c, x - ww / 2, y + 18, ww, 3, 'rgba(246,214,130,.7)'); for (const e of [-1, 1]) re(c, x + (e * ww) / 2 - 2, y, 4, H - y, '#d9a038'); } for (const o of [-0.1, 0, 0.1]) re(c, x + o * w - 2, top + 30, 4, H, '#f2c65a'); const fy = top - 4; for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * 0.36; ln(c, x, fy, x + w * 0.24 * Math.cos(a), fy + w * 0.24 * Math.sin(a), '#f2c65a', 4); ci(c, x + w * 0.24 * Math.cos(a), fy + w * 0.24 * Math.sin(a), 5, '#fff0b4'); } ci(c, x, fy, w * 0.09, '#fff0b4', '#b57c20', 4); };
const D = [[5, 150, 420, 3], [4, 190, 470, 4], [3, 210, 545, 4], [2, 230, 640, 4], [1, 250, 740, 3]]; for (const [i, w, y, n] of D) for (const s of [-1, 1]) tw(960 + s * i * 185, w, y + 74 * wave(t, 1, 0.5 - i * 0.16), n, i); tw(960, 290, 800 + 60 * wave(t, 1, 0.5), 3, 0); re(c, 0, 1040, W, 40, '#06100f'); re(c, 0, 1034, W, 8, lg(c, 0, 0, W, 0, '#9c6618', '#fff0b4', '#9c6618')); for (let i = 0; i < 32; i++) pl(c, [[i * 60, 1072], [i * 60 + 30, 1048], [i * 60 + 60, 1072]], '#d9a038');
for (let i = 0; i < 40; i++) { const q = fr(hs(i, 1) + t), x = hs(i, 2) * W; op(c, Math.sin(q * Math.PI) * 0.8, () => tr(c, x, 760 - q * 720, 0.785, 1, 1, () => re(c, -3, -3, 6, 6, '#ffe6a0'))); }
};

/** Menara jed bertingkat gaya art deco naik turun berirama dengan garis emas. */
export const X0968SteppedJadeTowers: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
