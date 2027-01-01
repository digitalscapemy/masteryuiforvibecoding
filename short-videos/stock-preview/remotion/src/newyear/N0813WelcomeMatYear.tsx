import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** alas kaki sabut bertanda 2028 di muka pintu: bayang daun bergerak, daun terbang. */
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
/** Jarak ke garis terdekat. */
const near = (ls: Pt[][], x: number, y: number) => {
  let m = 1e9;
  for (const l of ls) for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], dx = l[i][0] - ax, dy = l[i][1] - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const q = (x - ax - k * dx) ** 2 + (y - ay - k * dy) ** 2; if (q < m) m = q;
  }
  return Math.sqrt(m);
};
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
const L = yr(960, 360, 210, 330, 90, 2.3, 0.46).flat();
const HS = rnd(51, 5200, 5);
const DK = HS.map((s) => { const x = 330 + s[0] * 1260, y = 200 + s[1] * 660; return [x, y, near(L, x, y) < 36 ? 1 : (x < 372 || x > 1548 || y < 242 || y > 818) ? 2 : 0]; });
const LV = rnd(52, 26, 6);

export const N0813WelcomeMatYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#7a5a3e'}}>
      <Cv d={(c) => {
c.fillStyle = '#8a6a4a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { c.fillStyle = ['#94724f', '#866545', '#9a7853', '#8d6b49'][i % 4]; c.fillRect(0, i * 138, W, 132); c.strokeStyle = 'rgba(70,44,24,.35)'; c.lineWidth = 3; for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(0, i * 138 + 30 + q * 36); for (let x = 0; x <= W; x += 120) c.lineTo(x, i * 138 + 30 + q * 36 + 7 * Math.sin(x / 210 + i * 2 + q)); c.stroke(); } c.fillStyle = 'rgba(40,24,12,.55)'; c.fillRect(0, i * 138 + 132, W, 6); }
c.fillStyle = 'rgba(30,18,8,.42)'; c.beginPath(); c.roundRect(318, 196, 1310, 700, 26); c.fill(); c.fillStyle = '#a8783f'; c.beginPath(); c.roundRect(310, 180, 1300, 700, 20); c.fill(); c.lineCap = 'round';
HS.forEach((s, i) => { const [x, y, k] = DK[i], sw = Math.sin(TAU * (t * 2 - x / 1100 - y / 1900)) * 3.4, a = -1.4 + (s[2] - 0.5) * 1.5, l = 12 + s[3] * 12; c.strokeStyle = k === 1 ? ['#1d1a17', '#2b2621', '#3a332b'][Math.floor(s[4] * 3)] : k === 2 ? ['#3f5a34', '#4f6d40', '#2f4628'][Math.floor(s[4] * 3)] : ['#c9985a', '#b5834a', '#dcae70', '#9a6c38'][Math.floor(s[4] * 4)]; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l + sw, y + Math.sin(a) * l); c.stroke(); });
c.fillStyle = 'rgba(28,30,18,.24)'; for (let i = 0; i < 26; i++) { const s = LV[i]; c.save(); c.translate(-60 + s[0] * 800 + 26 * Math.sin(TAU * (t + s[1] * 0.3)), s[2] * 560 - 90 + 16 * Math.sin(TAU * (t * 2 + s[3] * 0.3))); c.rotate(s[4] * 6 + 0.12 * Math.sin(TAU * (t * 2 + s[5]))); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(50, -50, 140, -50, 190, 0); c.bezierCurveTo(140, 44, 50, 44, 0, 0); c.fill(); c.restore(); }
for (let i = 0; i < 6; i++) { const k = md(t + i / 6), x = -140 + k * 2200, y = 150 + ((i * 173) % 760) + 70 * Math.sin(TAU * (k * 2 + i * 0.3)), a = k * TAU * 3 + i; for (const p of [1, 0]) { c.save(); c.translate(x + p * 24, y + p * 34); c.rotate(a); c.scale(1, 0.45 + 0.5 * Math.abs(Math.cos(k * 20 + i))); c.fillStyle = p ? 'rgba(30,18,8,.3)' : ['#d9702a', '#e0a030', '#b8452a'][i % 3]; c.beginPath(); c.moveTo(-46, 0); c.bezierCurveTo(-20, -36, 30, -34, 50, 0); c.bezierCurveTo(30, 34, -20, 36, -46, 0); c.fill(); if (!p) { c.strokeStyle = 'rgba(90,30,10,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-64, 0); c.lineTo(44, 0); c.stroke(); } c.restore(); } }
      }} />
    </AbsoluteFill>
  );
};
