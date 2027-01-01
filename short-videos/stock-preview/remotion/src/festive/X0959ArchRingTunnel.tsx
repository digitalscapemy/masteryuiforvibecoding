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
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#5b0710'); const N = 13, f = fr(t * 2), CX = (z) => 960 + 34 * Math.sin(z * 0.5 + 0) * wave(t, 1), CY = (z) => 545 + 20 * Math.sin(z * 0.4) * wave(t, 1, 0.25); for (let i = -3; i < N; i++) { const z = i + 1 - f, k = 0.78 ** z, r = 940 * k, d = cl(z / (N - 2)), x = CX(z), y = CY(z), C0 = mc(mc('#8f0d18', '#e5383a', sm(0, 0.6, d)), '#ffd9b4', sm(0.45, 1, d)), C1 = mc(mc('#c41f28', '#f2605a', sm(0, 0.6, d)), '#fff0dc', sm(0.45, 1, d)), Cs = mc('#3a0309', '#e9805c', sm(0.2, 1, d)); ci(c, x, y, r * 2.2, null); ci(c, x, y + r * 0.03, r * 0.99, rg(c, x, y + r * 0.03, r * 0.99, C0, [0.86, C0], Cs)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.arc(x, y, r * 0.915, 0, TAU, true); c.fillStyle = lg(c, x - r * 0.7, y - r, x + r * 0.6, y + r, C1, C0, mc(mc('#6b0812', '#b5202a', sm(0, 0.6, d)), '#f4b894', sm(0.45, 1, d))); c.fill(); c.beginPath(); c.arc(x, y, r * 0.915, Math.PI * 1.06, Math.PI * 1.94); c.strokeStyle = `rgba(60,0,6,${0.4 * (1 - d)})`; c.lineWidth = r * 0.022; c.stroke(); c.beginPath(); c.arc(x, y, r * 0.995, Math.PI * 1.08, Math.PI * 1.85); c.strokeStyle = `rgba(255,236,214,${0.5})`; c.lineWidth = r * 0.007; c.stroke(); c.beginPath(); c.arc(x, y, r * 0.915, 0.15, Math.PI - 0.15); c.strokeStyle = 'rgba(255,220,190,.4)'; c.lineWidth = r * 0.008; c.stroke(); }
const g0 = 0.88 + 0.12 * wave(t, 2); ci(c, CX(N), CY(N), 300, rg(c, CX(N), CY(N), 300, `rgba(255,250,236,${g0})`, `rgba(255,236,210,${0.6 * g0})`, 'rgba(255,220,190,0)')); for (let i = 0; i < 30; i++) { const q = fr(hs(i, 1) + t * 2), a = hs(i, 2) * TAU, r = 60 / (1.06 - q) ** 1.1; op(c, Math.sin(q * Math.PI), () => ci(c, 960 + Math.cos(a) * r, 545 + Math.sin(a) * r, 1 + 5 * q, '#fff2dc')); }
};

/** Terowong gelang merah bergerak ke arah kamera menuju cahaya pic. */
export const X0959ArchRingTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
