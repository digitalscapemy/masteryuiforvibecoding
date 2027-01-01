import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Grid 19×15 bola pada tiang, ketinggian gelombang bulat; bola disalin daripada tiga sprite berlekuk pada kanvas. */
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
let SPR: HTMLCanvasElement | null = null;
const sprite = () => { if (SPR) return SPR; const o = document.createElement('canvas'); o.width = o.height = 260; const c = o.getContext('2d', {willReadFrequently: true})!; c.translate(130, 130); const g = c.createRadialGradient(-38, -46, 8, 0, 0, 128); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#eef4f1'); g.addColorStop(0.82, '#cfe0d7'); g.addColorStop(1, '#86ab99'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 126, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,0.7)'; c.translate(2, 3); const p = new Path2D(dimples(126, 0.4, 0.2, 130)); c.fill(p); c.translate(-2, -3); c.fillStyle = 'rgba(60,104,84,0.26)'; c.fill(p); SPR = o; return o; };

export const P0165BallTileWall: React.FC = () => {
  const t = useT();
  const P = cam(0, 11.5, -6.5, 0.26, 0.92, 1500, 960, 560);
  return (
    <AbsoluteFill style={{background: '#0f4a34'}}>
      <Cv d={(c) => {
        c.fillStyle = '#0a3324'; c.fillRect(0, 0, W, H); const B: [number, number, number][] = []; for (let j = 26; j >= -5; j--) for (let i = -14; i <= 26; i++) B.push([i, j, 0]); B.sort((a, b) => P(b[0], 0, b[1])[2] - P(a[0], 0, a[1])[2]); const sp = sprite();
        for (const [i, j] of B) { const d = Math.hypot(i - 1, j - 3.5), h = 0.95 * Math.sin(TAU * (2 * t - d * 0.11)) + 0.45 * Math.sin(TAU * (t + i * 0.06 - j * 0.05)), k = (h + 1.4) / 2.8, q = [[-0.47, -0.47], [0.47, -0.47], [0.47, 0.47], [-0.47, 0.47]], T = q.map(([x, z]) => P(i + x, h, j + z)), D = q.map(([x, z]) => P(i + x, -2.6, j + z)); if (T[0][0] < -300 || T[0][0] > 2220 || T[0][1] < -260 || T[0][1] > 1500) continue; const f = (pts: number[][], s: string) => { c.fillStyle = s; c.beginPath(); pts.forEach((p, n) => (n ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.fill(); }, m = (a: number[], b: number[]) => `rgb(${a.map((v, n) => Math.round(v + (b[n] - v) * k)).join(',')})`; f([T[0], T[1], D[1], D[0]], m([10, 58, 40], [30, 128, 84])); f([T[1], T[2], D[2], D[1]], m([7, 42, 30], [18, 88, 60])); f([T[0], T[3], D[3], D[0]], m([8, 48, 34], [24, 106, 70])); f(T, m([24, 104, 70], [128, 220, 150])); const o = P(i, h + 0.38, j), r = (0.4 * 1500) / o[2]; c.fillStyle = 'rgba(6,40,26,0.35)'; c.beginPath(); const s0 = P(i + 0.05, h, j + 0.02); c.ellipse(s0[0], s0[1], r * 0.95, r * 0.6, 0, 0, TAU); c.fill(); c.drawImage(sp, o[0] - r, o[1] - r, r * 2, r * 2); c.globalAlpha = 0.2 * (1 - k); c.fillStyle = '#0a3a28'; c.beginPath(); c.arc(o[0], o[1], r * 0.98, 0, TAU); c.fill(); c.globalAlpha = 1; }
        const g = c.createRadialGradient(960, 480, 300, 960, 540, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(2,24,16,0.45)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      }} />
    </AbsoluteFill>
  );
};
