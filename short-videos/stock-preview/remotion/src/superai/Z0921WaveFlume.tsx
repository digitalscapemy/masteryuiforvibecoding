// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const X0 = 180, X1 = 1740, T = 420, B = 860;
/** tangki ombak berdinding kaca dengan dayung: dayung menolak, ombak merambat, pelampung. */
export const Z0921WaveFlume: React.FC = () => {
  const t = useT();
  const am = (x) => 46 * (1 - 0.72 * ss(1250, 1700, x)) * ss(300, 420, x), h = (x) => 560 + am(x) * Math.sin(TAU * ((x - 360) / 420 - 2 * t)) + 0.16 * am(x) * Math.sin(TAU * ((x - 360) / 210 - 4 * t) + 1.5), P = rg(131, (i) => { const x = 350 + i * (X1 - 358) / 130; return x <= X1 - 8 ? [x, h(x)] : [X1 - 8, h(X1 - 8)]; }), pa = 15 * Math.sin(TAU * (-2 * t) + 0.3), bx = 1010, sl = Math.atan((h(bx + 12) - h(bx - 12)) / 24) * 34;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f7fafc'], [1, '#dbe6ee']]} /><LG id="wa" s={[[0, '#4fb4e8', 0.85], [1, '#135a9c', 0.95]]} /><LG id="w2" s={[[0, '#9fdcf7', 0.75], [1, '#2f86c4', 0.6]]} /><LG id="st" s={[[0, '#dfe7ed'], [1, '#93a5b3']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={960} width={W} height={120} fill="#c3d2dc" /><rect y={960} width={W} height={6} fill="#fff" /><ellipse cx={960} cy={985} rx={860} ry={20} fill="#4b6170" opacity={0.25} />
        {[260, 720, 1190, 1660].map((x) => <g key={x}><rect x={x - 22} y={B + 20} width={44} height={96} fill="url(#st)" /><rect x={x - 44} y={966} width={88} height={14} rx={5} fill="#6d8190" /></g>)}
        <rect x={X0} y={T} width={X1 - X0} height={B - T} fill="#e9f4fa" />
        <path d={`${pl(P.map((p) => [p[0], p[1] - 15]), 0)}L${X1 - 8} ${B}H350Z`} fill="url(#w2)" />
        {/* orbit zarah */}<path d={`${pl(P, 0)}L${X1 - 8} ${B}H${350 + 60 * Math.sin(pa / 57.3)}Z`} fill="url(#wa)" />{rg(8, (i) => rg(3, (j) => { const x = 470 + i * 156, y = 630 + j * 76, k = am(x) * Math.exp(-j * 0.75) * 0.8, a = TAU * ((x - 360) / 420 - 2 * t); return <g key={`${i}${j}`}><ellipse cx={x} cy={y} rx={k} ry={k * (1 - j * 0.2)} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="4 6" opacity={0.5} /><circle cx={x - k * Math.cos(a)} cy={y + k * (1 - j * 0.2) * Math.sin(a)} r={7 - j} fill="#fff" opacity={0.95} /></g>; }))}
        <path d={pl(P, 0)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.9} strokeLinecap="round" />
        {/* pantai peredam */}<path d={`M1520 ${B}L${X1 - 8} 600V${B}Z`} fill="#8fa5b3" /><path d={`M1520 ${B}L${X1 - 8} 600`} stroke="#dfe9ef" strokeWidth={9} />{rg(9, (i) => <circle key={i} cx={1570 + i * 18} cy={B - 12 - i * 19} r={5} fill="#5f7786" />)}
        {/* pelampung */}<g transform={`translate(${bx} ${h(bx)}) rotate(${sl})`}><path d="M-46 -4H46L30 40H-30Z" fill="#e8402f" /><path d="M-46 -4H46L42 8H-42Z" fill="#ff8a76" /><rect x={-7} y={-86} width={14} height={84} fill="#fff" stroke="#9fb0bc" strokeWidth={2} /><path d="M7 -84L62 -66L7 -48Z" fill="#e8402f" /><circle cy={-96} r={11} fill="#ffc23c" opacity={0.5 + 0.5 * wave(t, 4)} /></g><path d={`M${bx} ${h(bx) + 40}Q${bx + 40} ${(h(bx) + B) / 2} ${bx} ${B - 6}`} stroke="#0f3f6e" strokeWidth={4} fill="none" /><rect x={bx - 26} y={B - 18} width={52} height={18} rx={4} fill="#3b4c58" />
        {/* dayung */}<g transform={`rotate(${pa} 350 ${B - 6})`}><rect x={336} y={370} width={26} height={B - 380} rx={9} fill="#e8402f" /><rect x={336} y={370} width={9} height={B - 380} rx={4} fill="#ff8a76" /><circle cx={349} cy={400} r={15} fill="#fff" /></g><circle cx={350} cy={B - 6} r={17} fill="#3b4c58" />{(() => { const px = 349 + (B - 406) * Math.sin(pa / 57.3), py = B - 6 - (B - 406) * Math.cos(pa / 57.3); return <g><path d={`M${px} ${py}L120 ${py}`} stroke="#8fa5b3" strokeWidth={15} strokeLinecap="round" /><rect x={50} y={py - 46} width={120} height={92} rx={14} fill="#3b4c58" /><rect x={66} y={py - 30} width={88} height={12} rx={6} fill="#6d8190" /></g>; })()}
        <path d={`M${X0} ${T - 10}V${B}H${X1}V${T - 10}`} fill="none" stroke="#7f97a6" strokeWidth={14} strokeLinejoin="round" /><path d={`M${X0 - 20} ${B + 2}H${X1 + 20}V${B + 30}H${X0 - 20}Z`} fill="url(#st)" />{[560, 960, 1360].map((x) => <path key={x} d={`M${x} ${T}V${B}`} stroke="#7f97a6" strokeWidth={6} opacity={0.5} />)}<path d={`M${X0 + 40} ${T + 20}L${X0 + 200} ${T + 20}L${X0 + 80} ${B - 20}H${X0 + 40}Z`} fill="#fff" opacity={0.25} />
      </svg>
    </AbsoluteFill>
  );
};
