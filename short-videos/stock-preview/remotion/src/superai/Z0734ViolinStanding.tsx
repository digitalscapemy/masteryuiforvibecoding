import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** tali biola bergetar jadi reben cahaya | gelombang berdiri */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#3a1a0c', '#6a3216', '#8f4a20', '#5a2810']); for (let i = 0; i < 90; i++) ln(c, N(13).map((m) => [m * 170 - 40, i * 13 + 30 * Math.sin(m * 0.5 + i * 0.05) + 8 * Math.sin(m * 1.3 + i * 0.4)]), al(i % 3 ? '#2a1006' : '#d98a4a', 0.1 + (i % 5) * 0.02), 3 + (i % 4)); glc(c, 1300, 240, 900, '#ffb45a', 0.4);
c.save(); c.translate(430, 720); c.rotate(-0.16); c.fillStyle = '#1a0a05'; c.beginPath(); c.moveTo(-250, 30); c.bezierCurveTo(-120, 90, 90, -90, 250, -20); c.bezierCurveTo(300, 10, 290, 60, 250, 62); c.bezierCurveTo(200, 62, 200, 10, 240, 8); c.bezierCurveTo(100, -40, -100, 130, -260, 62); c.bezierCurveTo(-310, 30, -300, -30, -256, -32); c.bezierCurveTo(-206, -30, -206, 24, -250, 30); c.fill(); c.strokeStyle = al('#e09a5a', 0.5); c.lineWidth = 4; c.stroke(); c.restore();
const ST = [[330, 7, 3, '#ffe9b0'], [470, 9, 2, '#ffd27a'], [610, 11, 4, '#ffbe5a'], [760, 14, 3, '#f2a04a']] as [number, number, number, string][];
ST.forEach(([y, w, n, col], j) => { const en = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 1, j * 0.25)), A = 62 * en, f = (x: number, ph: number, a: number) => y + (x - 960) * 0.05 + Math.sin(((x + 100) / 2120) * Math.PI * n) * a * Math.cos(ph); c.save(); c.globalAlpha = 1; ln(c, [[-20, y + 62 - 49], [W + 20, y + 62 + 48]], al('#1a0803', 0.35), w + 6); c.restore();
  const E1 = N(81).map((i) => [i * 25 - 20, f(i * 25 - 20, 0, A)]), E2 = N(81).map((i) => [i * 25 - 20, f(i * 25 - 20, Math.PI, A)]); const g = c.createLinearGradient(0, y - 70, 0, y + 70); g.addColorStop(0, al(col, 0.5)); g.addColorStop(0.5, al(col, 0.1)); g.addColorStop(1, al(col, 0.5)); c.fillStyle = g; c.beginPath(); E1.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); E2.slice().reverse().forEach((p) => c.lineTo(p[0], p[1])); c.fill(); ln(c, E1, al(col, 0.8), 3); ln(c, E2, al(col, 0.8), 3);
  N(7).forEach((m) => ln(c, N(81).map((i) => [i * 25 - 20, f(i * 25 - 20, TAU * (t * (20 + j * 2) + m / 7 * 0.5), A)]), al('#fff3d0', 0.16), w * 0.5)); const L = N(81).map((i) => [i * 25 - 20, f(i * 25 - 20, TAU * t * (30 + j * 3), A * 0.9)]); ln(c, L, al('#5a3a1a', 0.9), w + 2); ln(c, L, '#d9c9a8', w * 0.8); ln(c, L.map((p) => [p[0], p[1] - w * 0.22]), '#ffffff', w * 0.25);
  N(n + 1).forEach((m) => { const x = -100 + (m / n) * 2120; glc(c, x, y + (x - 960) * 0.05, 60, '#fff6d8', 0.5 * en); }); });
R(5, 46, (r) => [r(), r(), r()]).forEach((s) => { const u = mod(s[1] + t * (1 + Math.floor(s[2] * 2))), x = s[0] * W + 50 * Math.sin(u * 6 + s[2] * 9), y = 900 - u * 900; glc(c, x, y, 5 + s[2] * 13, '#ffe0a0', 0.6 * Math.sin(Math.PI * u)); });
const v = c.createRadialGradient(960, 540, 420, 960, 540, 1200); v.addColorStop(0, al('#000000', 0)); v.addColorStop(1, al('#0a0402', 0.7)); c.fillStyle = v; c.fillRect(0, 0, W, H);
};

export const Z0734ViolinStanding: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
