import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const GX = 97, GY = 55, D = 20;
const PK = [[820, 470, 1, 270], [1130, 600, 0.82, 230], [560, 660, 0.66, 190], [1010, 330, 0.56, 170], [1420, 420, 0.5, 210], [700, 250, 0.4, 150]];
const F = (() => { const o = new Float32Array(GX * GY); for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const x = i * D, y = j * D; let v = 0; for (const [a, b, h, s] of PK) { const q = Math.hypot(x - a, (y - b) * 1.15), an = Math.atan2(y - b, x - a); v += h * Math.exp(-((q / (s * (1 + 0.14 * Math.sin(an * 3 + a) + 0.09 * Math.sin(an * 5 + b)))) ** 1.25)); } v += 0.035 * Math.sin(x / 130 + y / 210) + 0.03 * Math.sin(y / 120 - x / 260); o[j * GX + i] = v; } return o; })();
const MX = Math.max(...Array.from(F));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#e9e4f7'); g.addColorStop(1, '#cfc6ec'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const N = 17, L: number[] = []; for (let k = 0; k <= N; k++) L.push(((k + 1 - mod(t * 2)) / N) * MX * 0.98);
  for (let k = 0; k < L.length; k++) { const lv = L[k], u = cl(lv / MX); if (u <= 0.02) continue; const P = new Path2D(), Q = new Path2D();
    for (let j = 0; j < GY - 1; j++) for (let i = 0; i < GX - 1; i++) { const a = F[j * GX + i], b = F[j * GX + i + 1], d = F[(j + 1) * GX + i], e = F[(j + 1) * GX + i + 1], x = i * D, y = j * D, m = (a > lv ? 1 : 0) | (b > lv ? 2 : 0) | (e > lv ? 4 : 0) | (d > lv ? 8 : 0); if (!m) continue; if (m === 15) { Q.rect(x - 0.3, y - 0.3, D + 0.6, D + 0.6); continue; }
      const T: number[] = [x + (D * (lv - a)) / (b - a), y], R: number[] = [x + D, y + (D * (lv - b)) / (e - b)], B: number[] = [x + (D * (lv - d)) / (e - d), y + D], Z: number[] = [x, y + (D * (lv - a)) / (d - a)]; const pts: number[][] = [], A = [[x, y], [x + D, y], [x + D, y + D], [x, y + D]], E = [T, R, B, Z]; for (let q = 0; q < 4; q++) { if (m & (1 << q)) pts.push(A[q]); const n = (q + 1) % 4; if (!!(m & (1 << q)) !== !!(m & (1 << n))) pts.push(E[q]); } pts.forEach(([X, Y], q) => (q ? Q.lineTo(X, Y) : Q.moveTo(X, Y))); Q.closePath();
      const s = E.filter((_, q) => !!(m & (1 << q)) !== !!(m & (1 << ((q + 1) % 4)))); for (let q = 0; q + 1 < s.length; q += 2) { P.moveTo(s[q][0], s[q][1]); P.lineTo(s[q + 1][0], s[q + 1][1]); } }
    c.fillStyle = u > 0.66 ? mix('#d9cff3', '#ffffff', ss(0.66, 0.86, u)) : mix('#d5ccef', '#8f7ccb', ss(0.02, 0.4, u) * (1 - ss(0.4, 0.66, u))); c.globalAlpha = ss(0.02, 0.09, u); c.fill(Q); c.lineCap = 'round'; c.strokeStyle = u > 0.6 ? '#6a55b0' : mix('#a99ad6', '#4b378f', u / 0.6); c.lineWidth = 2.2; c.stroke(P); c.globalAlpha = 1; }
  [[820, 470], [1130, 600], [560, 660], [1010, 330]].forEach(([x, y], i) => { const p = mod(t * 2 + i * 0.25); c.strokeStyle = `rgba(226,92,122,${1 - p})`; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 8 + p * 40, 0, TAU); c.stroke(); c.fillStyle = '#e25c7a'; c.beginPath(); c.moveTo(x, y - 13); c.lineTo(x + 11, y + 8); c.lineTo(x - 11, y + 8); c.fill(); });
  c.setLineDash([14, 12]); c.lineDashOffset = -t * 26 * 20; c.strokeStyle = '#e25c7a'; c.lineWidth = 4; c.beginPath(); c.moveTo(360, 860); c.bezierCurveTo(480, 800, 420, 720, 560, 660); c.bezierCurveTo(680, 600, 720, 560, 820, 470); c.bezierCurveTo(900, 420, 960, 520, 1130, 600); c.stroke(); c.setLineDash([]); c.fillStyle = '#fff'; c.beginPath(); c.arc(360, 860, 12, 0, TAU); c.fill(); c.stroke();
};
export const X0141ContourPeaks: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#e0daf3'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
