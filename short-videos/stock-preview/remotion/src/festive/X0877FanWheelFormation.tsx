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
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#0e0a10'); ci(c, 960, 540, 900, rg(c, 960, 540, 900, '#4a1020', '#1f0a14', 'rgba(14,10,16,0)'));
const fan = (x, y, a, R, o, f1, f2) => { const N = 14, sp = 0.12 + o * 2.3; c.save(); c.translate(x, y); c.rotate(a); for (let i = 0; i < N; i++) { const a0 = -sp / 2 + (i / N) * sp, a1 = a0 + sp / N + 0.002, m = (a0 + a1) / 2; for (const h of [0, 1]) { const p = h ? m : a0, q = h ? a1 : m; c.beginPath(); c.moveTo(Math.cos(p) * R * 0.3, Math.sin(p) * R * 0.3); c.arc(0, 0, R, p, q); c.lineTo(Math.cos(q) * R * 0.3, Math.sin(q) * R * 0.3); c.closePath(); const u = i / (N - 1), cc = f1; c.fillStyle = lg(c, R * 0.3, 0, R, 0, sh(f2, h ? -0.16 : 0.06), sh(cc, h ? -0.2 : 0.08)); c.fill(); } ln(c, 0, 0, Math.cos(a0) * R * 0.32, Math.sin(a0) * R * 0.32, '#e9c98a', 3.4); } c.beginPath(); c.arc(0, 0, R * 0.97, -sp / 2, sp / 2); c.strokeStyle = '#f2c65a'; c.lineWidth = R * 0.035; c.stroke(); c.beginPath(); c.arc(0, 0, R * 0.62, -sp / 2, sp / 2); c.strokeStyle = 'rgba(242,198,90,.6)'; c.lineWidth = R * 0.015; c.stroke(); for (const s of [-1, 1]) ln(c, 0, 0, Math.cos((s * sp) / 2) * R, Math.sin((s * sp) / 2) * R, '#7d2018', R * 0.03); ci(c, 0, 0, R * 0.03, '#f2c65a'); c.restore(); };
const rot = TAU * t; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + rot * 1, o = 0.5 + 0.5 * Math.sin(TAU * (2 * t - ((i * 2) % 12) / 12)); fan(960 + Math.cos(a) * 300, 540 + Math.sin(a) * 300, a + 0.5 * wave(t, 1) * 0, 275, 0.25 + 0.75 * o, '#f7ece0', '#e2504a'); }
for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * TAU - rot, o = 0.5 + 0.5 * Math.sin(TAU * (2 * t + (i % 3) / 3)); fan(960 + Math.cos(a) * 110, 540 + Math.sin(a) * 110, a, 205, 0.1 + 0.4 * o, '#d8262c', '#8f1220'); }
for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + rot * 1, o = 0.5 + 0.5 * wave(t, 2); fan(960, 540, a, 128, 0.22 + 0.2 * o, '#f7ece0', '#f2c65a'); } ci(c, 960, 540, 24, '#8f1220'); ci(c, 960, 540, 17, '#f2c65a');
for (let i = 0; i < 46; i++) { const q = fr(hs(i, 1) + t), a = hs(i, 2) * TAU + q * 0.8, r = 200 + q * 820; op(c, Math.sin(q * Math.PI) * 0.8, () => ci(c, 960 + Math.cos(a) * r, 540 + Math.sin(a) * r * 0.8, 1.5 + 3 * hs(i, 3), '#f2c65a')); }
};

/** Dua belas kipas membentuk roda yang mekar berturutan. */
export const X0877FanWheelFormation: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
