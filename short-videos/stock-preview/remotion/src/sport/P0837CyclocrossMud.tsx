import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, C, G, lerp, mod, P2, rnd, S} from './kit1720';

/** Felt stop-motion: basikal siklokros melompat halangan papan berlumpur. */
const felt = (seed: number, x: number, y: number, rx: number, ry: number, n = 9) => C(rnd(seed, n, (r, i) => { const a = (i / n) * TAU, k = 0.88 + r() * 0.24; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k] as P2; }), true);
const St: React.FC<{d: string; f: string; s?: string; w?: number}> = ({d, f, s = '#fff', w = 3}) => <><path d={d} fill="#1f2a18" opacity={0.3} transform="translate(7 10)" /><path d={d} fill={f} /><path d={d} fill="none" stroke={s} strokeWidth={w} strokeDasharray="13 9" opacity={0.5} /></>;
export const P0837CyclocrossMud: React.FC = () => {
  const t0 = useT(), t = Math.floor(t0 * 120 + 1e-6) / 120;
  const jx = (q: number) => lerp(-320, 2240, q), jump = (x: number) => { let h = 0, r = 0; for (const b of [700, 1240]) { const d = (x - b) / 300; if (Math.abs(d) < 1) { h = 250 * (1 - d * d); r = 24 * d; } } return [h, r]; };
  return <S bg="#b9cdbf">
    <defs><G id="s" s={[[0, '#8fb0b4'], [1, '#d9e2cf']]} /><pattern id="f" width={9} height={9} patternUnits="userSpaceOnUse"><path d="M1 2l3 2M6 7l2 -3M2 8l2 -1" stroke="#000" strokeWidth={1} opacity={0.14} /><path d="M5 1l2 1M1 5l2 1" stroke="#fff" strokeWidth={1} opacity={0.2} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    {[[280, 170, 1.1], [900, 110, 0.9], [1560, 190, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${36 * Math.round(4 * wave(t, 1, i * 0.3)) / 4} 0)`}><St d={felt(i + 2, x, y, 170 * s, 50 * s)} f="#eef1ea" s="#a9bdb9" /></g>)}
    {rnd(3, 13, (r, i) => { const x = i * 155 + r() * 40, h = 200 + r() * 130; return <g key={i}><rect x={x - 9} y={640 - 60} width={18} height={90} fill="#6f5138" /><St d={`M${x} ${620 - h}L${x + 78} 620Q${x} 640 ${x - 78} 620Z`} f={i % 2 ? '#4d7a53' : '#3c6547'} s="#a9cfa0" /></g>; })}
    <St d={C([[-30, 660], [300, 610], [760, 660], [1240, 620], [1960, 656]]) + 'V1100H-30Z'} f="#7ba05b" s="#c9e0a4" w={4} />
    {/* pita pagar */}
    {arr(7, (i) => <rect key={i} x={60 + i * 300} y={640} width={12} height={92} rx={4} fill="#f2ead6" />)}<path d={C(arr(7, (i) => [66 + i * 300, 660 + (i % 2) * 3] as P2).flatMap((p, i) => (i < 6 ? [p, [p[0] + 150, 678 + 6 * wave(t, 3, i * 0.2)] as P2] : [p])))} stroke="#d94f43" strokeWidth={15} fill="none" /><path d={C(arr(7, (i) => [66 + i * 300, 660 + (i % 2) * 3] as P2).flatMap((p, i) => (i < 6 ? [p, [p[0] + 150, 678 + 6 * wave(t, 3, i * 0.2)] as P2] : [p])))} stroke="#fff" strokeWidth={15} fill="none" strokeDasharray="34 34" />
    <St d={C([[-30, 850], [300, 838], [800, 856], [1300, 838], [1960, 852]]) + 'V1100H-30Z'} f="#6e4a30" s="#a9805a" w={4} />
    {rnd(8, 13, (r, i) => <St key={i} d={felt(i + 30, i * 155 + r() * 60, 930 + r() * 100, 60 + r() * 70, 13 + r() * 13)} f={i % 2 ? '#54361f' : '#83603f'} s="#b08a62" w={2.5} />)}
    {/* papan halangan */}
    {[700, 1240].map((x, i) => <g key={i} transform={`translate(${x} 0)`}><path d="M-58 870L-44 764M58 870L44 764" stroke="#5a4028" strokeWidth={14} strokeLinecap="round" /><St d="M-70 756Q0 748 70 756V800Q0 794 -70 800Z" f="#f2ead6" s="#c04a3c" /><St d="M-66 810Q0 804 66 810V848Q0 842 -66 848Z" f="#d94f43" /></g>)}
    {arr(3, (i) => { const q = mod(t + i / 3), x = jx(q), [h, r] = jump(x), a = q * 360 * 5; return <g key={i}><ellipse cx={x + 10} cy={884} rx={170 - h * 0.25} ry={12} fill="#2a1a0e" opacity={0.45 - h * 0.0009} /><g transform="translate(7 10)" opacity={0.25}><Bike x={x} y={880 - h} s={0.96} kind="gravel" rot={r} a={a} k={a / 2} n={10} deep={10} c={{f: '#000', tire: '#000', rim: '#000', sp: '#000', seat: '#000', bar: '#000', metal: '#000'}} /></g><Bike x={x} y={880 - h} s={0.96} kind="gravel" rot={r} a={a} k={a / 2} n={10} deep={10} c={{f: ['#e8b23a', '#3f7fb5', '#d94f43'][i], tire: '#3a2a1e', rim: '#f2ead6', sp: '#f2ead6', seat: '#3a2a1e', bar: '#3a2a1e', metal: '#d8d2c2'}} />{arr(8, (k) => { const z = mod(t * 20 + k / 8), s = 15 * (1 - z); return h < 30 ? <path key={k} d={felt(k + 60, x - 150 - z * 150, 870 - Math.sin(Math.PI * z) * (60 + k * 16), s, s * 0.8, 6)} fill={k % 2 ? '#54361f' : '#83603f'} /> : null; })}</g>; })}
    {rnd(12, 30, (r, i) => { const x = i * 66 + r() * 30, h = 40 + r() * 46, w = 6 * wave(t, 2, x / 700); return <path key={i} d={`M${x - 20} 1090L${x - 14 + w} ${1080 - h}L${x - 4} 1060L${x + 5 + w} ${1064 - h * 1.2}L${x + 12} 1062L${x + 24 + w} ${1084 - h}L${x + 26} 1090Z`} fill={i % 2 ? '#4d7a53' : '#6b9550'} />; })}
    {rnd(77, 70, (r, i) => { const q = mod(r() + t * (3 + (i % 2))), x = r() * 2000; return <path key={i} d={`M${x - q * 60} ${q * 1120 - 20}l-5 24`} stroke="#eaf3f2" strokeWidth={4} strokeLinecap="round" opacity={0.6} />; })}
    <rect width={1920} height={1080} fill="url(#f)" />
  </S>;
};
