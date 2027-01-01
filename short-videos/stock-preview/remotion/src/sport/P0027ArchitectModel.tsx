import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Maket papan lapis berputar 360: lapisan kontur, pokok bebola, tasik akrilik dan bendera halus. Unjuran sendiri dalam kanvas. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const C = cam(0, 9.2, -12.5, 0, 0.6, 1480, 1120, 500);
const shape = (s: number, r: number, cx: number, cz: number, n = 40) => { const q = mulberry32(s), h = A(4, (k) => [q() * TAU, (0.14 / (k + 1)) * (0.6 + q())]); return A(n, (i) => { const a = (i / n) * TAU; let m = 1; h.forEach(([p, v], k) => { m += v * Math.sin(a * (k + 1) + p); }); return [cx + Math.cos(a) * r * m, cz + Math.sin(a) * r * m]; }); };
const LAY = [[2, 4.9, 0, 0], [2, 4.5, 0.1, 0.05], [5, 3.1, -1.3, 0.9], [5, 2.5, -1.5, 1.05], [5, 1.8, -1.7, 1.2], [5, 1.1, -1.9, 1.3]].map(([s, r, x, z], i) => ({y: 0.25 + i * 0.25, p: shape(s, r, x, z)}));
const L2 = [[9, 1.5, 2.3, -1.9], [9, 0.9, 2.4, -2]].map(([s, r, x, z], i) => ({y: 0.75 + i * 0.25, p: shape(s, r, x, z)}));
const TR = (() => { const r = mulberry32(15); return A(54, () => { const a = r() * TAU, q = 2.6 + r() * 1.7; return [Math.cos(a) * q, Math.sin(a) * q, 0.16 + r() * 0.16, r()]; }).filter(([x, z]) => Math.hypot(x - 2.1, z - 2.1) > 1.3 && Math.hypot(x + 1.3, z - 0.9) > 2.5 && Math.hypot(x - 2.3, z + 1.9) > 1.7); })();

export const P0027ArchitectModel: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ece6dc'}}>
      <Cv d={(c) => {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f4efe6'); g.addColorStop(0.55, '#e6ddcf'); g.addColorStop(1, '#cdbfab'); c.fillStyle = g; c.fillRect(0, 0, W, H); const sp = c.createRadialGradient(520, 120, 40, 520, 120, 1100); sp.addColorStop(0, 'rgba(255,252,240,0.9)'); sp.addColorStop(1, 'rgba(255,252,240,0)'); c.fillStyle = sp; c.fillRect(0, 0, W, H);
        const th = TAU * t, ca = Math.cos(th), sa = Math.sin(th), R = (x: number, y: number, z: number) => C(x * ca - z * sa, y, x * sa + z * ca);
        const poly = (q: number[][], f: string | CanvasGradient, s?: string) => { c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = 1.4; c.stroke(); } };
        const ring = (r: number, y: number) => A(64, (i) => C(Math.cos((i / 64) * TAU) * r, y, Math.sin((i / 64) * TAU) * r));
        c.save(); c.translate(26, 40); poly(ring(5.7, -0.9), 'rgba(90,66,44,0.22)'); c.restore(); poly(ring(5.5, -0.75), '#8d7a64'); poly(ring(5.5, -0.35), '#5f5245'); poly(ring(5.5, -0.3), '#6e6051'); for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU + th, p = C(Math.cos(a) * 5.3, -0.28, Math.sin(a) * 5.3); c.fillStyle = i % 9 ? '#a8977f' : '#f3b23c'; c.beginPath(); c.arc(p[0], p[1], i % 9 ? 3 : 6, 0, TAU); c.fill(); }
        const slab = (p: number[][], y: number, top: string, h = 0.25) => { const n = p.length, e = p.map((a, i) => { const b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = m[0] * sa + m[1] * ca; return {a, b, d, l: (b[0] - a[0]) * ca - (b[1] - a[1]) * sa}; }).sort((x, z) => z.d - x.d); for (const {a, b, l} of e) { const k = cl(0.5 + l * 0.9), q = (v: number) => `rgb(${Math.round(150 + 50 * v)},${Math.round(108 + 42 * v)},${Math.round(68 + 32 * v)})`; for (let m = 0; m < 3; m++) { const y0 = y - h + (m * h) / 3, y1 = y0 + h / 3; poly([R(a[0], y0, a[1]), R(b[0], y0, b[1]), R(b[0], y1, b[1]), R(a[0], y1, a[1])], q(m % 2 ? k * 0.7 : k), q(m % 2 ? k * 0.7 : k)); } } poly(p.map((v) => R(v[0], y, v[1])), top, 'rgba(120,80,44,0.5)'); };
        const flat = (s: number, r: number, x: number, z: number, y: number, f: string, st?: string) => poly(shape(s, r, x, z).map((v) => R(v[0], y, v[1])), f, st);
        slab(LAY[0].p, LAY[0].y, '#e2c08f'); slab(LAY[1].p, LAY[1].y, '#ecd0a2'); flat(7, 1.15, 2.1, 2.1, 0.51, '#8fb9c4', '#5f8894'); flat(7, 0.8, 2.0, 2.05, 0.512, '#a9d0d8'); { const q = A(20, (i) => { const u = i / 19; return [lp(-3.6, 1.1, u), -2.2 + Math.sin(u * 4) * 0.7]; }); for (const [w, f] of [[0.62, '#9dbd7d'], [0.36, '#b9d697']] as [number, string][]) poly([...q.map(([x, z]) => R(x, 0.515, z - w)), ...q.slice().reverse().map(([x, z]) => R(x, 0.515, z + w))], f); flat(3, 0.5, 1.3, -2.6, 0.52, '#cfe7ae', '#87a868'); flat(4, 0.34, 0.2, -3.4, 0.52, '#fff4da', '#cdb58c'); flat(6, 0.3, 2.9, 0.4, 0.52, '#fff4da', '#cdb58c'); }
        const groups = [{d: -1.3 * sa + 0.9 * ca, f: () => { LAY.slice(2).forEach((l, i) => slab(l.p, l.y, ['#e8c996', '#efd5a8', '#f3ddb6', '#f8e8c8'][i])); flat(3, 0.6, -1.9, 1.3, 1.51, '#b9d697', '#87a868'); flag(-1.9, 1.51, 1.3, '#d8482f'); }}, {d: 2.3 * sa - 1.9 * ca, f: () => { L2.forEach((l, i) => slab(l.p, l.y, ['#e8c996', '#f3ddb6'][i])); flat(3, 0.5, 2.4, -2, 1.01, '#b9d697', '#87a868'); flag(2.4, 1.01, -2, '#2f6f8f'); }}, {d: 1.3 * sa - 2.6 * ca - 0.01, f: () => flag(1.3, 0.52, -2.6, '#e9a52f')}, ...TR.map(([x, z, r, k]) => ({d: x * sa + z * ca, f: () => { const b = R(x, 0.5, z), p = R(x, 0.5 + r * 2.1, z), m = 1480 / p[2]; c.fillStyle = 'rgba(90,60,30,0.22)'; c.beginPath(); c.ellipse(b[0] + 9, b[1] + 2, r * m * 1.1, r * m * 0.5, 0, 0, TAU); c.fill(); c.strokeStyle = '#8a6a48'; c.lineWidth = 4; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(p[0], p[1]); c.stroke(); const gr = c.createRadialGradient(p[0] - r * m * 0.35, p[1] - r * m * 0.4, 1, p[0], p[1], r * m); gr.addColorStop(0, k > 0.5 ? '#c6d8a4' : '#e9dfc6'); gr.addColorStop(1, k > 0.5 ? '#6f8c58' : '#a8987a'); c.fillStyle = gr; c.beginPath(); c.arc(p[0], p[1], r * m, 0, TAU); c.fill(); }}))];
        const flag = (x: number, y: number, z: number, f: string) => { const a = R(x, y, z), b = R(x, y + 1.15, z); c.strokeStyle = '#4b4038'; c.lineWidth = 4; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.fillStyle = f; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] + 42, b[1] + 13); c.lineTo(b[0], b[1] + 27); c.fill(); };
        groups.sort((a, b) => b.d - a.d).forEach((q) => q.f());
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(300 930) rotate(-16)"><path d="M0 10L420 10L436 20L420 30H0Z" fill="#8a6a48" opacity={0.25} transform="translate(10 14)" /><path d="M0 0H400L432 11L400 22H0Z" fill="#2f6f8f" /><path d="M400 0L432 11L400 22Z" fill="#f0d9b5" /><path d="M422 7.500L432 11L422 14.500Z" fill="#333" /><path d="M0 0H400V7H0Z" fill="#5b9bbb" /><path d="M-30 0H0V22H-30Z" fill="#e58f7c" /></g>
        <g transform="translate(90 860) rotate(10)"><path d="M0 0H250V44H0Z" fill="#f6dfae" stroke="#c4a064" strokeWidth={3} />{A(24, (i) => <path key={i} d={`M${8 + i * 10} 0v${i % 5 ? 11 : 20}`} stroke="#7a5c34" strokeWidth={2} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
