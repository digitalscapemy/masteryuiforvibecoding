import React from 'react';
import {f1, H, lerp, Lg, mod, mulberry32, Rg, sm, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Jejak di pasir dari atas: kambing, lembu, unta dan burung melintas; setiap tapak muncul mengikut langkah lalu dipudarkan angin. */
const PR: Record<string, string> = {
  goat: 'M-3 24C-20 22 -20 -10 -7 -28C-2 -22 -2 6 -3 24ZM3 24C20 22 20 -10 7 -28C2 -22 2 6 3 24Z',
  cow: 'M-4 34C-34 36 -38 -8 -16 -38C-5 -30 -3 8 -4 34ZM4 34C34 36 38 -8 16 -38C5 -30 3 8 4 34Z',
  camel: 'M0 46C-40 50 -58 10 -44 -22C-34 -46 -10 -44 0 -26C10 -44 34 -46 44 -22C58 10 40 50 0 46Z',
  bird: 'M0 16L-4 -2L-26 -22L-22 -26L-2 -10L-3 -36H3L2 -10L22 -26L26 -22L4 -2Z',
};
type Tr = {k: string; a: number[]; b: number[]; bend: number; n: number; w: number; s: number; ph: number};
const TR: Tr[] = [
  {k: 'camel', a: [-60, 250], b: [1980, 130], bend: -70, n: 14, w: 40, s: 0.84, ph: 0}, {k: 'cow', a: [1980, 930], b: [-60, 850], bend: 110, n: 16, w: 34, s: 1, ph: 0.35},
  {k: 'goat', a: [250, 1140], b: [470, -60], bend: -120, n: 16, w: 22, s: 0.95, ph: 0.6}, {k: 'bird', a: [1700, -50], b: [1540, 1130], bend: 90, n: 20, w: 18, s: 0.72, ph: 0.15},
];
const at = (q: Tr, u: number): [number, number, number] => { const mx = (q.a[0] + q.b[0]) / 2, my = (q.a[1] + q.b[1]) / 2, dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1], L = Math.hypot(dx, dy), cx = mx - (dy / L) * q.bend * 2, cy = my + (dx / L) * q.bend * 2, v = 1 - u; return [v * v * q.a[0] + 2 * v * u * cx + u * u * q.b[0], v * v * q.a[1] + 2 * v * u * cy + u * u * q.b[1], Math.atan2(2 * v * (cy - q.a[1]) + 2 * u * (q.b[1] - cy), 2 * v * (cx - q.a[0]) + 2 * u * (q.b[0] - cx))]; };
export const K437HoofprintTracks: React.FC = () => {
  const t = useT(), r = mulberry32(12);
  const rip = times(30, (i) => 'M' + times(34, (k) => { const x = k * 60 - 30, y = i * 40 - 30 + 16 * Math.sin(x / 210 + i * 0.35) + 9 * Math.sin(x / 83 + i * 0.9); return `${x} ${f1(y)}`; }).join('L'));
  const dust = times(3, () => times(520, () => `M${f1(r() * W)} ${f1(r() * H)}h.1`).join(''));
  return (
    <Svg bg="#e2c08e">
      <defs><Lg id="sd" x2={1} s={[[0, '#f3d9ac'], [0.5, '#e3c18f'], [1, '#c79a62']]} /><Rg id="cm" s={[[0, '#f0d5a6', 0.9], [0.6, '#f0d5a6', 0.55], [1, '#f0d5a6', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#sd)" />
      {rip.map((d, i) => <g key={i} fill="none"><path d={d} stroke="#b78a52" strokeOpacity={0.24} strokeWidth={9} /><path d={d} transform="translate(-3 -6)" stroke="#fff0cf" strokeOpacity={0.42} strokeWidth={5} /></g>)}
      {dust.map((d, i) => <path key={i} d={d} stroke={['#8f6534', '#fff4da', '#b98a4e'][i]} strokeWidth={2.4 + i} strokeLinecap="round" opacity={0.34} />)}
      <ellipse cx={1010} cy={540} rx={500} ry={270} fill="url(#cm)" />
      {TR.flatMap((q, j) => times(q.n * (q.k === 'bird' ? 1 : 2), (i) => {
        const pair = q.k === 'bird' ? 0 : i % 2, st = q.k === 'bird' ? i : Math.floor(i / 2), u = (st + 0.5 + pair * 0.36) / q.n, [x, y, a] = at(q, u), sd = (st + pair) % 2 ? 1 : -1, px = x - Math.sin(a) * q.w * sd, py = y + Math.cos(a) * q.w * sd;
        const age = mod(t - q.ph - u * 0.62), o = sm(age / 0.012) * (1 - sm((age - 0.36) / 0.4)); if (o < 0.01) return null; const pop = lerp(1.12, 1, sm(age / 0.03));
        return <g key={`${j}-${i}`} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1((a * 180) / Math.PI + 90 + sd * 5)}) scale(${f1(q.s * pop * 100) / 100})`} opacity={f1(o * 100) / 100}><g transform={`rotate(${f1(-(a * 180) / Math.PI - 90)})`}><g transform="translate(5 7)"><path d={PR[q.k]} transform={`rotate(${f1((a * 180) / Math.PI + 90)})`} fill="#fff3d6" /></g><g transform="translate(-4 -5)"><path d={PR[q.k]} transform={`rotate(${f1((a * 180) / Math.PI + 90)})`} fill="#e6c795" /></g></g><path d={PR[q.k]} fill="#9a6c38" /><path d={PR[q.k]} transform="scale(0.72)" fill="#b98a50" /></g>;
      }))}
      {times(26, (i) => { const u = mod(i * 0.371 + t * (1 + (i % 2))), y = (i * 197) % H, x = u * (W + 300) - 150; return <path key={i} d={`M${f1(x)} ${f1(y + 14 * wave(t, 1, i * 0.2))}q50 -10 110 2`} stroke="#fff4da" strokeWidth={4} strokeOpacity={f1(0.45 * Math.sin(Math.PI * u) * 100) / 100} fill="none" strokeLinecap="round" />; })}
      <Vig c="#6b431a" o={0.38} />
    </Svg>
  );
};
