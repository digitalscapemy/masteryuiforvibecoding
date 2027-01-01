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
const X = 640, Y = 500;
/** televisyen kabinet kayu dengan iris berpusar: corak skrin berputar, tombol berpusing. */
export const Z0952TelevisorConsole: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="wd" s={[[0, '#a5623a'], [0.5, '#8a4c2a'], [1, '#6b381e']]} /><clipPath id="c"><path d={`M${X - 270} ${Y - 150}Q${X - 262} ${Y - 196} ${X - 216} ${Y - 200}Q${X} ${Y - 214} ${X + 150} ${Y - 200}Q${X + 194} ${Y - 196} ${X + 200} ${Y - 150}Q${X + 212} ${Y} ${X + 200} ${Y + 130}Q${X + 194} ${Y + 176} ${X + 150} ${Y + 180}Q${X} ${Y + 194} ${X - 216} ${Y + 180}Q${X - 262} ${Y + 176} ${X - 270} ${Y + 130}Q${X - 282} ${Y} ${X - 270} ${Y - 150}Z`} /></clipPath><RG id="gl" u={[X - 30, Y, 820]} s={[[0, '#ffe3b0', 0.55], [1, '#ffe3b0', 0]]} /></defs>
        <rect width={W} height={H} fill="#c9402f" />{rg(20, (i) => <path key={i} d={`M${i * 110 - 60} 0L${i * 110 - 10} 430L${i * 110 - 60} 860`} stroke="#b33426" strokeWidth={22} fill="none" />)}<rect width={W} height={H} fill="url(#gl)" opacity={0.75 + 0.15 * wave(t, 5)} /><rect y={860} width={W} height={220} fill="#4a2a1c" /><rect y={846} width={W} height={18} fill="#f0d9b0" /><ellipse cx={760} cy={975} rx={720} ry={70} fill="#e0a640" /><ellipse cx={760} cy={975} rx={600} ry={54} fill="none" stroke="#c9402f" strokeWidth={9} />
        {/* kabinet */}<path d={`M${X - 320} 790L${X - 372} 962h26L${X - 250} 790ZM${X + 330} 790L${X + 382} 962h-26L${X + 260} 790Z`} fill="#3f2012" /><rect x={X - 380} y={Y - 260} width={770} height={550} rx={44} fill="#2b130b" opacity={0.4} transform="translate(16 20)" /><rect x={X - 380} y={Y - 260} width={770} height={550} rx={44} fill="url(#wd)" />{rg(9, (i) => <path key={i} d={`M${X - 366} ${Y - 226 + i * 60}q200 ${i % 2 ? 16 : -14} 380 0t356 0`} stroke="#5a2e18" strokeWidth={4} fill="none" opacity={0.5} />)}<path d={`M${X - 318} ${Y - 236}H${X + 222}Q${X + 240} ${Y} ${X + 222} ${Y + 222}H${X - 318}Q${X - 336} ${Y} ${X - 318} ${Y - 236}Z`} fill="#f0d9b0" />
        <g clipPath="url(#c)"><rect x={X - 300} y={Y - 220} width={530} height={430} fill="#1f4a4e" /><g transform={`translate(${X - 35} ${Y - 10}) rotate(${-t * 360})`}>{rg(6, (k) => { const P = rg(26, (i) => pol(0, 0, 6 + i * i * 0.62, i * 0.2 + k * TAU / 6)), Q = rg(26, (i) => pol(0, 0, 6 + i * i * 0.62, i * 0.2 + k * TAU / 6 + 0.52)).reverse(); return <path key={k} d={pl([...P, ...Q])} fill={k % 2 ? '#f0d9b0' : '#e0a640'} />; })}</g>
          <circle cx={X - 35} cy={Y - 10} r={104} fill="#fff6e0" /><circle cx={X - 35 + 24 * wave(t, 1)} cy={Y - 10 + 12 * wave(t, 2)} r={66} fill="#c9402f" /><g transform={`translate(${X - 35 + 24 * wave(t, 1)} ${Y - 10 + 12 * wave(t, 2)}) rotate(${t * 120})`}>{rg(18, (i) => <path key={i} d="M0 -28V-60" stroke="#f0a640" strokeWidth={5} transform={`rotate(${i * 20})`} />)}</g><circle cx={X - 35 + 24 * wave(t, 1)} cy={Y - 10 + 12 * wave(t, 2)} r={27 + 6 * wave(t, 2)} fill="#1b1210" /><circle cx={X - 24 + 24 * wave(t, 1)} cy={Y - 24 + 12 * wave(t, 2)} r={9} fill="#fff" />
          {rg(44, (i) => <path key={i} d={`M${X - 300} ${Y - 214 + i * 10}H${X + 230}`} stroke="#000" strokeWidth={2.4} opacity={0.13} />)}<rect x={X - 300} y={Y - 290 + 560 * fr(t * 3)} width={530} height={54} fill="#fff" opacity={0.1} /></g><path d={`M${X - 246} ${Y - 90}Q${X - 244} ${Y - 168} ${X - 170} ${Y - 174}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.55} />
        {[[0, -150, 42], [0, -40, 42]].map(([, y, q], i) => <g key={i} transform={`translate(${X + 306} ${Y + y})`}><circle cx={4} cy={6} r={q} fill="#2b130b" opacity={0.5} /><circle r={q} fill="#f0d9b0" /><circle r={q - 12} fill="#e0a640" /><path d={`M0 0V${-q + 7}`} stroke="#3f2012" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i ? t * 360 : 120 * wave(t, 1)})`} /></g>)}{rg(7, (i) => <rect key={i} x={X + 262} y={Y + 48 + i * 22} width={88} height={11} rx={5} fill="#3f2012" />)}<circle cx={X + 306} cy={Y + 232} r={12} fill="#ff7a4a" opacity={0.5 + 0.5 * wave(t, 3)} />
        {/* antena */}<path d={`M${X - 60} ${Y - 262}a60 40 0 0 1 120 0Z`} fill="#3f2012" /><path d={`M${X - 10} ${Y - 296}L${X - 150 - 6 * wave(t, 2)} 62M${X + 10} ${Y - 296}L${X + 170 + 6 * wave(t, 2, 0.3)} 74`} stroke="#f0d9b0" strokeWidth={8} strokeLinecap="round" /><circle cx={X - 150 - 6 * wave(t, 2)} cy={62} r={12} fill="#e0a640" /><circle cx={X + 170 + 6 * wave(t, 2, 0.3)} cy={74} r={12} fill="#e0a640" />
        {/* lampu lantai */}<path d="M1300 960V430" stroke="#3f2012" strokeWidth={13} /><ellipse cx={1300} cy={964} rx={74} ry={13} fill="#3f2012" /><path d="M1196 440L1240 250H1360L1404 440Z" fill="#f0d9b0" /><path d="M1196 440L1240 250H1264L1232 440ZM1290 440L1292 250H1316L1326 440Z" fill="#e0a640" /><path d="M1196 440H1404L1560 860H1040Z" fill="#ffe3b0" opacity={0.16} />
      </svg>
    </AbsoluteFill>
  );
};
