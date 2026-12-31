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

/** Minimal brutalis: masjid moden daripada cengkerang bersudut, bayang matahari menyapu lipatan konkrit. */
type V = [number, number, number];
const F = 1500;
const TX = (() => { const r = mulberry32(22); return Array.from({length: 2200}, () => [r() * W, r() * H, 1 + r() * 2.6, r()]); })();
const mx = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const css = (a: number[]) => `rgb(${a.map((v) => Math.round(v)).join(',')})`;
/** Lapan bilah segi tiga berlipat bertemu di puncak. */
const TRI: V[][] = (() => { const o: V[][] = [], S = 5.6, H0 = 6.6, B: V[] = [[-S, 0, -S], [0, 1.5, -S * 1.02], [S, 0, -S], [S * 1.02, 1.5, 0], [S, 0, S], [0, 1.5, S * 1.02], [-S, 0, S], [-S * 1.02, 1.5, 0]], R: V[] = B.map((b, i) => (i % 2 ? [b[0] * 0.36, H0 * 0.56, b[2] * 0.36] : [b[0] * 0.42, H0 * 0.74, b[2] * 0.42]) as V), T: V = [0, H0, 0]; for (let i = 0; i < 8; i++) { const n = (i + 1) % 8; o.push([B[i], B[n], R[i]], [B[n], R[n], R[i]], [R[i], R[n], T]); } return o; })();

export const K156ShellMosque: React.FC = () => {
  const t = useT(), sa = -0.9 + 1.8 * (0.5 - 0.5 * Math.cos(TAU * t)), L: V = (() => { const v: V = [Math.sin(sa) * 0.9, 0.62, -0.62], n = Math.hypot(...v); return [v[0] / n, v[1] / n, v[2] / n]; })();
  const yaw = 0.42, P = (p: V, ox = 0, oz = 0, s = 1): number[] => { const x0 = p[0] * s, z0 = p[2] * s, x = x0 * Math.cos(yaw) - z0 * Math.sin(yaw) + 3.2 + ox, z = x0 * Math.sin(yaw) + z0 * Math.cos(yaw) + 21 + oz, k = F / z; return [960 + x * k, 760 - (p[1] * s - 0.6) * k, z]; };
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 760, [0, '#5fa0cf'], [0.6, '#b7dbe6'], [1, '#fbe9cf']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, 760 + sa * 700, 260, 560, [0, 'rgba(255,252,226,0.95)'], [0.09, 'rgba(255,246,204,0.75)'], [1, 'rgba(255,240,190,0)']); c.fillRect(0, 0, W, H);
    for (const [k, y, a, s] of [['#a9bccb', 720, 150, 0.4], ['#8ba3b2', 744, 96, 2.1], ['#c3b193', 764, 44, 3.6]] as [string, number, number, number][]) { c.fillStyle = k; c.beginPath(); c.moveTo(0, 800); for (let x = 0; x <= W; x += 60) c.lineTo(x, y - a * Math.abs(Math.sin(x / 390 + s)) - 0.25 * a * Math.abs(Math.sin(x / 120 + s))); c.lineTo(W, 800); c.fill(); }
    c.fillStyle = lin(c, 0, 760, 0, H, [0, '#e9d9bd'], [1, '#c9b28e']); c.fillRect(0, 768, W, 320);
    // kolam cetek memantul
    const pool = [P([-9, 0, -11]), P([3.4, 0, -11]), P([3.4, 0, -6.6]), P([-9, 0, -6.6])]; poly(c, '#8fc4d6', ...pool); c.save(); c.beginPath(); pool.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip(); 
    const faces = TRI.map((f) => { const u = [f[1][0] - f[0][0], f[1][1] - f[0][1], f[1][2] - f[0][2]], v = [f[2][0] - f[0][0], f[2][1] - f[0][1], f[2][2] - f[0][2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...n), ce = [(f[0][0] + f[1][0] + f[2][0]) / 3, 0, (f[0][2] + f[1][2] + f[2][2]) / 3]; if (n[0] * ce[0] + n[2] * ce[2] < 0) n = n.map((q) => -q); const nn = n.map((q) => q / m), k = Math.max(0, nn[0] * L[0] + nn[1] * L[1] + nn[2] * L[2]), z = f.reduce((q, p) => q + P(p)[2], 0) / 3; return {f, k, z}; }).sort((a, b) => b.z - a.z);
    c.globalAlpha = 0.5; for (const {f, k} of faces) poly(c, css(mx([92, 122, 150], [232, 240, 240], k)), ...f.map((p) => P([p[0], -p[1] * 0.9, p[2]]))); c.globalAlpha = 1; for (let i = 0; i < 12; i++) { const y = pool[2][1] + 6 + i * 13; c.fillStyle = `rgba(255,255,255,${0.16 + 0.08 * wave(t, 2, i * 0.2)})`; c.beginPath(); c.ellipse(900 + 180 * wave(t, 1, i * 0.27), y, 320, 2.2, 0, 0, TAU); c.fill(); } c.restore();
    // bayang di tanah ikut arah cahaya
    { const g = (p: V): V => [p[0] - (L[0] / L[1]) * p[1], 0, p[2] - (L[2] / L[1]) * p[1]]; c.fillStyle = 'rgba(88,92,112,0.34)'; for (const f of TRI) { c.beginPath(); f.forEach((p, i) => { const q = P(g(p)); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); c.fillStyle = 'rgb(176,164,146)'; c.fill(); } const T: V[] = [[8.4, 0, 2.6], [9, 0, 2.6], [8.9, 11.6, 2.7]]; c.fillStyle = 'rgb(176,164,146)'; c.beginPath(); T.forEach((p, i) => { const q = P(g(p)); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.fill(); }
    // menara pisau di belakang
    { const s = (a: V, b: V, d: V, e: V, k: number) => poly(c, css(mx([150, 164, 184], [255, 252, 244], k)), P(a), P(b), P(d), P(e)); const kx = Math.max(0, -L[0] * 0.9 + 0.3), kz = Math.max(0, L[2] * -0.8 + 0.1); s([8.2, 0, 2.2], [8.2, 0, 3.2], [8.6, 11.8, 2.8], [8.6, 11.8, 2.6], kx); s([8.2, 0, 2.2], [9.2, 0, 2.2], [8.8, 11.8, 2.6], [8.6, 11.8, 2.6], kz + 0.3 * Math.max(0, L[0])); const q = P([8.7, 11.8, 2.6]); c.fillStyle = '#d9a441'; c.fillRect(q[0] - 2, q[1] - 48, 4, 50); c.beginPath(); c.arc(q[0], q[1] - 54, 9, 0.6, TAU - 0.9); c.lineWidth = 4; c.strokeStyle = '#d9a441'; c.stroke(); }
    for (const {f, k} of faces) { const col = css(mx(mx([128, 142, 166], [238, 232, 220], k * 1.3), [255, 250, 238], Math.max(0, k - 0.6) * 1.8)), q = f.map((p) => P(p)); poly(c, col, ...q); c.strokeStyle = col; c.lineWidth = 1.2; c.stroke(); }
    // rusuk lipatan dan garis acuan papan
    c.lineCap = 'round'; for (const {f, z} of faces) if (z < 24) { const q = f.map((p) => P(p)); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(q[0][0], q[0][1]); c.lineTo(q[2][0], q[2][1]); c.stroke(); c.strokeStyle = 'rgba(90,100,124,0.12)'; c.lineWidth = 1.6; for (let i = 1; i < 9; i++) { const u = i / 9; c.beginPath(); c.moveTo(q[0][0] + (q[2][0] - q[0][0]) * u, q[0][1] + (q[2][1] - q[0][1]) * u); c.lineTo(q[1][0] + (q[2][0] - q[1][0]) * u, q[1][1] + (q[2][1] - q[1][1]) * u); c.stroke(); } }
    // bukaan kaca segi tiga di hadapan
    for (const [b0, b1, a] of [[[-4.6, 0, -5.62], [4.6, 0, -5.62], [0, 1.44, -5.72]], [[-5.72, 0, 4.6], [-5.72, 0, -4.6], [-5.74, 1.44, 0]]] as [V, V, V][]) { const A = P(b0), B = P(b1), T = P(a); if (A[2] > 25) continue; poly(c, '#24485c', A, B, T); poly(c, `rgba(255,214,140,${0.55 + 0.1 * wave(t, 2)})`, [A[0] + (B[0] - A[0]) * 0.3, A[1] + (B[1] - A[1]) * 0.3], [A[0] + (B[0] - A[0]) * 0.7, A[1] + (B[1] - A[1]) * 0.7], T); c.strokeStyle = '#eef2f0'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { const u = i / 8, x = A[0] + (B[0] - A[0]) * u, y = A[1] + (B[1] - A[1]) * u, h = 1 - Math.abs(u - 0.5) * 2, my = T[1] + (y - T[1]) * (1 - h); c.beginPath(); c.moveTo(x, y); c.lineTo(x, my); c.stroke(); } }
    // pokok zaitun bulat dan bangku
    for (const [x, z, s, p] of [[-10.4, -3, 1, 0], [-8.6, 1, 0.9, 0.4], [12, -5.4, 1.15, 0.7]]) { const b = P([x, 0, z]), k = (F / b[2]) * s; c.fillStyle = 'rgba(88,92,112,0.3)'; c.beginPath(); c.ellipse(b[0] - L[0] * k * 1.6, b[1] + k * 0.1, k * 1.2, k * 0.2, 0, 0, TAU); c.fill(); c.strokeStyle = '#7a5c48'; c.lineWidth = k * 0.13; c.beginPath(); c.moveTo(b[0], b[1]); c.quadraticCurveTo(b[0] + k * 0.1, b[1] - k * 0.6, b[0], b[1] - k * 1.1); c.stroke(); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = k * 0.62 * Math.sqrt(i / 9), sw = k * 0.03 * wave(t, 2, p + i * 0.1); c.fillStyle = i % 2 ? '#7d9a72' : '#93ad82'; c.beginPath(); c.arc(b[0] + Math.cos(a) * r * 1.2 + sw, b[1] - k * 1.5 + Math.sin(a) * r, k * 0.44, 0, TAU); c.fill(); } c.fillStyle = 'rgba(214,226,190,0.55)'; c.beginPath(); c.arc(b[0] + L[0] * k * 0.4, b[1] - k * 1.8, k * 0.34, 0, TAU); c.fill(); }
    for (const [x, y, s, o] of TX) { c.fillStyle = o > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(60,64,84,0.05)'; c.fillRect(x, y, s, s); }
  }} /></AbsoluteFill>;
};
