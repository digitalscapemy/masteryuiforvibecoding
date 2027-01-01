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
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#ffe9da', '#ffd2b8', '#fbb49a')); ci(c, 420, 260, 620, rg(c, 420, 260, 620, 'rgba(255,255,255,.7)', 'rgba(255,255,255,0)')); const SP = 262, off = fr(t) * SP * 2, ax = Math.cos(-0.5), ay = Math.sin(-0.5), OX = 1130, OY = 690, n = 12, Rg = (k, half, sd) => { const id = ((k % 2) + 2) % 2, s = (k - n / 2) * SP + off, X = OX + ax * s, Y = OY + ay * s + 8 * wave(t, 1, 0.3) , P = []; for (let i = 0; i <= 90; i++) { const a = half * Math.PI + (i / 90) * Math.PI, sw = id ? 0.42 : 0.94, x = 232 * Math.cos(a), y = 200 * sw * Math.sin(a), ro = -0.5 + (id ? 0.1 : -0.06); P.push([X + x * Math.cos(ro) - y * Math.sin(ro), Y + x * Math.sin(ro) + y * Math.cos(ro)]); } if (sd) { pl(c, P.map(([x, y]) => [x + 46, y + 92]), null, 'rgba(190,80,50,.13)', 78, true); return; } const C0 = id ? ['#8d5a14', '#d9982e', '#f6cf6a', '#fff6cc'] : ['#7d0b18', '#c9202a', '#f0524a', '#ffc2b4']; c.lineCap = 'butt'; for (const [w, f, dx, dy] of [[74, C0[0], 0, 0], [64, mc(C0[0], C0[1], 0.55), -1.5, -2.5], [52, C0[1], -3, -5], [38, mc(C0[1], C0[2], 0.55), -5, -8], [24, C0[2], -7, -11], [8, C0[3], -9, -15]]) pl(c, P.map(([x, y]) => [x + dx, y + dy]), null, f, w, true); }; for (let k = -2; k < n; k++) { Rg(k, 0, 1); Rg(k, 1, 1); } for (let k = -2; k < n; k++) Rg(k, 1, 0); for (let k = -2; k < n; k++) { const id = ((k % 2) + 2) % 2; if (!id) Rg(k, 0, 0); } for (let k = -2; k < n; k++) { const id = ((k % 2) + 2) % 2; if (id) { c.save(); const s = (k - n / 2) * SP + off, X = OX + ax * s, Y = OY + ay * s; c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, 400, -0.5 - 0.0, -0.5 + Math.PI); c.closePath(); c.clip(); Rg(k, 1, 0); Rg(k, 0, 0); c.restore(); } } for (let k = -2; k < n; k++) { const id = ((k % 2) + 2) % 2; if (!id) { const s = (k - n / 2) * SP + off, X = OX + ax * s, Y = OY + ay * s; c.save(); c.translate(X, Y); c.rotate(-0.5); c.beginPath(); c.rect(60, -20, 260, 300); c.clip(); c.rotate(0.5); c.translate(-X, -Y); Rg(k, 0, 0); c.restore(); } }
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
