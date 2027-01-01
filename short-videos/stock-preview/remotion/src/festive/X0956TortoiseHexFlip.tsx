// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
re(c, 0, 0, W, H, '#2a040a'); const R = 104, dx = R * Math.sqrt(3), dy = R * 1.5, HX = (s) => Array.from({length: 6}, (_, i) => [Math.sin((i / 6) * TAU) * R * s, -Math.cos((i / 6) * TAU) * R * s]); for (let j = -1; j < 9; j++) for (let i = -1; i < 12; i++) { const x = i * dx + (j % 2 ? dx / 2 : 0) + 20, y = j * dy + 30, u = fr(t - x / 3400 - y / 3000), a = Math.PI * (sm(0.05, 0.2, u) + sm(0.55, 0.7, u)), co = Math.cos(a), si = Math.sin(a), gold = (Math.floor((a + Math.PI / 2) / Math.PI) % 2) === 1, sx = Math.max(0.02, Math.abs(co)), up = Math.abs(si), F = gold ? ['#fbe08a', '#dca038', '#9c6414'] : ['#e5383c', '#b5141f', '#6b0812'], K = gold ? 'rgba(110,62,6,.75)' : 'rgba(255,190,120,.42)'; if (up > 0.02) { c.save(); c.translate(x + 16 * up, y + 26 * up); pl(c, HX(0.95).map(([p, q]) => [p * sx, q]), `rgba(10,0,4,${0.5})`); c.restore(); } c.save(); c.translate(x, y - 14 * up); c.scale(sx * (1 + 0.1 * up), 1 + 0.1 * up); const P = HX(0.965); pl(c, P, lg(c, -R, -R, R, R, ...F), gold ? '#fff2c0' : '#f0695c', 3); pl(c, HX(0.74), null, K, 5); pl(c, HX(0.52), null, K, 4); for (let q = 0; q < 6; q++) ln(c, P[q][0] * 0.95, P[q][1] * 0.95, P[q][0] * 0.56, P[q][1] * 0.56, K, 4); blos(c, 0, 0, 34, 0.52, gold ? '#b5141f' : '#f0bc4e', gold ? '#fbe08a' : '#b5141f', 6); pl(c, P, `rgba(${si * co > 0 ? '255,255,255' : '0,0,0'},${0.3 * up})`); c.restore(); }
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, 'rgba(255,230,190,.1)', 'rgba(0,0,0,0)', 'rgba(20,0,6,.4)'));
};

/** Jubin heksagon corak cangkang kura-kura terbalik berombak merah ke emas. */
export const X0956TortoiseHexFlip: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
