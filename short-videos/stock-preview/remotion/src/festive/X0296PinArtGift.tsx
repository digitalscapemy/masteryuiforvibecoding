import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
/** Kanvas 4K deterministik; dilukis semula setiap frame, koordinat 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({draw, style}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />; };

/** papan pin timbul membentuk hadiah dan bintang | ribuan pin naik turun | studio | serong | relief pin logam | perak, merah | tepi */
export const X0296PinArtGift: React.FC = () => {
  const t = useT();
  const nx = 66, ny = 37, sp = 30, inS = (x: number, y: number, s: number) => { if (s === 0) { const bd = Math.abs(x) < 250 && y > -110 && y < 290, ld = Math.abs(x) < 285 && y > -190 && y < -100, rb = Math.abs(x) < 38 && y > -190 && y < 290, bw = ((Math.abs(x) - 105) ** 2) / 9500 + ((y + 255) ** 2) / 3600 < 1; return rb || bw ? 1 : ld ? 0.78 : bd ? 0.55 : 0; } if (s === 1) { const a = Math.atan2(x, -y), r = Math.hypot(x, y), q = Math.abs(((a / TAU) * 5 + 10.5) % 1 - 0.5) * 2, R1 = 150 + 210 * (1 - q) ** 1.1 ; const e = 360 * 0.42 / (0.42 + 0.58 * 0 + q * 1.38 * 0.9); return r < Math.max(150, e) * 0.98 ? 1 - (r / 420) * 0.55 : 0; } const l = y + 330; if (Math.abs(x) < 40 && y > 210 && y < 320) return 0.5; const t3 = [[0, 210, 150], [130, 380, 215], [290, 560, 290]].some(([a, b, w]) => l > a && l < b && Math.abs(x) < ((l - a) / (b - a)) * w); return t3 ? 0.6 + 0.4 * (1 - Math.abs(x) / 300) : 0; };
  const g = React.useMemo(() => N(3).map((s) => N(nx * ny).map((i) => inS(((i % nx) - (nx - 1) / 2) * sp, (Math.floor(i / nx) - (ny - 1) / 2) * sp, s))), []);
  const draw = (c: CanvasRenderingContext2D) => { const gr = c.createRadialGradient(700, 300, 50, 960, 540, 1200); gr.addColorStop(0, '#3a3f4c'); gr.addColorStop(1, '#0d0f15'); c.fillStyle = gr; c.fillRect(0, 0, W, H); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x0 = (i - (nx - 1) / 2) * sp, y0 = (j - (ny - 1) / 2) * sp, dl = (i / nx) * 0.07 + (j / ny) * 0.02; let h = 0; for (let s = 0; s < 3; s++) { const a = fr(t - s / 3 - dl); h += g[s][j * nx + i] * (seg(a, 0.0, 0.1) - seg(a, 0.25, 0.33)); } h = h * 0.94 + 0.06 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + i * 0.03 + j * 0.05))); const px = 960 + x0, py = 540 + y0, ox = h * 20, oy = -h * 34; c.strokeStyle = '#05060a'; c.globalAlpha = 0.5; c.lineWidth = 11; c.beginPath(); c.moveTo(px + 5, py + 8); c.lineTo(px + ox * 0.4 + 8, py + oy * 0.2 + 12); c.stroke(); c.globalAlpha = 1; c.lineWidth = 9; c.strokeStyle = mix('#5a606e', '#8a4a50', h); c.beginPath(); c.moveTo(px, py); c.lineTo(px + ox, py + oy); c.stroke(); c.fillStyle = mix('#8d94a3', '#ff5a52', cl(h * 1.15)); c.beginPath(); c.arc(px + ox, py + oy, 10.5, 0, TAU); c.fill(); c.fillStyle = mix('#c9ced8', '#ffd9cf', h); c.beginPath(); c.arc(px + ox - 3, py + oy - 3.5, 4, 0, TAU); c.fill(); } };
  return <AbsoluteFill style={{background: '#0d0f15'}}><Cv draw={draw} /></AbsoluteFill>;
};
