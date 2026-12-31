import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kiub besar daripada voxel terhakis ditiup angin; kiub kecil terbang ke kiri dan pulang semula. */
const N = 13, U = 25, K = 2;
const V = (() => { const r = mulberry32(12), o: {x: number; y: number; z: number; e: number; a: number; b: number; c: number; s: number}[] = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) for (let z = 0; z < N; z++) { const d = (x + (N - y) * 0.75 + z * 0.95) / (N * 2.7), e = 0.62 * (1.02 - d) + r() * 0.2; if (x < N - 1 && y < N - 1 && z < N - 1 && e < 0.36 && Math.min(N - 1 - x, N - 1 - y, N - 1 - z) > 3) continue; o.push({x, y, z, e, a: r(), b: r(), c: r(), s: r()}); } return o.sort((p, q) => p.x + p.y + p.z - q.x - q.y - q.z); })();
const cl = (x: number) => Math.min(1, Math.max(0, x));
const CO = [['#ffd3bd', '#f0886a', '#b9523f'], ['#ffc2a8', '#e97a5c', '#a94839'], ['#7fc4cf', '#2f8ea0', '#17606f']];
export const W492VoxelErosion: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(K, 0, 0, K, 0, 0);
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#ffe9dc'); bg.addColorStop(1, '#f7bfa2'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const CX = 1330, CY = 560, cx = 0.866 * U, sy = 0.5 * U;
    const sh = g.createRadialGradient(0, 0, 0, 0, 0, 1); sh.addColorStop(0, 'rgba(120,50,30,.5)'); sh.addColorStop(1, 'rgba(120,50,30,0)'); g.save(); g.translate(CX - 40, CY + N * sy + 160); g.scale(520, 180); g.globalAlpha = 1 - 0.72 * (0.5 - 0.5 * Math.cos(TAU * t)); g.fillStyle = sh; g.fillRect(-1, -1, 2, 2); g.restore(); g.globalAlpha = 1;
    const er = 0.5 - 0.5 * Math.cos(TAU * t), front = er * 0.66;
    const cube = (X: number, Y: number, s: number, c: string[], al: number) => { const a = cx * s, b = sy * s, h = U * s; g.globalAlpha = al; const f = (p: number[], col: string) => { g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 0.6; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.lineTo(p[6], p[7]); g.closePath(); g.fill(); g.stroke(); }; f([X, Y - h, X + a, Y - h + b, X, Y - h + 2 * b, X - a, Y - h + b], c[0]); f([X - a, Y - h + b, X, Y - h + 2 * b, X, Y + 2 * b, X - a, Y + b], c[1]); f([X + a, Y - h + b, X, Y - h + 2 * b, X, Y + 2 * b, X + a, Y + b], c[2]); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(X - a, Y - h + b); g.lineTo(X, Y - h + 2 * b); g.lineTo(X + a, Y - h + b); g.stroke(); };
    const fly: (() => void)[] = [];
    for (const v of V) { const X = CX + (v.x - v.y) * cx, Y = CY + (v.x + v.y - N) * sy - (v.z - N / 2) * U, u = cl((front - v.e + 0.24) / 0.4), c = CO[v.s > 0.93 ? 2 : (v.x + v.y + v.z) % 2]; if (u <= 0) { cube(X, Y, 1, c, 1); continue; } const w = u * u, dx = -(260 + 900 * v.a) * w, dy = (-190 + 330 * v.b) * w + Math.sin(u * 7 + v.c * 6.28) * 46 * u, s = 1 - 0.72 * u; fly.push(() => cube(X + dx, Y + dy, s, c, 1 - 0.75 * u ** 3)); }
    fly.forEach((f) => f()); g.globalAlpha = 1;
    // garisan angin
    g.lineCap = 'round'; const r = mulberry32(5); for (let i = 0; i < 16; i++) { const y = 150 + r() * 780, p = (t * (1 + (i % 2)) + r()) % 1, x = 1950 - p * 2350, L = 130 + r() * 200; g.strokeStyle = `rgba(255,255,255,${0.75 * Math.sin(Math.PI * p)})`; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + L * 0.3, y - 14, x + L * 0.6, y + 14, x + L, y); g.stroke(); }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * K} height={H * K} style={{width: W, height: H}} /></AbsoluteFill>;
};
