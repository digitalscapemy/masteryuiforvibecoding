import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, W} from '../lib';

/** Kit matematik unit newyear-09..12: laluan digit (dilukis sendiri, bukan font), easing, gradient, kanvas 4K. */
export type P2 = [number, number];
type Sty = 'R' | 'G' | 'O' | 'F';
const GL: Record<Sty, Record<string, string>> = {
  R: {0: 'M50 0C78 0 100 22 100 52V88C100 118 78 140 50 140S0 118 0 88V52C0 22 22 0 50 0Z', 1: 'M22 28L58 0V140', 2: 'M2 44C2 18 22 0 50 0S98 18 98 42C98 64 84 78 64 94L4 140H100', 3: 'M4 24C12 8 28 0 50 0C76 0 94 14 94 34S78 66 48 66C80 66 100 80 100 102S78 140 50 140C26 140 8 130 0 112', 7: 'M0 0H100L38 140', 8: 'M50 65C28 65 9 52 9 33S26 0 50 0S91 14 91 33S72 65 50 65C22 65 0 80 0 103S20 140 50 140S100 126 100 103S78 65 50 65Z'},
  G: {0: 'M0 0H100V140H0Z', 1: 'M50 0V140', 2: 'M0 0H100V70H0V140H100', 3: 'M0 0H100V140H0M24 70H100', 7: 'M0 0H100V140', 8: 'M0 0H100V140H0ZM0 70H100'},
  O: {0: 'M26 0H74L100 26V114L74 140H26L0 114V26Z', 1: 'M18 28L54 0V140', 2: 'M0 30V26L26 0H74L100 26V56L0 140H100', 3: 'M0 0H100L52 58H74L100 84V114L74 140H26L0 114', 7: 'M0 0H100V12L40 140', 8: 'M28 0H72L94 20V48L74 66H26L6 48V20ZM26 66L0 90V116L26 140H74L100 116V90L74 66'},
  F: {0: 'M50 -2C80 -2 100 28 100 70S80 142 50 142S0 112 0 70S20 -2 50 -2ZM50 4C34 4 27 24 27 70S34 136 50 136S73 116 73 70S66 4 50 4Z', 1: 'M20 18L56 -2H66V132H88V141H18V132H39V22L22 26Z', 2: 'M5 36C5 13 24 -2 50 -2C79 -2 95 14 95 39C95 63 78 76 52 97C36 110 26 117 20 122H72C85 122 90 116 94 101H100L95 142H3V134C14 112 40 92 54 76C66 62 68 52 68 38C68 16 60 4 46 4C32 4 24 10 20 18C30 18 36 24 36 33C36 43 29 49 20 49C11 49 5 44 5 36Z', 3: 'M6 30C6 12 24 -2 50 -2C76 -2 92 12 92 34C92 50 82 62 64 67C86 71 98 84 98 103C98 127 78 142 48 142C22 142 4 129 4 109C4 99 10 93 19 93C28 93 34 99 34 108C34 116 29 121 22 123C26 131 34 136 46 136C62 136 70 124 70 103C70 82 60 71 42 71H32V64H42C58 64 66 54 66 34C66 14 60 4 48 4C36 4 27 8 24 15C31 17 35 22 35 29C35 37 29 43 21 43C12 43 6 38 6 30Z', 7: 'M4 0H98V8C78 44 62 84 58 142H30C34 96 56 56 84 24H34C18 24 12 30 8 46H3Z', 8: 'M50 -2C76 -2 92 12 92 33C92 49 81 60 67 66C86 73 98 86 98 104C98 128 78 142 50 142S2 128 2 104C2 87 14 75 32 68C17 61 8 50 8 33C8 12 24 -2 50 -2ZM50 4C36 4 30 14 30 29C30 45 42 53 58 61C68 55 72 46 72 32C72 14 64 4 50 4ZM40 73C28 80 22 90 22 104C22 126 34 136 50 136S76 128 76 113C76 95 60 84 40 73Z'},
};
const r1 = (n: number) => Math.round(n * 100) / 100;
/** Laluan digit dalam kotak x,y,w,h. Gaya R bulat, G segi, O oktagon (garis tengah, guna stroke); F serif (isi, evenodd). */
export const dig = (s: Sty, c: string | number, x: number, y: number, w: number, h: number) => {
  let i = 0;
  return GL[s][c].replace(/([A-Z])|(-?\d+(?:\.\d+)?)/g, (_, k, n) => { if (k) { i = k === 'V' ? 1 : 0; return k; } const v = +n, o = i % 2 ? r1(y + (v * h) / 140) : r1(x + (v * w) / 100); const kV = i; i++; return (kV ? ' ' : '') + o; }).replace(/V ?(-?[\d.]+)/g, 'V$1');
};
/** Semua digit s berderet: pusat cx, atas y; g = jarak. */
export const row = (st: Sty, s: string, cx: number, y: number, w: number, h: number, g: number) => [...s].map((c, i) => { const x = cx - (s.length * w + (s.length - 1) * g) / 2 + i * (w + g); return {c, i, x, y, w, h, d: dig(st, c, x, y, w, h)}; });
/** Titik sekata sepanjang laluan (n titik). */
export const along = (d: string, n: number): P2[] => {
  const t = d.match(/[A-Z]|-?\d+(?:\.\d+)?/g)!, out: P2[][] = []; let k = '', i = 0, x = 0, y = 0, cx = 0, cy = 0, cur: P2[] = [];
  const nx = () => +t[i++];
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) k = t[i++];
    if (k === 'M') { x = nx(); y = nx(); cur = [[x, y]]; out.push(cur); k = 'L'; continue; }
    if (k === 'Z') { cur.push(cur[0]); [x, y] = cur[0]; continue; }
    if (k === 'H') { x = nx(); cur.push([x, y]); } else if (k === 'V') { y = nx(); cur.push([x, y]); } else if (k === 'L') { x = nx(); y = nx(); cur.push([x, y]); } else {
      const a = k === 'S' ? 2 * x - cx : nx(), b = k === 'S' ? 2 * y - cy : nx(), c = nx(), e = nx(), f = nx(), g = nx();
      for (let q = 1; q <= 16; q++) { const u = q / 16, v = 1 - u; cur.push([v ** 3 * x + 3 * v * v * u * a + 3 * v * u * u * c + u ** 3 * f, v ** 3 * y + 3 * v * v * u * b + 3 * v * u * u * e + u ** 3 * g]); }
      x = f; y = g; cx = c; cy = e; continue;
    }
    cx = x; cy = y;
  }
  const seg: [P2, P2, number][] = []; let L = 0;
  for (const c of out) for (let q = 1; q < c.length; q++) { const l = Math.hypot(c[q][0] - c[q - 1][0], c[q][1] - c[q - 1][1]); if (l > 0) { seg.push([c[q - 1], c[q], l]); L += l; } }
  const res: P2[] = []; let s = 0, acc = 0;
  for (let q = 0; q < n; q++) { const g = ((q + 0.5) / n) * L; while (s < seg.length - 1 && acc + seg[s][2] < g) acc += seg[s++][2]; const [a, b, l] = seg[s], u = (g - acc) / l; res.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
  return res;
};
/** Titik mengisi digit setebal th (garis tengah R/G/O). */
export const fillPts = (d: string, n: number, th: number, seed = 1): P2[] => { const r = mulberry32(seed); return along(d, n).map(([x, y]) => { const a = r() * TAU, q = Math.sqrt(r()) * th; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }); };
/** Bitmap 5x7. */
export const BM: Record<string, string[]> = {0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'], 2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'], 7: ['11111', '00001', '00010', '00100', '00100', '01000', '01000'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Tujuh segmen: a b c d e f g. */
export const SEG: Record<string, string> = {0: '1111110', 1: '0110000', 2: '1101101', 3: '1111001', 7: '1110000', 8: '1111111', ' ': '0000000'};
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** Ease licin 0..1 antara a dan b. */
export const ez = (t: number, a = 0, b = 1) => { const x = cl((t - a) / (b - a)); return x * x * x * (x * (6 * x - 15) + 10); };
/** Naik a..b, turun c..d. */
export const hold = (t: number, a: number, b: number, c: number, d: number) => ez(t, a, b) * (1 - ez(t, c, d));
export const fr = (x: number) => x - Math.floor(x);
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** Lantunan habis. */
export const bounce = (x: number) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return `#${p.map((v, i) => Math.round(v + (q[i] - v) * cl(u)).toString(16).padStart(2, '0')).join('')}`; };
/** Gradient: s = warna "#hex" atau "#hex/opacity" dengan "@offset" pilihan. */
const stops = (s: string[]) => s.map((c, i) => { const [b, o] = c.split('@'), [k, a] = b.split('/'); return <stop key={i} offset={o ?? i / (s.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
export const LG: React.FC<{i: string; s: string[]; v?: number[]; u?: boolean}> = ({i, s, v = [0, 0, 0, 1], u}) => <linearGradient id={i} x1={v[0]} y1={v[1]} x2={v[2]} y2={v[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{stops(s)}</linearGradient>;
export const RG: React.FC<{i: string; s: string[]; c?: number[]; u?: boolean}> = ({i, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={i} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{stops(s)}</radialGradient>;
export const Svg: React.FC<{bg: string; children: React.ReactNode; abs?: boolean}> = ({bg, children, abs}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg, position: abs ? 'absolute' : undefined, left: 0, top: 0}}>{children}</svg>;
export type Ctx = CanvasRenderingContext2D;
/** Kanvas 3840x2160 (koordinat 1920x1080), dilukis semula setiap frame. */
export const Cv: React.FC<{draw: (c: Ctx) => void; abs?: boolean}> = ({draw, abs}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block', position: abs ? 'absolute' : undefined, left: 0, top: 0}} />;
};
/** Bulatan cahaya lembut pada kanvas (guna dengan 'lighter'). */
export const glow = (c: Ctx, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `${col}${Math.round(cl(a) * 255).toString(16).padStart(2, '0')}`); g.addColorStop(0.3, `${col}${Math.round(cl(a * 0.35) * 255).toString(16).padStart(2, '0')}`); g.addColorStop(1, `${col}00`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
/** Kejuruteraan: n arah sekata pada sfera. */
export const sph = (n: number) => Array.from({length: n}, (_, i) => { const z = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - z * z), a = i * 2.399963; return [Math.cos(a) * r, Math.sin(a) * r, z] as [number, number, number]; });
/** Unjuran ortografik 3D: pusing yaw lalu condong pitch; pulang [x skrin, y skrin, kedalaman]. */
export const cam = (yaw: number, pitch: number, ox = 960, oy = 540, s = 1) => { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch); return (x: number, y: number, z: number): [number, number, number] => { const X = x * a + z * b, Z = -x * b + z * a; return [ox + s * X, oy + s * (-y * c + Z * d), y * d + Z * c]; }; };
/** Matriks affine: kotak w x h ke segi empat selari o, hujung atas-kanan a, bawah-kiri b. */
export const aff = (o: number[], a: number[], b: number[], w = 100, h = 100) => `matrix(${[(a[0] - o[0]) / w, (a[1] - o[1]) / w, (b[0] - o[0]) / h, (b[1] - o[1]) / h, o[0], o[1]].map((n) => n.toFixed(4)).join(' ')})`;
export const pg = (p: number[][]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
