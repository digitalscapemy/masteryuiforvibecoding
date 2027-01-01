// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
re(c, 0, 0, W, H, '#f2b632'); for (let j = 0; j < 30; j++) for (let i = 0; i < 50; i++) ci(c, i * 40 + (j % 2) * 20, j * 38, 3.2, 'rgba(190,110,10,.28)'); const CL = ['#1f1416', '#c9202a', '#f7e7c4', '#e5443c', '#1f1416', '#8f0f1b', '#f08a3a']; for (const s of [1, -1]) { c.save(); if (s < 0) { c.translate(W, H); c.scale(-1, -1); } for (let k = 6; k >= 0; k--) { const am = 46 + 34 * (0.5 + 0.5 * wave(t, 1, k * 0.07)), y = 34 + k * 47 * (0.78 + 0.26 * wave(t, 1, 0.25 + k * 0.05)), hw = 80, off = fr(t) * 160 * (k % 2 ? 1 : -1), P = [[-200, -60]]; for (let i = -3; i < 28; i++) P.push([i * hw + off + 0, y + (((i % 2) + 2) % 2 ? am : -am * 0.35)]); P.push([W + 300, -60]); c.save(); c.translate(7, 14); pl(c, P, 'rgba(90,40,0,.22)'); c.restore(); pl(c, P, CL[k]); if (k % 2) for (let i = -3; i < 28; i++) if (((i % 2) + 2) % 2) ci(c, i * hw + off, y + am - 33, 8, k === 3 ? '#f7e7c4' : '#f2b632'); } c.restore(); }
for (const [x, y, r, d] of [[170, 540, 62, 1], [1750, 540, 62, -1]]) { c.save(); c.translate(x + 7, y + 10); c.rotate(TAU * t * d); const S = (R1, R2, f) => pl(c, Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, R = i % 2 ? R1 : R2; return [R * Math.cos(a), R * Math.sin(a)]; }), f); S(r, r * 1.25, 'rgba(90,40,0,.25)'); c.restore(); c.save(); c.translate(x, y); c.rotate(TAU * t * d); S(r, r * 1.25, '#c9202a'); ci(c, 0, 0, r * 0.66, '#f7e7c4'); blos(c, 0, 0, r * 0.45, 0, '#1f1416', '#f2b632', 5); c.restore(); }
};

/** Jalur zigzag bertingkat mengembang dan menguncup seperti akordion. */
export const X0993PaperCrownZigzag: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
