import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** kertas koyak jatuh dari tingkap pejabat Argentina: helaian melayang antara bangunan. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const PP = rnd(121, 420, 9).map((s) => ({x: s[0] * 2100 - 90, z: 0.35 + s[1] ** 2 * 1.5, p: s[2], k: 1 + Math.floor(s[3] * 2), a: s[4] * TAU, c: s[5], w: s[6], q: s[7], r: s[8]})).sort((a, b) => a.z - b.z);

export const N0898PaperStormOffice: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#cfe0ee'}}>
      <Cv d={(c) => {
bg(c, ['#7fb4e0', '#cfe4f0', '#f3ecdc']);
const bd = (pts: number[][], k: string) => { c.fillStyle = k; c.beginPath(); pts.forEach((p) => c.lineTo(p[0], p[1])); c.fill(); };
/* Jalan dilihat dari bawah: dua barisan bangunan menuju titik lenyap (960, 620). */
const V = [960, 620], lerp = (p: number[], k: number) => [p[0] + (V[0] - p[0]) * k, p[1] + (V[1] - p[1]) * k];
for (const s of [-1, 1]) { const X = s < 0 ? -40 : 1960, K = s < 0 ? ['#d9c9ad', '#cbb795', '#e3d6bf', '#c2ae8d'] : ['#b9a88c', '#a8967a', '#c6b79c', '#9f8d72']; [[0, 0.36, -420], [0.36, 0.58, -560], [0.58, 0.74, -360], [0.74, 0.85, -700]].map(([a, b, top], i) => { const A = [X, top], B = [X, 1200], q = [lerp(A, a), lerp(A, b), lerp(B, b), lerp(B, a)]; bd(q, K[i]);
    for (let r = 0; r < 9; r++) for (let n = 0; n < 4; n++) { const u0 = a + ((b - a) * (n + 0.24)) / 4, u1 = a + ((b - a) * (n + 0.76)) / 4, y0 = top + ((1200 - top) * (r + 0.2)) / 9, y1 = top + ((1200 - top) * (r + 0.78)) / 9, w = [lerp([X, y0], u0), lerp([X, y0], u1), lerp([X, y1], u1), lerp([X, y1], u0)]; bd(w, (r + n + i) % 4 ? '#4a5a70' : '#8fa9c0'); c.strokeStyle = '#f6efe0'; c.lineWidth = Math.max(1, 6 * (1 - u0)); c.beginPath(); w.forEach((p, m) => (m ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.stroke(); const l0 = lerp([X, y1 + 8], u0 - 0.004), l1 = lerp([X, y1 + 8], u1 + 0.004); c.lineWidth = Math.max(1, 13 * (1 - u0)); c.beginPath(); c.moveTo(l0[0], l0[1]); c.lineTo(l1[0], l1[1]); c.stroke(); }
    for (let r = 0; r <= 9; r += 3) { const y = top + ((1200 - top) * r) / 9, p = lerp([X, y], a), m = lerp([X, y], b); c.strokeStyle = '#f2e8d4'; c.lineWidth = Math.max(2, 20 * (1 - a)); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(m[0], m[1]); c.stroke(); } return 0; }); }
bd([[880, 560], [1040, 560], [1040, 690], [880, 690]], '#d9cdb4'); bd([[920, 690], [1000, 690], [1000, 500], [960, 440], [920, 500]], '#cbbd9f'); bd([[-40, 1200], [lerp([-40, 1200], 0.85)[0], lerp([-40, 1200], 0.85)[1]], [lerp([1960, 1200], 0.85)[0], lerp([1960, 1200], 0.85)[1]], [1960, 1200]], '#8b8d92'); bd([[300, 1200], [948, 707], [972, 707], [1620, 1200]], '#6f7278'); c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 90; i++) { const s = PP[i], u = s.p, y = 720 + u * 360; c.fillRect(960 + (s.q - 0.5) * (y - 690) * 3.4, y, 5 + u * 17, 2 + u * 5); }
for (const e of PP) {
  const k = md(e.p + t * e.k), y = -120 + k * 1340, sw = Math.sin(TAU * (t * 2 + e.q)) * 60 * e.z, f = Math.cos(TAU * (t * (2 + e.k) + e.q)), s = e.z * 30; c.save(); c.translate(e.x + sw, y); c.rotate(e.a + Math.sin(TAU * (t * 2 + e.r)) * 0.9); c.scale(1, 0.2 + 0.8 * Math.abs(f));
  const w = e.c > 0.6 ? s * 2.4 : s * 1.5, h = e.c > 0.6 ? s * 0.42 : s * 1.1; c.fillStyle = f > 0 ? ['#ffffff', '#fdf6e6', '#e8f1fa', '#ffe9a8'][Math.floor(e.w * 4)] : ['#dfe5ec', '#e6dcc6', '#c9d8e8', '#ead08a'][Math.floor(e.w * 4)]; c.beginPath(); c.moveTo(-w / 2, -h / 2); for (let i = 1; i <= 6; i++) c.lineTo(-w / 2 + (w * i) / 6, -h / 2 + (i % 2 ? h * 0.1 : 0)); c.lineTo(w / 2 - h * 0.06, h / 2); for (let i = 5; i >= 0; i--) c.lineTo(-w / 2 + (w * i) / 6, h / 2 - (i % 2 ? h * 0.12 : 0)); c.closePath(); c.fill();
  if (e.c <= 0.6 && e.z > 0.5) { c.strokeStyle = 'rgba(90,110,140,.5)'; c.lineWidth = 1.6 * e.z; c.beginPath(); for (let i = 0; i < 4; i++) { const yy = -h * 0.28 + i * h * 0.19; c.moveTo(-w * 0.36, yy); c.lineTo(w * (0.36 - (i % 3) * 0.1), yy); } c.stroke(); } c.restore();
}
      }} />
    </AbsoluteFill>
  );
};
