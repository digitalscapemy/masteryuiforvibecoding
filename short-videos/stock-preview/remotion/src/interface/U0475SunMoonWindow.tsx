// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** tingkap kaca matahari dan bulan | sinar berputar, cahaya kaca berganti | dinding batu | depan | kaca warna | emas, biru | tepi */
export const U0475SunMoonWindow: React.FC = () => {
  const t = useT();
  const k = 0.5 + 0.5 * wave(t, 1), X = 960, Y = 540, R = 430, wed = (r0, r1, a, b) => { const c = (r, q) => `${(r * Math.cos(q)).toFixed(1)} ${(r * Math.sin(q)).toFixed(1)}`; return `M${c(r0, a)}L${c(r1, a)}A${r1} ${r1} 0 0 1 ${c(r1, b)}L${c(r0, b)}A${r0} ${r0} 0 0 0 ${c(r0, a)}Z`; };
  const S1 = ['#ffb52e', '#ff8a24', '#ffd35c', '#f26a2a'], M1 = ['#2f5fd0', '#1f3fa0', '#4f8cf0', '#3a2f9a'], rot = 0.45 * wave(t, 1);
  const gl = (c, s) => <g><path d={c} /></g>;
  return (
    <AbsoluteFill style={{background: '#17130f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="li" c="#fff6d8,#fff6d800" /><clipPath id="l"><rect x={X - R} y={Y - R} width={R} height={R * 2} /></clipPath><clipPath id="r"><rect x={X} y={Y - R} width={R} height={R * 2} /></clipPath><pattern id="tx" width="70" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><path d="M0 12Q18 2 35 12T70 12M0 44Q18 34 35 44T70 44" stroke="#fff" strokeWidth="3" fill="none" opacity=".13" /></pattern><RG id="wl" cx="0.5" cy="0.5" r="0.7" c="#4a4038,#2a241f,#17130f" /></defs>
        <rect width={W} height={H} fill="url(#wl)" />{A(9, (j) => A(9, (i) => <rect key={`${i}${j}`} x={i * 250 - (j % 2) * 125 + 4} y={j * 124 + 4} width={242} height={116} rx={6} fill="#000" opacity={0.12 + ((i * 7 + j * 3) % 5) * 0.03} />))}
        <circle cx={X - 200} cy={Y} r={760} fill="url(#li)" opacity={0.1 + 0.14 * k} /><circle cx={X} cy={Y} r={R + 46} fill="#5d5148" /><circle cx={X} cy={Y} r={R + 46} fill="none" stroke="#8a7a6c" strokeWidth={6} /><circle cx={X} cy={Y} r={R + 14} fill="#0e0b09" />
        <g stroke="#0e0b09" strokeWidth={9} strokeLinejoin="round">
        <g clipPath="url(#l)"><g transform={`translate(${X} ${Y})`}>{[[330, 430, 24, 0], [210, 330, 24, 0.5], [130, 210, 12, 0]].map(([a, b, n, o], j) => <g key={j}>{A(n, (i) => { const u = (i + o) * TAU / n + (j === 1 ? -rot : rot); return <path key={i} d={wed(a, b, u, u + TAU / n)} fill={col('#5a2c0c', S1[(i * (j + 1) + j) % 4 === 3 ? 3 : (i + j) % (n === 12 ? 3 : 4)], 0.55 + 0.45 * pulse(fr(i / n + t), 0.5, 0.25) * 1)} />; })}</g>)}<circle r={130} fill={col('#ffb52e', '#fff0a8', k)} /><circle r={76} fill={col('#ffd35c', '#fffbe0', k)} /></g></g>
        <g clipPath="url(#r)"><g transform={`translate(${X} ${Y})`}>{[[330, 430, 24, 0.5], [210, 330, 18, 0], [130, 210, 12, 0.5]].map(([a, b, n, o], j) => <g key={j}>{A(n, (i) => { const u = (i + o) * TAU / n + (j === 1 ? rot * 24 / 18 : -rot) ; return <path key={i} d={wed(a, b, u, u + TAU / n)} fill={col('#0b1240', M1[(i + j) % 4 === 3 && n === 18 ? 0 : (i + j) % (n === 18 ? 3 : 4)], 0.55 + 0.45 * pulse(fr(i / n - t), 0.5, 0.25))} />; })}</g>)}<circle r={130} fill={col('#8fa8e8', '#f2f6ff', 1 - k)} /><circle cx={52} cy={-16} r={92} fill="#1f3fa0" /></g></g>
        <path d={`M${X} ${Y - R}V${Y + R}`} strokeWidth={15} />{[[-280, -250], [280, 250], [290, -240], [-280, 260]].map(([x, y], i) => <path key={i} d="M0 -34L9 -9L34 0L9 9L0 34L-9 9L-34 0L-9 -9Z" fill={x < 0 ? '#fff0a8' : '#dfe9ff'} strokeWidth={6} transform={`translate(${X + x} ${Y + y})`} />)}</g>
        <circle cx={X} cy={Y} r={R} fill="url(#tx)" /><path d={`M${X - 330} ${Y - 190}A380 380 0 0 1 ${X - 120} ${Y - 360}`} stroke="#fff" strokeWidth={18} opacity={0.22} fill="none" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
