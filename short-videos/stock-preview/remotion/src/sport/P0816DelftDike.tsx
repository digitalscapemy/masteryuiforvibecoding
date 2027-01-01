import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, C, L, mod, P2, rnd, S} from './kit1720';

/** Panel jubin seramik biru putih: kincir angin di benteng, basikal melintas. */
const D = '#16429a', M = '#4f7fd0', Lg = '#a9c4ee', WH = '#f5f8fc';
const Mill: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={D} strokeWidth={4} strokeLinejoin="round">
  <path d="M-62 0L-40 -210H40L62 0Z" fill={Lg} /><path d="M8 0L6 -210H40L62 0Z" fill={M} stroke="none" opacity={0.7} /><path d="M-96 -58H96L84 -78H-84Z" fill={WH} /><path d={L(arr(13, (i) => [-90 + i * 15, i % 2 ? -58 : -36]))} fill="none" strokeWidth={3} /><path d="M-52 -208C-50 -262 50 -262 52 -208Z" fill={D} /><path d="M-16 0V-36A16 16 0 0 1 16 -36V0Z" fill={D} />{[[-14, -110], [16, -150], [-10, -180]].map(([u, v], i) => <rect key={i} x={u - 8} y={v} width={16} height={18} fill={WH} strokeWidth={3} />)}
  <g transform={`translate(0 -222) rotate(${a})`}>{[0, 90, 180, 270].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M0 0V-212" strokeWidth={8} /><path d="M2 -40H44V-208H2Z" fill={WH} strokeWidth={3} />{arr(6, (i) => <path key={i} d={`M2 ${-64 - i * 26}H44`} strokeWidth={2.5} />)}<path d="M23 -40V-208" strokeWidth={2.5} /></g>)}<circle r={12} fill={D} /></g></g>;
export const P0816DelftDike: React.FC = () => {
  const t = useT(), TS = 180;
  return <S bg={WH}>
    <defs><pattern id="h" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><path d="M0 4H9" stroke={M} strokeWidth={2} /></pattern><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.55} /><stop offset="0.35" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#0b2a66" stopOpacity={0.1} /></linearGradient></defs>
    {/* awan berus */}
    {arr(4, (i) => { const x = mod(i / 4 + t) * 2600 - 340, y = 150 + (i * 83) % 150; return <g key={i} transform={`translate(${x} ${y})`} stroke={D} fill={WH} strokeWidth={4}><path d="M-170 40C-200 10 -160 -26 -120 -10C-110 -60 -40 -66 -20 -28C10 -70 90 -56 92 -10C140 -24 180 10 150 40Z" /><path d="M-140 40C-110 20 -60 22 -40 40M10 40C30 16 90 16 110 40" fill="none" strokeWidth={3} /><path d="M-160 40H150L130 56H-130Z" fill="url(#h)" stroke="none" /></g>; })}
    {/* ufuk, gereja dan pokok */}
    <path d={C([[-20, 600], [300, 590], [700, 604], [1200, 590], [1940, 600]]) + 'V760H-20Z'} fill={Lg} /><g stroke={D} strokeWidth={3} fill={WH}><path d="M1020 596V520H1096V596ZM1050 520V440L1066 396L1082 440V520Z" /><path d="M1046 440H1086" /></g>{rnd(4, 15, (r, i) => <g key={i} stroke={D} strokeWidth={3}><path d={`M${60 + i * 128} 604v-34`} /><path d={C(arr(7, (k) => [60 + i * 128 + Math.cos((k / 7) * TAU) * (20 + r() * 14), 552 + Math.sin((k / 7) * TAU) * (20 + r() * 12)] as P2), true)} fill={i % 2 ? M : Lg} /></g>)}
    <Mill x={1560} y={722} s={1.36} a={t * 180} /><Mill x={1180} y={690} s={0.72} a={t * 180 + 30} /><Mill x={330} y={700} s={0.86} a={t * 180 + 60} />
    {/* benteng */}
    <path d={C([[-20, 716], [500, 700], [1000, 712], [1940, 704]]) + 'V850H-20Z'} fill={WH} stroke={D} strokeWidth={5} /><path d={C([[-20, 760], [500, 744], [1000, 756], [1940, 748]]) + 'V850H-20Z'} fill="url(#h)" />
    {arr(6, (i) => { const x = mod(i / 6 + t) * 2280 - 180; return <Bike key={i} x={x} y={714 - 8 * Math.sin((x / 1920) * 3.6)} s={0.52} kind="city" fender={D} a={t * 360 * 7} k={t * 360 * 3 + i * 60} n={10} c={{f: D, tire: D, rim: WH, sp: D, seat: D, bar: D, metal: M}} />; })}
    {/* air dan rumput */}
    <rect x={-10} y={850} width={1940} height={240} fill={WH} />{rnd(9, 64, (r, i) => { const y = 866 + (i / 64) * 210, w = 60 + r() * 150; return <path key={i} d={`M${r() * 1900 - 60 + 44 * wave(t, 1 + (i % 2), r())} ${y}q${w / 4} -9 ${w / 2} 0t${w / 2} 0`} stroke={i % 3 ? M : D} strokeWidth={3 + (i / 64) * 3} fill="none" strokeLinecap="round" />; })}
    <g transform={`translate(${720 + 60 * wave(t, 1)} 940) rotate(${1.5 * wave(t, 2)})`} stroke={D} strokeWidth={4}><path d="M-120 0H130L96 40H-90Z" fill={M} /><path d="M10 0V-190" strokeWidth={6} /><path d="M18 -184C90 -140 110 -70 104 -14H18Z" fill={WH} /><path d="M2 -170C-50 -120 -76 -60 -80 -14H2Z" fill={Lg} /></g>
    {rnd(6, 54, (r, i) => { const x = i * 36 + r() * 20, h = 50 + r() * 80; return <path key={i} d={`M${x} 1090q${6 * wave(t, 2, x / 500)} ${-h * 0.5} ${10 + 12 * wave(t, 2, x / 500)} ${-h}`} stroke={i % 2 ? D : M} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    {/* nat jubin dan hiasan sudut */}
    {arr(12, (i) => arr(7, (j) => <g key={i + '-' + j} transform={`translate(${i * TS - 30} ${j * TS - 90})`}><rect width={TS} height={TS} fill="url(#gl)" stroke="#c6d0de" strokeWidth={5} /><path d="M6 30Q24 24 30 6M150 6Q156 24 174 30M174 150Q156 156 150 174M30 174Q24 156 6 150" stroke={M} strokeWidth={3.5} fill="none" opacity={0.75} /><path d="M6 6h12l-12 12zM174 6v12l-12 -12zM174 174h-12l12 -12zM6 174v-12l12 12z" fill={D} opacity={0.7} /></g>))}
  </S>;
};
