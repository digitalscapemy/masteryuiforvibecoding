import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Lapisan dakwat: rabung bertindih, lautan kabus mengalir di celahnya dengan kala berlainan. */
const RG = [[330, 60, 300, '#b9c4d6', 0.4], [430, 70, 250, '#93a5bf', 1.9], [545, 84, 290, '#6c84a3', 3.1], [690, 96, 340, '#46617f', 0.9], [880, 110, 420, '#22384f', 2.4]].map((a) => a as [number, number, number, string, number]);
const f = (i: number, x: number) => { const [y, a, l, , p] = RG[i]; return y - a * Math.sin(x / l + p) - a * 0.34 * Math.sin(x / (l * 0.37) + p * 2) - a * 0.1 * Math.sin(x / 41 + p); };
export const G0645ValleyFog: React.FC = () => {
  const t = useT();
  const Fog = (y: number, h: number, k: number, n: number, i: number) => { const P0 = W + 800; return <g key={`f${i}`}>{R(n, (j) => { const x = fr(j / n + k * t) * P0 - 400, yy = y + 20 * Math.sin(j * 2.3) + 9 * wave(t, 1, j * 0.2); return <ellipse key={j} cx={x} cy={yy} rx={430} ry={h * (0.8 + 0.3 * Math.sin(j * 1.7))} fill="url(#fg)" />; })}<rect x={-10} y={y} width={W + 20} height={170} fill="url(#fl)" /></g>; };
  return (
    <Sv bg="#e8e4e6">
      <defs><G id="sk" c={['#aebfd6', '#dfdfe6 1 .35', '#fbe6c6 1 .75', '#ffdca0']} /><G id="fg" r c={['#ffffff .95', '#fff8ec .6 .5', '#ffffff 0']} /><G id="fl" c={['#ffffff 0', '#fffaf0 .55 .4', '#ffffff 0']} /><G id="sn" r c={['#fffdf2', '#fff0c0 .8 .2', '#ffdf9a 0']} />{RG.map((g, i) => <G key={i} id={`r${i}`} c={[g[3], g[3] + ' 1 .35', '#fdf3e4 .2']} />)}</defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={1330} cy={285} r={330} fill="url(#sn)" />
      {RG.map((g, i) => <g key={i}><path d={wl(-10, W + 10, 120, (x) => f(i, x)) + 'V1100H-10Z'} fill={i > 2 ? g[3] : `url(#r${i})`} />
        {i === 2 && R(44, (j) => { const x = 20 + j * 44, y = f(i, x); return <path key={j} d={`M${x - 5} ${y + 6}Q${x - 7} ${y - 16} ${x} ${y - 30 - (j % 3) * 8}Q${x + 7} ${y - 16} ${x + 5} ${y + 6}Z`} fill={g[3]} opacity={(j * 7) % 5 < 2 ? 1 : 0} />; })}
        {i >= 3 && R(i === 3 ? 30 : 20, (j) => { const o = i === 3 ? 26 : 40, d = wl(-10, W + 10, 70, (x) => f(i, x) + 18 + j * o * 0.62 + (j * j) * 0.5 + 8 * Math.sin(x / 200 + j * 0.4)); return <path key={j} d={d} fill="none" stroke={i === 3 ? '#6f8ba6' : '#3f5a72'} strokeWidth={i === 3 ? 5 : 9} strokeDasharray={i === 3 ? '7 9' : '13 15'} strokeLinecap="round" opacity={0.65} />; })}
        {i === 3 && [[420, 1], [470, 1.25], [516, 0.9], [1500, 1.1], [1546, 0.8]].map(([x, s], j) => <path key={j} d={`M${x - 13 * s} ${f(i, x) + 10}Q${x - 18 * s} ${f(i, x) - 50 * s} ${x + 3 * wave(t, 1, j * 0.2)} ${f(i, x) - 104 * s}Q${x + 18 * s} ${f(i, x) - 50 * s} ${x + 13 * s} ${f(i, x) + 10}Z`} fill="#2b4562" />)}
        {i === 3 && <g transform={`translate(1180 ${f(3, 1180)})`}><path d="M-60 20V-34H30V20Z" fill="#2b4562" /><path d="M-70 -30L-15 -62L40 -30Z" fill="#1e3247" /><path d="M30 20V-76H62V20Z" fill="#2b4562" /><path d="M26 -74L46 -98L66 -74Z" fill="#1e3247" /><rect x={-44} y={-20} width={14} height={17} fill="#ffd98a" /><rect x={-10} y={-20} width={14} height={17} fill="#ffd98a" /></g>}
        {i < 4 && Fog(RG[i][0] + 100 + i * 14, 52 + i * 9, [1, -1, 1, -1][i], [6, 7, 6, 7][i], i)}</g>)}
      {R(6, (i) => { const u = fr(t + i / 6), x = 300 + 1100 * u + i * 20, y = 250 + 50 * Math.sin(i * 2) - 60 * u, w = 8 * wave(t, 9, i * 0.2); return <path key={i} d={`M${x - 20} ${y - w}Q${x - 8} ${y - 7} ${x} ${y}Q${x + 8} ${y - 7} ${x + 20} ${y - w}`} stroke="#3f5a72" strokeWidth={4} fill="none" strokeLinecap="round" opacity={hp(u)} />; })}
    </Sv>
  );
};
