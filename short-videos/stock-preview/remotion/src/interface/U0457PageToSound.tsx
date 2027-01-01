// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

const BL = [[0, 0, 420, 40, 0], [0, 64, 300, 40, 0], [0, 136, 460, 150, 1], [0, 314, 460, 18, 2], [0, 348, 430, 18, 2], [0, 382, 380, 18, 2], [0, 430, 218, 120, 1], [242, 430, 218, 120, 1], [0, 580, 460, 18, 2], [0, 614, 300, 18, 2]];

/** blok halaman bertukar jadi gelombang suara | garis bacaan turun, bar suara keluar | halaman | sisi | infografik | nila, koral | bawah */
export const U0457PageToSound: React.FC = () => {
  const t = useT();
  const y0 = 220, sc = y0 - 20 + 690 * t, am = (u) => { const yy = ((u % 1) + 1) % 1 * 690 - 20; const b = BL.find((q) => yy >= q[1] - 6 && yy <= q[1] + q[3] + 6); return b ? [1, 0.6, 0.85][b[4]] : 0.1; };
  return (
    <AbsoluteFill style={{background: '#23204f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" d c="#2e2a68,#1b183f" /><LG id="sc" c="#ff8a7a00,#ff8a7a66" /><LG id="br" h c="#ff8a7a,#ffc27a,#8fa2ff,#8fa2ff00" /><clipPath id="pg"><rect x={140} y={150} width={580} height={770} rx={36} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect x={160} y={176} width={580} height={770} rx={36} fill="#0d0b28" opacity={0.5} /><rect x={140} y={150} width={580} height={770} rx={36} fill="#f6f2ff" />
        <g clipPath="url(#pg)">{BL.map(([x, y, w, h, k], i) => { const a = pulse(t, (y + h / 2 + 20) / 690, 0.04 + h / 2600); return <g key={i}><rect x={200 + x} y={y0 + y} width={w} height={h} rx={k === 1 ? 20 : 9} fill={col(['#4a45a0', '#c9c4f2', '#a8a2dd'][k], '#ff8a7a', a)} />{k === 1 && <path d={`M${200 + x + w * 0.2} ${y0 + y + h * 0.78}L${200 + x + w * 0.42} ${y0 + y + h * 0.35}L${200 + x + w * 0.58} ${y0 + y + h * 0.6}L${200 + x + w * 0.68} ${y0 + y + h * 0.46}L${200 + x + w * 0.84} ${y0 + y + h * 0.78}Z`} fill="#fff" opacity={0.7} />}</g>; })}<g opacity={Math.min(1, t * 14, (1 - t) * 14)}><rect x={140} y={sc - 90} width={580} height={90} fill="url(#sc)" /><rect x={140} y={sc - 3} width={580} height={7} fill="#ff6f5e" /></g></g>
        <path d={`M720 ${sc}C800 ${sc} 790 540 850 540`} fill="none" stroke="#ff6f5e" strokeWidth={7} strokeLinecap="round" opacity={Math.min(1, t * 14, (1 - t) * 14)} /><circle cx={720} cy={sc} r={14} fill="#ff6f5e" opacity={Math.min(1, t * 14, (1 - t) * 14)} />
        <g>{A(46, (i) => { const q = t - i / 46 * 0.5, h = 16 + 400 * am(q) * Math.abs(0.5 * Math.sin(i * 1.7 - TAU * t * 6) + 0.5 * Math.sin(i * 0.63 + TAU * t * 3)) * Math.min(1, (i + 2) / 8); return <rect key={i} x={862 + i * 23} y={540 - h / 2} width={13} height={h} rx={6.5} fill={col(i < 16 ? '#ff8a7a' : '#ffc27a', i < 16 ? '#ffc27a' : '#8fa2ff', i < 16 ? i / 16 : (i - 16) / 30)} opacity={1 - i / 50} />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
