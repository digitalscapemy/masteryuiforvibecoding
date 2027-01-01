// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, rg(c, 960, 540, 1100, '#1f140c', '#0d0806', '#040303')); ci(c, 960, 540, 620, rg(c, 960, 540, 620, 'rgba(0,0,0,0)', [0.5, 'rgba(200,120,30,.06)'], [0.62, 'rgba(230,150,50,.3)'], 'rgba(200,120,30,0)')); const A = TAU * t, GD = (x0, y0, x1, y1) => lg(c, x0, y0, x1, y1, '#fff6cc', '#e9b240', '#9c6618', '#f6cf6a', '#b0711c'), rad = (a, k) => 352 + 20 * Math.sin(a * 3 + A * (k % 2 ? 1 : -1) + k) + 12 * Math.sin(a * 5 - A * 2 + k * 2); for (let k = 0; k < 4; k++) { const st0 = A * (k < 2 ? 1 : 2) + (k * TAU) / 4 * 1.27, ln0 = [4.6, 3.6, 2.6, 3][k], w0 = [46, 32, 20, 12][k], o = [0, 26, -30, 54][k], U = [], V = []; for (let i = 0; i <= 120; i++) { const v = i / 120, a = st0 - v * ln0, w = w0 * Math.sin(Math.min(1, v * 7) * Math.PI / 2) * (1 - v) ** 0.8 * (1 + 0.35 * Math.sin(a * 9 + k + A * 2)), r = rad(a, k) + o * (0.4 + 0.6 * v) + 16 * Math.sin(v * 9 + k); U.push([960 + (r + w) * Math.cos(a), 540 + (r + w) * Math.sin(a)]); V.push([960 + (r - w) * Math.cos(a), 540 + (r - w) * Math.sin(a)]); } const P = [...U, ...V.reverse()], ca = Math.cos(st0 - 0.6) * 400, sa = Math.sin(st0 - 0.6) * 400; pl(c, P.map(([x, y]) => [x + 6, y + 12]), 'rgba(0,0,0,.5)'); pl(c, P, GD(960 + ca, 540 + sa, 960 - ca, 540 - sa), 'rgba(110,62,8,.8)', 3); const M = U.map((p, i) => [mx(p[0], V[V.length - 1 - i][0], 0.34), mx(p[1], V[V.length - 1 - i][1], 0.34)]); pl(c, M.slice(5, 84), null, 'rgba(255,253,232,.85)', w0 * 0.13, true); const e = [960 + (rad(st0, k) + o * 0.4) * Math.cos(st0), 540 + (rad(st0, k) + o * 0.4) * Math.sin(st0)]; void e; }
for (let i = 0; i < 64; i++) { const k = 1 + (i % 2), a = hs(i, 1) * TAU + A * k, v = hs(i, 2), r = 352 + (v - 0.42) * 250 + 22 * wave(t, 2, hs(i, 3)), s = (3 + 17 * hs(i, 4) ** 3) * (1 - 0.5 * Math.abs(v - 0.42)), x = 960 + r * Math.cos(a), y = 540 + r * Math.sin(a), st2 = 1.25 + 0.6 * hs(i, 6); tr(c, x, y, a + Math.PI / 2, st2, 1, () => ci(c, 0, 0, s, rg(c, -s * 0.3, -s * 0.35, s * 1.5, '#fffbe6', '#f2c65a', '#b0711c', '#6b420c'))); }
};

/** Percikan emas cair mengorbit gelang meninggalkan jejak di ruang hitam. */
export const X0999GoldInkOrbit: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
