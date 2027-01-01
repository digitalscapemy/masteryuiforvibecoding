import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {fr, G, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

type D = {y: (x: number) => number; a: string; b: string; seed: number; base: number};
const DU: D[] = [
  {y: (x) => 560 - 90 * Math.exp(-(((x - 420) / 330) ** 2)) - 130 * Math.exp(-(((x - 1560) / 300) ** 2)), a: '#e9a46f', b: '#b46a78', seed: 2, base: 900},
  {y: (x) => 690 - 210 * Math.exp(-(((x - 1080) / 420) ** 2)) + 20 * Math.sin(x / 210), a: '#f4bd6a', b: '#9b5470', seed: 5, base: 1040},
  {y: (x) => 900 - 130 * Math.exp(-(((x - 240) / 480) ** 2)) - 40 * Math.sin(x / 400), a: '#f9d289', b: '#7b4468', seed: 9, base: 1140},
];
/** Tetulang segi tiga rabung: cahaya dari kiri. */
const MESH = DU.map((d) => { const r = mulberry32(d.seed), nx = 22, ny = 5, v = seq(ny + 1, (j) => seq(nx + 1, (i) => { const x = (i / nx) * 2120 - 100 + (j ? (r() - 0.5) * 60 : 0), y0 = d.y(x); return [x, lerp(y0, d.base, (j / ny) ** 1.25) + (j && j < ny ? (r() - 0.5) * 26 : 0)]; }));
  const o: {p: string; c: string}[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (const q of [[v[j][i], v[j][i + 1], v[j + 1][i]], [v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]]]) { const cx = (q[0][0] + q[1][0] + q[2][0]) / 3, sl = (d.y(cx + 30) - d.y(cx - 30)) / 60; o.push({p: pl(q), c: mix(d.a, d.b, 0.3 + sl * 1.15 + j * 0.06 + (r() - 0.5) * 0.13)}); } return o; });
const r = mulberry32(31), SAND = seq(120, () => ({x: r(), y: r(), l: 20 + r() * 60, k: 1 + Math.floor(r() * 2), d: Math.floor(r() * 3)}));
/** Barisan bendera laluan di rabung pasir, low-poly. */
export const P0608DesertFlags: React.FC = () => {
  const t = useT();
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#5a4a86'], [0.45, '#d9798a'], [0.75, '#fbc98b']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {[[300, 190, 130], [300, 190, 92]].map(([x, y, q], i) => <path key={i} d={pl(seq(9, (k) => [x + Math.cos(k / 9 * 6.283) * q, y + Math.sin(k / 9 * 6.283) * q]))} fill={i ? '#fff0cf' : '#ffdca6'} opacity={i ? 1 : 0.6} />)}
      {DU.map((d, k) => (
        <g key={k}>
          {MESH[k].map((m, i) => <path key={i} d={m.p} fill={m.c} stroke={m.c} strokeWidth={1} />)}
          {SAND.filter((s) => s.d === k).map((s, i) => { const u = fr(s.x + t * s.k), x = u * 2100 - 90; return <path key={i} d={`M${x} ${d.y(x) - 2 - s.y * 30}l${s.l} ${d.y(x + s.l) - d.y(x) - s.y * 6}`} stroke="#ffe9bf" strokeWidth={2} opacity={0.55 * Math.sin(Math.PI * u)} />; })}
          {seq([0, 15, 6][k], (i) => { const x = k === 1 ? 250 + i * 104 : 60 + i * 340 + 60, s = k === 1 ? 0.62 - Math.abs(i - 9) * 0.012 : 1.5, y = d.y(x) + 4, w = (q: number) => 9 * s * wave(t, 3, q + i * 0.11), col = (i + k) % 2 ? '#f0503c' : '#2f9aa0', P = (a: number, b: number, q = 0) => [x + a * s, y + b * s + w(q) * (q ? 1 : 0)]; return (
            <g key={i}><path d={pl([[x - 2.5 * s, y], [x + 2.5 * s, y], [x + 2 * s, y - 150 * s], [x - 2 * s, y - 150 * s]])} fill="#4b2b48" />
              <path d={pl([P(0, -150), P(38, -144, 0.1), P(0, -104)])} fill={col} /><path d={pl([P(38, -144, 0.1), P(40, -110, 0.1), P(0, -104)])} fill={mix(col, '#2b1433', 0.3)} /><path d={pl([P(38, -144, 0.1), P(84, -126, 0.3), P(40, -110, 0.1)])} fill={mix(col, '#ffffff', 0.25)} />
              <path d={pl([[x, y], [x + 60 * s, y + 10 * s], [x + 62 * s, y + 15 * s], [x, y + 4 * s]])} fill="#5b2f55" opacity={0.35} /></g>); })}
        </g>
      ))}
    </Sv>
  );
};
