import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** jalur anyaman menampakkan 2028: jalur menyorong. */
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
const L = yr(960, 290, 280, 500, 110, 2.6).flat();
const S = 40, G = rep(48 * 27, (i) => { const x = i % 48, y = Math.floor(i / 48); return [x, y, near(L, x * S + 20, y * S + 20) < 42 ? 1 : 0]; });

export const N0983WeaveYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#2c3260'}}>
      <Cv d={(c) => {
c.fillStyle = '#20264d'; c.fillRect(0, 0, W, H);
const sh = (x: number, y: number) => 0.5 + 0.5 * Math.sin(TAU * (t * 2 - (x + y) / 40));
const br = (x: number, y: number, v: boolean, k: number) => {
  const X = x * S, Y = y * S, z = sh(x, y), base = v ? mix('#3a4385', '#5661ad', z) : k ? mix('#f0d9a8', '#fff3d0', z) : mix('#e5c58a', '#f6e0b2', z), g = v ? c.createLinearGradient(X, 0, X + S, 0) : c.createLinearGradient(0, Y, 0, Y + S);
  g.addColorStop(0, lit(base, -0.3)); g.addColorStop(0.3, base); g.addColorStop(0.7, base); g.addColorStop(1, lit(base, -0.3)); c.fillStyle = g;
  if (v) c.fillRect(X + 2.5, Y - 6, S - 5, S + 12); else c.fillRect(X - 6, Y + 2.5, S + 12, S - 5);
  c.strokeStyle = 'rgba(0,0,0,.10)'; c.lineWidth = 1; c.beginPath(); for (let i = 1; i < 5; i++) { if (v) { c.moveTo(X + i * 8, Y - 6); c.lineTo(X + i * 8, Y + S + 6); } else { c.moveTo(X - 6, Y + i * 8); c.lineTo(X + S + 6, Y + i * 8); } } c.stroke();
};
const top = (x: number, y: number, k: number) => (k ? false : (x + 2 * y) % 4 !== 0 || (x + y) % 2 === 1);
for (const [x, y, k] of G) br(x, y, !top(x, y, k), k);
for (const [x, y, k] of G) br(x, y, top(x, y, k), k);
      }} />
    </AbsoluteFill>
  );
};
