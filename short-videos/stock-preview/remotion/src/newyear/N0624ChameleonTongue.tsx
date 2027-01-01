import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const r = mulberry32(624);
const S = 20, body = (x: number, y: number) => { const e = (a: number, b: number, c: number, d: number, q = 0) => { const X = (x - a) * Math.cos(q) + (y - b) * Math.sin(q), Y = -(x - a) * Math.sin(q) + (y - b) * Math.cos(q); return (X / c) ** 2 + (Y / d) ** 2 < 1; }; if (e(680, 500, 300, 165, -0.1) || e(1000, 430, 150, 118, 0.12) || e(930, 318, 88, 104, 0.6) || (y > 300 && y < 345 && x > 480 && x < 900 && Math.abs(y - 330 - Math.abs((x % 60) - 30) * 0.5) < 12)) return 1; const dx = x - 236, dy = y - 590, a = Math.atan2(dy, dx), q = Math.hypot(dx, dy); for (let k = 0; k < 3; k++) { const R = 222 - ((a + Math.PI) / TAU + k) * 78; if (Math.abs(q - R) < 15 + R * 0.06 && R > 14) return 1; } if (e(520, 690, 36, 110, 0.25) || e(870, 680, 36, 118, -0.25) || e(560, 778, 62, 22) || e(830, 776, 62, 22)) return 2; return 0; };
const T = Array.from({length: 55}, (_, j) => Array.from({length: 97}, (_, i) => { const x = i * S + 8 + (r() - 0.5) * 5, y = j * S - 6 + (r() - 0.5) * 5; return {x, y, k: r(), b: body(x, y), br: Math.abs(y - (790 + Math.sin(x / 260) * 20)) < 46, a: (r() - 0.5) * 14}; })).flat();
const CF = Array.from({length: 46}, () => [r() * W, r(), r(), Math.floor(r() * 5)]);
const CC = ['#ff5d6c', '#ffd24a', '#4fd6c8', '#a98bff', '#ff9a3d'];
/** Bunglon mozek menukar warna dan menangkap confetti dengan lidahnya. */
export const N0624ChameleonTongue: React.FC = () => {
  const t = useT();
  const shot = Math.max(...[0.2, 0.7].map((c) => pulse(t, c, 0.035))), tx = 1160 + shot * 480, ty = 450 - shot * 130;
  const draw = (c: CanvasRenderingContext2D) => {
    c.fillStyle = '#16222c'; c.fillRect(0, 0, W, H);
    T.forEach((o) => { c.save(); c.translate(o.x, o.y); c.rotate((o.a * Math.PI) / 180); const f = o.b ? `hsl(${md(140 + 360 * (t - o.x / 1500 + o.y / 2600), 360)} ${62 + o.k * 20}% ${46 + o.k * 18 + (o.b > 1 ? -12 : 0)}%)` : o.br ? `hsl(26 ${34 + o.k * 16}% ${26 + o.k * 14}%)` : `hsl(${196 + o.k * 22} ${30 + o.k * 14}% ${17 + o.k * 9 + (1 - o.y / H) * 9 + 3 * wave(t, 2, o.k + o.x / 1900)}%)`; c.fillStyle = f; c.fillRect(-9, -9, 18, 18); c.fillStyle = `rgba(255,255,255,${o.b ? 0.22 : 0.07})`; c.fillRect(-9, -9, 18, 4); c.restore(); });
    CF.forEach(([x, p, k, q]) => { const u = md(p + t * (k > 0.5 ? 2 : 1)), y = u * (H + 120) - 60, X = x + wave(u, 2, k) * 40; c.save(); c.translate(X, y); c.rotate(u * TAU * 2 + k * 6); c.fillStyle = CC[q]; c.fillRect(-13, -13 * Math.abs(Math.cos(u * 14 + k * 5)) - 2, 26, 26 * Math.abs(Math.cos(u * 14 + k * 5)) + 4); c.restore(); });
    c.strokeStyle = '#ff6f8c'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(1140, 462); c.quadraticCurveTo((1140 + tx) / 2, 470, tx, ty); c.stroke(); c.fillStyle = '#ff9ab0'; c.beginPath(); c.arc(tx, ty, 14 + shot * 20, 0, TAU); c.fill(); if (shot > 0.12) { c.fillStyle = '#ffd24a'; c.fillRect(tx - 6, ty - 26, 30, 30); }
    c.fillStyle = '#16222c'; c.beginPath(); c.arc(1030, 385, 74, 0, TAU); c.fill(); for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; c.fillStyle = `hsl(${md(200 + 360 * t + i * 8, 360)} 70% 66%)`; c.beginPath(); c.moveTo(1030 + Math.cos(a) * 30, 385 + Math.sin(a) * 30); c.arc(1030, 385, 66, a + 0.05, a + TAU / 14 - 0.05); c.fill(); } const ex = 1030 + 14 + shot * 10, ey = 385 + wave(t, 2) * 10; c.fillStyle = '#fff'; c.beginPath(); c.arc(1030, 385, 30, 0, TAU); c.fill(); c.fillStyle = '#0d151c'; c.beginPath(); c.arc(ex, ey, 15, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + 4, ey - 5, 5, 0, TAU); c.fill();
  };
  return (
    <AbsoluteFill style={{background: '#20303c'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
