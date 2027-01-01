import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 2028 risograph tersasar warna: lapisan beralih dan sejajar. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(960, 330, 260, 430, 110, 2.3), GR = rnd(61, 700, 3);
const DT = rep(64 * 30, (i) => [(i % 64) * 30 + (Math.floor(i / 64) % 2) * 15, Math.floor(i / 64) * 18 + 20]);

export const N0936MisprintLayers: React.FC = () => {
  const t = useT();
const o = (p: number, a: number) => [a * wave(t, 1, p) + a * 0.5 * wave(t, 2, p), a * 0.7 * wave(t, 1, p + 0.25)];
const a = o(0, 26), b = o(0.33, 26), e = o(0.66, 22);
  return (
    <AbsoluteFill style={{background: '#f5f1e6'}}>
      <Cv d={(c) => {
c.fillStyle = '#f6f2e7'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'multiply';
c.fillStyle = '#ffd23c'; c.beginPath(); c.arc(960 + e[0], 540 + e[1], 400, 0, TAU); c.fill(); c.beginPath(); c.moveTo(0, 920 + e[1]); for (let x = 0; x <= W; x += 40) c.lineTo(x, 900 + e[1] + 40 * Math.sin(x / 190 + TAU * t)); c.lineTo(W, H); c.lineTo(0, H); c.fill();
tr(c, Y.flat(), 92, '#ff5fa2', 'round', a[0], a[1]);
c.fillStyle = '#2f6fe0'; for (const [x, y] of DT) { const k = cl(1 - y / 520, 0, 1); c.beginPath(); c.arc(x + b[0], y + b[1] - 20, 8 * k * (0.9 + 0.1 * Math.sin(TAU * (t * 2 + x / 700))), 0, TAU); c.fill(); }
for (let i = -3; i <= 3; i++) tr(c, Y.flat(), 7, '#2f6fe0', 'round', b[0] + i * 12.5, b[1] + i * 6);
for (const s of [[260, 760, 70], [1680, 300, 90], [1560, 860, 50], [300, 250, 44]]) { c.fillStyle = '#ff5fa2'; c.beginPath(); c.arc(s[0] + a[0], s[1] + a[1], s[2], 0, TAU); c.fill(); c.strokeStyle = '#2f6fe0'; c.lineWidth = 8; c.beginPath(); c.arc(s[0] + b[0] + 14, s[1] + b[1] + 14, s[2], 0, TAU); c.stroke(); }
c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(246,242,231,.55)'; for (const s of GR) { c.beginPath(); c.arc(s[0] * W, s[1] * H, 0.8 + s[2] * 2, 0, TAU); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
