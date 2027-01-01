// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#2a0410', '#5b0a1c', '#8a1424', '#3f0612')); ci(c, 960, 1120, 900, rg(c, 960, 1120, 900, 'rgba(255,150,70,.4)', 'rgba(255,110,50,0)')); rn(79, 190, (r, i) => { const x0 = r(), e = Math.abs(x0 - 0.5) * 2, x = W * x0, k = 1 + Math.floor(r() * 2), L = 240 + 620 * r(), z = 0.35 + 0.65 * r() * (0.45 + 0.55 * e), p = r(), y = fr(p + t * k) * (H + L + 120) - 40, w = (1 + 2.4 * z); const a = z * (0.45 + 0.55 * e); c.fillStyle = lg(c, 0, y - L, 0, y, 'rgba(255,190,90,0)', `rgba(255,196,100,${0.4 * a})`, `rgba(255,236,180,${a})`); c.fillRect(x - w / 2, y - L, w, L); ci(c, x, y, 20 * z + 7, rg(c, x, y, 20 * z + 7, `rgba(255,226,150,${0.9 * a})`, `rgba(255,190,90,${0.25 * a})`, 'rgba(255,170,60,0)')); ci(c, x, y, 1.6 + 2.6 * z, '#fffbe6'); if (i % 4 === 0) { const s = (16 + 30 * z) * (0.6 + 0.4 * wave(t, 4, p)); for (const q of [0, Math.PI / 2]) tr(c, x, y, q, 1, 1, () => pl(c, [[-s, 0], [0, -1.8], [s, 0], [0, 1.8]], `rgba(255,246,210,${a})`)); } }); for (let i = 0; i < 90; i++) { const q = fr(hs(i, 1) + t), x = hs(i, 2) * W; op(c, Math.sin(q * Math.PI) * 0.8, () => ci(c, x + 20 * wave(t, 1, hs(i, 3)), 1060 - 260 * q * (0.5 + hs(i, 4)), 1 + 2.6 * hs(i, 5), '#ffd98a')); }
};

/** Benang cahaya emas jatuh menegak dengan hujung berkilat. */
export const X0979GoldThreadRain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
