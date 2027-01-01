// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#ffe08a', '#e9ab3a', '#f9cf6a')); const lx = fr(t) * 3000 - 500; re(c, 0, 0, W, H, lg(c, lx - 300, 0, lx + 300, 200, 'rgba(255,255,240,0)', 'rgba(255,255,240,.7)', 'rgba(255,255,240,0)')); const dx = 168, nr = 16, O = (x, y) => cl(0.5 + 0.5 * Math.sin(TAU * (t + x / 2600 + y / 2400)) * 1.05), rows = []; let y = -60; for (let j = 0; j < nr + 6; j++) { const P = []; for (let i = -1; i <= 24; i++) { const x = (i * dx) / 2 - 40, o = O(x, j * 70), up = (i + j) & 1 ? 1 : -1; P.push([x, j * 78 - 120 + up * (3 + 34 * o), o, up]); } rows.push(P); } void y; for (const ps of [0, 1]) for (let j = 0; j < rows.length; j++) { const P = rows[j]; for (let i = 1; i < P.length; i++) { const A = P[i - 1], B = P[i], o = (A[2] + B[2]) / 2, w = 37 - 15 * o, dn = B[3] > 0, off = ps ? [0, 0] : [16 * o + 3, 26 * o + 4], Q = [[A[0], A[1] - w], [B[0], B[1] - w], [B[0], B[1] + w], [A[0], A[1] + w]].map((p) => [p[0] + off[0], p[1] + off[1]]); if (!ps) { pl(c, Q, 'rgba(110,40,0,.3)'); continue; } const C0 = dn ? mc('#d3272f', '#f4604f', o) : mc('#c9222b', '#981320', o); pl(c, Q, lg(c, A[0], 0, B[0], 0, C0, sh(C0, dn ? 0.06 : -0.08)), C0, 1); ln(c, A[0], A[1] - w + 1, B[0], B[1] - w + 1, `rgba(255,210,180,${0.25 + 0.4 * o})`, 2.5); ln(c, A[0], A[1] + w - 1, B[0], B[1] + w - 1, 'rgba(70,0,10,.4)', 2.5); } } re(c, 0, 0, W, H, rg(c, 800, 420, 1350, 'rgba(255,240,210,.08)', 'rgba(0,0,0,0)', 'rgba(70,0,10,.3)'));
};

/** Helaian kertas berbelah halus meregang membuka jadi jaring berlian. */
export const X0988SlitMeshStretch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
