import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const HZ = 690;
const PK = (s: number, y: number, a: number, n: number) => { const r = mulberry32(s), p: number[][] = [[0, y]]; for (let i = 1; i < n; i++) p.push([(i / n) * W + (r() - 0.5) * 60, y - (i % 2 ? 0.45 + r() * 0.55 : r() * 0.3) * a]); p.push([W, y - a * 0.3]); const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < 7; k++) { const u = k / 7; o.push([p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u + (k ? (r() - 0.5) * 22 : 0)]); } return [...o, [W, y - a * 0.3]]; };
const M1 = PK(4, 640, 260, 9), M2 = PK(9, 690, 330, 7), ST = rg(2, 260, (r) => [r() * W, r() * 620, 0.6 + r() ** 3 * 2.2, r()]);
const sky = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#050b22'); g.addColorStop(0.6, '#0c2244'); g.addColorStop(1, '#1d4a63'); c.fillStyle = g; c.fillRect(0, 0, W, HZ); for (const s of ST) { c.fillStyle = `rgba(255,255,255,${0.25 + 0.6 * (0.5 + 0.5 * wave(t, 2, s[3]))})`; c.fillRect(s[0], s[1], s[2], s[2]); }
  c.globalCompositeOperation = 'lighter';
  for (const [y0, am, hh, k, ph, a, b] of [[430, 90, 330, 1, 0, '60,255,150', '150,80,255'], [330, 70, 260, 2, 0.4, '90,255,190', '230,90,220'], [520, 50, 230, 1, 0.7, '40,230,140', '90,130,255']] as [number, number, number, number, number, string, string][]) for (let x = -10; x < W + 10; x += 6) { const u = x / W, y = y0 + am * Math.sin(TAU * (u * 0.9 * k + ph) + 0.9 * Math.sin(TAU * (t + u))) + 34 * Math.sin(TAU * (u * 2.7 - t + ph)), f = 0.5 + 0.5 * Math.sin(TAU * (u * 9 + ph + 1.1 * Math.sin(TAU * (t + u * 1.4))) + 2 * Math.sin(u * 31)), e = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(TAU * (u * 1.3 - t + ph))), h = hh * (0.55 + 0.6 * f), I = (0.1 + 0.3 * f) * e; const q = c.createLinearGradient(0, y - h, 0, y + 34); q.addColorStop(0, `rgba(${b},0)`); q.addColorStop(0.45, `rgba(${b},${I * 0.42})`); q.addColorStop(0.85, `rgba(${a},${I})`); q.addColorStop(1, `rgba(${a},0)`); c.fillStyle = q; c.fillRect(x, y - h, 6.6, h + 34); }
  c.globalCompositeOperation = 'source-over';
};
const mt = (c: CanvasRenderingContext2D, P: number[][], col: string, sn: string, d: number) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, HZ); P.forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(W, HZ); c.fill(); c.fillStyle = sn; for (let i = 0; i < P.length - 1; i++) { const [x, y] = P[i], [x1, y1] = P[i + 1]; c.beginPath(); c.moveTo(x, y); c.lineTo(x1, y1); c.lineTo(x1 + (i % 3) * 8 - 8, Math.min(HZ, y1 + d * (0.5 + 0.5 * Math.abs(Math.sin(i * 2.1))))); c.lineTo(x + 6, Math.min(HZ, y + d * (0.3 + 0.7 * Math.abs(Math.sin(i * 1.3 + 1))))); c.fill(); } };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const all = () => { sky(c, t); mt(c, M1, '#1b3a55', 'rgba(150,205,215,.5)', 70); mt(c, M2, '#0c2238', 'rgba(190,232,232,.62)', 84); }; all();
  const cv = c.canvas, d = cv.width / W; c.save(); for (let y = 0; y < H - HZ; y += 4) { const s = Math.max(0, HZ - y * 1.55 - 4), o = Math.sin(y * 0.22 - TAU * 6 * t) * (1 + y * 0.028) + Math.sin(y * 0.071 + TAU * 3 * t) * (1 + y * 0.02); c.drawImage(cv, 0, s * d, W * d, 5 * d, o - 12, HZ + y, W + 24, 4.6); } c.restore();
  const g = c.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, 'rgba(8,26,46,.25)'); g.addColorStop(1, 'rgba(4,12,30,.78)'); c.fillStyle = g; c.fillRect(0, HZ, W, H - HZ); c.fillStyle = 'rgba(200,240,240,.35)'; c.fillRect(0, HZ - 1, W, 2.4);
  c.fillStyle = '#dcecf2'; c.beginPath(); c.moveTo(0, 1010); c.bezierCurveTo(160, 960, 330, 990, 470, 1050); c.lineTo(520, H); c.lineTo(0, H); c.fill(); c.fillStyle = '#8fb6c6'; c.beginPath(); c.moveTo(0, 1050); c.bezierCurveTo(160, 1010, 300, 1030, 420, H); c.lineTo(0, H); c.fill();
};
export const X0104AuroraPeaks: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#050b22'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
