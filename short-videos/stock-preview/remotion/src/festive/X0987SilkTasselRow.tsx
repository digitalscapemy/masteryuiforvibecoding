// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#fdf0dc', '#f9dfc0', '#f0c49a')); for (let j = 0; j < 9; j++) for (let i = 0; i < 17; i++) { const x = i * 125 + (j % 2) * 62, y = j * 130 + 60; pl(g, [[x, y - 52], [x + 52, y], [x, y + 52], [x - 52, y]], null, 'rgba(190,110,50,.07)', 4); } }); const n = 11; for (const ps of [0, 1]) for (let i = 0; i < n; i++) { const x = 60 + i * 180, ph = i / n, a = 0.3 * wave(t, 2, -ph) , L = 150 + 26 * (i % 2); c.save(); if (!ps) { c.translate(26, 34); } const bx0 = x + L * Math.sin(a), by = 60 + L * Math.cos(a), S = 'rgba(120,50,20,.12)'; ln(c, x, 60, bx0, by, ps ? '#c9922c' : S, 7); if (ps) ln(c, x, 60, bx0, by, '#f6d68a', 2); c.translate(bx0, by); c.rotate(-a * 1); const lg2 = 300 - 20 * (i % 2); for (let k = -15; k <= 15; k++) { const u = k / 15, lag = a - 0.3 * wave(t, 2, -ph - 0.09), lag2 = a - 0.3 * wave(t, 2, -ph - 0.16), e = lg2 * (1 - 0.05 * u * u) + 8 * hs(k + 20, i); c.beginPath(); c.moveTo(u * 15, 60); c.bezierCurveTo(u * 34, 110, u * 36 + lag * 150, 60 + e * 0.55, u * 42 + lag2 * 330, 60 + e); c.lineWidth = ps ? 4.6 : 7; c.strokeStyle = ps ? mc(mc('#8f0f1b', '#e5383c', 0.5 + 0.5 * Math.cos((u + 0.35) * 2.6)), '#ffb09a', hs(k + 30, i) > 0.78 ? 0.35 : 0) : 'rgba(120,50,20,.07)'; c.lineCap = 'round'; c.stroke(); } if (ps) { ci(c, 0, 8, 27, rg(c, -9, -3, 40, '#a8ecc8', '#2f9a72', '#0c4a3a')); ci(c, -9, -2, 6, 'rgba(255,255,255,.8)'); rr(c, -19, 32, 38, 34, 8, lg(c, -19, 0, 19, 0, '#9c6618', '#fff0b4', '#d9a038', '#8d5a14')); for (const q of [40, 49, 58]) ln(c, -19, q, 19, q, 'rgba(110,60,6,.5)', 2); pl(c, [[-15, 66], [15, 66], [22, 92], [-22, 92]], lg(c, -20, 0, 20, 0, '#8f0f1b', '#f0564e', '#8f0f1b')); } else { ci(c, 0, 8, 27, S); rr(c, -19, 32, 38, 34, 8, S); } c.restore(); }
re(c, 0, 66, W, 30, 'rgba(110,40,16,.18)'); re(c, 0, 0, W, 66, lg(c, 0, 0, 0, 66, '#e5484a', '#b5141f', '#6b0812')); re(c, 0, 12, W, 5, 'rgba(255,220,200,.5)'); re(c, 0, 58, W, 10, lg(c, 0, 58, 0, 68, '#fff0b4', '#c98f2c')); for (let i = 0; i < n; i++) ci(c, 60 + i * 180, 62, 14, rg(c, 56 + i * 180, 57, 20, '#fff6cc', '#d9a038', '#7a4a10'));
};

/** Barisan jumbai sutera merah berayun berturutan seperti bandul. */
export const X0987SilkTasselRow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
