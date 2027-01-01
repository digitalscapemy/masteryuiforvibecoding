import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Isometrik: petak jagung berselang desmodium ungu, sempadan rumput gajah; gelombang tolak (ungu) dan tarik (kuning). */
const P = (x: number, y: number, z = 0) => [960 + (x - y) * 0.84, 600 + (x + y) * 0.46 - z];
export const G0783PushPullField: React.FC = () => {
  const t = useT();
  const pl: {d: number; el: React.ReactNode}[] = []; const add = (x: number, y: number, el: (p: number[]) => React.ReactNode) => pl.push({d: x + y, el: el(P(x, y))});
  R(5, (i) => R(6, (j) => add(-240 + i * 120, -245 + j * 98, (p) => { const g = 3 * Math.sin(TAU * (2 * t - p[0] / 900)); return <g key={`c${i}${j}`} transform={`translate(${p[0]} ${p[1]}) rotate(${g}) scale(1.5)`}><path d="M0 0V-96" stroke="#4f9a34" strokeWidth={7} strokeLinecap="round" />{[[-26, 1], [-44, -1], [-62, 1], [-78, -1]].map(([h, d], k) => <path key={k} d={`M0 ${h}C${d * 14} ${h - 24} ${d * 34} ${h - 20} ${d * 42} ${h + 7}C${d * 30} ${h - 7} ${d * 14} ${h - 6} 0 ${h + 7}Z`} fill={k % 2 ? '#5fb040' : '#7cc454'} />)}<path d="M3 -44q15 -12 13 -34q-15 7 -13 34z" fill="#ffd23c" /><path d="M0 -94l-7 -19M0 -94v-22M0 -94l7 -19" stroke="#e8c46a" strokeWidth={4} strokeLinecap="round" /></g>; })));
  R(4, (i) => R(11, (j) => add(-180 + i * 120, -258 + j * 51, (p) => <g key={`d${i}${j}`} transform={`translate(${p[0]} ${p[1]}) rotate(${4 * wave(t, 1, j * 0.1 + i * 0.2)}) scale(1.35)`}><ellipse cy={-6} rx={19} ry={11} fill="#3f8a4a" /><circle cx={-9} cy={-15} r={7} fill="#a86fe0" /><circle cx={7} cy={-18} r={7} fill="#c48ff2" /><circle cx={0} cy={-9} r={6} fill="#8f54cc" /></g>)));
  const nap = (x: number, y: number, k: string) => add(x, y, (p) => { const g = 5 * Math.sin(TAU * (2 * t - p[0] / 700)); return <g key={k} transform={`translate(${p[0]} ${p[1]})`}>{[-34, -17, 0, 17, 34].map((a, q) => <path key={q} d={`M-6 4C-7 -40 -3 -84 0 ${-118 - (q === 2 ? 15 : 0)}C3 -84 7 -40 6 4Z`} fill={['#b9cf3c', '#d3e05a', '#a3bf30', '#c9d94a', '#b9cf3c'][q]} transform={`rotate(${a + g})`} />)}</g>; });
  R(17, (i) => { nap(-370 + i * 46, -365, `a${i}`); nap(-370 + i * 46, 365, `b${i}`); if (i > 0 && i < 16) { nap(-365, -370 + i * 46, `e${i}`); nap(365, -370 + i * 46, `f${i}`); } });
  pl.sort((a, b) => a.d - b.d);
  const Mo = (x: number, y: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>{[-1, 1].map((d) => <path key={d} d="M0 0C12 -34 54 -44 56 -22C56 -4 24 8 0 4ZM0 4C20 8 36 22 28 32C16 38 4 20 0 4Z" fill="#fff0d9" stroke="#8a5a34" strokeWidth={4} transform={`scale(${d * (0.3 + 0.7 * Math.abs(Math.sin(TAU * (t * 16 + k * 0.3))))} 1)`} />)}<ellipse rx={5} ry={17} fill="#8a5a34" /></g>;
  const ri = (q: number) => pa(R(48, (i) => { const a = i / 48 * TAU, c = Math.cos(a), s = Math.sin(a), m = 1 / (Math.abs(c) ** 4 + Math.abs(s) ** 4) ** 0.25; return P(c * q * m, s * q * m, 50); }));
  return (
    <Sv bg="#fbf4df">
      <defs><G id="b" r c={['#fffdf4', '#f6ecd0 1 .6', '#e3d6ae']} /></defs><rect width={W} height={H} fill="url(#b)" />
      <path d={pa([P(-440, 440), P(440, 440), P(440, 440, -46), P(-440, 440, -46)])} fill="#a8703f" /><path d={pa([P(440, -440), P(440, 440), P(440, 440, -46), P(440, -440, -46)])} fill="#8a5830" /><path d={pa([P(-440, -440), P(440, -440), P(440, 440), P(-440, 440)])} fill="#c9a05f" /><path d={pa([P(-410, -410), P(410, -410), P(410, 410), P(-410, 410)])} fill="#8fb04a" /><path d={pa([P(-310, -310), P(310, -310), P(310, 310), P(-310, 310)])} fill="#a8703f" />{R(5, (i) => <path key={i} d={pa([P(-266 + i * 120, -290), P(-214 + i * 120, -290), P(-214 + i * 120, 290), P(-266 + i * 120, 290)])} fill="#8f5c32" />)}
      {pl.map((p) => p.el)}
      {[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <g key={i} fill="none" strokeLinecap="round" opacity={hp(u)}><path d={ri(90 + 210 * u)} stroke="#fff" strokeWidth={17} strokeDasharray="21 19" opacity={0.85} /><path d={ri(90 + 210 * u)} stroke="#a04fe8" strokeWidth={10} strokeDasharray="21 19" /></g>; })}
      {[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <path key={i} d={ri(640 - 230 * u)} fill="none" stroke="#f2a80c" strokeWidth={9} strokeDasharray="5 19" strokeLinecap="round" opacity={0.95 * hp(u)} />; })}
      {R(8, (i) => { const u = fr(t + i / 8), a = i * 0.785 + 0.3, q = u < 0.5 ? mix(120, 380, ss(0, 0.5, u)) : 380 + 26 * Math.sin((u - 0.5) * 40), p = P(Math.cos(a + u * 0.6) * q * 1.1, Math.sin(a + u * 0.6) * q * 1.1, 130 + 46 * hp(Math.min(1, u * 2)) - 30 * ss(0.5, 1, u)); return <g key={i} opacity={Math.min(1, u * 8, (1 - u) * 6)}>{Mo(p[0], p[1], 0.9, i)}</g>; })}
    </Sv>
  );
};
