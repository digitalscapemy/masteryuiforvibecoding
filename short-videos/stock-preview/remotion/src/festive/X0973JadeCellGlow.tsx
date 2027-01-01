// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const SD = (() => { const r = mulberry32(19), o = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 11; i++) o.push([(i - 0.5) * 196 + 130 * (r() - 0.5) + (j % 2) * 90, (j - 0.5) * 184 + 120 * (r() - 0.5), r(), r()]); return o; })(); const CLP = (P, a, b, c0) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], u = a * p[0] + b * p[1] - c0, v = a * q[0] + b * q[1] - c0; if (u <= 0) o.push(p); if (u * v < 0) { const k = u / (u - v); o.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } } return o; };

const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#b57c20', '#f2cf74', '#a06a16')); const lx = fr(t) * 3200 - 640; re(c, 0, 0, W, H, lg(c, lx - 340, 0, lx + 340, 260, 'rgba(255,255,235,0)', 'rgba(255,255,235,.95)', 'rgba(255,255,235,0)')); const S = SD.map(([x, y, p, q]) => [x + 26 * wave(t, 1, p), y + 26 * wave(t, 1, q), p, q]); S.forEach(([x, y, p, q], i) => { let P = [[x - 330, y - 330], [x + 330, y - 330], [x + 330, y + 330], [x - 330, y + 330]]; const gp = 7 + 3.5 * (1 + wave(t, 1, p + q)); S.forEach(([u, v], j) => { if (j === i || P.length < 3) return; const dx = u - x, dy = v - y, l = Math.hypot(dx, dy); if (l > 640) return; P = CLP(P, dx / l, dy / l, (dx * (x + u) / 2 + dy * (y + v) / 2) / l - gp); }); if (P.length < 3) return; const M = P.map((a, k) => { const b = P[(k + 1) % P.length]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }); const path = () => { c.beginPath(); c.moveTo(...M[M.length - 1]); P.forEach((a, k) => c.quadraticCurveTo(a[0], a[1], M[k][0], M[k][1])); c.closePath(); }; const C0 = [['#9fe0bd', '#2f9a72', '#0f5a44'], ['#d5f0dc', '#7cc4a0', '#2f8060'], ['#5fb894', '#15694f', '#063a2e'], ['#eef7ea', '#b4dcc0', '#6aa88a']][Math.floor(p * 4)], gl = 0.5 + 0.5 * wave(t, 1, q); path(); c.fillStyle = rg(c, x - 40, y - 50, 190, mc(C0[0], '#ffffff', 0.25 * gl), C0[1], C0[2]); c.fill(); c.save(); path(); c.clip(); for (let k = 0; k < 4; k++) { const o = hs(i, k) * 260 - 130, A = hs(i, k + 9) * 3; c.beginPath(); for (let m = 0; m <= 12; m++) { const s = -170 + m * 28, h = o + 20 * Math.sin(m * 0.8 + A * 3) + 9 * wave(t, 1, k / 4 + m / 12); const X = x + s * Math.cos(A) - h * Math.sin(A), Y = y + s * Math.sin(A) + h * Math.cos(A); m ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.strokeStyle = k % 2 ? 'rgba(255,255,255,.22)' : 'rgba(6,58,46,.2)'; c.lineWidth = 3 + 12 * hs(k, i); c.stroke(); } c.restore(); path(); c.strokeStyle = 'rgba(80,46,4,.55)'; c.lineWidth = 3; c.stroke(); c.save(); path(); c.clip(); c.translate(3, 5); path(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5; c.stroke(); c.restore(); });
};

/** Sel batu jed bersempadan emas bernafas dengan kilauan pada sempadannya. */
export const X0973JadeCellGlow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
