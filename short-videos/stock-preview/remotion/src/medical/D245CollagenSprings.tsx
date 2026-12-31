import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Wireframe 3D: permukaan kulit ditekan dan melantun atas jaringan spring kolagen emas berpilin. */
const NX = 25, NY = 13, GX = 92, GY = 96;
const r = mulberry32(36);
const CO = Array.from({length: (NX >> 1) * (NY >> 1)}, (_, i) => ({i: (i % (NX >> 1)) * 2 + 1, j: Math.floor(i / (NX >> 1)) * 2 + 1, p: r()}));
const DOT = Array.from({length: 110}, () => ({x: (r() - 0.5) * 2300, y: r() * 1200, z: r(), p: r(), s: 1.5 + r() * 3}));
export const D245CollagenSprings: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = 'source-over';
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#120726'); bg.addColorStop(0.55, '#2b1250'); bg.addColorStop(1, '#0c0418'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const ca = Math.cos(0.44), sa = Math.sin(0.44), sway = Math.sin(TAU * t) * 0.09, cy = Math.cos(sway), sy = Math.sin(sway);
    const pr = (x: number, y: number, z: number) => {const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * ca - z1 * sa * 1, z2 = y * sa + z1 * ca, f = 1500 / (1750 + z2); return [960 + x1 * f, 610 + y2 * f, f];};
    const press = [[-420, -60, 0], [360, 120, 1 / 3], [20, -240, 2 / 3]].map(([x, z, p]) => {const c = (t * 2 + p) % 1; return {x, z, c, a: 190 * Math.exp(-(((c - 0.24) / 0.13) ** 2)) - 74 * Math.exp(-(((c - 0.5) / 0.09) ** 2)) + 26 * Math.exp(-(((c - 0.68) / 0.08) ** 2))};});
    const hgt = (x: number, z: number) => press.reduce((s, q) => {const d = Math.hypot(x - q.x, z - q.z); return s + q.a * Math.exp(-((d / 210) ** 2)) + 13 * Math.sin(d / 46 - q.c * 20) * Math.exp(-d / 330) * Math.exp(-(((q.c - 0.5) / 0.22) ** 2));}, 0);
    const V = Array.from({length: NX * NY}, (_, k) => {const x = ((k % NX) - (NX - 1) / 2) * GX, z = (Math.floor(k / NX) - (NY - 1) / 2) * GY, h = hgt(x, z); return {x, z, h, p: pr(x, -120 + h, z)};});
    // spring kolagen: jauh ke dekat
    const S = [...CO].sort((a, b) => b.j - a.j); g.lineCap = 'round'; g.lineJoin = 'round';
    for (const c of S) {
      const v = V[c.j * NX + c.i], y0 = -120 + v.h, y1 = 260, TN = 5.5, P: number[][] = []; for (let k = 0; k <= 74; k++) {const u = k / 74, a = u * TN * TAU + c.p * 6, R = 27 * Math.min(1, u * 9, (1 - u) * 9) * (1 + v.h / 420); P.push([...pr(v.x + Math.cos(a) * R, y0 + (y1 - y0) * u, v.z + Math.sin(a) * R), Math.sin(a)]);}
      const near = 1 - c.j / NY, al = 0.35 + near * 0.65, hot = Math.min(1, Math.abs(v.h) / 150);
      for (const back of [1, 0]) {g.beginPath(); for (let k = 1; k < P.length; k++) if (P[k][3] > 0 === (back === 1)) {g.moveTo(P[k - 1][0], P[k - 1][1]); g.lineTo(P[k][0], P[k][1]);} g.strokeStyle = back ? `rgba(150,84,40,${al})` : `rgba(255,${Math.round(190 + hot * 50)},${Math.round(84 + hot * 130)},${al})`; g.lineWidth = (back ? 5 : 6) * P[37][2] * 1.2; g.stroke();}
      const b = pr(v.x, y1, v.z); g.fillStyle = `rgba(255,150,190,${al})`; g.beginPath(); g.ellipse(b[0], b[1], 20 * b[2], 8 * b[2], 0, 0, TAU); g.fill();
    }
    // permukaan
    for (let j = NY - 2; j >= 0; j--) for (let i = 0; i < NX - 1; i++) {
      const q = [V[j * NX + i], V[j * NX + i + 1], V[(j + 1) * NX + i + 1], V[(j + 1) * NX + i]], h = (q[0].h + q[2].h) / 2, sl = (q[1].h - q[0].h) * 0.004 + (q[0].h - q[3].h) * 0.004, l = Math.max(0, Math.min(1, 0.36 + sl * 1.6 - h * 0.0008));
      g.fillStyle = `rgba(${Math.round(150 + l * 105)},${Math.round(70 + l * 130)},${Math.round(150 + l * 90)},${0.26 + l * 0.22})`; g.beginPath(); q.forEach((v, k) => (k ? g.lineTo(v.p[0], v.p[1]) : g.moveTo(v.p[0], v.p[1]))); g.closePath(); g.fill();
    }
    for (let j = 0; j < NY; j++) {g.beginPath(); for (let i = 0; i < NX; i++) {const p = V[j * NX + i].p; if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]);} g.strokeStyle = `rgba(255,190,225,${0.85 - j * 0.045})`; g.lineWidth = 2.6 - j * 0.12; g.stroke();}
    for (let i = 0; i < NX; i++) {g.beginPath(); for (let j = 0; j < NY; j++) {const p = V[j * NX + i].p; if (j) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]);} g.strokeStyle = 'rgba(255,190,225,0.5)'; g.lineWidth = 1.7; g.stroke();}
    for (const v of V) {const k = Math.min(1, Math.abs(v.h) / 90); g.fillStyle = `rgba(255,${Math.round(214 + k * 40)},${Math.round(236 - k * 60)},0.95)`; g.beginPath(); g.arc(v.p[0], v.p[1], (3 + k * 5) * v.p[2] * 1.2, 0, TAU); g.fill();}
    for (const d of DOT) {const y = d.y - ((t + d.p) % 1) * 0, x = 960 + d.x * 0.45 + Math.sin(TAU * (t + d.p)) * 18; g.fillStyle = `rgba(255,214,150,${(0.25 + 0.25 * Math.sin(TAU * (2 * t + d.p))) * (y < 420 ? 0.6 : 1)})`; g.beginPath(); g.arc(x, y * 0.9 + Math.cos(TAU * (t + d.p)) * 14, d.s, 0, TAU); g.fill();}
  });
  return <AbsoluteFill style={{background: '#120726'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
