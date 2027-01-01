import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: tiga lembar tetrahedron-oktahedron; kation masuk dan keluar ruang antara lapisan. */
const r = mulberry32(28), P = (x: number, y: number, z: number) => [800 + x * 1.02 - y * 0.5, 556 + x * 0.13 + y * 0.33 - z];
const IN = R(44, (i) => ({g: i % 2, y: -250 + r() * 500, p: i / 44, k: 1, c: Math.floor(r() * 3), o: r() * 40 - 20, s: 15 + r() * 7, d: r() > 0.5 ? 1 : -1}));
const COL = [['#ffe08a', '#f2a01e', '#9a5c06'], ['#b9f2c8', '#2fb866', '#0c5f30'], ['#ffc2cf', '#e8456e', '#861a38']];
export const G0678ClayLattice: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createRadialGradient(780, 480, 60, 900, 540, 1250); g.addColorStop(0, '#f6f9fc'); g.addColorStop(0.5, '#dfe8f1'); g.addColorStop(1, '#a9bccf'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const ball = (x: number, y: number, s: number, k: string[], o = 1) => { const q = c.createRadialGradient(x - s * 0.35, y - s * 0.4, s * 0.08, x, y, s); q.addColorStop(0, '#ffffff'); q.addColorStop(0.25, k[0]); q.addColorStop(0.65, k[1]); q.addColorStop(1, k[2]); c.globalAlpha = o; c.fillStyle = q; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); c.globalAlpha = 1; };
    c.fillStyle = 'rgba(60,90,120,.18)'; c.beginPath(); c.ellipse(800, 1000, 520, 50, 0, 0, TAU); c.fill();
    const br = 9 * wave(t, 1), Zs = [-290 - br, 0, 290 + br], O = ['#ffb3a0', '#d9483b', '#7f1d17'], SI = ['#cfe0ff', '#4f7fe0', '#1d3c8f'], AL = ['#e3d0ff', '#9a6be0', '#4f2b94'];
    const sheet = (z: number) => { const e = 330, sl = (dz: number, f: string) => { c.fillStyle = f; c.beginPath(); [[-e, -e], [e, -e], [e, e], [-e, e]].forEach(([x, y], i) => { const q = P(x, y, z + dz); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); c.fill(); }; sl(-50, 'rgba(70,110,190,.30)'); c.fillStyle = 'rgba(60,96,176,.34)'; for (const E2 of [[[-e, e], [e, e]], [[e, -e], [e, e]]]) { const [m, k] = E2, q = [P(m[0], m[1], z - 50), P(k[0], k[1], z - 50), P(k[0], k[1], z + 50), P(m[0], m[1], z + 50)]; c.beginPath(); q.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath(); c.fill(); } sl(50, 'rgba(190,212,248,.62)'); c.lineWidth = 7; c.lineCap = 'round'; const n = 4, a = 142; const items: [number, number, number, number, string[], number][] = [];
      for (const [dz, up] of [[60, -1]]) for (let i = -n / 2; i <= n / 2; i++) for (let j = -n / 2; j <= n / 2; j++) { const x = i * a, y = j * a, A = P(x, y, z + dz), T = [P(x - a / 2, y, z + dz + up * -22), P(x, y - a / 2, z + dz + up * -22), P(x + a / 2, y + a / 2, z + dz + up * -22)], Q = P(x, y, z + dz + up * 26); c.fillStyle = up > 0 ? 'rgba(79,127,224,.16)' : 'rgba(79,127,224,.22)'; c.beginPath(); c.moveTo(T[0][0], T[0][1]); c.lineTo(T[1][0], T[1][1]); c.lineTo(T[2][0], T[2][1]); c.closePath(); c.fill(); c.strokeStyle = 'rgba(90,110,140,.55)'; for (const q of [...T, Q]) { c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(q[0], q[1]); c.stroke(); items.push([q[0], q[1], x + y, 9, O, 0]); } items.push([A[0], A[1], x + y, 12, SI, 1]); }
      for (let i = -n / 2; i < n / 2; i++) for (let j = -n / 2; j < n / 2; j++) { const q = P(i * a + a / 2, j * a + a / 2, z + 54); items.push([q[0], q[1], i * a + j * a + a, 13, AL, 1]); }
      items.sort((m, k) => m[2] - k[2]); for (const q of items) ball(q[0], q[1], q[3], q[4]); };
    const ions = (gap: number, z: number) => { const L = IN.filter((q) => q.g === gap).map((q) => { const u = fr(t * q.k + q.p), x = (u * 2 - 1) * 900 * q.d, hop = Math.abs(x) > 330 ? 60 * Math.sin((Math.abs(x) - 330) / 120) * (gap ? 1 : -1) * 0.6 : 0; return {x, y: q.y, z: z + q.o * 0.6 + hop + 6 * wave(t, 3, q.p), o: Math.min(1, hp(u) * 3.4), q}; }).sort((a, b) => a.x + a.y - b.x - b.y); for (const i of L) { const p = P(i.x, i.y, i.z); c.globalAlpha = 0.14 * i.o; c.fillStyle = COL[i.q.c][1]; c.beginPath(); c.arc(p[0], p[1], i.q.s * 1.9, 0, TAU); c.fill(); ball(p[0], p[1], i.q.s, COL[i.q.c], i.o); } };
    sheet(Zs[0]); ions(0, (Zs[0] + Zs[1]) / 2); sheet(Zs[1]); ions(1, (Zs[1] + Zs[2]) / 2); sheet(Zs[2]);
  }} />;
};
