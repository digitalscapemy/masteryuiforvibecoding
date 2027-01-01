import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Bunga api pixel meletup berlangkah di atas bandar kecil. */
type C = CanvasRenderingContext2D;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const PW = 240, PH = 135; let low: readonly [HTMLCanvasElement, C] | null = null;
const draw = (c: C, t: number) => {
  low = low ?? mk(PW, PH); const g = low[1], R = (x: number, y: number, w: number, h: number, f: string) => { g.fillStyle = f; g.fillRect(Math.round(x), Math.round(y), w, h); }; const f = Math.floor(t * 120);
  ['#120a2c', '#180d3a', '#20114a', '#2c175c', '#3c1f6c', '#54287a'].forEach((q, i) => { R(0, i * 18, PW, 18, q); for (let x = 0; x < PW; x += 2) R(x + (i % 2), i * 18, 1, 1, i ? ['#120a2c', '#180d3a', '#20114a', '#2c175c', '#3c1f6c'][i - 1] : q); }); for (let i = 0; i < 50; i++) { const k = (f + i * 7) % 60; R((i * 83) % PW, (i * 37) % 78, 1, 1, k < 8 ? '#ffffff' : '#8a7ac0'); }
  const moonX = 206; for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) if (x * x + y * y < 66 && (x - 4) ** 2 + (y + 3) ** 2 > 50) R(moonX + x, 20 + y, 1, 1, '#ffe9a8');
  const F: [number, number, number, number, string[]][] = [[52, 40, 26, 0, ['#ff4f8a', '#ffb0c8']], [122, 30, 30, 24, ['#4fe8ff', '#d0faff']], [180, 46, 24, 46, ['#ffd23f', '#fff3b0']], [88, 56, 19, 66, ['#7dff6a', '#d8ffc8']], [150, 60, 18, 88, ['#c07aff', '#ead0ff']], [28, 62, 17, 100, ['#ff8a3f', '#ffd0a0']]];
  F.forEach(([x, y, r, o, q], k) => { const a = (f - o + 240) % 60; if (a < 12) { const Y = Math.round(lp(104, y, a / 12)); R(x, Y, 1, 2, '#ffffff'); R(x, Y + 2, 1, 3, q[0]); if (a % 2) R(x + 1, Y + 5, 1, 1, q[1]); return; } const u = (a - 12) / 40; if (u > 1) return; const e = 1 - (1 - u) ** 3; if (u < 0.08) { R(x - 2, y - 2, 5, 5, '#ffffff'); R(x - 4, y, 9, 1, '#ffffff'); R(x, y - 4, 1, 9, '#ffffff'); } for (let L = 0; L < 3; L++) { const n = 8 + L * 4; for (let i = 0; i < n; i++) { const A = (i / n) * TAU + L * 0.3 + k, d = r * e * (0.35 + L * 0.33); const X = x + Math.cos(A) * d, Y = y + Math.sin(A) * d + 9 * u * u; if (u > 0.6 && (i + a) % 3 === 0) continue; if (u > 0.82 && (i + a) % 2) continue; const s = u < 0.35 ? 2 : 1; R(X, Y, s, s, L === 2 ? q[0] : q[1]); if (u < 0.5) R(x + Math.cos(A) * d * 0.84, y + Math.sin(A) * d * 0.84 + 7 * u * u, 1, 1, q[0]); } } });
  R(0, 100, PW, 24, '#2a1550'); for (let i = 0; i < 24; i++) { const h = 12 + ((i * 13) % 14); R(i * 11 - 4, 104 - h, 10, h, '#2a1550'); } const HS = [['#e8596a', '#8a2f5a'], ['#4fa8c8', '#2a5a8a'], ['#f0a84a', '#a85a3a'], ['#6ac07a', '#2f6a5a'], ['#b07ae0', '#5a3a9a']]; for (let i = 0; i < 9; i++) { const x = 4 + i * 27, w = 20, h = 15 + (i * 7) % 9, q = HS[i % 5], y = 122; R(x, y - h, w, h, q[0]); R(x + w - 4, y - h, 4, h, q[1]); for (let j = 0; j < 8; j++) R(x - 2 + j, y - h - 1 - j, w + 4 - j * 2, 1, q[1]); R(x + 13, y - h - 9, 3, 6, '#3a1f4a'); const on = (Math.floor(f / 15) + i) % 3; R(x + 3, y - h + 4, 4, 4, on ? '#ffe27a' : '#3a1f4a'); R(x + 10, y - h + 4, 4, 4, on === 1 ? '#3a1f4a' : '#ffe27a'); R(x + 7, y - 7, 5, 7, '#3a1f4a'); R(x + 10, y - 4, 1, 1, '#ffe27a'); const s = (f + i * 9) % 24; if (i % 2) R(x + 14 + (s > 12 ? 1 : 0), y - h - 11 - s / 4, 2, 2, '#8a7ac0'); } R(0, 122, PW, 13, '#1a3a3a'); for (let i = 0; i < 60; i++) R(i * 4 + (i % 2), 121 + (i % 3 ? 0 : -1), 2, 2, '#2f6a4a'); for (let i = 0; i < 30; i++) R(i * 8, 129, 5, 1, '#3a7a5a');
  c.imageSmoothingEnabled = false; c.drawImage(low[0], 0, 0, W, H); c.imageSmoothingEnabled = true;
};
export const C0659PixelBursts: React.FC = stage(null, draw);
