import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** jalinan simpul tak berpenghujung dilukis | garis bergerak di atas bawah */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const KN = (a: number) => { const q = 7, r = 300 + 118 * Math.cos(a * q / 3); return [960 + Math.cos(a) * r * 1.0, 540 + Math.sin(a) * r, Math.sin(a * q / 3)]; }, NP = 1260, KP = N(NP).map((i) => KN((i / NP) * TAU * 3));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#f8ecd0', '#eeDAb0'.toLowerCase(), '#d9bd86'], [960, 520, 1250]); N(900).forEach((i) => { c.fillStyle = al(i % 2 ? '#8a6a34' : '#fff6de', 0.14); c.fillRect(mod(i * 617.3, W), mod(i * 311.7, H), 5, 2); });
const fr = (o: number, w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.strokeRect(o, o, W - o * 2, H - o * 2); }; fr(40, 10, '#1f3f8a'); fr(62, 5, '#c8962e'); fr(128, 5, '#c8962e'); fr(146, 6, '#a82a24'); const bd = (n: number, f: (u: number) => number[]) => N(n).forEach((i) => { const u = (i + mod(t * 4)) / n, p = f(u), a = i % 2; c.save(); c.translate(p[0], p[1]); c.rotate(TAU * t + 0.78); c.fillStyle = ['#a82a24', '#1f3f8a', '#2f7a4a', '#c8962e'][mod(i - Math.floor(t * 4), 4)]; c.fillRect(-12, -12, 24, 24); c.fillStyle = '#f8ecd0'; c.beginPath(); c.arc(0, 0, a ? 5 : 5, 0, TAU); c.fill(); c.restore(); }); const X0 = 95, Y0 = 95, WW = W - 190, HH = H - 190, PE = 2 * (WW + HH); bd(72, (u) => { let s = mod(u) * PE; if (s < WW) return [X0 + s, Y0]; s -= WW; if (s < HH) return [X0 + WW, Y0 + s]; s -= HH; if (s < WW) return [X0 + WW - s, Y0 + HH]; return [X0, Y0 + HH - (s - WW)]; });
c.fillStyle = '#1f3f8a'; c.beginPath(); c.arc(960, 540, 150, 0, TAU); c.fill(); c.strokeStyle = '#c8962e'; c.lineWidth = 8; c.stroke(); N(7).forEach((i) => { const a = (i / 7) * TAU - TAU * t / 7; c.save(); c.translate(960, 540); c.rotate(a); c.fillStyle = '#f2d78a'; c.beginPath(); c.moveTo(0, -24); c.bezierCurveTo(52, -66, 40, -118, 0, -134); c.bezierCurveTo(-40, -118, -52, -66, 0, -24); c.fill(); c.fillStyle = '#a82a24'; c.beginPath(); c.arc(0, -92, 12, 0, TAU); c.fill(); c.restore(); }); bal(c, 960, 540, 28, '#c8962e');
const COL = (i: number) => { const u = mod(i / NP * 3); return cm(cm('#a82a24', '#1f3f8a', ss(0.25, 0.5, u)), '#2f7a4a', ss(0.55, 0.8, u) * (1 - ss(0.9, 1, u)) + 0) ; }, seg = (i0: number, i1: number, w: number, col: (i: number) => string) => { for (let i = i0; i < i1; i += 3) ln(c, [KP[mod(i, NP)], KP[mod(i + 3, NP)], KP[mod(i + 4, NP)]], col(i), w); };
const drawK = (i0: number, i1: number) => { c.lineCap = 'butt'; seg(i0, i1, 58, () => '#2a1a10'); seg(i0, i1, 48, () => '#e0b64a'); seg(i0, i1, 36, () => '#2a1a10'); seg(i0, i1, 30, COL); for (let i = i0; i < i1; i += 3) { const pu = Math.max(...[0, 1, 2].map((q) => Math.exp(-(((mod(i / NP - t - q / 3 + 0.5) - 0.5) / 0.035) ** 2)))); if (pu > 0.03) ln(c, [KP[mod(i, NP)], KP[mod(i + 3, NP)], KP[mod(i + 4, NP)]], al('#fff3c0', pu), 16); } c.lineCap = 'round'; N(Math.floor((i1 - i0) / 15)).forEach((j) => { const p = KP[mod(Math.ceil(i0 / 15) * 15 + j * 15, NP)]; c.fillStyle = al('#f8ecd0', 0.9); c.beginPath(); c.arc(p[0], p[1], 4, 0, TAU); c.fill(); }); };
drawK(0, NP); for (let i = 0; i < 14; i++) { const ce = (i + 0.25) * NP / 7 * 0.5 * 1; void ce; } for (let m = 0; m < 7; m++) { const ce = Math.round((m + 0.25) * NP / 7); void ce; } const hi: number[] = []; for (let i = 0; i < NP; i++) for (let j = i + 60; j < NP; j++) { if (NP - j + i < 60) continue; if ((i + j) % 2 === 0 && Math.abs(KP[i][0] - KP[j][0]) + Math.abs(KP[i][1] - KP[j][1]) < 2.2) { const u = KP[i][2] > KP[j][2] ? i : j; if (!hi.some((h) => Math.min(Math.abs(h - u), NP - Math.abs(h - u)) < 12)) hi.push(u); } } hi.forEach((u) => drawK(u - 18, u + 18));
};

export const Z0750KnotworkPen: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
