import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** Meja peta bercahaya: kontur diunjur perspektif, laluan sembilan lubang dengan titik bergerak dari tee ke pin. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const C = cam(0, 9.4, -11.5, 0, 0.66, 1500, W / 2, 560);
const ht = (x: number, z: number) => 0.75 * Math.sin(x * 0.55 + 1) * Math.cos(z * 0.6) + 0.5 * Math.sin(x * 0.3 - z * 0.45 + 2) + 0.3 * Math.cos(x * 1.1 + z * 0.4);
const NX = 96, NZ = 60, gx = (i: number) => -8 + (i / NX) * 16, gz = (j: number) => -5 + (j / NZ) * 10;
const ISO = (() => { const out: {l: number; d: number[][]}[] = []; for (let l = -5; l <= 6; l++) { const v = l * 0.22, seg: number[][] = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [gx(a), gz(b), ht(gx(a), gz(b))]), p: number[] = []; for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1) % 4]; if (a[2] < v !== b[2] < v) { const u = (v - a[2]) / (b[2] - a[2]); p.push(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); } } if (p.length >= 4) seg.push(p.slice(0, 4)); } out.push({l, d: seg}); } return out; })();
const HOLES = [[-6.8, -3.6, -4.6, -4.2, -2.4, -3.2], [-1.6, -3.8, 0.2, -2.8, 1.9, -3.9], [2.8, -3.6, 4.8, -4.2, 6.4, -2.4], [6.6, -1.4, 5.2, 0.2, 6.5, 2], [5.9, 3, 4, 4, 2.3, 2.8], [1.4, 3.4, -0.6, 4.1, -2, 2.6], [-2.9, 3.4, -5, 4.2, -6.6, 2.5], [-6.7, 1.4, -5.4, 0, -6.4, -1.9], [-4, -1.6, -0.6, 0.9, 3.4, -0.6]];
const bz = (h: number[], u: number) => { const a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u; return [a * h[0] + b * h[2] + c * h[4], a * h[1] + b * h[3] + c * h[5]]; };

export const P0026RouteTable: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#07131a'}}>
      <Cv d={(c) => {
        const g = c.createRadialGradient(960, 520, 100, 960, 540, 1200); g.addColorStop(0, '#123440'); g.addColorStop(1, '#050c12'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        const P = (x: number, z: number, up = 0) => C(x, ht(x, z) * 0.45 + up, z), path = (q: number[][], f?: string) => { c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (f) { c.closePath(); c.fillStyle = f; c.fill(); } };
        const B = (x: number, y: number, z: number) => C(x, y, z); path([B(-8.5, -1, -5.5), B(8.5, -1, -5.5), B(8.5, -1.7, -5.5), B(-8.5, -1.7, -5.5)], '#0d2a33'); path([B(-8.5, -1, -5.5), B(8.5, -1, -5.5), B(8.5, -1, 5.5), B(-8.5, -1, 5.5)], '#16404a'); c.strokeStyle = '#6ff0c8'; c.lineWidth = 3; path([B(-8.5, -1, -5.5), B(8.5, -1, -5.5)]); c.stroke();
        for (let j = NZ - 2; j >= 0; j -= 2) for (let i = 0; i < NX; i += 2) { const x = gx(i), z = gz(j), h = ht(x, z), s = ht(x + 0.3, z) - h; path([P(x, z), P(gx(i + 2), z), P(gx(i + 2), gz(j + 2)), P(x, gz(j + 2))], `rgb(${Math.round(14 + h * 12 + s * 60)},${Math.round(62 + h * 26 + s * 80)},${Math.round(66 + h * 14 + s * 60)})`); }
        for (const {l, d} of ISO) { c.strokeStyle = '#7dffd0'; c.globalAlpha = (l % 3 ? 0.22 : 0.5) + 0.3 * pulse(t, fr((l + 5) / 12), 0.07); c.lineWidth = l % 3 ? 1.5 : 2.6; c.beginPath(); for (const q of d) { const a = P(q[0], q[1], 0.01), b = P(q[2], q[3], 0.01); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); } c.stroke(); } c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
        HOLES.forEach((h, k) => { const q = A(25, (i) => { const [x, z] = bz(h, i / 24); return P(x, z, 0.06); }), m = 1500 / P(h[2], h[3])[2]; path(q); c.strokeStyle = 'rgba(120,230,140,0.34)'; c.lineWidth = 0.62 * m; c.stroke(); c.strokeStyle = 'rgba(190,255,180,0.35)'; c.lineWidth = 0.34 * m; c.stroke(); c.strokeStyle = '#eafff6'; c.lineWidth = 2; c.setLineDash([7, 8]); c.lineDashOffset = -t * 60; c.stroke(); c.setLineDash([]);
          const e = q[24], s = q[0]; c.fillStyle = '#b8ffb0'; c.beginPath(); c.ellipse(e[0], e[1], 0.34 * m, 0.22 * m, 0, 0, TAU); c.fill(); c.fillStyle = '#eafff6'; c.fillRect(s[0] - 9, s[1] - 5, 18, 10); const tp = P(h[4], h[5], 1); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(tp[0], tp[1]); c.stroke(); c.fillStyle = '#ff6b57'; c.beginPath(); c.moveTo(tp[0], tp[1]); c.lineTo(tp[0] + 30, tp[1] + 9 + 2 * Math.sin(TAU * 3 * t)); c.lineTo(tp[0], tp[1] + 19); c.fill();
          const u = fr(t + k / 9), v = ss(0, 0.85, u), [x, z] = bz(h, v), b = P(x, z, 0.1 + 0.9 * Math.abs(Math.sin(v * Math.PI * 2)) * (1 - v * 0.5)), al = Math.min(1, u * 12, (1 - u) * 9); c.globalAlpha = al; const rg = c.createRadialGradient(b[0], b[1], 1, b[0], b[1], 30); rg.addColorStop(0, 'rgba(255,240,170,0.95)'); rg.addColorStop(1, 'rgba(255,210,90,0)'); c.fillStyle = rg; c.beginPath(); c.arc(b[0], b[1], 30, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(b[0], b[1], 7, 0, TAU); c.fill(); c.globalAlpha = 1; if (u > 0.85) { const r = (u - 0.85) / 0.15; c.strokeStyle = `rgba(255,240,170,${1 - r})`; c.lineWidth = 4; c.beginPath(); c.ellipse(e[0], e[1], 12 + r * 60, 8 + r * 38, 0, 0, TAU); c.stroke(); } });
        const sx = -8 + 16 * fr(t), a = P(sx, -5, 0.05), q = A(30, (i) => P(sx, -5 + (i / 29) * 10, 0.06)); if (a) { path(q); c.strokeStyle = `rgba(125,255,208,${0.8 * Math.sin(Math.PI * fr(t))})`; c.lineWidth = 4; c.stroke(); }
      }} />
    </AbsoluteFill>
  );
};
