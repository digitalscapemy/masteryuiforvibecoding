// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#ffffff', '#fdf6ee', '#f6e9da')); c.save(); c.translate(960, 540); c.rotate(-0.62); const u = fr(t + 0.5), D = [[-640, 210, '#a5141f', 0, 0], [-500, 120, '#d3302f', 1, 0.03], [-405, 46, '#f0b53c', 0, 0.06], [-330, 74, '#f0655a', 1, 0.09], [-262, 20, '#c9202a', 0, 0.12], [640, 210, '#a5141f', 1, 0.02], [500, 120, '#d3302f', 0, 0.05], [405, 46, '#f0b53c', 1, 0.08], [330, 74, '#f0655a', 0, 0.11], [262, 20, '#c9202a', 1, 0.14]]; for (const [y, h, f, d, dl] of D) { const inn = sm(0.03 + dl, 0.3 + dl, u), out = sm(0.74 + dl, 0.9 + dl * 0.7, u), dir = d ? 1 : -1, x0 = -1700 + 3400 * (dir > 0 ? out : 1 - inn), x1 = -1700 + 3400 * (dir > 0 ? inn : 1 - out); if (x1 - x0 < 2) continue; c.save(); c.shadowColor = 'rgba(90,20,10,.35)'; c.shadowBlur = 34; c.shadowOffsetY = 12; c.fillStyle = f; c.fillRect(x0, y - h / 2, x1 - x0, h); c.restore(); re(c, x0, y - h / 2, x1 - x0, h, lg(c, 0, y - h / 2, 0, y + h / 2, 'rgba(255,255,255,.18)', 'rgba(255,255,255,0)', 'rgba(60,0,0,.16)')); c.save(); c.beginPath(); c.rect(x0, y - h / 2, x1 - x0, h); c.clip(); if (h > 200) for (let i = -9; i < 10; i++) { const x = i * 220 + fr(t) * 220 * dir; ruyi(c, x, y + 14, 0.72, 'rgba(255,200,140,.18)', f, 5); } if (h === 120) for (let i = -40; i < 41; i++) { const x = i * 48 + fr(t * 2) * 48 * dir; pl(c, [[x, y - 14], [x + 14, y], [x, y + 14], [x - 14, y]], 'rgba(255,214,140,.55)'); } const gx = -1700 + fr(t * 2 + dl * 3) * 3400; re(c, gx, y - h / 2, 260, h, lg(c, gx, 0, gx + 260, 0, 'rgba(255,255,255,0)', 'rgba(255,255,255,.3)', 'rgba(255,255,255,0)')); c.restore(); } c.restore();
};

/** Jalur pepenjuru berlapis meluncur bergilir membuka ruang. */
export const X0995DiagonalRibbonReveal: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
