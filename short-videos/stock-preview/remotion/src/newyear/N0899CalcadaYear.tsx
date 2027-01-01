import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** kaki lima ombak batu dengan 2028: ombak hitam putih mengalir. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 400, 170, 290, 84, 2.1), L = Y.flat();
const ST = (() => { const r = mulberry32(131), o: {x: number; y: number; p: number[][]; n: number; q: number}[] = []; for (let j = 0; j < 46; j++) for (let i = 0; i < 82; i++) { const x = i * 24 + (r() - 0.5) * 7 - 10, y = j * 24 + (r() - 0.5) * 7; const k = 4 + Math.floor(r() * 2.5), a0 = r() * 6; o.push({x, y, p: rep(k, (m) => { const a = a0 + (m / k) * TAU, d = 11.5 + r() * 2.5; return [Math.cos(a) * d, Math.sin(a) * d]; }), n: near(L, x, y), q: r()}); } return o; })();

export const N0899CalcadaYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#e6e2d8'}}>
      <Cv d={(c) => {
c.fillStyle = '#b9b3a5'; c.fillRect(0, 0, W, H);
for (const s of ST) {
  const panel = s.n < 96 ? 1 : 0, edge = 92 * Math.sin(TAU * (s.x / 640)), band = Math.sin(TAU * ((s.y + edge) / 270 - t * 2)) > 0;
  const dark = panel ? s.n < 37 : band, k = dark ? mix('#1b1c20', '#3a3b42', s.q) : mix('#f7f4ec', '#dcd6c8', s.q), g = pulse(t, s.x / 2600 + s.y / 4200 + 0.1, 0.05); c.fillStyle = 'rgba(60,54,44,.35)'; c.beginPath(); s.p.forEach((p) => c.lineTo(s.x + p[0] + 1.5, s.y + p[1] + 2)); c.fill(); c.fillStyle = lit(k, g * 0.3); c.beginPath(); s.p.forEach((p) => c.lineTo(s.x + p[0], s.y + p[1])); c.fill();
}
      }} />
    </AbsoluteFill>
  );
};
