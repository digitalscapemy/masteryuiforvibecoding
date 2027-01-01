// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const PO = (() => { const r = mulberry32(25), o = []; for (let j = 0; j < 8; j++) { const n = 9 - Math.floor(j * 0.55), y = 210 + j * 112 + j * j * 2.4; for (let i = -1; i <= n; i++) { const w = (W / n) * (0.58 + 0.12 * r()), x = ((i + 0.5 + (j % 2) * 0.5) / n) * W + 40 * (r() - 0.5), h = 54 + j * 11 + 20 * r(), P = []; for (let q = 0; q < 30; q++) { const a = (q / 30) * TAU, k = 1 + 0.09 * Math.sin(a * 3 + i * 2 + j) + 0.06 * Math.sin(a * 7 + i); P.push([Math.cos(a) * w * k, Math.sin(a) * h * (Math.sin(a) > 0 ? 1.1 : 0.8) * k]); } o.push({x, y: y + 20 * (r() - 0.5), w, h, P, j, p: r(), d: 20 + j * 6}); } } return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#dfeee6', '#f6e6c2', '#e2b873')); for (let i = 0; i < 26; i++) { const x = hs(i, 1) * W, h = 90 + 110 * hs(i, 2); for (let q = 0; q < 3; q++) pl(g, [[x, 190 - h + q * 26], [x - 28 - q * 9, 190 - h + 62 + q * 34], [x + 28 + q * 9, 190 - h + 62 + q * 34]], mc('#7fae98', '#3f7a66', hs(i, 3))); } const s = []; for (let x = 0; x <= W; x += 20) s.push([x, 176 + 12 * Math.sin(x * 0.01)]); pl(g, [...s, [W, H], [0, H]], lg(g, 0, 170, 0, 1080, '#f9ecd0', '#ecca8c', '#c98f4a')); });
for (const o of PO) { const T = (s, dy = 0) => o.P.map(([a, b]) => [o.x + a * s, o.y + b * s + dy]); cu(c, T(1.06, o.d), 'rgba(110,60,20,.28)', null, 0, true); const rim = T(1.04), low = T(1.05, o.d), m = 30, band = [...rim.slice(0, 16), ...[...low.slice(0, 16)].reverse()]; pl(c, band, lg(c, 0, o.y, 0, o.y + o.h + o.d, '#fff3d6', '#e9b968', '#b57a34')); for (let i = 1; i < 15; i += 1) ln(c, ...rim[i], ...low[i], i % 2 ? 'rgba(140,84,30,.35)' : 'rgba(255,248,226,.6)', 3 + 2 * hs(i, o.p)); cu(c, T(1.05), '#fff6df', null, 0, true); cu(c, T(1.0), '#dca552', null, 0, true); cu(c, T(0.955), rg(c, o.x - o.w * 0.2, o.y, o.w, mc('#1f9fb5', '#2fb3c4', o.p), mc('#4fc9c9', '#7fdccf', o.p), '#c9f2e0'), null, 0, true); c.save(); c.clip(); for (let q = 0; q < 3; q++) { const u = fr(q / 3 + t + o.p); op(c, 0.6 * Math.sin(u * Math.PI), () => cu(c, o.P.map(([a, b]) => [o.x + a * u * 0.95, o.y + b * u * 0.95]), null, 'rgba(255,255,255,.75)', 3, true)); } for (let q = 0; q < 6; q++) { const x = o.x + (hs(q, o.p) - 0.5) * o.w * 1.5, y = o.y + (hs(o.p, q) - 0.5) * o.h * 1.3; op(c, 0.5 + 0.4 * wave(t, 2, hs(q, o.p + 1)), () => ln(c, x - 16, y, x + 16, y, '#fff', 2.6)); } c.restore(); for (let i = 2; i < 15; i += 2) for (let q = 0; q < 2; q++) { if (hs(i, o.p * 9) < 0.42) continue; const u = fr(hs(q, i + o.p) + t * 3), a = rim[i], b = low[i], x = mx(a[0], b[0], u), y = mx(a[1], b[1], u); ln(c, a[0], a[1], b[0], b[1] + 5, 'rgba(190,240,236,.6)', 8 + 7 * hs(i, 4)); ln(c, x, y - 5, x, y + 11, 'rgba(255,255,255,.95)', 5); } }
};

/** Air melimpah dari kolam kapur turquoise ke kolam yang lebih rendah. */
export const X0932TravertinePools: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
