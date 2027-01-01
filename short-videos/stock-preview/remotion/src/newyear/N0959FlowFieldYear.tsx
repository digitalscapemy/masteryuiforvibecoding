import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** zarah mengalir mengelilingi 2028: aliran zarah bersinar. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const L = yr(960, 320, 250, 440, 110, 2.2).flat();
const S = rnd(9, 760).map((s, j) => {
  const o: number[][] = [], tg = 54 + s[5] ** 2 * 150; let x = s[0] * 1960 - 20, y = 190 + s[1] * 700, v = j % 5 ? 1 : -1;
  if (j % 4 === 0) y = s[1] * 1080;
  for (let i = 0; i < 90; i++) {
    const n = near(L, x, y), gx = (near(L, x + 9, y) - near(L, x - 9, y)) / 18, gy = (near(L, x, y + 9) - near(L, x, y - 9)) / 18, k = Math.exp(-Math.max(0, n - 60) / 130), g = Math.hypot(gx, gy) || 1;
    const a = Math.sin(x / 330 + 1) * 0.6 + Math.cos(y / 210) * 0.5, p = cl((tg - n) * 0.03, -0.5, 0.9);
    const vx = (1 - k) * Math.cos(a) + k * ((-gy * v + gx * p) / g), vy = (1 - k) * Math.sin(a) + k * ((gx * v + gy * p) / g), m = Math.hypot(vx, vy) || 1;
    x += (vx / m) * 9; y += (vy / m) * 9; o.push([x, y, k]);
  }
  return {o, s};
});

export const N0959FlowFieldYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#04110f'}}>
      <Cv d={(c) => {
bg(c, ['#04110f', '#062a2b', '#03100f'], 35); c.lineCap = 'round';
for (const {o, s} of S) {
  const h = md(t * (1 + Math.floor(s[2] * 2)) + s[3]) * 130 - 20;
  for (let i = 0; i < 28; i++) {
    const a = Math.floor(h) + i; if (a < 1 || a > 89) continue;
    const f = (i + 1 - md(h)) / 28, e = Math.sin((Math.PI * a) / 90);
    c.strokeStyle = `rgba(${s[4] > 0.82 ? '255,214,140' : '96,255,226'},${(f * e * (0.3 + 0.7 * o[a][2])).toFixed(3)})`; c.lineWidth = 1.2 + 3 * f;
    c.beginPath(); c.moveTo(o[a - 1][0], o[a - 1][1]); c.lineTo(o[a][0], o[a][1]); c.stroke();
  }
}
tr(c, L, 84, 'rgba(120,255,232,.16)'); tr(c, L, 78, '#041a19'); tr(c, L, 2, 'rgba(150,255,236,.35)');
      }} />
    </AbsoluteFill>
  );
};
