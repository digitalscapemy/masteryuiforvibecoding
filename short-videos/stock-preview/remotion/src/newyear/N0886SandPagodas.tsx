import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** pagoda pasir dengan bendera kertas bertanda 2028: bendera berkibar, pasir mengalir. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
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
const Y = yr(0, -26, 30, 52, 11, 2.2);
const GR = rnd(81, 2600, 4);
const PG = [[520, 1, 880], [960, 1.34, 900], [1420, 0.92, 880]] as const;
const prof = (v: number) => (v < 0.16 ? 250 - v * 120 : v < 0.2 ? 262 : v < 0.38 ? 206 - (v - 0.2) * 90 : v < 0.41 ? 208 : v < 0.62 ? 190 * Math.cos((v - 0.41) * 4.6) ** 0.6 : v < 0.66 ? 86 : 66 * (1 - (v - 0.66) / 0.34) ** 0.9 + 5);

export const N0886SandPagodas: React.FC = () => {
  const t = useT();
const FC = ['#e8356a', '#ffc72e', '#2fa3d9', '#4fae5a', '#8a4fd0', '#ff7a2e'];
  return (
    <AbsoluteFill style={{background: '#8fd0e6'}}>
      <Cv d={(c) => {
bg(c, ['#6fbfe6', '#c9ecf2', '#ffe9c2']); c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 4; i++) { const x = md(i * 0.27 + t) * 2400 - 300, y = 110 + (i * 83) % 190; for (const [a, b, r] of [[0, 0, 46], [60, -22, 60], [130, -6, 50], [180, 10, 34], [-46, 12, 32]]) { c.beginPath(); c.arc(x + a, y + b, r, 0, TAU); c.fill(); } }
c.fillStyle = '#d98f3a'; c.globalAlpha = 0.5; for (const [x, s] of [[200, 1], [1740, 1.1]]) { c.beginPath(); c.moveTo(x - 220 * s, 820); c.lineTo(x - 150 * s, 640); c.lineTo(x - 90 * s, 560); c.lineTo(x, 380); c.lineTo(x + 90 * s, 560); c.lineTo(x + 150 * s, 640); c.lineTo(x + 220 * s, 820); c.fill(); } c.globalAlpha = 1;
const sg = c.createLinearGradient(0, 800, 0, H); sg.addColorStop(0, '#f2d9a2'); sg.addColorStop(1, '#d9b06a'); c.fillStyle = sg; c.beginPath(); c.moveTo(0, 830); for (let x = 0; x <= W; x += 40) c.lineTo(x, 826 + 12 * Math.sin(x / 190)); c.lineTo(W, H); c.lineTo(0, H); c.fill(); for (let i = 0; i < 1100; i++) { const s = GR[i]; c.fillStyle = s[2] > 0.5 ? 'rgba(255,246,220,.7)' : 'rgba(160,110,50,.45)'; c.fillRect(s[0] * W, 838 + s[1] * 240, 3, 3); }
PG.forEach(([x, s, y], j) => { c.fillStyle = 'rgba(120,76,24,.3)'; c.beginPath(); c.ellipse(x + 90 * s, y + 16, 380 * s, 40 * s, 0, 0, TAU); c.fill(); const HH = 560 * s, g = c.createLinearGradient(x - 250 * s, 0, x + 250 * s, 0); g.addColorStop(0, '#fbe6b4'); g.addColorStop(0.35, '#eccb86'); g.addColorStop(1, '#b07c38'); c.fillStyle = g; c.beginPath(); for (let i = 0; i <= 90; i++) c.lineTo(x - prof(i / 90) * s, y - (i / 90) * HH); for (let i = 90; i >= 0; i--) c.lineTo(x + prof(i / 90) * s, y - (i / 90) * HH); c.fill();
  c.strokeStyle = 'rgba(130,84,30,.5)'; c.lineWidth = 4 * s; for (const v of [0.16, 0.2, 0.38, 0.41, 0.62, 0.66]) { c.beginPath(); c.ellipse(x, y - v * HH, prof(v - 0.005) * s, 9 * s, 0, 0, Math.PI); c.stroke(); }
  for (let i = 0; i < 480; i++) { const q = GR[(i * 5 + j * 700) % 2600], v = q[0], w = prof(v) * s, u = q[1] * 2 - 1, f = (q[3] > 0.72 && Math.abs(u) > 0.2) ? md(q[2] + t * 2) : 0; c.fillStyle = q[2] > 0.5 ? 'rgba(255,248,222,.85)' : 'rgba(130,84,30,.5)'; c.fillRect(x + u * w, y - v * HH + f * 60 * s, 3.4, 3.4); }
  c.fillStyle = '#a8742f'; for (let i = -4; i <= 4; i++) { c.beginPath(); c.arc(x + i * 46 * s, y - 0.085 * HH, 11 * s, Math.PI, TAU); c.fill(); } });
      }} />
      <Cv d={(c) => {
const fg = (x: number, y: number, h: number, w: number, i: number, big = false) => { c.strokeStyle = '#8a5a2c'; c.lineWidth = big ? 9 : 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke(); const A: number[][] = [], B: number[][] = [], n = 14; for (let q = 0; q <= n; q++) { const u = q / n, e = Math.sin(TAU * (u * 0.9 - t * 4 + i * 0.13)) * w * 0.07 * u; A.push([x + u * w, y - h + e]); B.push([x + u * w, y - h + w * (big ? 0.56 : 0.62) * (big ? 1 : 1 - u * 0.96) + e]); } c.fillStyle = FC[i % 6]; c.beginPath(); A.forEach((p) => c.lineTo(p[0], p[1])); B.reverse().forEach((p) => c.lineTo(p[0], p[1])); c.fill();
  if (big) for (const l of Y.flat()) { c.strokeStyle = '#ffffff'; c.lineWidth = 15; c.lineJoin = 'round'; c.beginPath(); l.forEach((p) => { const X = x + w / 2 + p[0] * 1.42, u = (X - x) / w; c.lineTo(X, y - h + w * 0.28 + p[1] * 1.42 + Math.sin(TAU * (u * 0.9 - t * 4 + i * 0.13)) * w * 0.07 * u); }); c.stroke(); } };
PG.forEach(([x, s, y], j) => { const HH = 560 * s; [[-0.9, 0.17], [-0.45, 0.17], [0.05, 0.17], [0.5, 0.17], [0.88, 0.17], [-0.7, 0.4], [-0.1, 0.4], [0.5, 0.4]].forEach(([u, v], i) => fg(x + u * prof(v) * s, y - v * HH + 6, 92 * s, 74 * s, i + j * 2)); if (j !== 1) fg(x, y - HH + 6, 110 * s, 110 * s, j * 3 + 1); }); fg(960, 900 - 560 * 1.34 + 14, 120, 270, 0, true);
      }} />
    </AbsoluteFill>
  );
};
