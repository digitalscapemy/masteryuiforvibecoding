import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** 2028 tajuk permainan piksel: berkelip, bintang piksel menatal. */
const BIT: Record<string, string[]> = {2: ['01110', '11011', '00011', '00110', '01100', '11000', '11111'], 0: ['01110', '11011', '11011', '11011', '11011', '11011', '01110'], 8: ['01110', '11011', '11011', '01110', '11011', '11011', '01110']};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const P = 12, ST = rnd(8, 90, 5);
const hill = (x: number, s: number, h: number) => Math.round(h + Math.sin((x / s) * TAU) * h * 0.4 + Math.sin((x / s) * TAU * 3 + 1) * h * 0.25);

export const N0905PixelTitleYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0c0524'}}>
      <Cv d={(c) => {
const px = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P); };
['#0c0524', '#140a36', '#1f0f4d', '#331466', '#571c7c', '#8a2a86'].forEach((k, i) => px(0, i * 12, 160, 12, k));
for (const s of ST) { const k = s[2] > 0.6 ? 2 : 1, x = md(s[0] * 160 - t * 160 * k, 160), on = md(t * 5 + s[3]) > 0.25; if (on) { px(x, s[1] * 58, 1, 1, s[4] > 0.7 ? '#7df9ff' : '#ffffff'); if (s[4] > 0.9) { px(x - 1, s[1] * 58, 3, 1, '#fff6a8'); px(x, s[1] * 58 - 1, 1, 3, '#fff6a8'); } } }
for (const [s, h, k, sp] of [[80, 11, '#3b1465', 1], [40, 7, '#220a45', 2]] as const) for (let x = 0; x < 160; x++) { const e = hill(x + Math.floor(t * 160 * sp), s, h); px(x, 78 - e, 1, e + 12, k); }
for (let x = 0; x < 160; x++) { const g = md(x + Math.floor(t * 320), 8) < 4; px(x, 80, 1, 2, g ? '#37f0c8' : '#1ea893'); px(x, 82, 1, 8, md(x + Math.floor(t * 320), 16) < 8 ? '#133a5c' : '#0f2c4b'); }
const G = ['#fff7ad', '#ffe14d', '#ffb52e', '#ff7f3f', '#ff4f6d', '#e0348f', '#b02bb5'], U = 5;
['2', '0', '2', '8'].forEach((d, j) => BIT[d].forEach((r, y) => [...r].forEach((b, x) => { if (b === '0') return; const X = 15 + j * 34 + x * U, by = 20 + y * U + Math.round(1.5 * Math.sin(TAU * (t * 2 - j * 0.15))); px(X + 1, by + 2, U, U, '#1a0638'); px(X, by, U, U, md(x * 0.08 + y * 0.05 + j * 0.3 - t * 2, 2) < 0.16 ? '#ffffff' : G[y]); px(X, by + U - 1, U, 1, lit(G[y], -0.25)); })));
if (md(t * 6) < 0.6) for (let i = 0; i < 5; i++) px(67 + i * 6, 68, 4, 1, '#ffffff');
      }} />
    </AbsoluteFill>
  );
};
