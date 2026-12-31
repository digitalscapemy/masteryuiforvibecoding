import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Jejak tapak ternakan dicap satu demi satu atas kertas kraf: kuda, lembu, kambing, itik, ayam belanda, arnab. Cetak blok berdakwat. */
const r = mulberry32(84);
const PAL = {g: '#2f5d46', k: '#b5482a', b: '#2d3f5c', o: '#c98a2b', n: '#3a2a22'};
/** Bentuk jejak menghala ke +x, saiz ~80. */
const PR: Record<string, string> = {
  horse: 'M-34 -8C-38 -44 -6 -56 18 -46C46 -34 54 -14 54 0C54 14 46 34 18 46C-6 56 -38 44 -34 8L-14 10C-14 26 -2 32 12 27C28 21 32 10 32 0C32 -10 28 -21 12 -27C-2 -32 -14 -26 -14 -10ZM-24 -4L8 0L-24 4Z',
  cow: 'M-40 -6C-46 -34 -20 -46 6 -40C34 -34 54 -16 58 -6C38 -2 0 -4 -40 -6ZM-40 6C-46 34 -20 46 6 40C34 34 54 16 58 6C38 2 0 4 -40 6Z',
  goat: 'M-30 -5C-34 -22 -14 -30 6 -26C28 -22 46 -12 52 -5C30 -4 -4 -4 -30 -5ZM-30 5C-34 22 -14 30 6 26C28 22 46 12 52 5C30 4 -4 4 -30 5Z',
  duck: 'M-34 0L-26 -8L30 -40Q36 -34 34 -26Q36 -16 44 -10Q56 -4 58 0Q56 4 44 10Q36 16 34 26Q36 34 30 40L-26 8ZM-20 -2L40 0L-20 2ZM-14 -7L22 -26L-10 -4ZM-14 7L22 26L-10 4Z',
  turkey: 'M-46 -5L-8 -7L26 -44L36 -38L12 -7L58 -6L62 0L58 6L12 7L36 38L26 44L-8 7L-46 5Z',
  rabbit: 'M-46 -26C-46 -36 0 -40 10 -28C14 -20 4 -14 -8 -14C-26 -12 -46 -16 -46 -26ZM-46 26C-46 36 0 40 10 28C14 20 4 14 -8 14C-26 12 -46 16 -46 26ZM30 -14A9 8 0 1 0 48 -14A9 8 0 1 0 30 -14ZM54 12A9 8 0 1 0 72 12A9 8 0 1 0 54 12Z',
};
type Trk = {k: string; c: string; n: number; s: number; gap: number; off: number; pts: number[][]; ph: number; laps: number};
const TRK: Trk[] = [
  {k: 'horse', c: PAL.n, n: 17, s: 1.25, gap: 58, off: 0, pts: [[-120, 190], [500, 130], [1100, 250], [2040, 120]], ph: 0, laps: 1},
  {k: 'duck', c: PAL.o, n: 12, s: 1, gap: 40, off: 0.1, pts: [[2030, 400], [1720, 330], [1660, 760], [1990, 900]], ph: 0.35, laps: 1},
  {k: 'cow', c: PAL.k, n: 16, s: 1.16, gap: 60, off: 0, pts: [[-110, 880], [420, 1010], [1000, 860], [2040, 990]], ph: 0.55, laps: 1},
  {k: 'goat', c: PAL.g, n: 12, s: 1, gap: 40, off: 0, pts: [[-90, 340], [260, 420], [330, 700], [-100, 800]], ph: 0.2, laps: 1},
  {k: 'turkey', c: PAL.b, n: 7, s: 1, gap: 40, off: 0, pts: [[1180, -80], [1320, 60], [1540, 40], [1640, -90]], ph: 0.75, laps: 1},
  {k: 'rabbit', c: PAL.g, n: 9, s: 0.92, gap: 0, off: 0, pts: [[620, 1150], [760, 960], [1240, 1010], [1420, 1150]], ph: 0.08, laps: 1},
];
const STEPS = TRK.map((T) => Array.from({length: T.n}, (_, i) => { const u = (i + 0.5) / T.n, v = 1 - u, b = [v ** 3, 3 * v * v * u, 3 * v * u * u, u ** 3], d = [-3 * v * v, 3 * v * v - 6 * v * u, 6 * v * u - 3 * u * u, 3 * u * u]; const x = T.pts.reduce((s, p, k) => s + p[0] * b[k], 0), y = T.pts.reduce((s, p, k) => s + p[1] * b[k], 0), dx = T.pts.reduce((s, p, k) => s + p[0] * d[k], 0), dy = T.pts.reduce((s, p, k) => s + p[1] * d[k], 0), l = Math.hypot(dx, dy), sd = i % 2 ? 1 : -1; return {x: x - (dy / l) * T.gap * 0.5 * sd, y: y + (dx / l) * T.gap * 0.5 * sd, a: (Math.atan2(dy, dx) * 180) / Math.PI + (r() - 0.5) * 9 + sd * 4, u, j: 0.9 + r() * 0.1}; }));
const FIB = Array.from({length: 520}, () => ({x: r() * W, y: r() * H, l: 6 + r() * 44, a: r() * TAU, c: r() > 0.55 ? '#7a5a36' : '#f0d9b4', o: 0.12 + r() * 0.3}));
const SPK = Array.from({length: 900}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.8}));
/** Lompang dakwat: bintik tak sekata berwarna kertas, dipotong ikut bentuk tapak (tiada penapis SVG, ringan pada 4K). */
const INK = Array.from({length: 7}, () => Array.from({length: 74}, () => { const x = -50 + r() * 124, y = -56 + r() * 112, q = 0.8 + r() ** 2.6 * 3.8, a = r() * TAU, n = 7; return 'M' + Array.from({length: n}, (_, j) => { const k = q * (0.55 + r() * 0.8), e = a + (j / n) * TAU; return `${(x + Math.cos(e) * k * 1.3).toFixed(1)} ${(y + Math.sin(e) * k).toFixed(1)}`; }).join('L') + 'Z'; }).join(''));

export const F084HoofPrints: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfa873'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="kr" cx="0.45" cy="0.42" r="0.85"><stop offset="0" stopColor="#e2bf8c" /><stop offset="0.6" stopColor="#cfa670" /><stop offset="1" stopColor="#a77d4c" /></radialGradient>
          {Object.keys(PR).map((k) => <clipPath key={k} id={`c${k}`}><path d={PR[k]} clipRule="evenodd" /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="url(#kr)" />
        {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${Math.cos(f.a) * f.l * 0.5 + 4} ${Math.sin(f.a) * f.l * 0.5 - 4} ${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke={f.c} strokeWidth={1.6} fill="none" opacity={f.o} />)}
        <g>
          {TRK.map((T, k) => STEPS[k].map((s, i) => {
            // muncul berturut-turut dalam 0.42 loop, tinggal, kemudian pudar ikut turutan
            const p = (((t - T.ph - s.u * 0.42) % 1) + 1) % 1, inn = Math.min(1, p / 0.012), out = p > 0.52 ? Math.max(0, 1 - (p - 0.52) / 0.09) : 1, o = inn * out;
            if (o <= 0) return null;
            const st = 1 + 0.34 * Math.exp(-p / 0.012) * (1 - inn * 0.2);
            return <g key={`${k}${i}`} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${T.s * st})`}><g opacity={o * s.j}><path d={PR[T.k]} fill={T.c} fillRule="evenodd" /><path clipPath={`url(#c${T.k})`} d={INK[(i + k * 3) % INK.length]} fill="#d9b680" /></g></g>;
          }))}
        </g>
        {/* gelang tekan dan percikan dakwat ketika cap menyentuh */}
        {TRK.map((T, k) => STEPS[k].map((s, i) => { const q = pulse(t, (T.ph + s.u * 0.42 + 0.014) % 1, 0.012); return q > 0.03 && <g key={`${k}${i}`} transform={`translate(${s.x} ${s.y})`} opacity={q}><circle r={(78 - q * 16) * T.s} fill="none" stroke="#fff3da" strokeWidth={6} opacity={0.5} />{[0, 1, 2, 3, 4, 5].map((a) => <circle key={a} cx={Math.cos(a * 1.05 + i) * 66 * T.s} cy={Math.sin(a * 1.05 + i) * 66 * T.s} r={3 + (a % 3) * 1.5} fill={T.c} />)}</g>; }))}
        {SPK.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 2 ? '#e6c594' : '#8d6a42'} opacity={0.4} />)}
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#8a6238" strokeWidth={3} strokeDasharray="16 12" opacity={0.6} strokeDashoffset={-t * 28 * 4} />
      </svg>
    </AbsoluteFill>
  );
};
