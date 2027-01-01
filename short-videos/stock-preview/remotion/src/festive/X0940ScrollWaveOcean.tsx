// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#101b3f', '#1b2b5e', '#0c1634')); ci(c, 1300, 300, 150, '#f0b94e'); ci(c, 1300, 300, 150, null, '#fff0c0', 4); for (let i = 1; i < 6; i++) ci(c, 1300, 300, 150 + i * 34 + 6 * wave(t, 1, i * 0.1), null, `rgba(240,185,78,${0.4 - i * 0.06})`, 3);
const G = '#f0c469', wv = (y, n, s, sp, f1, f2, ph) => { const L = W / n, off = fr(t * sp + ph); for (let i = -2; i < n + 2; i++) { const x = (i + off) * L, rise = 0.5 + 0.5 * Math.sin(TAU * (((i + off) / n) * 1 - t * 0 + ph * 3) + TAU * t), h = s * (1.0 + 0.3 * rise), Y = y - 12 * rise, P = new Path2D(`M${x - L * 0.72} ${Y + s * 0.95} C${x - L * 0.3} ${Y + s * 0.8} ${x - L * 0.1} ${Y - h * 0.2} ${x + L * 0.14} ${Y - h * 0.86} C${x + L * 0.3} ${Y - h * 1.18} ${x + L * 0.62} ${Y - h * 0.98} ${x + L * 0.6} ${Y - h * 0.56} C${x + L * 0.58} ${Y - h * 0.3} ${x + L * 0.36} ${Y - h * 0.34} ${x + L * 0.38} ${Y - h * 0.54} C${x + L * 0.26} ${Y - h * 0.3} ${x + L * 0.3} ${Y + s * 0.3} ${x + L * 0.72} ${Y + s * 0.95} L${x + L * 0.72} ${H + 20} L${x - L * 0.72} ${H + 20} Z`); c.fillStyle = lg(c, 0, Y - h, 0, Y + s * 1.6, f1, f2); c.fill(P); c.save(); c.clip(P); for (let q = 1; q < 9; q++) { const o = q * s * 0.105; c.beginPath(); c.moveTo(x - L * 0.72 + o * 0.6, Y + s * 0.95 + o); c.bezierCurveTo(x - L * 0.3 + o * 0.7, Y + s * 0.8 + o, x - L * 0.08 + o * 0.7, Y - h * 0.16 + o, x + L * 0.15 + o * 0.5, Y - h * 0.84 + o); c.strokeStyle = `rgba(240,196,105,${0.75 - q * 0.075})`; c.lineWidth = 3.4; c.stroke(); } c.restore(); c.strokeStyle = G; c.lineWidth = 5.5; c.stroke(new Path2D(`M${x - L * 0.72} ${Y + s * 0.95} C${x - L * 0.3} ${Y + s * 0.8} ${x - L * 0.1} ${Y - h * 0.2} ${x + L * 0.14} ${Y - h * 0.86} C${x + L * 0.3} ${Y - h * 1.18} ${x + L * 0.62} ${Y - h * 0.98} ${x + L * 0.6} ${Y - h * 0.56} C${x + L * 0.58} ${Y - h * 0.3} ${x + L * 0.36} ${Y - h * 0.34} ${x + L * 0.38} ${Y - h * 0.54} C${x + L * 0.26} ${Y - h * 0.3} ${x + L * 0.3} ${Y + s * 0.3} ${x + L * 0.72} ${Y + s * 0.95}`)); spi(c, x + L * 0.455, Y - h * 0.66, s * 0.27, 2, 1, G, 4.5, -1.3); for (let q = 0; q < 5; q++) { const a = -2.5 + q * 0.5, r = s * 0.1; ci(c, x + L * (0.24 + q * 0.085), Y - h * (1.05 + 0.1 * Math.sin(q * 0.8)) - 4, r * (0.8 + 0.2 * wave(t, 3, q * 0.1)), f1, '#fff3cf', 4); } for (let q = 0; q < 4; q++) { const u = fr(q / 4 + t * 2 + i * 0.37), a = -1.2 - 0.5 * hs(q, 3); op(c, 1 - u, () => ci(c, x + L * 0.5 + Math.cos(a + q * 0.4) * s * 0.9 * u, Y - h * 1.02 + Math.sin(a) * s * 0.55 * u + s * 0.5 * u * u, 6 * (1 - u) + 1.5, null, G, 3)); } } };
wv(590, 7, 120, 1, '#2f4a8c', '#16264f', 0.2); wv(730, 5, 165, 1, '#274085', '#121f46', 0.55); wv(890, 4, 205, 1, '#1f3576', '#0e1838', 0.05); wv(1070, 3, 240, 1, '#182a62', '#0a122c', 0.7);
};

/** Ombak bergulung bergaya lama dengan puncak berlingkar garis emas. */
export const X0940ScrollWaveOcean: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
