import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Piramid 4 lapis bola berlorek kanvas; cahaya menyapu, bola puncak melompat berpusing dan mendarat semula. */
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
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const N = 5, BL = (() => { const o: [number, number, number, number][] = [], h = Math.SQRT1_2 * 2; for (let l = 0; l < N; l++) { const n = N - l; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) o.push([(i - (n - 1) / 2) * 2, 1 + l * h, (j - (n - 1) / 2) * 2, l]); } return o; })();

export const P0139BallPyramid: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2b6b52'}}>
      <Cv d={(c) => {
        const C = cam(-9.5, 7.4, -17, 0.5, 0.2, 1500, 1060, 470), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfe9da'); g.addColorStop(0.5, '#8fc9ab'); g.addColorStop(1, '#4f9a7c'); c.fillStyle = g; c.fillRect(0, 0, W, H); const s = c.createRadialGradient(460, 120, 20, 460, 120, 900); s.addColorStop(0, 'rgba(255,255,244,0.85)'); s.addColorStop(1, 'rgba(255,255,244,0)'); c.fillStyle = s; c.fillRect(0, 0, W, H);
        const q4 = (p: number[][], f: string) => { c.fillStyle = f; c.beginPath(); p.forEach((v, i) => { const a = C(v[0], v[1], v[2]); if (i) c.lineTo(a[0], a[1]); else c.moveTo(a[0], a[1]); }); c.fill(); }; q4([[-60, -0.5, -9], [60, -0.5, -9], [60, -0.5, 60], [-60, -0.5, 60]], '#5fae8c'); q4([[-9.4, -0.5, -8.4], [9.4, -0.5, -8.4], [9.4, 0, -8.4], [-9.4, 0, -8.4]], '#173f30'); q4([[-9.4, -0.5, -8.4], [-9.4, -0.5, 8.4], [-9.4, 0, 8.4], [-9.4, 0, -8.4]], '#1c4a38'); q4([[-9.4, 0, -8.4], [9.4, 0, -8.4], [9.4, 0, 8.4], [-9.4, 0, 8.4]], '#2f8a62');
        const r = mulberry32(3); for (let i = 0; i < 2600; i++) { const x = (r() - 0.5) * 18.6, z = (r() - 0.5) * 16.6, a = C(x, 0, z), b = C(x + 0.06, 0.22, z); c.strokeStyle = r() > 0.5 ? 'rgba(130,220,170,0.4)' : 'rgba(12,60,40,0.35)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } q4([[-8.4, 0.02, -7.2], [-6.8, 0.02, -7.2], [-6.8, 0.02, 7.2], [-8.4, 0.02, 7.2]], 'rgba(255,255,255,0.75)');
        const la = TAU * t, L = [Math.sin(la) * 0.75 - 0.1, 0.72, -0.62 - 0.15 * Math.cos(la)], m = Math.hypot(...L), l = L.map((v) => v / m); for (const [x, , z, k] of BL) if (k === 0) { const a = C(x - l[0] * 1.2, 0.01, z - l[2] * 0.9), w = 1500 / a[2]; c.fillStyle = 'rgba(6,36,24,0.34)'; c.beginPath(); c.ellipse(a[0], a[1], w * 1.15, w * 0.45, 0, 0, TAU); c.fill(); }
        const u = fr(t + 0.3), jp = u > 0.6 && u < 0.9 ? Math.sin((Math.PI * (u - 0.6)) / 0.3) : 0, draw = BL.map(([x, y, z, k], i) => ({x, y: y + (k === N - 1 ? jp * 1.6 : 0), z, i, k, d: C(x, y, z)[2]})).sort((a, b) => b.d - a.d); for (const b of draw) { const p = C(b.x, b.y, b.z), R = 1500 / p[2], lx = l[0] * 0.88 + l[2] * 0.48, ly = -l[1]; const q = c.createRadialGradient(p[0] + lx * R * 0.5, p[1] + ly * R * 0.55, R * 0.05, p[0], p[1], R * 1.04); q.addColorStop(0, '#ffffff'); q.addColorStop(0.45, '#f4f8f4'); q.addColorStop(0.8, '#cfe0d6'); q.addColorStop(1, '#7da290'); c.fillStyle = q; c.beginPath(); c.arc(p[0], p[1], R, 0, TAU); c.fill(); c.save(); c.translate(p[0], p[1]); const dm = new Path2D(dimples(R, b.k === N - 1 ? (u > 0.6 && u < 0.9 ? ((u - 0.6) / 0.3) * TAU : 0) : b.i * 1.7, b.i, 170)); c.save(); c.translate(-lx * R * 0.02, -ly * R * 0.02); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill(dm); c.restore(); c.fillStyle = 'rgba(56,92,76,0.28)'; c.fill(dm); c.restore(); c.strokeStyle = 'rgba(40,74,60,0.22)'; c.lineWidth = 2; c.beginPath(); c.arc(p[0], p[1], R, 0, TAU); c.stroke(); }
      }} />
    </AbsoluteFill>
  );
};
