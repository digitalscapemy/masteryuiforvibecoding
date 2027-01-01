// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#f6ead4'); const S = 150, C0 = ['#d3302f', '#f0813a', '#1f1a1c', '#f4b43e', '#a31d2a'], y0 = 400, nx = 13; re(c, 0, y0 - 14, W, 14, '#1f1a1c'); for (let i = 0; i < nx; i++) { const x = i * S - 15, dir = i % 2 ? 1 : -1, off = fr(t) * S * 2 * dir, hh = y0; c.save(); c.beginPath(); c.rect(x, hh, S, H); c.clip(); re(c, x, hh, S, H, i % 2 ? '#fbf3e2' : '#f1dfbf'); for (let j = -3; j < 9; j++) { const y = hh + j * S + off, id = ((j % 2) + 2) % 2, f = C0[(i * 2 + id * (1 + (i % 2)) ) % 5], g = C0[(i * 2 + id + 3) % 5], a = Math.PI * (el(cl((fr(t * 2 + i / nx) - 0.2) / 0.5))) ; function el(v) { return v * v * v * (v * (6 * v - 15) + 10); } c.save(); c.translate(x + S / 2, y + S / 2); if ((i + id) % 3 === 0) { c.rotate(a); c.beginPath(); c.arc(0, 0, S / 2, 0, Math.PI); c.fillStyle = f; c.fill(); c.beginPath(); c.arc(0, 0, S / 2, Math.PI, TAU); c.fillStyle = f; c.fill(); c.beginPath(); c.arc(0, 0, S / 4, 0, TAU); c.fillStyle = '#f6ead4'; c.fill(); re(c, -S / 2, -3, S, 6, '#f6ead4'); } else if ((i + id) % 3 === 1) { const q = a * 2; c.rotate(q); for (const s of [-1, 1]) { c.beginPath(); c.arc(0, 0, S / 2, s > 0 ? 0 : Math.PI, s > 0 ? Math.PI : TAU); c.fillStyle = s > 0 ? f : g; c.fill(); } ci(c, 0, 0, S / 5, '#f6ead4'); } else { for (const s of [0, 1]) { c.beginPath(); c.arc(0, -S / 2 + s * (S / 2), S / 2, 0, Math.PI); c.fillStyle = s ? g : f; c.fill(); } } c.restore(); } c.restore(); ln(c, x, hh, x, H, '#1f1a1c', 4); }
ci(c, 1560, 210, 122, '#d3302f'); c.save(); c.translate(1560, 210); c.rotate(TAU * t); for (let q = 0; q < 8; q++) { c.rotate(TAU / 8); c.beginPath(); c.arc(0, -66, 25, 0, Math.PI); c.fillStyle = '#f4b43e'; c.fill(); } c.restore(); ci(c, 1560, 210, 24, '#f6ead4'); st(c, 'gr', (q) => spk(q, 9000, 6, '#6b4a2a', 0.1, 2));
};

/** Tiang bentuk separuh bulat bertimbun menggelongsor dan berputar gaya bauhaus. */
export const X0970SemicircleTotems: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
