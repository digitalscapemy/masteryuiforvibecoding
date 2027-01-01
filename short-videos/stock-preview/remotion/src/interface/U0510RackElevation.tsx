// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** lukisan pandangan depan rak | garis dimensi dilukis, unit muncul | kertas pelan | depan | blueprint | biru, putih | kanan */
export const U0510RackElevation: React.FC = () => {
  const t = (useT() + 0.78) % 1;
  const X = 520, Y = 130, w = 430, U = 41, UN = [[1, 'sw'], [1, 'pp'], [2, 'sv'], [2, 'sv'], [1, 'sw'], [4, 'st'], [3, 'fn'], [2, 'sv'], [3, 'up']], dw = (a, b) => hump(t, a, b, 0.9, 0.98); let u = 0.4;
  const rows = UN.map(([h, k], i) => { const y = Y + 30 + u * U; u += h; return [y, h * U - 7, k, dw(0.1 + i * 0.065, 0.2 + i * 0.065)]; });
  return (
    <AbsoluteFill style={{background: '#17468f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.4" cy="0.4" r="0.9" c="#2561b5,#17468f,#0e3068" /></defs><rect width={W} height={H} fill="url(#bg)" /><path d={A(49, (i) => `M${i * 40} 0V1080`).join('') + A(28, (i) => `M0 ${i * 40}H1920`).join('')} stroke="#fff" strokeWidth={1} opacity={0.1} /><path d={A(10, (i) => `M${i * 200} 0V1080`).join('') + A(6, (i) => `M0 ${i * 200}H1920`).join('')} stroke="#fff" strokeWidth={2} opacity={0.14} />
        <rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
        <g fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"><path d={`M${X - 30} ${Y}H${X + w + 30}V${Y + 850}H${X - 30}ZM${X - 8} ${Y + 20}V${Y + 830}M${X + w + 8} ${Y + 20}V${Y + 830}`} pathLength={100} strokeDasharray={`${100 * dw(0.01, 0.16)} 200`} />{A(20, (i) => <g key={i} strokeWidth={2.5} opacity={dw(0.1, 0.2)}><circle cx={X - 19} cy={Y + 46 + i * U} r={5} /><circle cx={X + w + 19} cy={Y + 46 + i * U} r={5} /></g>)}
          {rows.map(([y, h, k, q], i) => <g key={i} opacity={Math.min(1, q * 3)}><rect x={X} y={y} width={w} height={h} rx={5} pathLength={100} strokeDasharray={`${100 * q} 200`} /><g strokeWidth={3} opacity={ss(0.5, 1, q)}>{k === 'sw' && A(16, (j) => <rect key={j} x={X + 20 + j * 21} y={y + 10} width={14} height={h - 20} />)}{k === 'pp' && A(14, (j) => <circle key={j} cx={X + 30 + j * 27} cy={y + h / 2} r={8} />)}{k === 'sv' && <>{A(8, (j) => <rect key={j} x={X + 18 + j * 34} y={y + 12} width={26} height={h - 24} />)}<circle cx={X + 320} cy={y + h / 2} r={11} /><path d={`M${X + 348} ${y + 22}h60M${X + 348} ${y + h - 22}h40`} /></>}{k === 'st' && A(24, (j) => <rect key={j} x={X + 18 + (j % 6) * 66} y={y + 12 + Math.floor(j / 6) * 35} width={58} height={28} />)}{k === 'fn' && [0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${X + 62 + j * 102} ${y + h / 2}) rotate(${360 * t * 2})`}><circle r={42} />{A(6, (b) => <path key={b} d="M0 0Q20 -16 14 -38" transform={`rotate(${b * 60})`} />)}</g>)}{k === 'up' && <><path d={`M${X + 60} ${y + 22}l-20 38h26l-10 34l34 -44h-26l10 -28Z`} />{A(6, (j) => <rect key={j} x={X + 130 + j * 46} y={y + 26} width={34} height={h - 52} />)}</>}</g></g>)}</g>
        <g stroke="#ffd76a" strokeWidth={4} fill="none"><path d={`M${X - 150} ${Y}H${X - 50}M${X - 150} ${Y + 850}H${X - 50}`} opacity={dw(0.1, 0.2)} /><path d={`M${X - 110} ${Y + 4}V${Y + 846}`} pathLength={100} strokeDasharray={`${100 * dw(0.18, 0.5)} 200`} /><path d={`M${X - 124} ${Y + 28}L${X - 110} ${Y + 4}L${X - 96} ${Y + 28}M${X - 124} ${Y + 822}L${X - 110} ${Y + 846}L${X - 96} ${Y + 822}`} opacity={dw(0.44, 0.52)} /><path d={`M${X + w + 60} ${rows[5][0]}h110M${X + w + 60} ${rows[5][0] + rows[5][1]}h110`} opacity={dw(0.56, 0.62)} /><path d={`M${X + w + 130} ${rows[5][0] + 4}v${rows[5][1] - 8}`} pathLength={100} strokeDasharray={`${100 * dw(0.6, 0.74)} 200`} /><path d={`M${X + w + 50} ${rows[2][0] + 36}L${X + w + 180} ${rows[2][0] - 20}H${X + w + 330}`} pathLength={100} strokeDasharray={`${100 * dw(0.34, 0.5)} 200`} /></g>
        <circle cx={X + w + 348} cy={rows[2][0] - 20} r={13} fill="#ffd76a" opacity={dw(0.48, 0.52)} />{[0, 1].map((i) => <rect key={i} x={X + w + 196} y={rows[2][0] - 64 + i * 18} width={(120 - i * 40) * dw(0.5, 0.6)} height={8} rx={4} fill="#fff" opacity={0.75} />)}
        <g transform="translate(1560 880)" fill="none" stroke="#fff" strokeWidth={4} opacity={0.6}><rect width={280} height={120} /><path d="M0 40H280M140 40V120" /></g>
      </svg>
    </AbsoluteFill>
  );
};
