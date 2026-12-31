import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Canvas 3D: glob daripada 420 kapsul pada kekisi Fibonacci, berputar sambil gelombang warna dan ketinggian menyapu. */
const N = 420, GA = Math.PI * (3 - Math.sqrt(5)), r = mulberry32(265);
type V = [number, number, number];
const P = Array.from({length: N}, (_, i) => {const y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), a = GA * i, n: V = [Math.cos(a) * q, y, Math.sin(a) * q]; const al = r() * TAU, u: V = [-Math.sin(a), 0, Math.cos(a)], v: V = [-Math.cos(a) * y, q, -Math.sin(a) * y]; return {n, d: [0, 1, 2].map((k) => u[k] * Math.cos(al) + v[k] * Math.sin(al)) as V, lon: a, lat: y, round: r() > 0.78};});
const ST = Array.from({length: 150}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.4, p: r()}));
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
export const D265PillGlobe: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const CX = 1240, CY = 540, R = 372, bg = g.createRadialGradient(CX, CY, 100, CX, CY, 1300); bg.addColorStop(0, '#0f5b66'); bg.addColorStop(0.45, '#083642'); bg.addColorStop(1, '#03141c'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const s of ST) {g.fillStyle = `rgba(190,245,240,${0.2 + 0.3 * (0.5 + 0.5 * Math.sin(TAU * (2 * t + s.p)))})`; g.beginPath(); g.arc(s.x, s.y, s.s, 0, TAU); g.fill();}
    const gl = g.createRadialGradient(CX, CY, R * 0.85, CX, CY, R * 1.6); gl.addColorStop(0, 'rgba(70,230,215,0.5)'); gl.addColorStop(1, 'rgba(70,230,215,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    // cincin orbit belakang/depan
    const ring = (front: boolean) => {for (const [q, s] of [[1.42, 1], [1.56, -1]]) for (let k = 0; k < 90; k++) {const a = (k / 90) * TAU + t * TAU * (s / 1), z = Math.sin(a); if (z > 0 !== front) continue; const x = CX + Math.cos(a) * R * q, y = CY + z * R * q * 0.26 - Math.cos(a) * R * q * 0.3; g.fillStyle = `rgba(255,${k % 5 ? 214 : 150},${k % 5 ? 160 : 70},${0.35 + 0.45 * (z * 0.5 + 0.5)})`; g.beginPath(); g.arc(x, y, (k % 5 ? 2.4 : 6) * (1 + z * 0.35), 0, TAU); g.fill();}};
    ring(false);
    const b0 = g.createRadialGradient(CX - 120, CY - 140, 20, CX, CY, R); b0.addColorStop(0, '#0d4d57'); b0.addColorStop(1, '#031a22'); g.fillStyle = b0; g.beginPath(); g.arc(CX, CY, R * 0.95, 0, TAU); g.fill();
    const ay = t * TAU, ca = Math.cos(ay), sa = Math.sin(ay), cx = Math.cos(0.36), sx = Math.sin(0.36);
    const rot = (p: V): V => {const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca; return [x, p[1] * cx - z * sx, p[1] * sx + z * cx];};
    const D = P.map((p) => {const w = Math.max(0, Math.sin(2 * p.lon * 0 + p.lat * 5 - TAU * 3 * t)) ** 3, n = rot(p.n), d = rot(p.d); return {p, w, n, d};}).filter((q) => q.n[2] > -0.12).sort((a, b) => a.n[2] - b.n[2]);
    g.lineCap = 'round';
    for (const {p, w, n, d} of D) {
      const h = 1 + w * 0.13, f = 1 + n[2] * 0.16, x = CX + n[0] * R * h * f * 0.93, y = CY + n[1] * R * h * f * 0.93, L = 19 * f * (1 + w * 0.25), Wd = 19 * f * (1 + w * 0.25), li = Math.max(0.16, Math.min(1.15, 0.3 + 0.8 * Math.max(0, -n[0] * 0.45 - n[1] * 0.55 + n[2] * 0.7))), rim = Math.max(0, 1 - n[2]) ** 3 * 0.5;
      const A = mix([24, 178, 170], [255, 140, 50], w), B = mix([240, 250, 250], [255, 246, 214], w), col = (c: number[], k: number) => `rgb(${Math.min(255, c[0] * k + rim * 40) | 0},${Math.min(255, c[1] * k + rim * 120) | 0},${Math.min(255, c[2] * k + rim * 120) | 0})`;
      g.fillStyle = 'rgba(0,14,20,0.5)'; g.beginPath(); g.ellipse(x + 5, y + 8, L * 1.5, Wd * 0.8, Math.atan2(d[1], d[0]), 0, TAU); g.fill();
      if (p.round) {
        const q = Math.max(0.25, n[2]), an = Math.atan2(n[1], n[0]); g.fillStyle = col(B, li * 0.68); g.beginPath(); g.ellipse(x, y, Wd * (0.35 + q * 0.75), Wd * 1.1, an, 0, TAU); g.fill(); g.fillStyle = col(w > 0.4 ? A : B, li); g.beginPath(); g.ellipse(x + n[0] * 5, y + n[1] * 5, Wd * q * 1.02, Wd * 1.05, an, 0, TAU); g.fill(); g.strokeStyle = col(A, li * 0.8); g.lineWidth = 3 * f; g.beginPath(); g.moveTo(x + n[0] * 5 - d[0] * 11, y + n[1] * 5 - d[1] * 11); g.lineTo(x + n[0] * 5 + d[0] * 11, y + n[1] * 5 + d[1] * 11); g.stroke();
      } else {
        const dx = d[0] * L, dy = d[1] * L;
        g.lineWidth = Wd * 1.22; g.strokeStyle = col(A, li * 0.66); g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x, y); g.stroke(); g.strokeStyle = col(B, li * 0.7); g.beginPath(); g.moveTo(x + dx, y + dy); g.lineTo(x + dx * 0.04, y + dy * 0.04); g.stroke();
        g.lineWidth = Wd * 0.98; const ox = -Wd * 0.07, oy = -Wd * 0.1; g.strokeStyle = col(B, li); g.beginPath(); g.moveTo(x + dx + ox, y + dy + oy); g.lineTo(x + ox, y + oy); g.stroke(); g.lineCap = 'butt'; g.strokeStyle = col(A, li); g.lineCap = 'round'; g.beginPath(); g.moveTo(x - dx + ox, y - dy + oy); g.lineTo(x - dx * 0.35 + ox, y - dy * 0.35 + oy); g.stroke();
        g.strokeStyle = `rgba(255,255,255,${0.55 * li})`; g.lineWidth = Wd * 0.2; g.beginPath(); g.moveTo(x - dx * 0.8 - Wd * 0.18, y - dy * 0.8 - Wd * 0.26); g.lineTo(x + dx * 0.7 - Wd * 0.18, y + dy * 0.7 - Wd * 0.26); g.stroke();
      }
    }
    ring(true);
  });
  return <AbsoluteFill style={{background: '#03141c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
