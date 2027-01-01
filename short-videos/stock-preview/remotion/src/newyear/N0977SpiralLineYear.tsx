import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** satu lingkaran berubah tebal menampakkan 2028: lingkaran berputar halus. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const L = yr(960, 330, 250, 420, 110, 2.2).flat();
const P = (() => { const o: number[][] = []; let a = 0; while (a < TAU * 62) { const r = 4 + (a / TAU) * 18, x = 960 + Math.cos(a) * r, y = 540 + Math.sin(a) * r; if (x > -30 && x < W + 30 && y > -30 && y < H + 30) o.push([x, y, 1 - ss(34, 56, near(L, x, y)), a, r]); else o.push([x, y, -1, a, r]); a += 7 / Math.max(r, 8); } return o; })();

export const N0977SpiralLineYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f5e9d6'}}>
      <Cv d={(c) => {
c.fillStyle = '#f5e9d6'; c.fillRect(0, 0, W, H); c.lineCap = 'round'; c.strokeStyle = '#a3302a';
for (let i = 1; i < P.length; i++) { const p = P[i], q = P[i - 1]; if (p[2] < 0 || q[2] < 0) continue; c.lineWidth = 2.2 + 11.2 * p[2] + (1 - p[2]) * 2.4 * (0.5 + 0.5 * Math.sin(p[3] * 3 - TAU * t * 2)) + p[2] * 1.6 * Math.sin(p[3] * 4 + TAU * t * 2); c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(p[0], p[1]); c.stroke(); }
      }} />
    </AbsoluteFill>
  );
};
