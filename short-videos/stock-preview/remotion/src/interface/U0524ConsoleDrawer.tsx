// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** laci konsol rak ditarik keluar | laci keluar, skrin terbuka | rak | sisi | line art | putih, oren | kiri */
export const U0524ConsoleDrawer: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const o = hump(t, 0.06, 0.26, 0.76, 0.94), f = hump(t, 0.24, 0.4, 0.62, 0.78), DX = 560 * o, a = Math.PI * 0.46 * f, X0 = 900, Y = 690, hx2 = X0 - DX + 120, L = 360;
  const tip = [hx2 + 0 + L * Math.cos(Math.PI - a) * -1 * -1, 0];
  return (
    <AbsoluteFill style={{background: '#e8622a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.5" r="0.8" c="#f57f42,#e8622a,#c9481a" /><clipPath id="c"><rect x={0} y={0} width={X0 + 2} height={H} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(20, (i) => <circle key={i} cx={100 + i * 92} cy={1010} r={3.5} fill="#fff" opacity={0.35} />)}
        <g fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
          <path d="M900 90H1500V1000H900ZM1500 90L1640 150V960L1500 1000" /><path d="M900 130H1500M900 960H1500" strokeWidth={4} />
          {[150, 236, 322, 408, 494, 580].map((y, i) => <g key={y} strokeWidth={4}><rect x={926} y={y} width={548} height={70} rx={8} />{A(5, (j) => <rect key={j} x={946 + j * 52} y={y + 16} width={40} height={38} rx={5} />)}<path d={`M1230 ${y + 24}h90M1230 ${y + 44}h54`} />{[0, 1, 2].map((j) => <circle key={j} cx={1380 + j * 28} cy={y + 35} r={7} fill="#fff" fillOpacity={wave(t, 3 + ((i + j) % 4), i * 0.3 + j * 0.2) > 0 ? 1 : 0} />)}</g>)}
          <rect x={926} y={760} width={548} height={180} rx={8} strokeWidth={4} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${1020 + i * 180} 850)`} strokeWidth={4}><circle r={66} /><g transform={`rotate(${360 * t * 4})`}>{A(6, (j) => <path key={j} d="M0 -14Q34 -22 34 -54" transform={`rotate(${j * 60})`} />)}</g><circle r={14} /></g>)}
          <rect x={926} y={664} width={548} height={74} rx={8} fill="#b93f14" fillOpacity={0.35} />
          {o > 0.01 && <g clipPath="url(#c)"><path d={`M${X0 - DX} ${Y - 14}H${X0 + 60}V${Y + 36}H${X0 - DX}Z`} fill="#e8622a" /><path d={`M${X0 - DX + 60} ${Y + 12}H${X0 + 40}`} strokeWidth={4} strokeDasharray="1 22" /><path d={`M${X0 - DX} ${Y - 2}h-26v28h26`} />{A(Math.max(0, Math.floor(DX / 44) - 3), (i) => <path key={i} d={`M${X0 - DX + 160 + i * 44} ${Y - 14}v-9h28v9`} strokeWidth={4} />)}</g>}
          {f > 0.01 && (() => { const bx = X0 - DX + 60 + 440, by = Y - 18, th = Math.PI - a, c = Math.cos(th), s = Math.sin(th), e = [bx + 400 * c, by - 400 * s], n = [s * 22, c * 22]; const q = (u, v) => [bx + 400 * u * c + n[0] * v, by - 400 * u * s + n[1] * v]; return <g><path d={pts([q(0, 0), q(1, 0), q(1, 1), q(0, 1)])} fill="#e8622a" /><circle cx={bx} cy={by} r={11} fill="#fff" /><path d={`M${bx - 150} ${by - 2}A150 150 0 0 1 ${bx + 150 * c} ${by - 150 * s}`} strokeWidth={4} strokeDasharray="6 14" opacity={0.7} /></g>; })()}
        </g>
        <g opacity={hump(t, 0.36, 0.42, 0.6, 0.66)} transform={`translate(${190} ${150 + 20 * (1 - hump(t, 0.36, 0.42, 0.6, 0.66))})`}><rect width={470} height={290} rx={24} fill="#fff" /><path d="M300 288L380 288L400 350Z" fill="#fff" />{[0, 1, 2].map((i) => <circle key={i} cx={32 + i * 24} cy={32} r={7} fill="#e8622a" />)}{A(5, (i) => { const k = ss(0.4 + i * 0.03, 0.43 + i * 0.03, t); return <g key={i}><path d={`M34 ${76 + i * 40}l12 9l-12 9`} stroke="#e8622a" strokeWidth={6} fill="none" opacity={k} /><rect x={64} y={78 + i * 40} width={[260, 180, 320, 140, 220][i] * k} height={14} rx={7} fill={i % 2 ? '#f5b291' : '#e8622a'} /></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
