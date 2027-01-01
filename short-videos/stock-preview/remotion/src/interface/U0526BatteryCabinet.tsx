// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kabinet bateri sandaran | sel mengisi dan menyusut bergilir | bilik kuasa | depan | infografik | limau, navy | kanan */
export const U0526BatteryCabinet: React.FC = () => {
  const t = useT();
  const lv = (i) => 0.5 + 0.44 * Math.sin(TAU * (t - i * 0.055)), c = (v) => v > 0.5 ? col('#ffd23f', '#a8e63c', (v - 0.5) * 2) : col('#ff6a4d', '#ffd23f', v * 2), X = 260, Y = 130;
  return (
    <AbsoluteFill style={{background: '#10213f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.35" cy="0.45" r="0.85" c="#21406f,#10213f,#091428" /></defs><rect width={W} height={H} fill="url(#bg)" />{A(20, (i) => A(11, (j) => <path key={`${i}${j}`} d={`M${i * 100 + 30} ${j * 100 + 34}h12M${i * 100 + 36} ${j * 100 + 28}v12`} stroke="#3b5f94" strokeWidth={2.5} opacity={0.5} />))}
        <rect x={X} y={Y} width={620} height={820} rx={36} fill="#050d1c" opacity={0.5} transform="translate(18 22)" /><rect x={X} y={Y} width={620} height={820} rx={36} fill="#e9eff6" /><rect x={X + 28} y={Y + 28} width={564} height={764} rx={20} fill="#1a3157" /><rect x={X + 40} y={Y + 820} width={90} height={22} fill="#8fa3bd" /><rect x={X + 490} y={Y + 820} width={90} height={22} fill="#8fa3bd" />
        {A(12, (i) => { const x = X + 62 + (i % 4) * 128, y = Y + 72 + Math.floor(i / 4) * 236, v = lv(i); return <g key={i}><rect x={x + 30} y={y - 16} width={44} height={20} rx={6} fill="#8fa3bd" /><rect x={x} y={y} width={104} height={196} rx={20} fill="#0d1c36" stroke="#8fa3bd" strokeWidth={6} /><clipPath id={`b${i}`}><rect x={x + 11} y={y + 11} width={82} height={174} rx={12} /></clipPath><g clipPath={`url(#b${i})`}><path d={`M${x} ${y + 190}V${y + 185 - 174 * v}` + A(9, (k) => `L${x + 11 + k * 10.3} ${(y + 185 - 174 * v + 5 * Math.sin(k * 0.9 + TAU * t * 4 + i)).toFixed(1)}`).join('') + `V${y + 190}Z`} fill={c(v)} /><rect x={x + 18} y={y + 11} width={14} height={174} fill="#fff" opacity={0.18} /></g>{Math.cos(TAU * (t - i * 0.055)) > 0 && <path d={`M${x + 58} ${y + 62}l-26 42h20l-8 32l30 -44h-20Z`} fill="#fff" opacity={0.95 * Math.min(1, Math.cos(TAU * (t - i * 0.055)) * 4)} />}</g>; })}
        <path d={`M${X + 620} 540H1010Q1040 540 1040 570V700Q1040 730 1070 730H1120`} stroke="#3b5f94" strokeWidth={22} fill="none" /><path d={`M${X + 620} 540H1010Q1040 540 1040 570V700Q1040 730 1070 730H1120`} stroke="#a8e63c" strokeWidth={10} fill="none" strokeDasharray="26 34" strokeDashoffset={-60 * 8 * t} strokeLinecap="round" />
        <g transform="translate(1120 620)"><rect width={280} height={230} rx={24} fill="#e9eff6" />{[0, 1, 2].map((i) => <g key={i}><rect x={20} y={20 + i * 66} width={240} height={56} rx={12} fill="#1a3157" />{A(5, (j) => <rect key={j} x={36 + j * 17} y={34 + i * 66} width={9} height={28} rx={3} fill="#3b5f94" />)}<circle cx={196} cy={48 + i * 66} r={8} fill="#a8e63c" opacity={0.6 + 0.4 * wave(t, 4, i * 0.3)} /><circle cx={226} cy={48 + i * 66} r={8} fill="#5fd0ff" opacity={0.6 + 0.4 * wave(t, 5, i * 0.2)} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
