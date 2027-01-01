// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#07040f'); ci(c, 960, 480, 700, rg(c, 960, 480, 700, 'rgba(200,40,70,.45)', 'rgba(60,20,90,.2)', 'rgba(7,4,15,0)')); const N = 16, f = fr(t * 2) , y0 = 480; for (const m of [1, 0]) { c.save(); if (m) { c.globalAlpha = 0.34; } for (let i = N; i >= 0; i--) { const z = i + 1.15 - (fr(t) * 2 * 1 % 1), idx = (i + Math.floor(fr(t) * 2)) % 2, s = 520 / z / 1, a = cl(1 - z / (N + 0.1)) * cl((z - 0.15) * 3), R = s * 1.16, col = idx ? '#35e0ec' : '#ff3d54', P = Array.from({length: 8}, (_, k) => [960 + R * 1.3 * Math.cos(((k + 0.5) / 8) * TAU), y0 + R * Math.sin(((k + 0.5) / 8) * TAU)]), fl = y0 + R * Math.sin((1.5 / 8) * TAU) * 1.0, Q = m ? P.map(([x, y]) => [x, 2 * fl - y]) : P, w = 34 / z ** 0.9; op(c, a * (m ? 0.34 : 1), () => { pl(c, Q, null, mc(col, '#000', 0, 0.12), w * 3.4); pl(c, Q, null, mc(col, '#000', 0, 0.26), w * 1.9); pl(c, Q, null, col, w * 0.85); pl(c, Q, null, '#fff3ee', w * 0.3); const q = P.map(([x, y]) => [960 + (x - 960) * 0.9, y0 + (y - y0) * 0.9]); if (!m) pl(c, q, null, mc(col, '#000', 0, 0.5), w * 0.14); }); } c.restore(); if (m) { re(c, 0, 480, W, 600, lg(c, 0, 520, 0, H, 'rgba(7,4,15,0)', 'rgba(7,4,15,.35)', 'rgba(7,4,15,.6)')); } }
for (let i = 0; i < 9; i++) for (const s of [-1, 1]) ln(c, 960 + s * 20 * i, 500, 960 + s * (40 + i * 420), H, 'rgba(255,110,130,.1)', 2); const g0 = 0.8 + 0.2 * wave(t, 2); ci(c, 960, 480, 210, rg(c, 960, 480, 210, `rgba(255,236,226,${0.95 * g0})`, `rgba(255,110,120,${0.4 * g0})`, 'rgba(255,60,90,0)')); for (let i = 0; i < 70; i++) { const q = fr(hs(i, 1) + t), a = hs(i, 2) * TAU, r = 40 / (1.05 - q), r2 = 40 / (1.05 - Math.max(0, q - 0.025)); op(c, Math.sin(q * Math.PI), () => ln(c, 960 + r * Math.cos(a), 480 + r * 0.7 * Math.sin(a), 960 + r2 * Math.cos(a), 480 + r2 * 0.7 * Math.sin(a), hs(i, 3) > 0.5 ? '#8ff4fa' : '#ffb0b4', 1.5 + 2 * q)); }
};

/** Terowong lapan segi neon merah dan cyan meluncur ke depan di atas lantai berkilat. */
export const X0965NeonOctagonTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
