import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** batu loncatan menyala satu demi satu melintasi jurang kabus | batu naik, menyala */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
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
bgc(c, ['#1f5a63', '#0f3a45', '#07202a'], [1300, 330, 1400]); glc(c, 1510, 330, 620, '#ffd98a', 0.55 + 0.06 * wave(t, 2)); const cl = (P: number[][], k: string, k2: string) => { const y0 = Math.min(...P.map((p) => p[1])); const g = c.createLinearGradient(0, y0, 0, 1080); g.addColorStop(0, k); g.addColorStop(1, k2); c.fillStyle = g; c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.fill(); };
cl([[-20, 560], [120, 500], [260, 540], [400, 470], [520, 560], [640, 1100], [-20, 1100]], '#1f5560', '#0b2c36'); cl([[1940, 420], [1780, 360], [1660, 400], [1540, 340], [1440, 420], [1400, 1100], [1940, 1100]], '#2f6a6a', '#0b2c36'); cl([[1300, 470], [1360, 440], [1560, 436], [1940, 450], [1940, 1100], [1420, 1100], [1380, 800], [1330, 620]], '#4f8a7a', '#0f3540'); ln(c, [[1302, 470], [1360, 441], [1560, 437], [1940, 451]], '#ffe2a0', 9); [[1400, 620, 1380, 900], [1500, 480, 1520, 1000], [1680, 480, 1650, 1000], [1820, 490, 1850, 1000]].forEach((l) => ln(c, [[l[0], l[1]], [l[2], l[3]]], al('#0b2c36', 0.35), 13));
const fog = (y: number, k: number, d: number, o: number) => N(9).forEach((i) => { const x = mod(i * 270 + d * 2430 * t, 2430) - 250; c.save(); c.translate(x, y + 24 * Math.sin(i * 2)); c.scale(1, 0.34); glc(c, 0, 0, 330 + (i % 3) * 60, '#a9dcd6', o * (0.7 + 0.3 * Math.sin(i * 5 + k))); c.restore(); }); fog(760, 0, 1, 0.3);
const n = 9, pos = (i: number) => { const q = i / (n - 1), e = q ** 0.82; return {x: mix(330, 1290, e) + 46 * Math.sin(q * 9), y: mix(905, 510, e) + 7 * wave(t, 2, i * 0.17), r: mix(122, 42, e)}; }, on = (i: number) => trap(t, 0.05 + i * 0.065, 0.1 + i * 0.065, 0.78 + i * 0.012, 0.86 + i * 0.012);
for (let i = n - 1; i >= 0; i--) { const p = pos(i), k = on(i), r = p.r, h = r * 0.62, top = cm('#3f7f86', '#ffe2a0', k), sd = c.createLinearGradient(p.x - r, 0, p.x + r, 0); glc(c, p.x, p.y, r * 2.3, '#ffcf7a', 0.5 * k); sd.addColorStop(0, cm('#2f6a72', '#e0a04a', k * 0.8)); sd.addColorStop(0.45, cm('#1d4b55', '#a8703a', k * 0.7)); sd.addColorStop(1, '#0b2c36'); c.fillStyle = sd; c.beginPath(); c.moveTo(p.x - r, p.y); c.bezierCurveTo(p.x - r * 0.9, p.y + h, p.x - r * 0.4, p.y + h * 1.7, p.x, p.y + h * 1.9); c.bezierCurveTo(p.x + r * 0.5, p.y + h * 1.5, p.x + r * 0.9, p.y + h, p.x + r, p.y); c.fill(); c.strokeStyle = al('#07202a', 0.4); c.lineWidth = r * 0.04; [-0.4, 0.1, 0.5].forEach((v) => { c.beginPath(); c.moveTo(p.x + v * r, p.y + r * 0.3); c.lineTo(p.x + v * r * 0.6, p.y + h * 1.2); c.stroke(); }); const tg = c.createRadialGradient(p.x - r * 0.2, p.y - r * 0.1, 1, p.x, p.y, r); tg.addColorStop(0, cm(top, '#ffffff', 0.25 + 0.4 * k)); tg.addColorStop(1, top); c.fillStyle = tg; c.beginPath(); c.ellipse(p.x, p.y, r, r * 0.34, 0, 0, TAU); c.fill(); c.strokeStyle = al('#fff6d8', 0.3 + 0.6 * k); c.lineWidth = r * 0.045; c.beginPath(); c.ellipse(p.x, p.y, r * 0.66, r * 0.22, 0, 0, TAU); c.stroke(); const b = pulse(t, 0.1 + i * 0.065, 0.02); if (b > 0.02) { c.strokeStyle = al('#fff0c0', b); c.lineWidth = 6; c.beginPath(); c.ellipse(p.x, p.y, r * (1.1 + 0.4 * (1 - b)), r * 0.42, 0, 0, TAU); c.stroke(); } N(4).forEach((j) => { const u = mod(t * 3 + j / 4 + i * 0.13); glc(c, p.x + (mod(j * 0.618 + i * 0.3) - 0.5) * r * 1.5, p.y - u * r * 1.5, r * 0.11, '#fff0b8', k * Math.sin(Math.PI * u)); }); }
fog(1010, 2, -1, 0.34); cl([[-20, 900], [90, 880], [200, 900], [250, 960], [290, 1100], [-20, 1100]], '#2f6a6a', '#0b2c36'); ln(c, [[-20, 901], [90, 881], [200, 901], [250, 960]], '#8fd0c4', 7);
};

export const Z0800PathStones: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
