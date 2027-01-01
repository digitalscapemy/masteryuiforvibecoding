// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
re(c, 0, 0, W, H, '#f4ead6'); for (let i = 0; i < 90; i++) ln(c, -200 + i * 40, 0, -740 + i * 40, H, 'rgba(160,120,70,.1)', 2); const S = 240, off = fr(t) * S;
const dm = (x, y, r, f, w = 19) => { const P = [[x, y - r], [x + r, y], [x, y + r], [x - r, y]]; pl(c, P, null, '#f4ead6', w + 11); pl(c, P, null, f, w); pl(c, P, null, 'rgba(255,255,255,.3)', w * 0.2); }, seg = (x, y, r, s, f, w = 19) => { const P = [[x, y - r], [x + r, y], [x, y + r], [x - r, y]], a = P[s], b = P[(s + 1) % 4], m = (u) => [mx(a[0], b[0], u), mx(a[1], b[1], u)]; c.lineCap = 'butt'; ln(c, ...m(0.3), ...m(0.7), '#f4ead6', w + 11); ln(c, ...m(0.28), ...m(0.72), f, w); ln(c, ...m(0.28), ...m(0.72), 'rgba(255,255,255,.3)', w * 0.2); c.lineCap = 'round'; };
for (let j = -2; j < 7; j++) for (let i = -2; i < 10; i++) for (const h of [0, 1]) { const x = i * S + off + h * 120, y = j * S + off + h * 120 - 60, pu = (q) => Math.max(0, Math.cos(TAU * (2 * t - x / W - (y / H) * 0.5 + q))) ** 5, A = mc(h ? '#1f3a73' : '#b5202c', '#e9ab3a', pu(0)), B = mc(h ? '#b5202c' : '#1f3a73', '#f0bc4e', pu(0.1)), r = 72; dm(x, y, r, A, 15); dm(x + 72, y, r, B, 15); seg(x, y, r, 1, A, 15); blos(c, x + 36, y, 15, 0.78 + (TAU / 4) * t * 2, mc('#2f7d6a', '#e9ab3a', pu(0.05)), '#f4ead6', 4); for (const u of [-30, 102]) pl(c, [[x + u, y - 13], [x + u + 13, y], [x + u, y + 13], [x + u - 13, y]], mc('#2f7d6a', '#e9ab3a', pu(u > 0 ? 0.14 : 0))); }
};

/** Rantai rombus bertaut mengalir pepenjuru dengan pautan berganti emas. */
export const X0953RhombusChainFlow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
