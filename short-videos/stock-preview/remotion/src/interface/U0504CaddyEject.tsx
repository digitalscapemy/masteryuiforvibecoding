// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** dulang cakera dikeluarkan dan diganti | dulang keluar masuk, tuil berayun | muka pelayan | depan | render licin | grafit, biru | kiri */
export const U0504CaddyEject: React.FC = () => {
  const t = useT();
  const k = hump(t, 0.16, 0.36, 0.6, 0.8), lv = hump(t, 0.06, 0.16, 0.82, 0.92), BX = [780, 1010, 1240, 1470], w = 196, h = 560, y0 = 270;
  const face = (x, i) => <g><rect x={x} y={y0} width={w} height={h} rx={12} fill="url(#fc)" /><rect x={x + 3} y={y0 + 3} width={w - 6} height={h - 6} rx={10} fill="none" stroke="#7c8796" strokeWidth={2.5} opacity={0.5} />{A(11, (r) => A(5, (c) => <path key={`${r}${c}`} d="M0 -12L10.4 -6V6L0 12L-10.4 6V-6Z" fill="#0b0d11" transform={`translate(${x + 42 + c * 28 + (r % 2) * 14 - 7} ${y0 + 190 + r * 27})`} />))}<circle cx={x + 40} cy={y0 + 510} r={9} fill={i === 1 && (k > 0.02) ? '#ff9a3d' : '#4fb0ff'} opacity={0.55 + 0.45 * wave(t, 5 + i, i * 0.3)} /><circle cx={x + 68} cy={y0 + 510} r={9} fill="#3df08f" opacity={i === 1 ? 1 - lv : 0.9} /></g>;
  const lever = (x, a) => <g transform={`translate(${x + w / 2} ${y0 + 150}) scale(1 ${Math.cos(a * 1.1)})`}><path d={`M-62 0V-112Q-62 -124 -50 -124H50Q62 -124 62 -112V0Z`} fill="url(#lv)" stroke="#9aa6b5" strokeWidth={3} /><rect x={-36} y={-96} width={72} height={26} rx={13} fill="#14171c" /><rect x={-40} y={-26} width={80} height={12} rx={6} fill="#4fb0ff" opacity={0.85} /></g>;
  return (
    <AbsoluteFill style={{background: '#15181d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.7" cy="0.3" r="0.9" c="#333b47,#1b1f26,#0c0e11" /><LG id="fc" h c="#3a424d,#56606e,#333a44,#2a3039" /><LG id="lv" c="#77828f,#4a5360,#363d47" /><LG id="ch" c="#4a535f,#2b313a,#1a1e24" /><LG id="sd" h c="#1d2127,#4b5461" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1230} cy={1000} rx={760} ry={60} fill="#000" opacity={0.6} />
        <rect x={720} y={190} width={1260} height={730} rx={26} fill="url(#ch)" /><rect x={723} y={193} width={1254} height={724} rx={24} fill="none" stroke="#8b96a5" strokeWidth={3} opacity={0.5} /><path d="M744 236H1940M744 876H1940" stroke="#0b0d11" strokeWidth={8} /><path d="M744 242H1940" stroke="#5f6a79" strokeWidth={2} />
        {BX.map((x, i) => <g key={i}><rect x={x - 9} y={y0 - 9} width={w + 18} height={h + 18} rx={16} fill="#07080a" />{i !== 1 && <>{face(x, i)}{lever(x, 0)}</>}</g>)}<g>{[0, 1].map((i) => <rect key={i} x={1710 + i * 110} y={270} width={90} height={560} rx={12} fill="#22272e" />)}</g>
        {k > 0.01 && A(6, (i) => <path key={i} d={`M${BX[1] + 20} ${y0 + 60 + i * 90}H${BX[1] + w - 20}`} stroke="#4fb0ff" strokeWidth={4} opacity={0.35 * k} />)}
        <g transform={`translate(${-190 * k} ${120 * k})`}><path d={`M${BX[1] + w} ${y0 + 8}L${BX[1] + w + 190 * k} ${y0 + 8 - 120 * k}V${y0 + h - 8 - 120 * k}L${BX[1] + w} ${y0 + h - 8}Z`} fill="url(#sd)" /><path d={`M${BX[1] + 8} ${y0}L${BX[1] + 8 + 190 * k} ${y0 - 120 * k}H${BX[1] + w + 190 * k}L${BX[1] + w} ${y0 + 6}Z`} fill="#6d7887" />{k > 0.4 && <path d={`M${BX[1] + w + 28} ${y0 + 80}L${BX[1] + w + 150 * k} ${y0 + 80 - 78 * k}V${y0 + 330 - 78 * k}L${BX[1] + w + 28} ${y0 + 330}Z`} fill="#c3ced9" opacity={cl((k - 0.4) * 3)} />}{face(BX[1], 1)}{lever(BX[1], lv)}</g>
      </svg>
    </AbsoluteFill>
  );
};
