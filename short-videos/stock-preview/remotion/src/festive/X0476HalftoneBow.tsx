import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const E = (x: number, y: number, a: number, b: number, r: number) => { const c = Math.cos(r), s = Math.sin(r), u = (x * c + y * s) / a, v = (-x * s + y * c) / b; return 1 - Math.sqrt(u * u + v * v); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#fff3dc'; c.fillRect(0, 0, W, H); const S = 19, a = 0.42, ca = Math.cos(a), sa = Math.sin(a), X = 960, Y = 400;
  for (let j = -50; j < 50; j++) for (let i = -60; i < 60; i++) { const u = i * S + (j % 2 ? S / 2 : 0), v = j * S, x = X + u * ca - v * sa, y = 540 + u * sa + v * ca; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const dx = x - X, dy = y - Y, ad = Math.abs(dx), br = 1 + 0.035 * wave(t, 2), lx = dx / br, ly = dy / br, al = Math.abs(lx); const lobe = E(al - 330, ly + 40, 330, 190, -0.24), hole = E(al - 360, ly + 40, 190, 76, -0.24), knot = Math.min(1 - Math.abs(lx) / 92, 1 - Math.abs(ly) / 112) * 1.4, sw = wave(t, 1, 0.1) * 26, tx = al - 60 - Math.max(0, ly) * 0.55 - Math.sin(ly / 130 + t * TAU) * 16 - sw * (ly / 500), tail = ly > 60 && ly < 560 - Math.abs(tx) * (tx > 0 ? 0.6 : 0.2) ? 1 - Math.abs(tx) / (68 + ly * 0.1) : -1; let k = 0, col = '#d6202f'; const sh = 0.5 + 0.5 * Math.sin(al / 74 - ly / 90 - t * TAU * 2);
    if (knot > 0) { k = 0.62 + 0.42 * clamp(0.5 - lx / 190 + ly / 300); } else if (lobe > 0) { if (hole > 0) { k = 1.05; col = '#8a0f22'; } else k = 0.46 + 0.44 * sh * clamp(1 - lobe) + 0.24 * clamp((ly + 60) / 170); } else if (tail > 0) k = 0.5 + 0.46 * (0.5 + 0.5 * Math.sin(ly / 70 - t * TAU * 2)); if (k > 0) { dot(c, x, y, S * 0.56 * k, col); } else { const d = Math.hypot(dx, y - 540) / 1100, q = clamp(d * 1.25 - 0.28 + 0.1 * wave(t, 2, -d * 2)); if (q > 0.04) dot(c, x, y, S * 0.5 * q, '#ffb84a'); } }
  c.lineWidth = 3;
};
export const X0476HalftoneBow: React.FC = () => <Cv d={draw} />;
