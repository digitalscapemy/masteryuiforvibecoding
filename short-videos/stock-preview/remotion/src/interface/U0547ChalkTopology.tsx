// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const RG2 = (d, s) => { const r = mulberry32(s); return d.replace(/-?\d+(\.\d+)?/g, (v) => (+v + (r() - 0.5) * 3).toFixed(1)); };
const ND2 = [['cl', 560, 250], ['rt', 560, 500], ['sv', 300, 760], ['sv', 560, 780], ['sv', 820, 760], ['db', 1020, 500]], LK = [[0, 1, 'M560 330Q556 380 560 430'], [1, 2, 'M500 540Q380 590 320 660'], [1, 3, 'M560 560Q566 620 560 680'], [1, 4, 'M620 540Q740 590 800 660'], [4, 5, 'M880 720Q980 680 1010 590']];

/** rajah sambungan pelayan kapur | garis dilukis, denyut bergerak | papan hitam | depan | kapur | hijau papan, putih | kanan */
export const U0547ChalkTopology: React.FC = () => {
  const t = (useT() + 0.7) % 1;
  const o = (i) => hump(t, 0.02 + i * 0.05, 0.1 + i * 0.05, 0.92, 0.985), lk = (i) => hump(t, 0.12 + i * 0.05, 0.19 + i * 0.05, 0.92, 0.985), cs = {fill: 'none', stroke: '#f4f1e4', strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round'};
  const D2 = {cl: 'M-96 36A42 42 0 0 1 -84 -46A66 66 0 0 1 36 -66A50 50 0 0 1 104 4A36 36 0 0 1 84 38Z', rt: 'M-86 -36H86V40H-86ZM-60 2H-20M-34 -12L-20 2L-34 16M60 2H20M34 -12L20 2L34 16', sv: 'M-70 -88H70V90H-70ZM-70 -28H70M-70 32H70M-50 -58H0M-50 2H0M-50 62H0', db: 'M-76 -66A76 24 0 1 0 76 -66A76 24 0 1 0 -76 -66V66A76 24 0 0 0 76 66V-66M-76 -22A76 24 0 0 0 76 -22M-76 22A76 24 0 0 0 76 22'};
  return (
    <AbsoluteFill style={{background: '#24493d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.45" cy="0.45" r="0.85" c="#35695a,#24493d,#163229" /><pattern id="ck" width="260" height="260" patternUnits="userSpaceOnUse">{A(46, (i) => <path key={i} d={`M${(i * 97) % 260} ${(i * 61) % 260}l${30 - i % 40} ${8 - i % 15}`} stroke="#fff" strokeWidth={2 + i % 4} opacity=".025" />)}</pattern></defs>
        <rect width={W} height={H} fill="#8a5a34" /><rect x={34} y={34} width={1852} height={990} fill="url(#bg)" /><rect x={34} y={34} width={1852} height={990} fill="url(#ck)" /><path d="M200 900Q600 820 1000 900T1700 860" stroke="#fff" strokeWidth={90} opacity={0.03} fill="none" strokeLinecap="round" /><rect x={34} y={34} width={1852} height={990} fill="none" stroke="#5f3b1e" strokeWidth={10} /><rect y={1024} width={W} height={56} fill="#a46c40" /><rect y={1024} width={W} height={10} fill="#c48a58" />{[[260, '#f4f1e4', 90], [380, '#f7d35c', 70], [1500, '#8fd0f0', 80]].map(([x, c, w]) => <rect key={x} x={x} y={1008} width={w} height={20} rx={9} fill={c} />)}
        {LK.map(([, , d], i) => { const k = lk(i); return <g key={i} opacity={k > 0.01 ? 1 : 0}><path d={RG2(d, i + 3)} {...cs} stroke="#f7d35c" pathLength={100} strokeDasharray={`${100 * k} 200`} opacity={0.9} /><path d={RG2(d, i + 30)} {...cs} strokeWidth={2.5} stroke="#f7d35c" pathLength={100} strokeDasharray={`${100 * k} 200`} opacity={0.5} /><path d={d} {...cs} strokeWidth={15} stroke="#ffffff" pathLength={100} strokeDasharray="1 200" strokeDashoffset={-100 * fr(t * 5 + i * 0.3)} opacity={k > 0.98 ? 0.95 : 0} /></g>; })}
        {ND2.map(([k, x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={o(i) > 0.01 ? 1 : 0}>{[0, 1].map((j) => <path key={j} d={RG2(D2[k], i * 7 + j + 1).replace(/(A[\d. -]+?) [\d.-]+ [\d.-]+ [\d.-]+ /g, '$1 ')} {...cs} strokeWidth={j ? 2.5 : 7} opacity={j ? 0 : 0.95} d={D2[k]} pathLength={100} strokeDasharray={`${100 * o(i)} 200`} />)}<path d={D2[k]} {...cs} strokeWidth={2.5} transform="translate(5 -4) rotate(.6)" pathLength={100} strokeDasharray={`${100 * o(i)} 200`} opacity={0.5} />{k === 'sv' && o(i) > 0.9 && [-58, 2, 62].map((q, j) => <circle key={j} cx={42} cy={q} r={9} fill={['#8ff0b0', '#f7d35c', '#ff9a8a'][j]} opacity={0.45 + 0.5 * wave(t, 4, j * 0.3 + i * 0.2)} />)}</g>)}
        <g {...cs} stroke="#8fd0f0" strokeWidth={5} opacity={0.85}><path d="M180 640H940V900H180Z" strokeDasharray="22 16" pathLength={undefined} opacity={hump(t, 0.4, 0.5, 0.92, 0.985)} /><path d="M1110 420Q1180 380 1200 320M1170 334L1202 316L1212 352" opacity={hump(t, 0.5, 0.56, 0.92, 0.985)} /></g>
      </svg>
    </AbsoluteFill>
  );
};
