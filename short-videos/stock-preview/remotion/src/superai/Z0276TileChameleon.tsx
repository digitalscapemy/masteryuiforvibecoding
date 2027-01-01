// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const r = mulberry32(276), S = 23;
const inP = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [d, e] = p[j]; if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
const q3 = (pts, n = 9) => { const o = []; for (let i = 0; i < pts.length; i++) { const p0 = pts[(i + pts.length - 1) % pts.length], p1 = pts[i], p2 = pts[(i + 1) % pts.length], p3 = pts[(i + 2) % pts.length]; for (let k = 0; k < n; k++) { const t = k / n, f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); o.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } } return o; };
const BODY = q3([[560, 640], [620, 520], [760, 440], [930, 410], [1090, 440], [1180, 410], [1260, 330], [1330, 380], [1430, 450], [1520, 520], [1450, 580], [1320, 600], [1230, 640], [1080, 700], [860, 720], [680, 700]]), LEGS = [[[700, 660], [770, 690], [740, 800], [790, 850], [700, 856], [660, 790]], [[1060, 660], [1140, 650], [1150, 770], [1200, 846], [1110, 856], [1070, 790]]].map((p) => q3(p, 5));
const TAIL = Array.from({length: 120}, (_, i) => { const a = i * 0.088, R = 176 * Math.exp(-i * 0.0155); return [455 - Math.sin(a + 0.25) * R * 1.0 + 40, 800 - Math.cos(a + 0.25) * R, 60 * (1 - i / 120) + 12]; });
const BR = (x) => 880 + 24 * Math.sin(x / 230), TL = [];
for (let j = -1; j < H / S + 1; j++) for (let i = -1; i < W / S + 1; i++) { const x = i * S + (j % 2) * 6 + (r() - 0.5) * 4, y = j * S + (r() - 0.5) * 4 + S / 2; let k = 0, u = 0; if (Math.abs(y - BR(x)) < 42) k = 2; if (inP(BODY, x, y) || LEGS.some((p) => inP(p, x, y))) k = 1; else for (const [a, b, w] of TAIL) if (Math.hypot(a - x, b - y) < w) { k = 1; break; } TL.push({x, y, k, s: r(), a: (r() - 0.5) * 0.16, w: S * (0.43 + r() * 0.03)}); }
const PAL = ['#1fae7a', '#ffc933', '#ff7a3d', '#b04ae0', '#2f8fe6'];
const draw = (g, t) => {
  g.fillStyle = '#d8cfbd'; g.fillRect(0, 0, W, H);
  for (const q of TL) { let c; if (q.k === 1) { const f = (((q.x * 0.00052 + q.y * 0.00022 - t + q.s * 0.02) % 1) + 2) % 1 * 5, i = Math.floor(f), e = Math.min(1, Math.max(0, (f - i - 0.35) / 0.4)); c = mix(PAL[i % 5], PAL[(i + 1) % 5], e); } else if (q.k === 2) c = ['#7a4a2a', '#925c36', '#633a1f'][Math.floor(q.s * 3)]; else { const d = Math.hypot(q.x - 1500, q.y - 200); c = d < 150 ? ['#ffe08a', '#ffd25c'][Math.floor(q.s * 2)] : d < 190 ? '#fff3cf' : ['#123f45', '#17525a', '#1d626a', '#0f353b', '#236f72'][Math.floor((q.s * 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(d / 62))) * 4.99)]; }
    g.save(); g.translate(q.x, q.y); g.rotate(q.a); const w = q.w; g.fillStyle = 'rgba(40,30,20,.45)'; g.fillRect(-w + 1.5, -w + 2, w * 2, w * 2); g.fillStyle = c; g.fillRect(-w, -w, w * 2, w * 2); const gl = 0.5 + 0.5 * Math.sin(TAU * (t * (1 + Math.floor(q.s * 2)) + q.s * 9)); g.fillStyle = `rgba(255,255,255,${(q.k === 1 ? 0.16 : 0.07) + gl * gl * (q.k === 1 ? 0.3 : 0.12)})`; g.beginPath(); g.moveTo(-w, -w); g.lineTo(w, -w); g.lineTo(-w, w * 0.6); g.fill(); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(-w, w - 3, w * 2, 3); g.restore(); }
  // daun
  for (const [x, y, a, s] of [[250, 850, -0.7, 1], [1560, 880, -0.4, 1.1], [1700, 860, 0.5, 0.9]]) { g.save(); g.translate(x, y); g.rotate(a + 0.05 * Math.sin(TAU * t * 2 + x)); for (let i = 0; i < 8; i++) { const w = [14, 26, 34, 36, 34, 28, 20, 10][i] * s; for (const d of [-1, 1]) { g.fillStyle = (i + (d > 0 ? 1 : 0)) % 2 ? '#8fd14f' : '#5fae3a'; g.beginPath(); g.moveTo(i * 24 * s, 2 * d); g.lineTo(i * 24 * s + 21, 2 * d); g.lineTo(i * 24 * s + 19, d * w); g.lineTo(i * 24 * s + 3, d * w); g.fill(); } } g.restore(); }
  // mata
  const ex = 1345, ey = 462, la = TAU * t, lx = Math.cos(la) * 15, ly = Math.sin(la * 2) * 9; g.fillStyle = '#0d2a2e'; g.beginPath(); g.arc(ex, ey, 62, 0, TAU); g.fill(); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU + 0.5 * Math.sin(la), a2 = a + 0.33; g.fillStyle = i % 2 ? '#ffe08a' : '#ffb52e'; g.beginPath(); g.moveTo(ex + Math.cos(a) * 32, ey + Math.sin(a) * 32); g.lineTo(ex + Math.cos(a) * 56, ey + Math.sin(a) * 56); g.lineTo(ex + Math.cos(a2) * 56, ey + Math.sin(a2) * 56); g.lineTo(ex + Math.cos(a2) * 32, ey + Math.sin(a2) * 32); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + lx * 0.5, ey + ly * 0.5, 28, 0, TAU); g.fill(); g.fillStyle = '#0d2a2e'; g.beginPath(); g.arc(ex + lx, ey + ly, 15, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + lx + 5, ey + ly - 5, 5, 0, TAU); g.fill();
  g.strokeStyle = '#0d2a2e'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(1504, 530); g.quadraticCurveTo(1420, 562, 1330, 548); g.stroke();
};
/** Sumpah-sumpah robot menukar warna kulit jubin dalam gelombang, mozek. */
export const Z0276TileChameleon: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
