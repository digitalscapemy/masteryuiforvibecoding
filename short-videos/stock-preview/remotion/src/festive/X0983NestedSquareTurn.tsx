// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#2a0a0e', '#160508', '#0c0305')); for (let i = -12; i < 34; i++) ln(c, i * 90, 0, i * 90 - 500, H, 'rgba(255,190,110,.035)', 3); const N = 15; for (let i = 0; i < N; i++) { const R = 690 * 0.845 ** i, u = fr(t * 2 - i * 0.032 + 0.4), a = (Math.PI / 2) * sm(0.1, 0.82, u), q = R; c.save(); c.translate(960, 540); c.rotate(a); c.save(); c.rotate(-a); c.translate(R * 0.02, R * 0.035); c.rotate(a); rr(c, -q * 0.707, -q * 0.707, q * 1.414, q * 1.414, R * 0.05, 'rgba(0,0,0,.45)'); c.restore(); const C0 = ['#c4202a', '#1c1214', '#e0a53a'][i % 3], d = (q * 1.414) / 2; const ga = -a - 2.2, g = lg(c, Math.cos(ga) * d, Math.sin(ga) * d, -Math.cos(ga) * d, -Math.sin(ga) * d, sh(C0, i % 3 === 1 ? 0.28 : 0.3), C0, sh(C0, -0.4)); rr(c, -d, -d, d * 2, d * 2, R * 0.05, g); rr(c, -d + 4, -d + 4, d * 2 - 8, d * 2 - 8, R * 0.045, null, i % 3 === 2 ? '#fff0b4' : '#e0a53a', Math.max(1.6, R * 0.011)); rr(c, -d * 0.93, -d * 0.93, d * 1.86, d * 1.86, R * 0.04, null, i % 3 === 2 ? 'rgba(120,60,6,.6)' : 'rgba(224,165,58,.5)', Math.max(1, R * 0.005)); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) ci(c, x * d * 0.85, y * d * 0.85, R * 0.018, i % 3 === 2 ? '#a5141f' : '#f2c65a'); c.restore(); } blos(c, 960, 540, 42, 0.3 + (TAU / 5) * t, '#f2c65a', '#a5141f', 5);
};

/** Segi empat lacquer bersarang berputar berperingkat menjadi bintang. */
export const X0983NestedSquareTurn: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
