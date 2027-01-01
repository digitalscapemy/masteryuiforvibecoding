// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#3a120f'); const q = 0.8, N = 26, sh0 = fr(t * 2), dth = TAU / 8 / 1;
const P = (k, i) => { const r = 1900 * q ** k, a = (i / 8) * TAU + k * (TAU / 32); return [960 + Math.cos(a) * r, 540 + Math.sin(a) * r]; };
const L = (p, r, u) => [mx(p[0], r[0], u), mx(p[1], r[1], u)];
for (let j = -2; j < N; j++) { const k = j + 1 - sh0 + 0, id = j + 2, far = cl(k / 15);
  for (let i = 0; i < 8; i++) { const a = P(k, i), b = P(k, i + 1), d = P(k + 1, i), e = P(k + 1, i + 1), l = 0.5 + 0.5 * Math.cos((i + 0.5) / 8 * TAU + k * TAU / 32 + 2.2), base = i % 2 ? '#a5301f' : '#c44a2b', S = (f) => mc(sh(f, l * 0.3 - 0.22).replace(/rgba/, 'rgba'), '#ffe7b0', far * 0.85);
    pl(c, [a, b, e, d], S(base));
    for (let m = 0; m < 6; m++) { const u0 = m / 6, u1 = (m + 0.52) / 6; pl(c, [L(a, b, u0), L(a, b, u1), L(d, e, u1), L(d, e, u0)], S('#f3dcb0')); pl(c, [L(a, b, u1), L(a, b, u1 + 0.035), L(d, e, u1 + 0.035), L(d, e, u1)], S('#5b1a14')); }
    const w = Math.hypot(a[0] - d[0], a[1] - d[1]); const o1 = L(d, a, 0.16), o2 = L(e, b, 0.16); pl(c, [d, e, o2, o1], S('#e2a53c')); ln(c, ...d, ...e, S('#6b1f16'), w * 0.05); ln(c, ...o1, ...o2, S('#8d3a1a'), w * 0.03); ln(c, ...a, ...d, S('#5b1a14'), w * 0.035); } }
const g = 120 + 8 * wave(t, 2); ci(c, 960, 540, 330, rg(c, 960, 540, 330, '#fffbe8', [g / 330, '#fff3cc'], 'rgba(255,225,150,0)'));
re(c, 0, 0, W, H, rg(c, 960, 540, 1180, 'rgba(0,0,0,0)', [0.45, 'rgba(0,0,0,0)'], 'rgba(40,6,4,.72)'));
};

/** Tangga lapan segi berpilin tanpa hujung dalam menara kayu. */
export const X0829PagodaStairwell: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
