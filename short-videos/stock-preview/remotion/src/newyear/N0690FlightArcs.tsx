import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const DEG = Math.PI / 180, blob = [[-100, 45, 32, 20], [-85, 62, 28, 12], [-60, -12, 18, 24], [-66, -38, 9, 16], [18, 4, 20, 26], [10, 26, 26, 12], [14, 50, 22, 11], [70, 52, 48, 20], [80, 22, 11, 13], [106, 30, 22, 14], [134, -25, 19, 11], [113, 2, 15, 7], [-40, 72, 14, 9], [138, 37, 6, 7]];
const land = (lo: number, la: number) => blob.some(([a, b, c, d]) => { let x = lo - a; if (x > 180) x -= 360; if (x < -180) x += 360; return (x / c) ** 2 + ((la - b) / d) ** 2 < 1; });
const PT = Array.from({length: 61}, (_, j) => { const la = -84 + j * 2.8, n = Math.max(6, Math.round(120 * Math.cos(la * DEG))); return Array.from({length: n}, (_, i) => [(i / n) * 360 - 180, la]).filter(([a, b]) => land(a, b)); }).flat();
const CT = [[-74, 41], [-118, 34], [0, 51], [55, 25], [104, 1], [140, 36], [151, -34], [-46, -23], [18, -34], [77, 28], [31, 30]];
const RT = [[0, 2], [2, 3], [3, 4], [4, 6], [5, 1], [0, 7], [2, 8], [9, 5], [10, 4], [4, 5], [7, 8], [1, 0]];
const v3 = (lo: number, la: number) => [Math.cos(la * DEG) * Math.sin(lo * DEG), Math.sin(la * DEG), Math.cos(la * DEG) * Math.cos(lo * DEG)];
/** Glob titik berputar dengan lengkung laluan penerbangan berkilau. */
export const N0690FlightArcs: React.FC = () => {
  const t = useT();
  const R = 410, CX = 1260, CY = 540, rot = t * 360, pj = (v: number[], k = 1) => { const c = Math.cos(rot * DEG), s = Math.sin(rot * DEG), x = v[0] * c + v[2] * s, z = -v[0] * s + v[2] * c, tl = 0.34, y2 = v[1] * Math.cos(tl) - z * Math.sin(tl), z2 = v[1] * Math.sin(tl) + z * Math.cos(tl); return [CX + x * R * k, CY - y2 * R * k, z2]; };
  const draw = (c: CanvasRenderingContext2D) => {
    const g = c.createRadialGradient(CX, CY, 100, CX, CY, 1300); g.addColorStop(0, '#12306b'); g.addColorStop(0.5, '#0a1738'); g.addColorStop(1, '#040816'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 170; i++) { c.fillStyle = `rgba(200,220,255,${0.25 + 0.25 * Math.sin(TAU * (t * 2 + i * 0.37))})`; c.beginPath(); c.arc((i * 397) % W, (i * 211) % H, 1 + (i % 3) * 0.7, 0, TAU); c.fill(); }
    const h = c.createRadialGradient(CX, CY, R * 0.9, CX, CY, R * 1.3); h.addColorStop(0, 'rgba(80,160,255,0.55)'); h.addColorStop(1, 'rgba(80,160,255,0)'); c.fillStyle = h; c.beginPath(); c.arc(CX, CY, R * 1.3, 0, TAU); c.fill();
    const o = c.createRadialGradient(CX - 150, CY - 170, 40, CX, CY, R); o.addColorStop(0, '#1f58b0'); o.addColorStop(1, '#071434'); c.fillStyle = o; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
    PT.forEach(([a, b]) => { const p = pj(v3(a, b)); if (p[2] > 0) { c.fillStyle = `rgba(130,215,255,${0.25 + 0.75 * p[2]})`; c.beginPath(); c.arc(p[0], p[1], 1.6 + 2.4 * p[2], 0, TAU); c.fill(); } });
    RT.forEach(([a, b], n) => { const A = v3(CT[a][0], CT[a][1]), B = v3(CT[b][0], CT[b][1]), om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))), at = (u: number) => { const s1 = Math.sin((1 - u) * om) / Math.sin(om), s2 = Math.sin(u * om) / Math.sin(om); return pj([0, 1, 2].map((i) => A[i] * s1 + B[i] * s2), 1 + Math.sin(Math.PI * u) * 0.1 * om); }, hd = md(t * 2 + n * 0.137) * 1.4;
      c.lineCap = 'round'; for (let i = 0; i < 44; i++) { const u = i / 44, p = at(u), q = at(u + 1 / 44); if (p[2] < -0.05 || q[2] < -0.05) continue; const d = hd - u, k = d > 0 && d < 0.4 ? 1 - d / 0.4 : 0; c.strokeStyle = `rgba(255,${190 + 50 * k},${90 + 120 * k},${0.2 + 0.8 * k})`; c.lineWidth = 2 + 4 * k; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } if (hd < 1) { const p = at(hd); if (p[2] > -0.05) { c.fillStyle = '#fff8dc'; c.beginPath(); c.arc(p[0], p[1], 7, 0, TAU); c.fill(); } } });
    CT.forEach(([a, b], i) => { const p = pj(v3(a, b)); if (p[2] > 0) { const u = md(t * 3 + i * 0.21); c.strokeStyle = `rgba(255,210,110,${(1 - u) * p[2]})`; c.lineWidth = 3; c.beginPath(); c.arc(p[0], p[1], 6 + u * 26, 0, TAU); c.stroke(); c.fillStyle = '#ffd36b'; c.beginPath(); c.arc(p[0], p[1], 6, 0, TAU); c.fill(); } });
  };
  return (
    <AbsoluteFill style={{background: '#050b1f'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
