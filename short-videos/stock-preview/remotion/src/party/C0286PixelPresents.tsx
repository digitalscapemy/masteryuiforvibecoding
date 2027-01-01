import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

/** hadiah piksel melompat platform | platform bergerak, syiling bintang | dunia permainan | sisi | pixel art | hijau, merah, ungu | atas */
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const PX = 8, GW = 240;
const draw = (g: CanvasRenderingContext2D, t: number) => { const f = Math.floor(t * 150 + 1e-6) / 150, R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x) * PX, Math.round(y) * PX, Math.round(w) * PX, Math.round(h) * PX); };
  ['#2b1a5c', '#3c2478', '#553094', '#7a42a8', '#a85ab0', '#d87aa8'].forEach((c, i) => { R(0, i * 20, GW, 40, c); for (let x = 0; x < GW; x += 2) R(x + (i % 2), i * 20 - 1, 1, 1, c); });
  const r = mulberry32(3); for (let i = 0; i < 40; i++) { const x = r() * GW, y = r() * 62, p = r(); if (Math.sin(TAU * (f * 3 + p)) > -0.3) R(x, y, 1, 1, '#ffe8ff'); } for (let y = -8; y <= 8; y++) { const w = Math.floor(Math.sqrt(70 - y * y)); R(36 - w, 24 + y, w * 2, 1, '#ffe9a8'); } R(32, 20, 3, 3, '#f2cf7a'); R(38, 26, 2, 2, '#f2cf7a');
  const tile = (per: number, k: number, fn: (x: number) => void) => { const o = Math.round(f * k * per) % per; for (let x = -per; x < GW + per; x += per) fn(x - o); };
  tile(120, 1, (x) => { [[0, 40], [30, 58], [64, 34], [92, 50]].forEach(([a, h]) => { for (let i = 0; i < h; i += 2) R(x + a + i / 2, 135 - i, h - i, 2, i > h * 0.78 ? '#b98ae0' : '#331a5e'); }); });
  const plat = (x: number, y: number, w: number) => { R(x, y, w, 3, '#7bea5a'); R(x, y + 3, w, 2, '#3aa83c'); R(x + 1, y + 5, w - 2, 5, '#a8643a'); R(x + 3, y + 10, w - 6, 4, '#7a4228'); for (let i = 2; i < w - 2; i += 6) { R(x + i, y + 3, 2, 3, '#7bea5a'); R(x + i + 2, y + 7, 2, 2, '#c98a54'); } };
  const YS = [100, 86, 96, 80, 104, 90]; tile(240, 2, (x) => { YS.forEach((y, i) => plat(x + i * 40 + 4, y, 30)); [1, 3, 5].forEach((i) => { for (let k = 0; k < 3; k++) { const w = [6, 4, 2, 4][Math.floor(f * 45 + k) % 4]; R(x + i * 40 + 11 + k * 9 - w / 2, YS[i] - 42, w, 6, '#ffd83a'); R(x + i * 40 + 11 + k * 9 - 1, YS[i] - 41, 1, 4, '#c98a1a'); } }); });
  const gift = (px: number, c: string, d: string, rb: string, ph: number) => { const wx = f * 480 + px, u = (wx - 19) / 40, i = Math.floor(u), q = u - i, y0 = YS[((i % 6) + 6) % 6], y1 = YS[(((i + 1) % 6) + 6) % 6], y = y0 + (y1 - y0) * q - 4 * q * (1 - q) * 30, sq = q < 0.08 || q > 0.92 ? 2 : 0; const Y = Math.round(y), h = 13 - sq, x = px; R(x - 8 - sq / 2, Y - h, 16 + sq, h, c); R(x + 4, Y - h, 4 + sq / 2, h, d); R(x - 9 - sq / 2, Y - h - 3, 18 + sq, 4, c); R(x - 9, Y - h, 18, 1, d); R(x - 2, Y - h - 3, 4, h + 3, rb); R(x - 7, Y - h - 8, 5, 5, rb); R(x - 5, Y - h - 6, 2, 2, d); R(x + 2, Y - h - 8, 5, 5, rb); R(x + 3, Y - h - 6, 2, 2, d); R(x - 2, Y - h - 6, 4, 3, '#ffffff'); R(x - 5, Y - h + 4, 2, 3, '#1a1030'); R(x + 3, Y - h + 4, 2, 3, '#1a1030'); void ph; };
  gift(59, '#e83a4a', '#a81f3a', '#ffd83a', 0); gift(99, '#3ac0e8', '#1f7ab0', '#ffffff', 1); gift(139, '#8ae04a', '#4a9a2a', '#ff5ab0', 2); gift(179, '#b86aff', '#7a3ac8', '#ffe84a', 3); };

export const C0286PixelPresents: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} s={1} /></AbsoluteFill>;
};
