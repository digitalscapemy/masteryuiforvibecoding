import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** kampung Bali gelap pada hari sunyi: bintang berputar, pokok bergoyang. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const ST = rnd(91, 900, 5).map((s) => ({r: 30 + Math.sqrt(s[0]) * 1350, a: s[1] * TAU, z: 1.3 + s[2] ** 3 * 3.6, c: s[3], p: s[4]}));
const MW = rnd(92, 1100, 4).map((s) => { const u = s[0] * 2 - 1, v = (s[1] + s[2] + s[3]) / 3 - 0.5; return [u * 1300, v * 560 * (1 - Math.abs(u) * 0.3), s[2], s[3]]; });

export const N0887SilentVillageStars: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#050b1c'}}>
      <Cv d={(c) => {
bg(c, ['#06102c', '#12265a', '#2f4787', '#5a6aa0']); const cx = 1180, cy = 330;
c.save(); c.translate(cx, cy); c.rotate(-0.55 + t * TAU); for (const s of ST) { const x = Math.cos(s.a) * s.r, y = Math.sin(s.a) * s.r; c.fillStyle = s.c > 0.9 ? '#ffd9a8' : s.c > 0.8 ? '#a9c9ff' : '#ffffff'; c.globalAlpha = 0.45 + 0.5 * (0.5 + 0.5 * Math.sin(TAU * (t * 3 + s.p))); c.beginPath(); c.arc(x, y, s.z, 0, TAU); c.fill(); } c.restore(); c.globalAlpha = 1;
c.save(); c.translate(960, 380); c.rotate(-0.42 + 0.03 * Math.sin(TAU * t)); for (const [r, a] of [[430, 0.3], [300, 0.3], [180, 0.26]]) { c.save(); c.scale(3.1, 0.62); rg(c, 0, 0, r, [[0, `rgba(150,170,230,${a})`], [0.6, `rgba(120,110,190,${a * 0.5})`], [1, 'rgba(90,90,170,0)']]); c.restore(); } for (const m of MW) { c.fillStyle = m[2] > 0.5 ? 'rgba(240,244,255,.95)' : 'rgba(200,210,250,.7)'; c.fillRect(m[0], m[1], 1.8 + m[3] * 2.4, 1.8 + m[3] * 2.4); } c.restore();
const ly = (k: string, pts: number[][]) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, H); pts.forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(W, H); c.fill(); };
ly('#101d3c', [[0, 700], [200, 640], [420, 560], [520, 520], [610, 560], [800, 650], [1100, 690], [1400, 660], [1700, 700], [1920, 670]]); ly('#0b1630', rep(49, (i) => [i * 40, 760 + 22 * Math.sin(i * 0.5) + 10 * Math.sin(i * 1.7)]));
const pura = (x: number, y: number, s: number, n: number) => { c.fillStyle = '#060d20'; for (let i = 0; i < n; i++) { const w = (150 - i * (112 / n)) * s, yy = y - 110 * s - i * 46 * s; c.beginPath(); c.moveTo(x - w, yy); c.quadraticCurveTo(x - w * 0.5, yy - 14 * s, x - w * 0.34, yy - 44 * s); c.lineTo(x + w * 0.34, yy - 44 * s); c.quadraticCurveTo(x + w * 0.5, yy - 14 * s, x + w, yy); c.fill(); c.fillRect(x - w * 0.34, yy - 6 * s, w * 0.68, 12 * s); } c.fillRect(x - 70 * s, y - 116 * s, 140 * s, 116 * s); c.fillRect(x - 110 * s, y - 24 * s, 220 * s, 30 * s); c.fillRect(x - 3 * s, y - 110 * s - n * 46 * s - 40 * s, 6 * s, 50 * s); };
pura(360, 830, 1.05, 7); pura(620, 830, 0.72, 5); pura(150, 830, 0.66, 3); ly('#070f24', [[0, 830], [700, 822], [1200, 850], [1920, 836]]);
c.fillStyle = '#060d20'; for (const [x, y, s] of [[1060, 850, 1], [1300, 860, 0.8], [1520, 850, 1.1]]) { c.fillRect(x - 70 * s, y - 60 * s, 140 * s, 70 * s); c.beginPath(); c.moveTo(x - 104 * s, y - 54 * s); c.lineTo(x - 40 * s, y - 130 * s); c.lineTo(x + 40 * s, y - 130 * s); c.lineTo(x + 104 * s, y - 54 * s); c.fill(); }
for (let j = 0; j < 5; j++) { const y = 880 + j * j * 9 + j * 18; c.fillStyle = mix('#1b2f57', '#0a1730', j / 5); c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + 16 * Math.sin(x / (220 + j * 50) + j * 1.7)); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.strokeStyle = 'rgba(150,180,235,.28)'; c.lineWidth = 3; c.stroke(); c.save(); c.clip(); for (let i = 0; i < 26; i++) { const s = ST[i + j * 26]; c.fillStyle = `rgba(220,232,255,${0.4 * (0.5 + 0.5 * Math.sin(TAU * (t * 3 + s.p)))})`; c.fillRect(md(s.a * 300) % W, y + 14 + s.p * 60, 10 + s.c * 16, 2); } c.restore(); }
for (const [x, y, s, p] of [[1740, 900, 1.25, 0], [1860, 930, 0.95, 0.3], [60, 960, 1.05, 0.6]]) { c.save(); c.translate(x, y); c.scale(s, s); const b = 10 * Math.sin(TAU * (t + p)); c.strokeStyle = '#040a18'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 60); c.quadraticCurveTo(-26, -160, 14 + b, -360); c.stroke(); for (let i = 0; i < 9; i++) { const a = -Math.PI * (i / 8) * 1.24 + 0.38 + 0.05 * Math.sin(TAU * (t + p + i * 0.1)); c.save(); c.translate(14 + b, -360); c.rotate(a); c.fillStyle = '#040a18'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(80, -50, 190, 30); for (let q = 7; q > 0; q--) { c.lineTo(q * 24 + 4, 14 + Math.sin(q) * 4 + 26); c.lineTo(q * 24 - 8, 2); } c.fill(); c.restore(); } c.restore(); }
      }} />
    </AbsoluteFill>
  );
};
