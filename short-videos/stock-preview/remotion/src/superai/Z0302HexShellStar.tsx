// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
/** Matematik 3D ringkas: putaran, unjuran perspektif, muka disusun ikut kedalaman. */
const rX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const pj = ([x, y, z], f = 1800, cx = W / 2, cy = H / 2) => { const s = f / (f + z); return [cx + x * s, cy + y * s, s]; };
const nrm = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; return n.map((q) => q / l); };
const box3 = (x, y, z, w, h, d) => { const v = [[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]]; return [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7]].map((f) => f.map((i) => v[i])); };
const lathe = (pr, n = 24) => { const o = []; for (let i = 0; i < pr.length - 1; i++) for (let j = 0; j < n; j++) { const a = (j / n) * TAU, b = ((j + 1) / n) * TAU, [r, y] = pr[i], [q, v] = pr[i + 1]; o.push([[r * Math.cos(a), y, r * Math.sin(a)], [r * Math.cos(b), y, r * Math.sin(b)], [q * Math.cos(b), v, q * Math.sin(b)], [q * Math.cos(a), v, q * Math.sin(a)]]); } return o; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const N = 320, GA = Math.PI * (3 - Math.sqrt(5)), PT = Array.from({length: N}, (_, i) => { const y = 1 - (2 * i + 1) / N, q = Math.sqrt(1 - y * y), a = i * GA; return [Math.cos(a) * q, y, Math.sin(a) * q]; }), r = mulberry32(302), ST = Array.from({length: 300}, () => [r() * W, r() * H, r() * 1.6 + 0.4]);
const draw = (g, t) => {
  let b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#141922'); b.addColorStop(1, '#05070b'); g.fillStyle = b; g.fillRect(0, 0, W, H); const CX = 740, CY = 540, R = 350;
  for (const [x, y, q] of ST) { g.fillStyle = 'rgba(200,220,255,.5)'; g.fillRect(x, y, q, q); } b = g.createRadialGradient(CX, CY, 80, CX, CY, 900); b.addColorStop(0, 'rgba(255,130,40,.55)'); b.addColorStop(0.4, 'rgba(255,90,20,.16)'); b.addColorStop(1, 'rgba(255,80,10,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  const PL = PT.map((p, i) => { const q = rX(rY(p, t * TAU / 2 * 0 + t * TAU), -0.32), op = Math.pow(0.5 + 0.5 * Math.sin(TAU * (t * 2 - p[1] * 0.42 + p[0] * 0.12)), 3); return [q, op]; }).sort((a, c) => c[0][2] - a[0][2]); let st = false;
  const star = () => { st = true; const pu = 1 + 0.03 * Math.sin(TAU * t * 4); let q = g.createRadialGradient(CX, CY, 20, CX, CY, 300 * pu); q.addColorStop(0, '#fffef2'); q.addColorStop(0.45, '#ffe39a'); q.addColorStop(0.72, '#ff9a34'); q.addColorStop(1, 'rgba(255,100,20,0)'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, 300 * pu, 0, TAU); g.fill(); };
  for (const [n, op] of PL) { if (!st && n[2] < 0) star(); const up = Math.abs(n[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0]; let u = [n[1] * up[2] - n[2] * up[1], n[2] * up[0] - n[0] * up[2], n[0] * up[1] - n[1] * up[0]]; const ul = Math.hypot(...u); u = u.map((v) => v / ul); const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], D = R + op * 86, s = 36 * (1 - op * 0.3), tl = op * 0.9, hx = Array.from({length: 6}, (_, k) => { const a = (k / 6) * TAU, x = Math.cos(a) * s, y = Math.sin(a) * s, yy = y * Math.cos(tl), zz = y * Math.sin(tl); return pj([0, 1, 2].map((m) => n[m] * (D + zz) + u[m] * x + v[m] * yy), 1700, CX, CY); });
    const poly = () => { g.beginPath(); hx.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); }; poly(); if (n[2] > 0) { const k = 0.55 + 0.45 * n[2]; g.fillStyle = mix('#7a2a08', '#ff9a3c', k * (1 - op * 0.4)); g.fill(); g.strokeStyle = 'rgba(60,18,4,.9)'; g.lineWidth = 3; g.stroke(); } else { const lit = Math.max(0, n[0] * -0.5 + n[1] * -0.7 + n[2] * -0.5), f = -n[2]; g.fillStyle = mix('#171c26', '#76849b', lit * 0.85 + 0.06); g.fill(); g.strokeStyle = `rgba(255,${150 + op * 70},${60 + op * 90},${0.45 + op * 0.55})`; g.lineWidth = 2.4 + op * 4; g.stroke(); if (f > 0.15) { const c = pj(n.map((q) => q * D), 1700, CX, CY); g.fillStyle = `rgba(255,190,110,${0.25 + op * 0.75})`; g.beginPath(); g.arc(c[0], c[1], 3.4 + op * 3, 0, TAU); g.fill(); } } }
};
/** Cangkerang plat heksagon membuka dan menutup bergelombang mengelilingi bintang. */
export const Z0302HexShellStar: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
