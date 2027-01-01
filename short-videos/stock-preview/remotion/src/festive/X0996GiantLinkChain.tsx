// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#ffe9da', '#ffd2b8', '#fbb49a')); ci(c, 420, 260, 620, rg(c, 420, 260, 620, 'rgba(255,255,255,.7)', 'rgba(255,255,255,0)')); const SP = 288, off = fr(t) * SP * 2, ax = Math.cos(-0.5), ay = Math.sin(-0.5), n = 14, PT = (k, a0, a1, m) => { const id = ((k % 2) + 2) % 2, s = (k - n / 2) * SP + off, X = 1130 + ax * s, Y = 690 + ay * s + 8 * wave(t, 1, 0.3), ro = -0.5 + (id ? 0.09 : -0.06), P = []; for (let i = 0; i <= m; i++) { const a = mx(a0, a1, i / m), x = 236 * Math.cos(a), y = (id ? 92 : 190) * Math.sin(a); P.push([X + x * Math.cos(ro) - y * Math.sin(ro), Y + x * Math.sin(ro) + y * Math.cos(ro)]); } return P; }, TB = (k, P, op0) => { void op0; const C0 = (((k % 2) + 2) % 2) ? ['#8d5a14', '#d9982e', '#f9d878', '#fffbe6'] : ['#7d0b18', '#cf242c', '#f5625a', '#ffe0d8']; c.lineCap = 'butt'; c.lineJoin = 'round'; for (let q = 0; q < 14; q++) { const v = q / 13, f = v < 0.4 ? mc(C0[0], C0[1], v / 0.4) : v < 0.85 ? mc(C0[1], C0[2], (v - 0.4) / 0.45) : mc(C0[2], C0[3], (v - 0.85) / 0.15), w = 74 * Math.sqrt(1 - v * v * 0.992), o = v * 13; pl(c, P.map(([x, y]) => [x - o * 0.5, y - o]), null, f, w); } }; c.beginPath(); for (let k = -1; k < n + 1; k++) PT(k, 0, TAU, 80).forEach(([x, y], i) => (i ? c.lineTo(x + 50, y + 95) : c.moveTo(x + 50, y + 95))); c.strokeStyle = 'rgba(190,80,50,.16)'; c.lineWidth = 92; c.stroke(); c.strokeStyle = 'rgba(190,80,50,.14)'; c.lineWidth = 70; c.stroke(); for (let k = -1; k < n + 1; k++) TB(k, PT(k, 0, TAU - 0.001, 110), false); for (const id of [1, 0]) for (let k = -1; k < n + 1; k++) { if (((k % 2) + 2) % 2 !== id) continue; c.save(); c.beginPath(); PT(k, id ? 0.8 : 0.12, id ? 1.6 : 1.15, 30).forEach(([x, y]) => { c.moveTo(x + 62, y); c.arc(x, y - 4, 62, 0, TAU); }); c.clip(); TB(k, PT(k, 0, TAU - 0.001, 110), false); c.restore(); }
for (let i = 0; i < 22; i++) { const q = fr(hs(i, 1) + t), x = hs(i, 2) * W; op(c, 0.8 * Math.sin(q * Math.PI), () => ci(c, x, 1060 - q * 1000, 3 + 6 * hs(i, 4), i % 2 ? '#f6cf6a' : '#f58a7a')); }
};

/** Rantai gelang gergasi merah dan emas mengalir menyerong tanpa putus. */
export const X0996GiantLinkChain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
