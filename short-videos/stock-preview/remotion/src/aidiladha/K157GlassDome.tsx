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

/** Kubah kaca geodesik: awan dan langit memantul mengalir atas setiap panel, kota di belakang. */
type V = [number, number, number];
const NF = (() => { // ikosahedron dibahagi, separuh atas
  const g = (1 + Math.sqrt(5)) / 2, v: V[] = ([[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]] as V[]), f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], ti = 0.5536, nm = (p: number[]): V => { const m = Math.hypot(p[0], p[1], p[2]); return [p[0] / m, p[1] / m, p[2] / m]; }, rx = (p: V): V => [p[0], p[1] * Math.cos(ti) - p[2] * Math.sin(ti), p[1] * Math.sin(ti) + p[2] * Math.cos(ti)];
  let T: V[][] = f.map((q) => q.map((i) => rx(nm(v[i])))); for (let k = 0; k < 2; k++) T = T.flatMap(([a, b, c]) => { const m = (p: V, q: V) => nm([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]), ab = m(a, b), bc = m(b, c), ca = m(c, a); return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]]; }); return T.filter((q) => q.every((p) => p[1] > -0.28)); })();
/** Tekstur awan berkala dalam u. */
const sky = (u: number, v: number) => { const a = u * TAU; return 0.5 + 0.22 * Math.sin(a * 2 + v * 5) + 0.18 * Math.sin(a * 3 - v * 8 + 1) + 0.12 * Math.sin(a * 7 + v * 13 + 2) + 0.08 * Math.sin(a * 11 - v * 19); };
const mix = (a: number[], b: number[], k: number) => { const q = Math.max(0, Math.min(1, k)); return a.map((x, i) => x + (b[i] - x) * q); };
const css = (a: number[]) => `rgb(${a.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;
const TW = (() => { const r = mulberry32(50); return Array.from({length: 30}, (_, i) => ({x: i * 68 - 30, w: 44 + r() * 40, h: 90 + r() * 260, k: r()})); })();

export const K157GlassDome: React.FC = () => {
  const t = useT(), CX = 1250, CY = 742, R = 470;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 800, [0, '#3f7fb8'], [0.55, '#9ecbe0'], [1, '#fbead0']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const x = fr(i / 6 + t) * (W + 900) - 450, y = 130 + (i % 3) * 110, s = 0.8 + (i % 2) * 0.5; for (const [a, b, q, o] of [[-120, 12, 90, 0.4], [0, -14, 130, 0.5], [130, 10, 96, 0.4]]) { c.save(); c.translate(x + a * s, y + b * s); c.scale(1, 0.36); c.fillStyle = rad(c, 0, 0, q * s * 1.3, [0, `rgba(255,255,255,${o + 0.3})`], [0.6, `rgba(255,255,255,${o * 0.7})`], [1, 'rgba(255,255,255,0)']); c.beginPath(); c.arc(0, 0, q * s * 1.3, 0, TAU); c.fill(); c.restore(); } }
    for (const b of TW) { const y = 800 - b.h * (1 - 0.6 * Math.exp(-(((b.x - CX) / 420) ** 2))); c.fillStyle = lin(c, b.x, 0, b.x + b.w, 0, [0, b.k > 0.5 ? '#a9c6d6' : '#bcd3dd'], [1, '#86a9bf']); c.fillRect(b.x, y, b.w, 810 - y); c.fillStyle = 'rgba(255,255,255,0.28)'; for (let j = 0; j < (800 - y) / 20; j++) c.fillRect(b.x + 6, y + 10 + j * 20, b.w - 12, 5); }
    // air tepi bandar
    c.fillStyle = lin(c, 0, 800, 0, H, [0, '#7fb4cc'], [1, '#2e6a90']); c.fillRect(0, 800, W, 290);
    // menara ramping kaca kembar
    for (const [x, s] of [[640, 0.92], [1836, 1]]) { const h = 620 * s, y = 806; const w = 30 * s; for (let j = 0; j < 14; j++) { const y0 = y - (h * j) / 14, y1 = y - (h * (j + 1)) / 14, k = sky(fr(0.2 + x / 2000 - t), j / 14); poly(c, css(mix([64, 120, 164], [244, 250, 252], k)), [x - w, y0], [x - w * 0.96, y1], [x, y1], [x, y0]); poly(c, css(mix([36, 84, 126], [168, 206, 226], k)), [x, y0], [x, y1], [x + w * 0.96, y1], [x + w, y0]); c.strokeStyle = 'rgba(240,248,250,0.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - w, y1); c.lineTo(x + w, y1); c.stroke(); } c.fillStyle = '#eef4f6'; for (const u of [0.55, 0.86]) c.fillRect(x - w * 1.5, y - h * u - 6, w * 3, 12); poly(c, '#d9e9f0', [x - w, y - h], [x, y - h - 130 * s], [x, y - h]); poly(c, '#7fa9c4', [x, y - h], [x, y - h - 130 * s], [x + w, y - h]); c.fillStyle = '#e8b84e'; c.fillRect(x - 2, y - h - 168 * s, 4, 44 * s); }
    // tapak
    c.fillStyle = 'rgba(20,60,90,0.35)'; c.beginPath(); c.ellipse(CX, 866, R * 1.24, 52, 0, 0, TAU); c.fill(); c.fillStyle = lin(c, CX - R * 1.2, 0, CX + R * 1.2, 0, [0, '#cfd8da'], [0.3, '#ffffff'], [1, '#a5b4bb']); c.beginPath(); c.ellipse(CX, 842, R * 1.16, 60, 0, 0, Math.PI); c.lineTo(CX - R * 1.16, 806); c.ellipse(CX, 806, R * 1.16, 60, 0, Math.PI, 0, true); c.lineTo(CX + R * 1.16, 842); c.fill(); c.fillStyle = '#f8fbfa'; c.beginPath(); c.ellipse(CX, 806, R * 1.16, 60, 0, 0, TAU); c.fill();
    // panel kaca
    const yaw = 0.18 * wave(t, 1), rot = (p: V): V => [p[0] * Math.cos(yaw) - p[2] * Math.sin(yaw), p[1], p[0] * Math.sin(yaw) + p[2] * Math.cos(yaw)], pr = (p: V) => { const k = 6 / (6 - p[2]); return [CX + p[0] * R * k * 0.93, CY - p[1] * R * k * 0.93 - p[2] * R * 0.06]; };
    const Q = NF.map((f) => { const q = f.map(rot), n = [0, 1, 2].map((i) => (q[0][i] + q[1][i] + q[2][i]) / 3); return {q, n}; }).sort((a, b) => a.n[2] - b.n[2]);
    for (const {q, n} of Q) { if (n[2] < -0.05) { poly(c, 'rgba(150,196,214,0.6)', ...q.map(pr)); continue; } const m = Math.hypot(...n), nx = n[0] / m, ny = n[1] / m, nz = n[2] / m, rx = 2 * nz * nx, ry = 2 * nz * ny, u = Math.atan2(rx, 1.2 - nz * nz) / TAU + 0.5, hz = ry, cl = sky(fr(u * 1 - t), ry * 0.6 + nx * 0.1), base = hz < 0.18 ? mix([96, 128, 146], [246, 214, 168], 0.5 + hz) : mix([46, 112, 172], [250, 252, 252], (cl - 0.42) * 2.6), sun = Math.exp(-((nx + 0.42) ** 2 + (ny - 0.62) ** 2) * 26), fres = 1 - nz; let col = mix(base, [255, 250, 226], sun); col = mix(col, [30, 74, 116], fres * 0.34); const p = q.map(pr); poly(c, css(col), ...p); const g = (i: number, k: number) => [p[i][0] + (((p[0][0] + p[1][0] + p[2][0]) / 3) - p[i][0]) * k, p[i][1] + (((p[0][1] + p[1][1] + p[2][1]) / 3) - p[i][1]) * k]; poly(c, `rgba(255,255,255,${0.14 + 0.16 * cl})`, g(0, 0.16), g(1, 0.16), g(2, 0.6)); c.strokeStyle = 'rgba(24,58,88,0.55)'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke(); c.strokeStyle = '#eef6f8'; c.lineWidth = 2.4; c.stroke(); }
    c.fillStyle = '#f6fafa'; c.beginPath(); c.ellipse(CX, 836, R * 1.02, 46, 0, 0, Math.PI); c.lineTo(CX - R * 1.02, 806); c.ellipse(CX, 806, R * 1.02, 46, 0, Math.PI, 0, true); c.fill(); for (let i = 0; i < 25; i++) { const a = Math.PI * (0.04 + 0.92 * (i / 24)), x = CX + Math.cos(a) * R * 1.02, y = 822 + Math.sin(a) * 46; c.fillStyle = '#2c6386'; c.save(); c.translate(x, y); c.scale(Math.max(0.2, Math.sin(a)), 1); c.beginPath(); c.moveTo(-9, 12); c.lineTo(-9, -4); c.quadraticCurveTo(0, -17, 9, -4); c.lineTo(9, 12); c.fill(); c.restore(); }
    { const p = pr([0, 1, 0]); c.fillStyle = '#e8b84e'; c.fillRect(p[0] - 4, p[1] - 80, 8, 84); c.beginPath(); c.arc(p[0], p[1] - 18, 15, 0, TAU); c.arc(p[0], p[1] - 48, 10, 0, TAU); c.fill(); c.strokeStyle = '#e8b84e'; c.lineWidth = 7; c.beginPath(); c.arc(p[0], p[1] - 96, 18, -0.9, Math.PI + 0.9); c.stroke(); }
    // pantulan di air
    c.save(); c.beginPath(); c.rect(0, 872, W, 220); c.clip(); for (let i = 0; i < 26; i++) { const y = 876 + i * 8.4, w = Math.sqrt(Math.max(0, 1 - ((i * 8.4) / 330) ** 2)) * R, dx = (4 + i * 0.6) * wave(t, 2, i * 0.13); c.fillStyle = `rgba(214,236,244,${0.36 - i * 0.011})`; c.beginPath(); c.ellipse(CX + dx, y, w, 3.4, 0, 0, TAU); c.fill(); } for (let i = 0; i < 34; i++) { const x = fr(i * 0.137 + t) * (W + 300) - 150, y = 884 + ((i * 47) % 196); c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(x, y, 46 + (i % 4) * 16, 2, 0, 0, TAU); c.fill(); } c.restore();
  }} /></AbsoluteFill>;
};
