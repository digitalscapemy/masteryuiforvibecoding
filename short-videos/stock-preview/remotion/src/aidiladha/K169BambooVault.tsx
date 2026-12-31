import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Anyaman buluh 3D: dewan solat berpelengkung buluh dalam hutan, cahaya merayap antara rusuk. */
const F = 980, VY = 560, PER = 3;
export const K169BambooVault: React.FC = () => {
  const t = useT(), P = (x: number, y: number, z: number) => [960 + (x * F) / z, VY - ((y - 2.1) * F) / z];
  const arch = (u: number, k = 1): number[] => { const a = Math.PI * u; return [-Math.cos(a) * 5.4 * k, Math.pow(Math.sin(a), 0.74) * 6.5 * k]; };
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#2f5b3a'], [0.45, '#8fb86a'], [0.62, '#f4efc0'], [1, '#5a7a3c']); c.fillRect(0, 0, W, H);
    // hutan di luar: batang dan daun kabur
    const r = mulberry32(17); for (let i = 0; i < 70; i++) { const x = r() * W, w = 6 + r() * 22, d = r(); c.fillStyle = `rgba(${40 + d * 90 | 0},${86 + d * 80 | 0},${48 + d * 40 | 0},0.5)`; c.fillRect(x, 0, w, 760); } for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * 720, s = 16 + r() * 50, d = r(), o = 7 * wave(t, 2, r()); c.fillStyle = `rgba(${70 + d * 130 | 0},${126 + d * 100 | 0},${56 + d * 50 | 0},0.42)`; c.beginPath(); c.ellipse(x + o, y, s, s * 0.34, d * 3, 0, TAU); c.fill(); }
    c.fillStyle = rad(c, 960, 500, 520, [0, 'rgba(255,255,226,0.98)'], [0.3, 'rgba(255,250,200,0.7)'], [1, 'rgba(255,246,190,0)']); c.fillRect(0, 0, W, H);
    // lantai buluh belah berkilat
    const fl = P(0, 0, 60)[1]; c.fillStyle = lin(c, 0, fl, 0, H, [0, '#f3e2ab'], [0.3, '#c9964f'], [1, '#6f4524']); poly(c, c.fillStyle as CanvasGradient, P(-5.4, 0, 60), P(5.4, 0, 60), P(5.4, 0, 1.2), P(-5.4, 0, 1.2)); for (let i = -18; i <= 18; i++) { const a = P(i * 0.3, 0, 60), b = P(i * 0.3, 0, 1.5); c.strokeStyle = i % 2 ? 'rgba(74,40,18,0.4)' : 'rgba(255,236,180,0.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    // permaidani tengah
    for (let i = 26; i >= 0; i--) { const z = 2.4 + (i - fr(t * PER * 2)) * 1.5 * 1 + 1.5; if (z < 1.4) continue; const z1 = z + 1.36, f = Math.min(1, z / 34), A = P(-1.9, 0.01, z), B = P(1.9, 0.01, z), D = P(1.9, 0.01, z1), E1 = P(-1.9, 0.01, z1); const q = (a: number[], b: number[], k: number) => `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',')})`; const e = ((i + Math.floor(t * PER * 2)) % 2 + 2) % 2; poly(c, q(e ? [162, 58, 48] : [46, 110, 92], [246, 232, 180], f), A, B, D, E1); const M = (x: number, zz: number) => P(x, 0.01, zz); const zm = (z + z1) / 2; poly(c, q([240, 206, 130], [250, 238, 190], f), M(-0.5, zm), M(0, zm + 0.45), M(0.5, zm), M(0, zm - 0.45)); }
    // rusuk buluh dari jauh ke dekat dengan anyaman silang
    const SP = 2.2, N = 17, off = fr(t * PER), base = Math.floor(t * PER + 1e-9); 
    for (let i = N; i >= 0; i--) {
      const z = (i - off) * SP + 1.5, z1 = z + SP; if (z1 < 1.1) continue; const fog = Math.min(1, z / 30), idx = i + base, lit = pulse(t * 1, fr(i / N * 0.9 + 0.05 - off / N * 0.9), 0.12), col = (a: number[], k = 1) => { const b = a.map((v) => v * k + lit * 46); return `rgb(${b.map((v, j) => Math.round(Math.min(255, v + ([252, 244, 200][j] - v) * fog * 0.85))).join(',')})`; }; void idx;
      const zz = Math.max(1.05, z), NS = 22;
      // bilah anyaman membentuk intan antara rusuk
      for (let s = 0; s < NS; s++) { const u0 = 0.03 + (s / NS) * 0.94, u1 = 0.03 + ((s + 1) / NS) * 0.94, a = arch(u0), b = arch(u1), k = F / Math.max(1.2, zz); if (k < 14) continue; const L = (p: number[], q: number[], za: number, zb: number, cl: string) => { const A = P(p[0], p[1], za), B = P(q[0], q[1], zb); c.strokeStyle = cl; c.lineWidth = Math.max(1, 0.052 * k); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); }; const sh = 0.62 + 0.38 * Math.sin(u0 * Math.PI * 0.9 + 0.3); L(a, b, zz, z1, col([176, 124, 62], sh)); L(b, a, zz, z1, col([206, 156, 86], sh)); }
      for (let s = 2; s < NS; s += 3) { const u = 0.03 + (s / NS) * 0.94, a = arch(u, 1.01), A = P(a[0], a[1], zz), B = P(a[0], a[1], z1), k = F / Math.max(1.2, zz); c.strokeStyle = col([128, 80, 38]); c.lineWidth = Math.max(1, 0.1 * k); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); c.strokeStyle = col([222, 174, 104]); c.lineWidth = Math.max(0.6, 0.032 * k); c.beginPath(); c.moveTo(A[0], A[1] - 0.02 * k); c.lineTo(B[0], B[1]); c.stroke(); }
      // rusuk utama: tiga batang buluh diikat
      if (z > 1.25) { const k = F / z; for (const [d, w, a] of [[0.985, 0.34, [92, 54, 26]], [0.985, 0.25, [184, 128, 62]], [0.975, 0.09, [246, 206, 132]], [1.03, 0.13, [146, 96, 44]], [0.94, 0.13, [206, 152, 80]]] as [number, number, number[]][]) { c.strokeStyle = col(a); c.lineWidth = w * k; c.lineJoin = 'round'; c.beginPath(); for (let s = 0; s <= 40; s++) { const p = arch(s / 40, d), q = P(p[0], p[1], z); s ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); } for (let s = 1; s < 16; s++) { const p = arch(s / 16, 0.985), p2 = arch(s / 16 + 0.012, 0.985), a = P(p[0] * 0.965, p[1] * 0.965, z), b = P(p2[0] * 1.045, p2[1] * 1.045, z); c.strokeStyle = col(s % 4 === 0 ? [84, 40, 26] : [112, 70, 32]); c.lineWidth = (s % 4 === 0 ? 0.12 : 0.035) * k; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
        for (const s of [-1, 1]) { const b0 = P(s * 5.4, 0, z); c.fillStyle = col([120, 112, 100]); c.beginPath(); c.ellipse(b0[0], b0[1], 0.42 * k, 0.12 * k, 0, 0, TAU); c.fill(); }
        // cahaya jatuh ke lantai antara rusuk
        const A = P(-5, 0.02, z + 0.3), B = P(5, 0.02, z + 0.3), D = P(5, 0.02, z + 0.95), E1 = P(-5, 0.02, z + 0.95); poly(c, `rgba(255,246,196,${(0.12 + 0.34 * lit) * (1 - fog)})`, A, B, D, E1); }
    }
    for (let i = 0; i < 6; i++) { const x = 200 + i * 300 + 40 * wave(t, 1, i * 0.17); poly(c, `rgba(255,250,206,${0.05 + 0.03 * wave(t, 1, i * 0.3)})`, [x, 0], [x + 90, 0], [960 + (x - 960) * 0.4 + 260, H], [960 + (x - 960) * 0.4 + 60, H]); }
    c.fillStyle = rad(c, 960, 520, 1200, [0.5, 'rgba(26,18,6,0)'], [1, 'rgba(26,18,6,0.6)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
