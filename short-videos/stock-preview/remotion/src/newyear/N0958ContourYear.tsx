import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** garis kontur merambat dari 2028: kontur mengembang keluar. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const L = yr(960, 360, 230, 370, 120, 2.2).flat();

export const N0958ContourYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0d3b35'}}>
      <Cv d={(c) => {
c.fillStyle = '#0d3b35'; c.fillRect(0, 0, W, H);
for (let i = 26; i >= -1; i--) {
  const d = 40 + (i + t) * 36, k = cl((d - 40) / 760);
  tr(c, L, d * 2 + 5, mix('#9ff0d0', '#1c5a4e', k ** 0.7)); tr(c, L, d * 2, mix("#1d7a68", "#0d3b35", Math.max(0, k) ** 0.6));
}
tr(c, L, 84, '#062521'); tr(c, L, 78, '#f4ffe9');
for (let i = 0; i < 3; i++) tr(c, L, 60 - i * 20, ['#dff7d8', '#f4ffe9', '#dff7d8'][i]);
      }} />
    </AbsoluteFill>
  );
};
