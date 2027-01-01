// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** skru masuk ke nat rak | pemutar skru berputar, skru maju | rel rak | makro | keratan rentas | besi, jingga | kiri */
export const U0502CageNutScrew: React.FC = () => {
  const t = useT();
  const k = ss(0.06, 0.44, t) - ss(0.56, 0.94, t), ro = k * 8, sx = mx(1330, 1090, k), Y = 540;
  const scr = <g><path d={'M0 -46H300' + 'V46H0Z'} fill="url(#st)" />{A(14, (i) => { const x = fr(i / 14 - ro / 14 * 1) * 300; return <path key={i} d={`M${x} -46Q${x + 15} 0 ${x + 8} 46L${x + 20} 46Q${x + 28} 0 ${x + 12} -46Z`} fill="#39434c" opacity={0.75 * Math.min(1, x / 16, (300 - x) / 16)} />; })}<path d="M0 -46L-26 -30V30L0 46Z" fill="#8d98a1" /><path d="M300 -96H330Q378 -60 378 0Q378 60 330 96H300Z" fill="url(#hd)" /></g>;
  return (
    <AbsoluteFill style={{background: '#dfe4e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" d c="#eef1f2,#cdd5d8" /><LG id="st" c="#6d7983,#eef3f6,#a5b0b8,#4f5a63" /><LG id="hd" c="#7d8992,#ffffff,#b3bec6,#58636c" /><LG id="rl" h c="#3f4a54,#66737e,#3b454e" /><LG id="hn" c="#ffb066,#f27a1f,#b34f0a" /><pattern id="ht" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="16" fill="#1f262c" opacity=".35" /></pattern><pattern id="hg" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="5" height="16" fill="#7a5210" opacity=".45" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <Sh x={1130} y={1000} rx={700} ry={60} o={0.25} />
        <g>{[[-20, 400], [680, 420]].map(([y, h], i) => <g key={i}><rect x={1010} y={y} width={74} height={h} fill="url(#rl)" /><rect x={1010} y={y} width={74} height={h} fill="url(#ht)" /><rect x={1010} y={y} width={74} height={h} fill="none" stroke="#1f262c" strokeWidth={5} /></g>)}</g>
        <g stroke="#5f430f" strokeWidth={5} strokeLinejoin="round">{[-1, 1].map((s) => <g key={s} transform={`translate(0 ${Y}) scale(1 ${s})`}><path d="M830 50H1010V150H830Z" fill="#e0aa3e" /><path d="M830 50H1010V150H830Z" fill="url(#hg)" /><path d="M800 168H980V190H1000V150H1100V188H1120V128H1010V150H800Z" fill="#b7c1c9" stroke="#39434c" /></g>)}</g>
        {[-1, 1].map((s) => A(12, (i) => <path key={`${s}${i}`} d={`M${834 + i * 15} ${Y + s * 50}l7.5 ${-s * 9}l7.5 ${s * 9}Z`} fill="#e0aa3e" />))}
        {[-1, 1].map((s) => <g key={s}><rect x={1124} y={s < 0 ? Y - 210 : Y + 60} width={34} height={150} fill="#8fa0ac" stroke="#39434c" strokeWidth={5} /><rect x={1124} y={s < 0 ? Y - 210 : Y + 60} width={34} height={150} fill="url(#ht)" /></g>)}
        <g transform={`translate(${sx - 230} ${Y})`}>{scr}
          <g transform="translate(366 0)"><path d="M0 -14L40 -22H330V22H40L0 14Z" fill="url(#st)" /><rect x={330} y={-34} width={40} height={68} fill="#39434c" /><path d="M370 -60Q390 -78 430 -78H780Q830 -78 830 0Q830 78 780 78H430Q390 78 370 60Z" fill="url(#hn)" />{A(7, (i) => { const a = Math.sin(TAU * (i / 7 + ro * 0.5)), c = Math.cos(TAU * (i / 7 + ro * 0.5)); return c > 0 ? <path key={i} d={`M430 ${a * 66}H770`} stroke="#8a3c06" strokeWidth={12 * c} opacity={0.55} strokeLinecap="round" /> : null; })}</g></g>
        {k > 0.02 && k < 0.98 && [0, 1].map((i) => <path key={i} d={`M${sx + 250} ${Y - 130}A${52} 130 0 0 1 ${sx + 250} ${Y + 130}`} stroke="#f27a1f" strokeWidth={9} fill="none" strokeDasharray="60 400" strokeDashoffset={-(t < 0.5 ? 1 : -1) * fr(k * 4 + i / 2) * 330} strokeLinecap="round" opacity={0.7} />)}
      </svg>
    </AbsoluteFill>
  );
};
