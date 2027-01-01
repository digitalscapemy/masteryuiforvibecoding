import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** molekul hinggap atas permukaan pemangkin, pecah dan bergabung | turun, tukar pasangan, naik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };

const SF = N(5).flatMap((r) => N(17).map((i) => [i * 124 - 40 + (r % 2) * 62, 770 + r * 74, r]));
const q3 = (k: number, p: number[][]) => { for (let i = 0; i < p.length - 1; i++) if (k <= p[i + 1][0]) { const u = ss(p[i][0], p[i + 1][0], k); return [mix(p[i][1], p[i + 1][1], u), mix(p[i][2], p[i + 1][2], u)]; } return p[p.length - 1].slice(1); };
const clay = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, s: number) => { bal(c, x, y, r, col); c.strokeStyle = al(sh(col, -0.45), 0.28); c.lineWidth = 2.2; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x + r * 0.25, y + r * 0.2, r * (0.22 + i * 0.13), s + i * 0.15, s + 1.5); c.stroke(); } };
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fde7cf', '#fbd3b0', '#f2b48c']); glc(c, 960, 380, 800, '#fff6e6', 0.7);
const M = (o: number) => { const k = mod(t + o), X = 480 + o * 960; if (k > 0.97) return;
  const A = q3(k, [[0, X - 62, -140], [0.25, X - 62, 640], [0.32, X - 62, 655], [0.46, X - 190, 655], [0.6, X - 190, 655], [0.95, X - 330, -160]]), B = q3(k, [[0, X + 48, -140], [0.25, X + 48, 640], [0.32, X + 48, 655], [0.46, X + 176, 655], [0.6, X + 176, 655], [0.95, X + 320, -160]]);
  const C = q3(k, [[0, X - 300, -420], [0.16, X - 300, -160], [0.5, X - 262, 560], [0.6, X - 282, 560], [0.95, X - 424, -255]]), D = q3(k, [[0, X + 300, -420], [0.16, X + 300, -160], [0.5, X + 250, 560], [0.6, X + 270, 560], [0.95, X + 414, -255]]);
  const sh2 = (p: number[], r: number) => { if (p[1] > 200) { c.fillStyle = al('#3a1d12', 0.28 * ss(200, 650, p[1])); c.beginPath(); c.ellipse(p[0], 716, r, r * 0.22, 0, 0, TAU); c.fill(); } };
  [A, B].forEach((p) => sh2(p, 62)); clay(c, C[0], C[1], 48, '#f0603a', 1); clay(c, D[0], D[1], 48, '#f0603a', 2); clay(c, A[0], A[1], 64, '#2f86d8', 0.4); clay(c, B[0], B[1], 64, '#2f86d8', 2.6);
  const f = pulse(k, 0.54, 0.05); [[C, A], [D, B]].forEach(([p, q]) => glc(c, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 170, '#fff2a8', f * 0.9)); };
SF.filter((s) => s[2] === 0).forEach((s) => clay(c, s[0], s[1] - 4 * Math.max(pulse(t, 0.27, 0.03), pulse(t, 0.77, 0.03)) * 0, 66, '#8f7be0', s[0]));
M(0); M(0.5);
SF.forEach((s) => clay(c, s[0], s[1] + 16, 68, ['#a592ec', '#8f7be0', '#7c68cf', '#6b58ba', '#5c4aa6'][s[2]], s[0]));
};

export const Z0615CatalystDance: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
