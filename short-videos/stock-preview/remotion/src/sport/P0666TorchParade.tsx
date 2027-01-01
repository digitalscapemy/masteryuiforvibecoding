import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(381), TX = 1270;
const ridge = (seed: number, y: number, a: number, c1: string, c2: string) => { const q = mulberry32(seed), n = 15, t = seq(n + 1, (i) => [i * 138 - 60, y - a * (0.25 + 0.75 * q()) * (i % 2 ? 1 : 0.55)]), m = seq(n + 1, (i) => [i * 138 - 60 + (q() - 0.5) * 60, y + 90 + q() * 60]); return seq(n, (i) => [{p: pl([t[i], t[i + 1], m[i]]), c: mix(c1, c2, q() * 0.45 + (t[i][1] < t[i + 1][1] ? 0.5 : 0))}, {p: pl([t[i + 1], m[i + 1], m[i]]), c: mix(c1, c2, 0.25 + q() * 0.4)}, {p: pl([m[i], m[i + 1], [m[i + 1][0], 1120], [m[i][0], 1120]]), c: mix(c1, c2, 0.4 + q() * 0.3)}]).flat(); };
const RG = [ridge(3, 700, 250, '#7d86c9', '#3c4792'), ridge(7, 810, 190, '#4e5aa8', '#26306f'), ridge(12, 940, 130, '#2e3879', '#151b46')], SPK = seq(46, () => [r(), r(), r(), 1 + Math.floor(r() * 2)]);
/** Obor generik low-poly menyala di bukit subuh. */
export const P0666TorchParade: React.FC = () => {
  const t = useT();
  const flame = (R: number, hgt: number, k: number, ph: number) => { const n = 7, L = seq(n, (i) => { const u = i / (n - 1), w = R * Math.sin(Math.PI * Math.min(1, 0.3 + u * 0.72)) ** 0.9 * (1 - u * 0.25) * (i === n - 1 ? 0 : 1), sh = 46 * u * u * Math.sin(TAU * (k * t - u * 0.8 + ph)) + 16 * u * Math.sin(TAU * (2 * k * t - u * 1.4 + ph)); return {y: -hgt * u * (1 + 0.06 * Math.sin(TAU * (k * t + ph))), a: -w + sh, b: w + sh, m: sh + w * 0.25 * Math.sin(i * 2.2 + TAU * k * t)}; }); return L; };
  const F = [flame(128, 430, 3, 0), flame(88, 300, 4, 0.3), flame(46, 170, 5, 0.6)], FC = [['#ff8a2b', '#e0451f', '#ffb14a'], ['#ffc64a', '#ff9a2e', '#ffdf86'], ['#fff3c4', '#ffe08a', '#ffffff']];
  const cup = (y0: number, r0: number, y1: number, r1: number, c: string, d: string, k: string) => seq(6, (i) => { const u = i / 6, v = (i + 1) / 6, f = (q: number, rr: number) => TX - Math.cos(q * Math.PI) * rr, li = 1 - Math.abs(u + 1 / 12 - 0.32) * 1.5; return <path key={k + i} d={pl([[f(u, r0), y0 + Math.sin(u * Math.PI) * r0 * 0.16], [f(v, r0), y0 + Math.sin(v * Math.PI) * r0 * 0.16], [f(v, r1), y1 + Math.sin(v * Math.PI) * r1 * 0.16], [f(u, r1), y1 + Math.sin(u * Math.PI) * r1 * 0.16]])} fill={mix(d, c, Math.max(0, li))} stroke={mix(d, c, Math.max(0, li))} strokeWidth={1} />; });
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#22307a'], [0.4, '#7c6bb8'], [0.68, '#f4a58c'], [0.8, '#ffd9a0']]} /><G id="g" r s={[[0, '#ffd27a', 0.9], [0.3, '#ff9a4a', 0.4], [1, '#ff7a3a', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {seq(26, (i) => { const x = (i * 311) % W, y = (i * 97) % 330, s = 3 + (i % 3) * 2 + 1.5 * wave(t, 2, i * 0.2); return <path key={i} d={pl([[x, y - s], [x + s * 0.5, y], [x, y + s], [x - s * 0.5, y]])} fill="#fff" opacity={0.6} />; })}
      <path d={pl(seq(10, (i) => [430 + Math.cos(i / 10 * TAU) * 120, 640 + Math.sin(i / 10 * TAU) * 120]))} fill="#fff1c9" opacity={0.9} />
      {RG.map((g, k) => <g key={k}>{g.map((q, i) => <path key={i} d={q.p} fill={q.c} stroke={q.c} strokeWidth={1.2} />)}</g>)}
      <circle cx={TX} cy={360} r={560 + 30 * wave(t, 3)} fill="url(#g)" opacity={0.7} />
      {/* tangkai dan mangkuk bersegi */}
      {cup(610, 58, 1120, 34, '#f3dcae', '#6c4a63', 'a')}{seq(4, (i) => <React.Fragment key={i}>{cup(690 + i * 90, 60 - i * 4, 708 + i * 90, 60 - i * 4, '#ffcf5c', '#8f5a2a', `r${i}`)}</React.Fragment>)}
      {cup(470, 132, 610, 62, '#ffd877', '#8a4a2c', 'b')}{cup(440, 146, 474, 146, '#fff0b8', '#a8642f', 'c')}
      <path d={pl(seq(18, (i) => [TX + Math.cos(i / 18 * TAU) * 146, 440 + Math.sin(i / 18 * TAU) * 23]))} fill="#7a2f1e" />
      <g transform={`translate(${TX} 448)`}>{F.map((L, k) => <g key={k}>{L.slice(0, -1).map((a, i) => { const b = L[i + 1]; return <g key={i}><path d={pl([[a.a, a.y], [a.m, a.y + 8], [b.m, b.y], [b.a, b.y]])} fill={mix(FC[k][0], FC[k][2], i / 7)} stroke={mix(FC[k][0], FC[k][2], i / 7)} strokeWidth={1} /><path d={pl([[a.m, a.y + 8], [a.b, a.y], [b.b, b.y], [b.m, b.y]])} fill={mix(FC[k][1], FC[k][0], i / 7)} stroke={mix(FC[k][1], FC[k][0], i / 7)} strokeWidth={1} /></g>; })}</g>)}</g>
      {SPK.map(([a, p, c, k], i) => { const u = fr(p + t * k), x = TX + (a - 0.5) * 220 * (0.4 + u) + 60 * Math.sin(TAU * (u + c)), y = 340 - u * 420, s = 9 * (1 - u) * (0.5 + c); return <path key={i} d={pl([[x, y - s], [x + s * 0.7, y + s * 0.5], [x - s * 0.7, y + s * 0.5]])} fill={i % 2 ? '#ffd15c' : '#ff8438'} transform={`rotate(${u * 360} ${x} ${y})`} opacity={lerp(1, 0, u)} />; })}
    </Sv>
  );
};
