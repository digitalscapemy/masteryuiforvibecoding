import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, mod, put, rg} from './C0001TissueSquares';

/** Debu kelip halus mengikut medan pusaran, seperti asap emas ros. */
const r = mulberry32(151), N = 15000, A = Array.from({length: N}, () => ({p: r(), b: Math.floor(r() * 5), w: (r() + r() + r() - 1.5) * 0.9, k: 3 + Math.floor(r() * 5), f: r(), s: 1.5 + r() ** 5 * 4.2, c: r()}));
const BX = [0, 1, 2, 3, 4].map((i) => ({a: 0.9 + i * 0.35, ph: i * 1.3, sp: 120 + i * 46}));
const fl = (b: (typeof BX)[0], u: number, w: number, t: number) => { const s = u * 5.2; return [1150 + u * 980 - 420 + 330 * Math.sin(s * b.a + b.ph) * (0.35 + u) + w * b.sp * (0.3 + 1.5 * u) * Math.cos(s * 1.7 + b.ph + TAU * t) + 46 * Math.sin(TAU * t + s * 2), H + 60 - u * (H + 200) + 110 * Math.sin(s * 1.25 + b.ph * 2) + w * b.sp * 0.95 * Math.sin(s * 1.3 + b.ph + TAU * t)]; };
export const C0015GlitterSmoke: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, rg(k, 1350, 640, 1500, '#1d2450', '#0c1030', '#050616')); });
  for (let i = 0; i < 5; i++) { const q = fl(BX[i], 0.28 + i * 0.13, 0, t); el(c, q[0], q[1], 420, 420, rg(c, q[0], q[1], 420, 'rgba(235,140,140,.2)', 'rgba(235,140,140,0)')); }
  c.globalCompositeOperation = 'lighter';
  for (const o of A) {
    const u = mod(o.p + t), q = fl(BX[o.b], u, o.w, t), tw = 0.6 + 0.4 * Math.max(0, Math.sin(TAU * (o.k * 2 * t + o.f))) ** 3, al = tw * Math.min(1, u * 6, (1 - u) * 3.2) * (1 - Math.min(0.6, Math.abs(o.w) * 0.4));
    c.fillStyle = o.c < 0.6 ? `rgba(255,178,160,${al})` : o.c < 0.88 ? `rgba(255,214,170,${al})` : `rgba(190,200,255,${al})`; c.fillRect(q[0], q[1], o.s, o.s);
    if (o.s > 3.2 && tw > 0.7) el(c, q[0] + 1.5, q[1] + 1.5, 15 * tw, 15 * tw, rg(c, q[0] + 1.5, q[1] + 1.5, 15 * tw, `rgba(255,205,180,${0.5 * al})`, 'rgba(255,190,170,0)'));
  }
  c.globalCompositeOperation = 'source-over';
}} />;
