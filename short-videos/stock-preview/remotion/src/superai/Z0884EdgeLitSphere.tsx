// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const N = 13, R = 235, PH = 285, DX = 36, DY = -11, X0 = 1060, Y0 = 590;
/** kepingan akrilik berukir membentuk sfera bercahaya tepi: cahaya melintas keping demi keping. */
export const Z0884EdgeLitSphere: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[1270, 540, 1250]} s={[[0, '#1d2c5c'], [0.5, '#101a3b'], [1, '#060a1a']]} /><LG id="gd" s={[[0, '#ffe7a6'], [0.5, '#c8923a'], [1, '#6d4714']]} /><LG id="sh" u={[-180, -330, 180, 330]} s={[[0, '#cfe0ff', 0.2], [0.5, '#cfe0ff', 0.03], [1, '#cfe0ff', 0.12]]} /><RG id="g" s={[[0, '#ffd98a', 0.6], [1, '#ffd98a', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(9, (i) => <path key={i} d={`M1250 1080L${1250 + (i - 4) * 330} -40`} stroke="#c8923a" strokeWidth={3} opacity={0.13} />)}{rg(3, (i) => <path key={i} d={`M${1250 - 560 - i * 40} 1080V${420 - i * 60}A${560 + i * 40} ${560 + i * 40} 0 0 1 ${1250 + 560 + i * 40} ${420 - i * 60}V1080`} fill="none" stroke="#c8923a" strokeWidth={4 - i} opacity={0.3 - i * 0.07} />)}
        <circle cx={1274} cy={470} r={520} fill="url(#g)" opacity={0.4 + 0.1 * wave(t, 2)} />
        {/* tapak */}<path d={`M${X0 - 240} 910L${X0 + N * DX + 130} ${910 + N * DY + 30}L${X0 + N * DX + 190} ${960 + N * DY + 40}L${X0 - 190} 1000Z`} fill="#0a1128" /><path d={`M${X0 - 230} 880L${X0 + N * DX + 30} ${880 + N * DY - 30}L${X0 + N * DX + 190} ${930 + N * DY}L${X0 - 150} 950Z`} fill="#24335f" /><path d={`M${X0 - 150} 950L${X0 + N * DX + 190} ${930 + N * DY}V${975 + N * DY}L${X0 - 150} 1000Z`} fill="url(#gd)" /><path d={`M${X0 - 230} 880L${X0 - 150} 950V1000L${X0 - 230} 926Z`} fill="#8a5f22" />
        {rg(N, (n) => N - 1 - n).map((i) => { const d = (i - (N - 1) / 2) / ((N - 1) / 2) * 0.97, q = R * Math.sqrt(Math.max(0.02, 1 - d * d)), x = X0 + i * DX, y = Y0 + i * DY - 20, k = Math.exp(-(((fr(t * 2) * 1.5 - 0.25 - (N - 1 - i) / (N - 1)) / 0.13) ** 2)), b = 0.42 + 0.58 * k, M = `matrix(0.5 0.3 0 1 ${x} ${y})`;
          return <g key={i} transform={M}><rect x={-PH} y={-PH} width={2 * PH} height={2 * PH} rx={14} fill="url(#sh)" stroke="#a9c0f0" strokeWidth={2.5} strokeOpacity={0.4} /><path d={`M${-PH} ${PH}H${PH}`} stroke="#ffe7a6" strokeWidth={9} opacity={b} /><circle r={q} fill="#ffd98a" opacity={0.07 * b + 0.05 * k} /><circle r={q} fill="none" stroke="#ffb84d" strokeWidth={18} opacity={0.2 * b} /><circle r={q} fill="none" stroke="#ffd98a" strokeWidth={6} opacity={b} /><circle r={q} fill="none" stroke="#fffbe6" strokeWidth={2.5} opacity={b} />{q > 90 && <g stroke="#ffd98a" strokeWidth={3} opacity={b * 0.75} fill="none"><circle r={q * 0.62} strokeDasharray="10 12" />{rg(12, (j) => { const a = pol(0, 0, q * 0.7, j * TAU / 12 + i * 0.13), e = pol(0, 0, q * 0.92, j * TAU / 12 + i * 0.13); return <path key={j} d={`M${a[0]} ${a[1]}L${e[0]} ${e[1]}`} />; })}</g>}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
