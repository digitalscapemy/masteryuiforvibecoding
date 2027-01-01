import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const P = 6, R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P); }, f = Math.floor(t * 80), TW = 320, off = Math.floor(t * 320);
  ['#1b1038', '#251548', '#321a58', '#452064', '#5e2a6e', '#7c3674'].forEach((k, i) => R(0, i * 22, 320, 23, k)); R(0, 132, 320, 60, '#7c3674'); rng(4, 90, (r, i) => { const x = r() * 320, y = r() * 90, a = Math.floor(f / 10 + r() * 8) % 8; if (a) R(x, y, 1, 1, a > 5 ? '#fff6d8' : '#a88ad0'); }); const mx = 250; for (let y = -13; y <= 13; y++) { const w = Math.floor(Math.sqrt(13.4 ** 2 - y * y)); R(mx - w, 30 + y, w * 2 + 1, 1, '#ffe9b8'); } R(mx - 5, 24, 4, 3, '#f0cf94'); R(mx + 3, 33, 5, 3, '#f0cf94'); R(mx - 2, 38, 3, 2, '#f0cf94');
  const far = Math.floor(t * 160) % 160; for (let m = -1; m < 3; m++) { const r = mulberry32(8); let x = m * 160 - far; while (x < (m + 1) * 160 - far - 1) { const w = 16; const h = 26 + Math.floor(r() * 30); R(x, 140 - h, w, h, '#2e1750'); R(x - 2, 140 - h, w + 4, 2, '#43216a'); R(x - 3, 139 - h, 2, 2, '#43216a'); R(x + w + 1, 139 - h, 2, 2, '#43216a'); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (r() > 0.45) R(x + 2 + a * 5, 145 - h + b * 7, 3, 4, '#f0a04a'); x += w; } }
  R(0, 158, 320, 22, '#2a1638'); for (let i = -1; i < 22; i++) { const x = i * 16 - mod(off, 16); R(x, 160, 15, 6, '#3c2250'); R(x + 8, 167, 15, 6, '#3c2250'); R(x, 174, 15, 6, '#351d48'); }
  const S = [['#d8342c', '#fff0d8', 0], ['#2f8f8a', '#ffe08a', 1], ['#e07a2c', '#fff0d8', 2], ['#8a3a9c', '#ffd0e0', 3], ['#d8342c', '#ffd35c', 1]] as [string, string, number][], gap = 64;
  for (let n = -1; n < 11; n++) { const x = n * gap - mod(off, TW), [a, b, k] = S[mod(n, 5)], bob = Math.floor(f / 10 + n) % 2; if (x < -70 || x > 330) continue;
    R(x + 3, 104, 2, 56, '#6b3a24'); R(x + 51, 104, 2, 56, '#6b3a24'); R(x + 5, 112, 46, 32, '#3a1a38'); R(x + 5, 112, 46, 4, '#ffb454'); R(x + 7, 117, 42, 1, '#a0526a');
    for (let i = 0; i < 9; i++) { R(x - 1 + i * 6 + (i ? 0 : 0), 98, 6, 8, i % 2 ? b : a); R(x + i * 6, 106, 4, 2, i % 2 ? b : a); } R(x + 1, 95, 52, 3, mix(a, '#1b1038', 0.3)); R(x + 1, 142, 54, 18, '#a85a34'); R(x - 1, 140, 58, 3, '#d98a4c'); for (let i = 0; i < 4; i++) R(x + 5 + i * 12, 146, 9, 11, '#8a4428');
    if (k === 0) { for (let i = 0; i < 3; i++) { R(x + 8 + i * 14, 132 - 0, 11, 8, '#dca868'); R(x + 8 + i * 14, 135, 11, 1, '#a87038'); R(x + 9 + i * 14, 130, 9, 2, '#fff6e8'); } for (let i = 0; i < 4; i++) { const q = mod(f / 20 + i / 4); R(x + 20 + i * 5 + (Math.floor(q * 6) % 2), 128 - q * 22, 2, 2, q > 0.6 ? '#7c5a90' : '#d8c8e0'); } } else if (k === 1) { for (let i = 0; i < 6; i++) { R(x + 8 + i * 7, 124, 1, 16, '#dca868'); for (let j = 0; j < 3; j++) R(x + 7 + i * 7, 125 + j * 4, 3, 3, '#e8303a'); } } else if (k === 2) { R(x + 12, 128, 30, 3, '#4a4458'); R(x + 14, 131, 26, 9, '#35304a'); R(x + 16, 126, 22, 2, '#f0c060'); for (let i = 0; i < 4; i++) R(x + 15 + i * 6, 136 + ((Math.floor(f / 5) + i) % 2), 3, 4, '#ff7a2c'); } else { for (let i = 0; i < 4; i++) { R(x + 8 + i * 11, 129, 8, 11, ['#5fc8c0', '#f0709a', '#ffd35c', '#8ad060'][i]); R(x + 11 + i * 11, 122, 1, 8, '#fff0d8'); R(x + 9 + i * 11, 131, 1, 6, '#ffffff'); } }
    for (let i = 0; i < 2; i++) { const lx = x + 12 + i * 26, ly = 82 + ((bob + i) % 2), on = Math.floor(f / 8 + n * 2 + i) % 5; c.globalAlpha = 0.16; R(lx - 5, ly - 3, 20, 18, '#ff8a3c'); c.globalAlpha = 0.14; R(lx - 2, ly - 6, 14, 24, '#ff8a3c'); c.globalAlpha = 1; R(lx + 4, ly - 6, 1, 6, '#ffd35c'); R(lx + 2, ly, 6, 1, '#ffd35c'); R(lx + 1, ly + 1, 8, 1, '#b81c24'); R(lx, ly + 2, 10, 6, '#e8303a'); R(lx + 1, ly + 8, 8, 1, '#b81c24'); R(lx + 3, ly + 2, 4, 6, on ? '#ffb454' : '#ff8a3c'); R(lx + 2, ly + 9, 6, 1, '#ffd35c'); R(lx + 4, ly + 10, 1, 4, '#e8303a'); R(lx + 6, ly + 10, 1, 3, '#e8303a'); }
  } for (let i = 0; i < 320; i += 2) R(i, 76 + (mod(i + off, 64) > 32 ? 1 : 0), 2, 1, '#1b1038');
};
export const X0533PixelMarket: React.FC = () => <Cv d={draw} />;
