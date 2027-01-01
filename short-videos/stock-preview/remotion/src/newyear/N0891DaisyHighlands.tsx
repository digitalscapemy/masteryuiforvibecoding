import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** bunga kuning Ethiopia di tanah tinggi: bunga beralun, bayang awan. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const BL = (() => { const o = rnd(101, 620, 7).map((s) => ({x: s[0] * 2000 - 40, y: 690 + s[1] ** 1.3 * 420, k: s[2], p: s[3], r: s[4], h: s[5], q: s[6]})); return o.sort((a, b) => a.y - b.y); })();
const DB = rnd(102, 900, 6);

export const N0891DaisyHighlands: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#7fb4de'}}>
      <Cv d={(c) => {
c.lineCap = 'round'; const dab = (x: number, y: number, l: number, w: number, a: number, k: string) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); };
bg(c, ['#4f95d4', '#9fcdea', '#dfeee2']); for (const s of DB.slice(0, 420)) { const y = s[1] * 480; dab(md(s[0] + t) * 2200 - 140, y, 26 + s[2] * 40, 15 + s[3] * 15, -0.1 + s[4] * 0.2, mix(mix('#4f95d4', '#cfe6ec', y / 480), '#ffffff', s[5] * 0.3)); }
for (let i = 0; i < 5; i++) { const cx = md(i * 0.21 + t) * 2500 - 280, cy = 120 + (i * 97) % 200; for (let q = 0; q < 22; q++) { const s = DB[i * 22 + q]; dab(cx + (s[0] - 0.5) * 330, cy + (s[1] - 0.5) * 100 * (1 - Math.abs(s[0] - 0.5)), 22 + s[2] * 24, 30, 0.1 - s[3] * 0.3, s[1] > 0.6 ? '#d3dff0' : '#ffffff'); } }
const sh = (x: number, y: number) => { let v = 0; for (let i = 0; i < 2; i++) { const cx = md(i * 0.5 + t) * 3000 - 500; v += Math.exp(-(((x - cx) / 330) ** 2) - ((y - 620) / 260) ** 2); } return v; };
const mt = (base: number[][], k: string[], n: number, sd: number) => { const yy = (x: number) => { for (let i = 1; i < base.length; i++) if (x <= base[i][0]) { const u = (x - base[i - 1][0]) / (base[i][0] - base[i - 1][0]); return base[i - 1][1] + (base[i][1] - base[i - 1][1]) * u; } return base[base.length - 1][1]; }; c.fillStyle = k[0]; c.beginPath(); c.moveTo(0, 1080); base.forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(W, 1080); c.fill(); for (let i = 0; i < n; i++) { const s = DB[(i + sd) % 900], x = s[0] * W, y0 = yy(x), y = y0 + 12 + s[1] * (800 - y0); dab(x, y, 20 + s[2] * 24, 13 + s[3] * 9, s[4] * 0.5 - 0.1, lit(k[Math.floor(s[5] * k.length)], -0.3 * cl(sh(x, y)))); } };
mt([[0, 470], [180, 350], [330, 330], [470, 430], [700, 400], [860, 290], [1060, 300], [1180, 420], [1420, 370], [1600, 280], [1800, 330], [1920, 400]], ['#6f8fb0', '#7f9dba', '#8fa9bd', '#64829f'], 420, 0);
mt([[0, 590], [300, 520], [600, 590], [900, 500], [1250, 580], [1600, 500], [1920, 560]], ['#5f8f5a', '#7aa55a', '#8fb35f', '#4f7f54', '#a9bf63'], 520, 200);
for (let j = 0; j < 6; j++) for (let x = 940; x < 1500; x += 34) { const y = 560 + j * 24 + Math.sin(x / 90) * 9; dab(x, y, 17, 9, 0.1 * Math.cos(x / 90), lit(j % 2 ? '#c9cf6a' : '#3f7048', -0.3 * cl(sh(x, y)))); }
mt([[0, 710], [500, 680], [1100, 720], [1920, 690]], ['#4f8a3c', '#3f7a34', '#6fa046', '#2f6a30'], 560, 420);
for (const b of BL) { const s = 0.35 + ((b.y - 690) / 420) * 1.25, sw = Math.sin(TAU * (t * 2 - b.x / 900 + b.p * 0.15)) * 17 * s, h = (54 + b.h * 60) * s, X = b.x + sw, Y = b.y - h; c.strokeStyle = b.q > 0.5 ? '#2f6a2c' : '#4a8a38'; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(b.x, b.y + 24); c.quadraticCurveTo(b.x, b.y - h * 0.5, X, Y); c.stroke(); const n = 9; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + b.r * 6, d = 21 * s; dab(X + Math.cos(a) * d, Y + Math.sin(a) * d * 0.72, 12 * s, 10.5 * s, Math.atan2(Math.sin(a) * 0.72, Math.cos(a)), ['#ffd21f', '#ffbf00', '#ffe25a', '#f7ac00'][Math.floor(md(b.k * 9 + i * 0.37) * 4)]); } c.fillStyle = '#b9660a'; c.beginPath(); c.ellipse(X, Y, 11 * s, 8.5 * s, 0, 0, TAU); c.fill(); dab(X - 3 * s, Y - 3 * s, 3 * s, 4 * s, 0, '#f2a62a'); }
      }} />
    </AbsoluteFill>
  );
};
