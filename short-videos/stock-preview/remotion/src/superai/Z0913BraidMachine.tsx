// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const NC = 8, X = 960, Y = 800, R = 440, KY = 0.34, AP = [960, 330];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, X, 620, 60, 1200, [[0, '#1d2a52'], [0.5, '#101731'], [1, '#060914']]); c.fillRect(0, 0, W, H); glow(c, AP[0], AP[1] + 40, 420, '130,170,255', 0.3);
  const pos = (u, d) => { const a = TAU * u * d, r0 = R + 66 * Math.sin(8 * a * d * 0.5 * 1 + (d > 0 ? 0 : Math.PI)); return [X + r0 * Math.cos(a), Y + r0 * KY * Math.sin(a), Math.sin(a), r0]; };
  c.fillStyle = '#070b18'; c.beginPath(); c.ellipse(X, Y + 52, R + 120, (R + 120) * KY, 0, 0, TAU); c.fill(); c.fillStyle = lgr(c, 0, Y - 190, 0, Y + 200, [[0, '#2a3964'], [1, '#3d5190']]); c.beginPath(); c.ellipse(X, Y + 14, R + 120, (R + 120) * KY, 0, 0, TAU); c.fill(); c.strokeStyle = '#7f9ae0'; c.lineWidth = 4; c.stroke();
  for (const d of [1, -1]) { c.strokeStyle = '#0a1024'; c.lineWidth = 17; pth(c, rg(161, (i) => { const p = pos(i / 160, d); return [p[0], p[1] + 14]; })); c.stroke(); c.strokeStyle = 'rgba(120,150,230,.35)'; c.lineWidth = 2; c.stroke(); } c.fillStyle = '#0a1024'; c.beginPath(); c.ellipse(X, Y + 14, 150, 150 * KY, 0, 0, TAU); c.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, p = [X + R * Math.cos(a), Y + 14 + R * KY * Math.sin(a)]; c.fillStyle = '#5a72bd'; c.beginPath(); c.ellipse(p[0], p[1], 24, 24 * KY * 1.3, 0, 0, TAU); c.fill(); }
  const CR = []; for (const d of [1, -1]) for (let i = 0; i < NC; i++) { const u = d * t + i / NC + (d > 0 ? 0 : 1 / 16); const p = pos(d > 0 ? u : -u, d); CR.push([...p, d, i]); } CR.sort((a, b) => a[2] - b[2]); c.lineCap = 'round';
  const cord = () => { const w = 30, P = 84, s = fr(t * 4) * P; c.fillStyle = '#0c1430'; c.fillRect(AP[0] - w - 2, -10, 2 * w + 4, AP[1] + 20); for (const d of [1, -1]) for (let y = AP[1] + P; y > -P * 2; y -= P / 2) { const yy = y - s; const k = Math.round((y - AP[1]) / (P / 2)); c.strokeStyle = d > 0 ? 'rgba(120,180,255,.95)' : 'rgba(255,196,96,.95)'; c.lineWidth = 9; c.save(); c.beginPath(); c.rect(AP[0] - w, -10, 2 * w, AP[1] + 8); c.clip(); c.beginPath(); c.moveTo(AP[0] - d * w, yy); c.quadraticCurveTo(AP[0], yy - 12, AP[0] + d * w, yy - 52); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.4; c.stroke(); c.restore(); } c.fillStyle = lgr(c, AP[0] - w, 0, AP[0] + w, 0, [[0, 'rgba(4,8,24,.75)'], [0.35, 'rgba(255,255,255,.12)'], [1, 'rgba(4,8,24,.75)']]); c.fillRect(AP[0] - w, -10, 2 * w, AP[1] + 8); };
  let dn = false; for (const [x, y, z, r0, d, i] of CR) { if (!dn && z > 0) { cord(); dn = true; } const col = d > 0 ? '120,180,255' : '255,196,96', ty = y - 84, f = 0.6 + 0.4 * (z + 1) / 2; const ax = AP[0] + 24 * Math.cos(TAU * (d * t + i / NC)), ay = AP[1] + 6; for (const [w, a] of [[11, 0.12], [3.4, 0.85 * f]]) { c.strokeStyle = `rgba(${col},${a})`; c.lineWidth = w; c.beginPath(); c.moveTo(x, ty); c.quadraticCurveTo(lp(x, ax, 0.55), lp(ty, ay, 0.4), ax, ay); c.stroke(); } const k = fr(t * 4 + i * 0.37), q = [lp(x, ax, k) , lp(ty, ay, k)], bx = (1 - k) ** 2 * x + 2 * k * (1 - k) * lp(x, ax, 0.55) + k * k * ax, by = (1 - k) ** 2 * ty + 2 * k * (1 - k) * lp(ty, ay, 0.4) + k * k * ay; glow(c, bx, by, 24, col, 0.9);
    const s = 0.8 + 0.26 * (z + 1) / 2; c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(x + 8, y + 18, 34 * s, 12 * s, 0, 0, TAU); c.fill(); c.fillStyle = lgr(c, x - 26 * s, 0, x + 26 * s, 0, [[0, '#8fa3d6'], [0.4, '#eef3ff'], [1, '#4a5c94']]); c.fillRect(x - 28 * s, y - 4, 56 * s, 17 * s); c.fillRect(x - 22 * s, y - 78 * s, 44 * s, 9 * s); c.fillRect(x - 3.5 * s, y - 92 * s, 7 * s, 20 * s); c.fillStyle = lgr(c, x - 18 * s, 0, x + 18 * s, 0, [[0, `rgba(${col},.55)`], [0.4, '#fff'], [1, `rgba(${col},.7)`]]); c.fillRect(x - 18 * s, y - 70 * s, 36 * s, 67 * s); c.strokeStyle = 'rgba(20,30,70,.35)'; c.lineWidth = 2; for (let j = 0; j < 6; j++) { c.beginPath(); c.moveTo(x - 18 * s, y - (64 - j * 11) * s); c.lineTo(x + 18 * s, y - (60 - j * 11) * s); c.stroke(); } }
  c.strokeStyle = '#8fa3d6'; c.lineWidth = 12; c.beginPath(); c.ellipse(AP[0], AP[1] - 4, 62, 19, 0, 0, TAU); c.stroke(); c.strokeStyle = '#eef3ff'; c.lineWidth = 4; c.stroke(); glow(c, AP[0], AP[1], 120, '200,215,255', 0.7);
};

/** mesin jalinan gelendong beredar menjalin cahaya: gelendong menari, tali naik. */
export const Z0913BraidMachine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
