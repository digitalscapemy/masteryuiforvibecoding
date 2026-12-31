import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Biri-biri jantan daripada ribuan titik cahaya 3D: berputar perlahan, denyut mengalir dari kaki ke tanduk. */
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
type P = {x: number; y: number; z: number; k: 0 | 1 | 2; r: number};
const PTS: P[] = (() => {
  const r = mulberry32(11), o: P[] = [];
  const el = (c: number[], s: number[], n: number, k: 0 | 1 | 2, wob = 0) => { for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - u * u), w = 1 + wob * (Math.sin(a * 6) * Math.sin(Math.acos(u) * 7)); o.push({x: c[0] + s[0] * q * Math.cos(a) * w, y: c[1] + s[1] * u * w, z: c[2] + s[2] * q * Math.sin(a) * w, k, r: r()}); } };
  const line = (p: number[][], w: number[], n: number, k: 0 | 1 | 2) => { for (let i = 0; i < n; i++) { const f = r() * (p.length - 1), j = Math.min(p.length - 2, Math.floor(f)), u = f - j, a = r() * TAU, q = w[j] + (w[j + 1] - w[j]) * u; const d = [0, 1, 2].map((m) => p[j][m] + (p[j + 1][m] - p[j][m]) * u); o.push({x: d[0] + Math.cos(a) * q, y: d[1] + Math.sin(a) * q * 0.4, z: d[2] + Math.sin(a) * q, k, r: r()}); } };
  el([-10, -190, 0], [142, 88, 88], 3300, 0, 0.09); el([100, -238, 0], [58, 62, 50], 800, 0, 0.09);
  el([158, -286, 0], [46, 37, 33], 900, 1); el([206, -262, 0], [48, 25, 23], 900, 1);
  [-1, 1].forEach((s) => { line([[136, -290, s * 30], [128, -286, s * 62], [112, -274, s * 86]], [6, 15, 3], 130, 1); [-88, 74].forEach((x) => line([[x, -140, s * 44], [x + (x < 0 ? -8 : 4), -70, s * 46], [x, 0, s * 46]], [26, 12, 11], 340, 1));
    const h = Array.from({length: 26}, (_, i) => { const a = -1.7 - i * 0.29, q = 62 - i * 1.7; return [116 + Math.cos(a) * q * 0.95, -286 + Math.sin(a) * q, s * (30 + i * 3.4)]; }); line(h, h.map((_, i) => 18 - i * 0.6), 1100, 2); });
  el([-150, -200, 0], [26, 44, 24], 200, 0);
  return o;
})();
const GR = (() => { const r = mulberry32(3); return Array.from({length: 2600}, () => { const a = r() * TAU, q = 60 + Math.sqrt(r()) * 760; return {a, q, r: r()}; }); })();
export const K021PointCloudRam: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => {
    const bg = c.createRadialGradient(1240, 520, 60, 1200, 560, 1300); bg.addColorStop(0, '#0e2a5e'); bg.addColorStop(0.45, '#081637'); bg.addColorStop(1, '#030817'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const yaw = t * TAU, cy = Math.cos(yaw), sy = Math.sin(yaw), p = 0.2, cp = Math.cos(p), sp = Math.sin(p), CX = 1240, CY = 800, S = 1.85;
    const proj = (x: number, y: number, z: number) => { const X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cp - Z * sp, D = y * sp + Z * cp, f = 1100 / (1100 + D); return [CX + X * S * f, CY + Y * S * f, D, f]; };
    for (const g of GR) { const w = 10 * Math.sin(g.q / 46 - t * TAU * 4), [x, y, , f] = proj(Math.cos(g.a) * g.q, 8 + w, Math.sin(g.a) * g.q); const o = (1 - g.q / 830) * 0.75; c.fillStyle = `rgba(70,150,255,${(o * (0.55 + w / 22)).toFixed(2)})`; const s = (1.4 + g.r * 1.8) * f; c.fillRect(x, y, s, s); }
    const L = PTS.map((q) => { const br = 1 + 0.012 * wave(t, 3, q.x / 400); return {q, v: proj(q.x * br, q.y * br, q.z * br)}; }).sort((a, b) => b.v[2] - a.v[2]);
    for (const {q, v} of L) {
      const sw = Math.exp(-((((((-q.y / 460 - t * 2 + q.x / 2400) % 1) + 1) % 1) - 0.5) ** 2) / 0.008), near = Math.max(0.16, Math.min(1, 0.62 - v[2] / 330)), tw = 0.8 + 0.2 * wave(t, 3, q.r * 5), a = Math.min(1, near * tw * (0.75 + sw * 0.7));
      const col = q.k === 2 ? [255, 196 + sw * 50, 84 + sw * 120] : q.k === 1 ? [90 + sw * 150, 170 + sw * 70, 255] : [150 + sw * 105, 222 + sw * 30, 255];
      const s = (1.7 + q.r * 2.5 + sw * 1.7) * v[3]; c.fillStyle = `rgba(${col.map(Math.round).join(',')},${a.toFixed(2)})`; c.beginPath(); c.arc(v[0], v[1], s * 0.62, 0, TAU); c.fill();
    }
    for (let i = 0; i < 150; i++) { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, a = i * 2.4 + u * 1.2, q = 140 + (i % 9) * 50, [x, y, , f] = proj(Math.cos(a) * q, -u * 560, Math.sin(a) * q); c.fillStyle = `rgba(${i % 3 ? '120,200,255' : '255,206,110'},${(Math.sin(Math.PI * u) * 0.8).toFixed(2)})`; c.beginPath(); c.arc(x, y, (1 + (i % 3)) * f, 0, TAU); c.fill(); }
  };
  return <AbsoluteFill style={{background: '#030817'}}><Cv draw={draw} /></AbsoluteFill>;
};
