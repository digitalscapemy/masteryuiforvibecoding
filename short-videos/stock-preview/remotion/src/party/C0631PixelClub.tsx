import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Kelab pixel: robot kotak menari ikut rentak, petak lantai menyala. */
type C = CanvasRenderingContext2D;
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

const PW = 320, PH = 180, PAL = ['#ff3f9a', '#2fe0ff', '#ffd23a', '#7dff6a', '#b56bff'];
let low: readonly [HTMLCanvasElement, C] | null = null;
const draw = (c: C, t: number) => {
  low = low ?? mk(PW, PH); const g = low[1], R = (x: number, y: number, w: number, h: number, f: string) => { g.fillStyle = f; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const f = Math.floor(t * 80), b = Math.floor(f / 4), q = f % 4; R(0, 0, PW, PH, '#140a2a'); for (let y = 0; y < 7; y++) for (let x = 0; x < 20; x++) R(x * 16 + (y % 2) * 8, y * 9 + 62, 15, 8, (x + y) % 3 ? '#1d1039' : '#22134a');
  for (let i = 0; i < 20; i++) { const h = 3 + Math.round(5 * Math.abs(Math.sin(TAU * (f / 80) * (3 + (i % 4)) + i * 1.7))); for (let j = 0; j < h; j++) R(8 + i * 15.4, 118 - j * 5, 11, 4, j > 6 ? '#ff3f9a' : j > 4 ? '#ffd23a' : '#3a5fd8'); }
  for (let i = 0; i < 6; i++) { const a = 0.7 * Math.sin(TAU * f / 80 + i * 1.05), x0 = 30 + i * 52; for (let d = 0; d < 118; d += 1) { R(x0 + Math.sin(a) * d, 6 + Math.cos(a) * d, 1, 1, PAL[(i + b) % 5]); } R(x0 - 5, 0, 10, 6, '#3b2a66'); R(x0 - 2, 5, 4, 3, PAL[(i + b) % 5]); }
  for (let r = 0; r < 5; r++) { const y = 122 + r * r * 1.6 + r * 7, h = 8 + r * 3, n = 12, w = 20 + r * 6; for (let i = -2; i < n + 2; i++) { const x = PW / 2 + (i - n / 2) * w; R(x, y, w - 1, h, (i + r + b) % 4 === 0 ? PAL[(((i * 2 + r + b) % 5) + 5) % 5] : (i + r) % 2 ? '#2b1a55' : '#35216a'); } }
  const body = ['#ff6fae', '#4fd0e8', '#ffb53a', '#8ae06a', '#b98aff']; [[44, 158, 0], [102, 150, 1], [160, 162, 2], [218, 150, 3], [276, 158, 4]].forEach(([x, y, k]) => { const s = (b + k) % 2 ? 1 : -1, h = [0, 3, 4, 2][q], Y = y - h, m = body[k], d = '#2a1a4a', w = '#f4f0ff'; R(x - 13, y + 1, 26, 3, '#120824'); const lean = s * 2; R(x - 9 + (s > 0 ? -2 : 0), y - 14, 5, 14, d); R(x + 4 + (s < 0 ? 2 : 0), y - 14, 5, 14, d); R(x - 11 + (s > 0 ? -2 : 0), y - 2, 8, 4, m); R(x + 3 + (s < 0 ? 2 : 0), y - 2, 8, 4, m);
    R(x - 11 + lean / 2, Y - 34, 22, 22, d); R(x - 10 + lean / 2, Y - 33, 20, 20, m); R(x - 6 + lean / 2, Y - 29, 12, 8, d); for (let i = 0; i < 3; i++) R(x - 5 + i * 4 + lean / 2, Y - 23 - ((b + i + k) % 3) * 2, 2, 2 + ((b + i + k) % 3) * 2, PAL[i + 1]); R(x - 10 + lean / 2, Y - 33, 20, 2, w);
    R(x - 3 + lean, Y - 38, 6, 4, d); R(x - 13 + lean, Y - 58, 26, 20, d); R(x - 12 + lean, Y - 57, 24, 18, m); R(x - 12 + lean, Y - 57, 24, 2, w); R(x - 9 + lean, Y - 52, 18, 9, d); const bl2 = b % 8 === 7; [-6, 3].forEach((e) => R(x + e + lean, Y - (bl2 ? 48 : 50), 3, bl2 ? 1 : 4, '#9fffe8')); R(x - 1 + lean, Y - 64, 2, 6, d); R(x - 3 + lean, Y - 67, 6, 4, (b + k) % 2 ? '#ffd23a' : '#ff3f9a');
    const up = (a: number, u: boolean) => { const X = x + a * 13 + lean / 2; if (u) { R(X - 2 + a * 2, Y - 50, 5, 20, d); R(X - 3 + a * 2, Y - 56, 7, 7, m); } else { R(X - 2 + a, Y - 32, 5, 15, d); R(X - 3 + a * 2, Y - 19, 7, 7, m); } }; up(1, s > 0); up(-1, s < 0); });
  for (let i = 0; i < 26; i++) { const y = (i * 37 + f * (1 + (i % 2))) % 160, x = (i * 71) % PW + Math.round(3 * Math.sin(TAU * f / 80 * 2 + i)); if (y < 110) R(x, y, 2, i % 3 ? 2 : 1, PAL[i % 5]); }
  c.imageSmoothingEnabled = false; c.drawImage(low[0], 0, 0, W, H); c.imageSmoothingEnabled = true;
};
export const C0631PixelClub: React.FC = stage(null, draw);
