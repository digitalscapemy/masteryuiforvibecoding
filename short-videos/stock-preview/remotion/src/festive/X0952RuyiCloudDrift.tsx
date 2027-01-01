// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#d92a30', '#b8161f', '#8f0c18')); const cl0 = (x, y, s, f) => { const o = oc('cd' + (f > 0 ? 1 : 0), 420, 220, (g) => { g.translate(210, 130); g.scale(f, 1); const S = () => { g.beginPath(); g.arc(-62, -12, 36, 0, TAU); g.arc(0, -38, 50, 0, TAU); g.arc(66, -14, 40, 0, TAU); g.roundRect(-158, 0, 346, 27, 13.5); }; g.save(); g.shadowColor = 'rgba(70,0,8,.75)'; g.shadowBlur = 26; g.shadowOffsetX = 8; g.shadowOffsetY = 20; S(); g.fillStyle = '#d3222a'; g.fill(); g.restore(); S(); g.fillStyle = lg(g, -100, -90, 100, 40, '#f4605a', '#dd2c32', '#c01822'); g.fill(); for (const [a, b, r, n, d, w] of [[-62, -12, 25, 1.5, 1, 2.6], [0, -38, 38, 1.8, -1, 0.9], [66, -14, 28, 1.6, -1, 0.6]]) { spi(g, a + 1.5, b + 3, r, n, d, 'rgba(255,170,150,.75)', 6, w); spi(g, a, b, r, n, d, 'rgba(110,0,14,.8)', 6, w); } ln(g, -140, 14, 172, 14, 'rgba(110,0,14,.35)', 3); }); c.drawImage(o, x - 210 * s, y - 130 * s, 420 * s, 220 * s); };
for (let j = 0; j < 9; j++) { const d = j % 2 ? 1 : -1, sp = 384; for (let i = -1; i < 7; i++) { const x = (i + fr(d * t + (j % 2) * 0.5)) * sp, y = 40 + j * 128 + 9 * Math.sin(TAU * (t * 2 - j * 0.13 + 0)); cl0(x, y, 1.02, d); } }
for (let i = 0; i < 2; i++) { const q = fr(i / 2 + t), x = -700 + q * 3300; op(c, 0.9, () => pl(c, [[x, 0], [x + 320, 0], [x - 280, H], [x - 600, H]], lg(c, x - 340, 0, x + 100, 0, 'rgba(255,220,190,0)', 'rgba(255,220,190,.14)', 'rgba(255,220,190,0)'))); } re(c, 0, 0, W, H, rg(c, 860, 480, 1250, 'rgba(255,200,170,.08)', 'rgba(0,0,0,0)', 'rgba(60,0,10,.4)'));
};

/** Baris awan ruyi kertas merah timbul hanyut bertentangan arah. */
export const X0952RuyiCloudDrift: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
