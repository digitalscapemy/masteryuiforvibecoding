// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const BY = 740, GP = 240;
/** kiub bit bercahaya di tali sawat melalui gerbang imbas: kiub bergerak bertukar warna. */
export const Z0924BitConveyor: React.FC = () => {
  const t = useT();
  const s = t * 4 * GP;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#1f3d35'], [1, '#10221d']]} /><LG id="br" s={[[0, '#ffe2a0'], [0.35, '#c98f3e'], [1, '#6b4315']]} /><LG id="bh" h s={[[0, '#8a5a1e'], [0.35, '#ffe2a0'], [0.7, '#b57a2c'], [1, '#5d3a10']]} /><LG id="bm" s={[[0, '#a8ffd0', 0.75], [1, '#a8ffd0', 0.08]]} />{[['#ffe0a0', '#ff9a2c', '#b85408'], ['#dfffe9', '#3fe08a', '#0f7a48']].map((q, i) => <React.Fragment key={i}><LG id={`f${i}`} s={[[0, q[1]], [1, q[2]]]} /><RG id={`h${i}`} s={[[0, q[1], 0.55], [1, q[1], 0]]} /></React.Fragment>)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(11, (j) => rg(13, (i) => <rect key={`${i}${j}`} x={i * 164 - (j % 2) * 82} y={j * 66} width={156} height={58} rx={4} fill={hs(i, j) > 0.5 ? '#2a4d43' : '#254439'} opacity={0.6} />))}<rect y={920} width={W} height={160} fill="#0c1a16" />
        {[[0, 190], [0, 250]].map(([x, y], i) => <g key={i}><rect x={0} y={y} width={W} height={26} fill="url(#br)" opacity={0.85} />{[300, 900, 1600].map((q) => <rect key={q} x={q - 16} y={y - 6} width={32} height={38} rx={5} fill="url(#bh)" />)}</g>)}{[[480, 220, 62], [1500, 220, 50]].map(([x, y, q], i) => <g key={i}><circle cx={x} cy={y} r={q + 12} fill="url(#bh)" /><circle cx={x} cy={y} r={q} fill="#fbf0d5" />{rg(9, (k) => { const a = pol(x, y, q - 8, (150 + k * 30) / 57.3), b = pol(x, y, q - 18, (150 + k * 30) / 57.3); return <path key={k} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#4b2f10" strokeWidth={4} />; })}<path d={`M${x} ${y}V${y - q + 20}`} stroke="#c23a1e" strokeWidth={6} strokeLinecap="round" transform={`rotate(${80 * wave(t, 1, i * 0.4) + 10 * wave(t, 5, i * 0.2)} ${x} ${y})`} /><circle cx={x} cy={y} r={7} fill="#4b2f10" /></g>)}
        {/* gerbang belakang */}<path d={`M850 ${BY}V470A110 110 0 0 1 1070 470V${BY}`} fill="none" stroke="#5d3a10" strokeWidth={56} /><path d={`M880 ${BY}L905 480H1015L1040 ${BY}Z`} fill="url(#bm)" opacity={0.65 + 0.35 * wave(t, 4)} />
        {/* tali sawat */}<rect x={-20} y={BY + 2} width={W + 40} height={104} fill="#33210c" /><rect x={-20} y={BY} width={W + 40} height={18} fill="#4b3218" />{rg(34, (i) => <rect key={i} x={((i * 60 + s) % 2040) - 60} y={BY} width={6} height={18} fill="#8a6a3c" />)}{rg(9, (i) => <g key={i} transform={`translate(${60 + i * 228} ${BY + 62}) rotate(${s / 40 * 57.3 * 0 + t * 360 * 4})`}><circle r={40} fill="url(#br)" /><circle r={26} fill="#33210c" />{rg(4, (k) => <rect key={k} x={-5} y={-34} width={10} height={68} fill="#c98f3e" transform={`rotate(${k * 45})`} />)}<circle r={10} fill="#ffe2a0" /></g>)}<rect x={-20} y={BY + 104} width={W + 40} height={16} fill="url(#br)" />{[200, 740, 1180, 1720].map((x) => <rect key={x} x={x - 17} y={BY + 118} width={34} height={90} fill="url(#bh)" />)}
        {rg(10, (i) => { const x = -240 + ((i * GP + s) % (10 * GP)), g = ss(930, 990, x), y = BY - 4, z = 70; const F = (k) => <g><circle cx={x} cy={y - 62} r={150} fill={`url(#h${k})`} /><path d={pl([[x - z, y - 96], [x + 16, y - 96], [x + 16, y], [x - z, y]])} fill={`url(#f${k})`} /><path d={pl([[x - z, y - 96], [x - z + 40, y - 130], [x + 56, y - 130], [x + 16, y - 96]])} fill={['#ffe0a0', '#dfffe9'][k]} /><path d={pl([[x + 16, y - 96], [x + 56, y - 130], [x + 56, y - 34], [x + 16, y]])} fill={['#b85408', '#0f7a48'][k]} /><path d={pl([[x - z, y - 96], [x + 16, y - 96], [x + 56, y - 130]], 0)} stroke="#fff" strokeWidth={4} fill="none" opacity={0.75} />{rg(9, (q) => <rect key={q} x={x - z + 14 + (q % 3) * 21} y={y - 82 + Math.floor(q / 3) * 24} width={14} height={14} rx={3} fill="#fff" opacity={k ? 0.9 : hs(i % 5, q) > 0.45 ? 0.85 : 0.2} />)}</g>; return <g key={i}><ellipse cx={x} cy={BY + 4} rx={90} ry={8} fill="#000" opacity={0.4} /><g opacity={1 - g}>{F(0)}</g><g opacity={g}>{F(1)}</g></g>; })}
        {/* gerbang hadapan */}<path d={`M826 ${BY + 8}V470A134 134 0 0 1 1094 470V${BY + 8}`} fill="none" stroke="url(#bh)" strokeWidth={40} /><path d={`M844 ${BY}V470A116 116 0 0 1 1076 470V${BY}`} fill="none" stroke="#a8ffd0" strokeWidth={6} opacity={0.5 + 0.5 * wave(t, 4)} />{rg(9, (i) => { const a = pol(960, 470, 134, Math.PI + (i + 0.5) / 9 * Math.PI); return <circle key={i} cx={a[0]} cy={a[1]} r={9} fill={fr(t * 4 - i / 9) < 0.4 ? '#dfffe9' : '#5d3a10'} />; })}<rect x={790} y={BY - 6} width={76} height={34} rx={6} fill="url(#br)" /><rect x={1054} y={BY - 6} width={76} height={34} rx={6} fill="url(#br)" />{rg(5, (i) => { const k = fr(t * 2 + i / 5); return <circle key={i} cx={960 + 14 * wave(t, 2, i * 0.3)} cy={318 - 130 * k} r={14 + 34 * k} fill="#dfe9e2" opacity={0.3 * Math.sin(Math.PI * k)} />; })}<rect x={936} y={304} width={48} height={40} rx={6} fill="url(#bh)" />
      </svg>
    </AbsoluteFill>
  );
};
