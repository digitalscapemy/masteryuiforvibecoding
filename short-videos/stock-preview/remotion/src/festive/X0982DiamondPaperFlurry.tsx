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
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#fffaf2', '#ffeee0', '#fbdcc8')); ci(c, 960, 520, 560, rg(c, 960, 520, 560, 'rgba(255,255,255,.95)', 'rgba(255,255,255,0)')); const L = Array.from({length: 30}, (_, i) => ({i, z: hs(i, 1), p: ((i * 11) % 30) / 30 + 0.03 * hs(i, 2), x: (((i * 7) % 30) + hs(i, 3)) / 31})).sort((a, b) => a.z - b.z); for (const {i, z, p, x} of L) { const s = 44 + 150 * z ** 1.6, k = 1, q = fr(p + t * k), X0 = (x < 0.5 ? x * 0.62 : 1 - (1 - x) * 0.62) * W, X = X0 + 120 * Math.sin(TAU * (q + x)) * (0.4 + z), Y = -260 + q * (H + 520), a = TAU * (q * (2 + (i % 2)) + hs(i, 5)), b = TAU * (q * 1 + hs(i, 6)), ro = 0.5 * Math.sin(TAU * (q + hs(i, 7))), M = (u, v) => { const bn = 0.16 * Math.sin(u * 2.4 + a) + 0.1 * Math.cos(v * 2.2 + b), y1 = v * Math.cos(a) - bn * Math.sin(a), z1 = v * Math.sin(a) + bn * Math.cos(a), x1 = u * Math.cos(b * 1) * 0.5 + u * 0.5 + z1 * 0.35, pz = 1 / (1 + z1 * 0.2), x2 = x1 * Math.cos(ro) - y1 * Math.sin(ro), y2 = x1 * Math.sin(ro) + y1 * Math.cos(ro); return [X + x2 * s * pz, Y + y2 * s * pz]; }, n = 10, Ed = []; for (const [A, B] of [[[0, -1], [1, 0]], [[1, 0], [0, 1]], [[0, 1], [-1, 0]], [[-1, 0], [0, -1]]]) for (let m = 0; m < n; m++) Ed.push(M(mx(A[0], B[0], m / n), mx(A[1], B[1], m / n))); let ar = 0; Ed.forEach((e, m) => { const g = Ed[(m + 1) % Ed.length]; ar += e[0] * g[1] - g[0] * e[1]; }); const fr0 = ar > 0, li = 0.5 + 0.5 * Math.sin(a + 0.7), C0 = fr0 ? mc('#a5141f', '#f0483e', li) : mc('#f0a088', '#ffe2d2', li); op(c, 0.35 + 0.65 * sm(0, 0.35, z), () => { c.save(); c.translate(26 * (0.5 + z), 40 * (0.5 + z)); pl(c, Ed, `rgba(150,60,40,${0.13})`); c.restore(); const g1 = M(-0.5, -0.5), g2 = M(0.5, 0.5); pl(c, Ed, lg(c, ...g1, ...g2, sh(C0, 0.08), C0, sh(C0, -0.16))); if (fr0) { for (const [r, w] of [[0.86, 0.03], [0.78, 0.012]]) { const P = []; for (const [A, B] of [[[0, -1], [1, 0]], [[1, 0], [0, 1]], [[0, 1], [-1, 0]], [[-1, 0], [0, -1]]]) for (let m = 0; m < 6; m++) P.push(M(mx(A[0], B[0], m / 6) * r, mx(A[1], B[1], m / 6) * r)); pl(c, P, null, '#f2c65a', w * s + 0.6); } for (const [cx, cy, r, d] of [[-0.24, 0.06, 0.2, 1], [0.04, -0.13, 0.27, -1], [0.3, 0.07, 0.19, -1]]) { const P = []; for (let m = 0; m <= 34; m++) { const v = m / 34, an = 2.2 + d * v * 9.4; P.push(M(cx + r * (1 - v * 0.85) * Math.cos(an), cy + r * (1 - v * 0.85) * Math.sin(an))); } pl(c, P, null, '#f2c65a', 0.035 * s + 0.6, true); } pl(c, [M(-0.52, 0.28), M(0.52, 0.28)], null, '#f2c65a', 0.04 * s + 0.6, true); } }); }
};

/** Helaian kertas berlian merah berterbangan dan terbalik ditiup angin. */
export const X0982DiamondPaperFlurry: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
