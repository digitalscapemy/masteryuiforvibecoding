// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const SX = 1060, SY = 490, SR = 300;
/** osiloskop lama dengan jejak Lissajous hijau: jejak berputar. */
export const Z0917OscilloscopeTrace: React.FC = () => {
  const t = useT();
  const LJ = (ph, k = 1) => pl(rg(241, (i) => { const u = i / 240 * TAU; return [SX + 205 * k * Math.sin(3 * u + ph), SY + 205 * k * Math.sin(2 * u)]; }), 1), ph = TAU * t;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#8d7a62'], [1, '#5f4f3e']]} /><LG id="bx" s={[[0, '#aeb8b2'], [0.5, '#8d9992'], [1, '#68746e']]} /><RG id="sc" u={[SX - 40, SY - 60, 380]} s={[[0, '#1f5238'], [0.6, '#0c2b1c'], [1, '#04140c']]} /><LG id="wd" s={[[0, '#a3683a'], [1, '#5f3a1e']]} /><RG id="kn" c={[0.38, 0.32, 0.8]} s={[[0, '#6b6b6b'], [0.5, '#2b2b2d'], [1, '#111']]} /><clipPath id="c"><circle cx={SX} cy={SY} r={SR} /></clipPath><RG id="gl" u={[SX, SY, 620]} s={[[0.4, '#6bffa0', 0.28], [1, '#6bffa0', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(8, (i) => <path key={i} d={`M${i * 250} 0V880`} stroke="#4b3d2e" strokeWidth={6} opacity={0.35} />)}<rect y={880} width={W} height={200} fill="url(#wd)" /><rect y={880} width={W} height={10} fill="#c98a56" /><ellipse cx={1200} cy={940} rx={640} ry={34} fill="#24140a" opacity={0.5} />
        <rect x={690} y={130} width={1040} height={790} rx={44} fill="#4b5650" /><rect x={690} y={118} width={1040} height={790} rx={44} fill="url(#bx)" /><path d="M734 126H1686" stroke="#dfe7e2" strokeWidth={6} strokeLinecap="round" /><path d="M980 118v-34h460v34" fill="none" stroke="#3a3f3c" strokeWidth={22} strokeLinejoin="round" />{[[730, 158], [1690, 158], [730, 868], [1690, 868]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={13} fill="#dfe7e2" /><path d={`M${x - 8} ${y - 5}l16 10`} stroke="#4b5650" strokeWidth={4} /></g>)}
        <circle cx={SX} cy={SY} r={SR + 50} fill="#2f3532" /><circle cx={SX} cy={SY} r={SR + 36} fill="#151a17" /><circle cx={SX} cy={SY} r={SR} fill="url(#sc)" />
        <g clipPath="url(#c)"><path d={rg(13, (i) => `M${SX - 300 + i * 50} ${SY - 300}V${SY + 300}M${SX - 300} ${SY - 300 + i * 50}H${SX + 300}`).join('')} stroke="#4fc07f" strokeWidth={1.6} opacity={0.3} /><path d={`M${SX - 300} ${SY}H${SX + 300}M${SX} ${SY - 300}V${SY + 300}`} stroke="#4fc07f" strokeWidth={2.5} opacity={0.5} />{rg(61, (i) => <path key={i} d={`M${SX - 300 + i * 10} ${SY - 6}v12M${SX - 6} ${SY - 300 + i * 10}h12`} stroke="#4fc07f" strokeWidth={1.4} opacity={0.5} />)}
          {[5, 4, 3, 2, 1].map((k) => <path key={k} d={LJ(ph - k * 0.05)} fill="none" stroke="#4fff95" strokeWidth={5} opacity={0.2 - k * 0.03} />)}<path d={LJ(ph)} fill="none" stroke="#4fff95" strokeWidth={22} opacity={0.16} /><path d={LJ(ph)} fill="none" stroke="#6bffa8" strokeWidth={8} opacity={0.85} /><path d={LJ(ph)} fill="none" stroke="#eafff2" strokeWidth={3} />{(() => { const u = TAU * fr(t * 9), x = SX + 205 * Math.sin(3 * u + ph), y = SY + 205 * Math.sin(2 * u); return <circle cx={x} cy={y} r={11} fill="#f4fff8" />; })()}
          <rect x={SX - 300} y={SY - 340 + 680 * fr(t * 2)} width={600} height={50} fill="#8fffc0" opacity={0.05} /></g>
        <path d={`M${SX - 240} ${SY - 110}A264 264 0 0 1 ${SX - 90} ${SY - 248}`} stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.22} /><circle cx={SX} cy={SY} r={620} fill="url(#gl)" />
        {[[1510, 260, 46, 1], [1630, 260, 46, -1], [1510, 410, 46, 2], [1630, 410, 46, -1], [1570, 590, 72, 1]].map(([x, y, q, k], i) => <g key={i}>{rg(11, (j) => { const a = pol(x, y, q + 9, (-225 + j * 27) / 57.3), b = pol(x, y, q + 18, (-225 + j * 27) / 57.3); return <path key={j} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#2f3532" strokeWidth={3.5} />; })}<circle cx={x + 5} cy={y + 9} r={q} fill="#2f3532" opacity={0.5} /><circle cx={x} cy={y} r={q} fill="url(#kn)" /><g transform={`rotate(${110 * wave(t, 1, k * 0.13 + i * 0.2)} ${x} ${y})`}><path d={`M${x} ${y - q * 0.3}V${y - q * 0.86}`} stroke="#f5efe0" strokeWidth={7} strokeLinecap="round" /></g></g>)}
        {[1480, 1540, 1600, 1660].map((x, i) => <g key={x}><rect x={x - 13} y={724} width={26} height={50} rx={9} fill="#2f3532" /><rect x={x - 9} y={i % 2 ? 729 : 747} width={18} height={22} rx={6} fill="#dfe7e2" /><circle cx={x} cy={806} r={10} fill={['#ff6a4a', '#ffc23c', '#5fff9a', '#ffc23c'][i]} opacity={0.35 + 0.65 * (0.5 + 0.5 * wave(t, 2, i / 4))} /></g>)}{[800, 900, 1220, 1320].map((x) => <g key={x}><circle cx={x} cy={862} r={19} fill="#dfe7e2" /><circle cx={x} cy={862} r={9} fill="#151a17" /></g>)}
        <path d={`M800 862C760 1000 560 960 430 1010T120 1000`} fill="none" stroke="#1b1b1d" strokeWidth={13} strokeLinecap="round" /><path d={`M900 862C880 1040 660 1040 470 1050`} fill="none" stroke="#a8342a" strokeWidth={11} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
