import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Dua belas jejak pukulan neon dalam perspektif dari belakang tee, terbit bergilir dan pudar. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const SH = A(12, (i) => { const r = mulberry32(i + 90); return {p: i / 12, a: -0.34 + ((i * 5) % 12) * 0.062, c: (r() - 0.5) * 30, h: 26 + r() * 26, d: 170 + r() * 90, q: ['#57ff9a', '#ff5fb8', '#5fd0ff', '#ffe25f'][i % 4]}; });

export const P0076TracerFan: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#04070c'}}>
      <Cv d={(c) => {
        const C = cam(0, 2.6, -7, 0, -0.16, 1150, W / 2, 620), g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#03060e'); g.addColorStop(0.7, '#0b2136'); g.addColorStop(1, '#1f4a5c'); c.fillStyle = g; c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 200; i++) { const x = r() * W, y = r() * 640, s = r(), p = r(); c.globalAlpha = 0.3 + 0.5 * s * (0.5 + 0.5 * Math.sin(TAU * ((1 + Math.floor(p * 3)) * t + p))); c.fillStyle = '#e6f4ff'; c.fillRect(x, y, 1 + s * 2, 1 + s * 2); } c.globalAlpha = 1;
        const hz = C(0, 0, 900)[1]; c.fillStyle = '#071a18'; for (let i = 0; i < 90; i++) { const x = i * 22 - 10, h = 26 + r() * 46; c.beginPath(); c.moveTo(x - 16, hz + 4); c.lineTo(x, hz - h); c.lineTo(x + 16, hz + 4); c.fill(); } const fg = c.createLinearGradient(0, hz, 0, H); fg.addColorStop(0, '#0e3a30'); fg.addColorStop(1, '#06140f'); c.fillStyle = fg; c.fillRect(0, hz, W, H);
        for (let k = 30; k > 0; k--) { const z = k * k * 0.32, z1 = (k + 0.5) ** 2 * 0.32, q = [C(-9 - z * 0.06, 0, z), C(9 + z * 0.02, 0, z), C(9 + z1 * 0.02, 0, z1), C(-9 - z1 * 0.06, 0, z1)]; c.fillStyle = k % 2 ? 'rgba(70,200,140,0.13)' : 'rgba(70,200,140,0.06)'; c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.fill(); } for (const z of [60, 120, 200]) { c.strokeStyle = 'rgba(190,255,220,0.35)'; c.lineWidth = 2; c.setLineDash([12, 10]); c.beginPath(); for (let i = -20; i <= 20; i++) { const v = C(Math.sin(i * 0.03) * z, 0, Math.cos(i * 0.03) * z); if (i > -20) c.lineTo(v[0], v[1]); else c.moveTo(v[0], v[1]); } c.stroke(); } c.setLineDash([]); c.lineCap = 'round'; c.lineJoin = 'round';
        for (const s of SH) { const u = fr(t - s.p), v = Math.min(1, (u / 0.34) ** 0.8), o = u < 0.34 ? 1 : 1 - ss(0.5, 0.96, u), P = (k: number) => C(Math.sin(s.a) * s.d * k + s.c * k * k, 0.3 + 4 * s.h * k * (1 - k) * (1 + 0.25 * k), 13 + Math.cos(s.a) * s.d * k); if (o < 0.01) continue; const pts = A(50, (i) => P((i / 49) * v)); for (const [w, al, col] of [[26, 0.1, s.q], [11, 0.3, s.q], [4.5, 1, '#fff']] as [number, number, string][]) { c.strokeStyle = col; for (let i = 0; i < 49; i++) { const k = (i + 1) / 49; c.globalAlpha = al * o * (0.25 + 0.75 * k); c.lineWidth = w * (1.15 - 0.72 * (k * v)); c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[i + 1][0], pts[i + 1][1]); c.stroke(); } } const e = pts[49]; c.globalAlpha = o; if (u < 0.34) { const q = c.createRadialGradient(e[0], e[1], 1, e[0], e[1], 44); q.addColorStop(0, '#fff'); q.addColorStop(0.2, s.q); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.beginPath(); c.arc(e[0], e[1], 44, 0, TAU); c.fill(); } else { const k = cl((u - 0.34) / 0.2); c.strokeStyle = s.q; c.lineWidth = 4 * (1 - k); c.globalAlpha = 1 - k; if (k < 1) { c.beginPath(); c.ellipse(e[0], e[1], 10 + 80 * k, 3 + 22 * k, 0, 0, TAU); c.stroke(); } } c.globalAlpha = 1; }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <ellipse cx={960} cy={1004} rx={240} ry={26} fill="#1c5a44" />{[700, 1220].map((x) => <g key={x}><path d={`M${x - 24} 1004a24 28 0 0 1 48 0Z`} fill="#57ff9a" /><ellipse cx={x} cy={1006} rx={60} ry={12} fill="#57ff9a" opacity={0.25} /></g>)}<path d="M946 956H974L965 972L962 1004H958L955 972Z" fill="#ffe9c4" />{A(12, (i) => { const u = fr(t - i / 12), k = pulse(u, 0, 0.012); return <circle key={i} cx={960} cy={934} r={20 + 70 * (1 - k)} fill="#fff" opacity={k * 0.5} />; })}<Ball x={960} y={934} r={24} a={Math.floor(t * 12) * 1.3} c={['#ffffff', '#e6fff2', '#8fb8a6', '#2c4f42']} /><path d={blades(6, 190, -10, 1930, 1095, 70, t, 7, 4)} fill="#041009" />
      </svg>
    </AbsoluteFill>
  );
};
