import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};

const PX = 12, PAL: Record<string, string> = {o: '#f07b2c', d: '#b84e1c', w: '#fff4e4', k: '#2a1b2e', r: '#d8304a', s: '#e9f4ff', b: '#a9c8ea', m: '#7ea6d6'};
const FOX = ['...o......o......', '..odo....odo.....', '..oddo..oddo.....', '..oooooooooo.....', '.oooooooooooo....', '.ookkoooookko....', '.ookkoooookko....', '.owwoookooowo....', '..wwwwkkwwww.....', '...wwwwwwww......', '..rrrrrrrrrr.....', '..rrrrrrrrrrr....', '..oooowwoooorr...', '..ooowwwwoo.rr...', '..ooowwwwoo......', '..ooowwwwoo......', '..ooo.ww.oo......', '..kkk....kk......'];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const q = Math.floor(t * 120 + 1e-6) / 120, R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * PX, Math.round(y) * PX, w * PX, h * PX); };
  ['#2b5fa8', '#3f7cc4', '#5d9ad8', '#83b8e6', '#aed4f2', '#d3e9f8'].forEach((f, i) => R(0, i * 11, 160, 11, f)); R(122, 9, 12, 12, '#fff2b0'); R(120, 11, 16, 8, '#fff2b0'); R(124, 7, 8, 16, '#fff2b0');
  [[10, 14, 20], [70, 8, 26], [100, 24, 18]].forEach(([x, y, w], i) => { const u = mod(x + Math.floor(q * 190 + 1e-6), 190) - 30; R(u, y, w, 3, '#fff'); R(u + 4, y - 2, w - 9, 2, '#fff'); R(u + 2, y + 3, w - 4, 1, '#c5def2'); });
  for (let x = 0; x < 160; x++) { const h = 12 + Math.round(5 * Math.sin(x * 0.07) + 3 * Math.sin(x * 0.19)); R(x, 62 - h, 1, h + 10, '#8fb6dc'); }
  ar(15, (i) => { const x = i * 11 + (i % 3) * 2, h = 12 + (i * 7) % 9, y = 64 + (i % 2) * 2; for (let j = 0; j < h; j++) { const w = 1 + (j % 4) + Math.floor(j / 4) * 1; R(x - w, y - h + j, w * 2 + 1, 1, j % 4 === 0 ? '#eaf5ff' : j % 4 < 2 ? '#2f7a68' : '#1f5a56'); } R(x, y, 1, 3, '#5a3a2c'); });
  R(0, 66, 160, 24, '#eef7ff'); for (let x = 0; x < 160; x++) R(x, 66 + Math.round(1.4 * Math.sin(x * 0.11)), 1, 2, '#ffffff'); rng(4, 60, (r) => R(Math.floor(r() * 160), 71 + Math.floor(r() * 18), 2 + Math.floor(r() * 5), 1, '#c9dff3'));
  const cyc = mod(q * 4), idx = Math.floor(q * 4 + 1e-6), arm = cyc < 0.2 ? 0 : cyc < 0.32 ? 1 : 2, fy = 55 - (arm === 1 ? 1 : 0) - (Math.floor(q * 16) % 2 && arm === 0 ? 1 : 0), fx = 112;
  R(fx - 7, 73, 22, 2, '#c0d8ef'); const tl = Math.floor(q * 24) % 4; ar(7, (i) => R(fx + 12 + i, fy + 14 - i - (i > 3 ? [0, 1, 2, 1][tl] : 0), 3, 4, i > 4 ? '#fff4e4' : '#f07b2c'));
  FOX.forEach((l, j) => [...l].forEach((ch, i) => { if (PAL[ch]) R(fx - 2 + i, fy + j, 1, 1, PAL[ch]); }));
  if (arm === 0) { R(fx - 3, fy + 9, 3, 3, '#f07b2c'); R(fx - 6, fy + 5, 3, 5, '#f07b2c'); R(fx - 8, fy + 1, 5, 4, '#ffffff'); R(fx - 7, fy, 3, 1, '#fff'); } else if (arm === 1) { R(fx - 7, fy + 10, 8, 3, '#f07b2c'); } else { R(fx - 2, fy + 12, 3, 4, '#d9671f'); }
  const ft = (x: number, y: number, w: number) => { for (let i = 0; i < w; i++) for (let j = 0; j < 4; j++) { const o = j % 2 ? 2 : 0; R(x + i * 6 + o, y + j * 4, 5, 3, '#b4d2ee'); R(x + i * 6 + o, y + j * 4, 5, 1, '#ffffff'); R(x + i * 6 + o, y + j * 4 + 3, 6, 1, '#6f9ccc'); } }; ft(86, 65, 4); ft(112, 68, 7);
  if (cyc > 0.28 && cyc < 0.86) { const k = (cyc - 0.28) / 0.58, x = lerp(fx - 8, 18 + (idx % 2) * 12, k), y = lerp(fy + 8, 72, k) - 88 * k * (1 - k); R(x - 1, y - 2, 4, 5, '#ffffff'); R(x - 2, y - 1, 6, 3, '#ffffff'); R(x, y + 2, 3, 1, '#a9c8ea'); ar(4, (i) => R(x + 6 + i * 4, y + (i % 2) - i * 0.6, 1, 1, '#fff')); R(x - 1, 76, 5, 1, '#c0d8ef'); }
  const im = mod(cyc - 0.86), lx = 18 + ((cyc >= 0.86 ? idx : idx + 3) % 2) * 12; if (im < 0.24) { const k = im / 0.24; ar(10, (i) => { const a = Math.PI * (1.05 + i * 0.1), d = 3 + k * (9 + (i % 3) * 4); R(lx + Math.cos(a) * d, 72 + Math.sin(a) * d + k * k * 9, 2, 2, i % 2 ? '#fff' : '#a9c8ea'); }); }
  rng(8, 90, (r, i) => { const s = 1 + (i % 2), x = Math.floor(r() * 160 + Math.round(2 * Math.sin(TAU * (q + r())))), y = mod(Math.floor(r() * 92 + q * 92 * s), 92); R(x, y, i % 5 ? 1 : 2, i % 5 ? 1 : 2, '#ffffff'); });
};
export const X0417SnowballFox: React.FC = () => <Cv d={draw} />;
