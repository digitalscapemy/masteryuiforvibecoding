import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, mod, P2, rnd, S} from './kit1720';

/** Ukiyo-e: ombak gergasi berbuih cakar menggulung, basikal meluncur di lereng ombak. */
const I = '#1b3a63', I2 = '#3f74a3', CR = '#f5ead0', PB = '#a9c9cf';
export const P0956WaveRide: React.FC = () => {
  const t = useT(), P = 1920, r1 = (x: number, ph: number, A: number) => A * Math.sin((x / P) * 6.2832 * 2 - 6.2832 * t * 2 + ph) + A * 0.3 * Math.sin((x / P) * 6.2832 * 3 - 6.2832 * t * 3 + ph * 2);
  const sea = (y: number, A: number, ph: number, f: string, k: number) => { const pt = (d: number) => arr(49, (i) => [i * 41 - 24, y + d + r1(i * 41 - 24, ph, A)] as P2); return <g key={k}><path d={C(pt(0)) + 'V1100H-24Z'} fill={f} stroke={I} strokeWidth={5} />{[20, 44, 74].map((d, j) => <path key={d} d={C(pt(d))} stroke={j % 2 ? PB : CR} strokeWidth={9 - j * 2} fill="none" strokeDasharray={j ? '150 42' : undefined} strokeDashoffset={t * 192 * 2} opacity={0.85} />)}</g>; };
  const br = 12 * wave(t, 1), claw = (x: number, y: number, a: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + 7 * wave(t, 3, k * 0.13)}) scale(${s})`}><path d="M-34 14Q-44 -26 -8 -34Q34 -38 44 -4Q62 2 60 28Q50 14 38 18Q42 36 28 48Q28 30 16 26Q14 44 -4 50Q4 32 -8 24Q-20 30 -34 14Z" fill={CR} stroke={I} strokeWidth={4} strokeLinejoin="round" /></g>;
  const crest: P2[] = [[120, 250], [240, 150], [390, 96], [540, 92], [680, 130], [780, 200], [840, 290]];
  return <S bg={CR}>
    <rect width={1920} height={620} fill="#f0dfb8" /><rect width={1920} height={260} fill="#e9d2a4" opacity={0.8} />{arr(7, (i) => <rect key={i} y={250 + i * 26} width={1920} height={26} fill="#f0dfb8" opacity={0.3} />)}{rnd(3, 130, (r, i) => <path key={i} d={`M${r() * 1920} ${r() * 620}h${20 + r() * 60}`} stroke="#d9c08c" strokeWidth={1.6} opacity={0.5} />)}
    <circle cx={1500} cy={250} r={116} fill="#d8432e" />{arr(4, (i) => { const x = mod(i / 4 + t) * 2560 - 320, y = 190 + (i * 61) % 170; return <g key={i} fill={CR} stroke={I} strokeWidth={3}><rect x={x - 170} y={y} width={300} height={26} rx={13} /><rect x={x - 90} y={y + 26} width={330} height={26} rx={13} /></g>; })}
    <path d="M1010 700L1200 548L1262 520L1330 548L1560 700Z" fill={I2} stroke={I} strokeWidth={4} /><path d="M1146 592L1200 548L1262 520L1330 548L1392 590L1350 582L1310 604L1262 578L1216 606L1186 586Z" fill={CR} />
    {sea(690, 30, 1, '#6b9fb8', 1)}{sea(762, 40, 3, I2, 2)}
    {/* ombak besar */}<g transform={`translate(${br} ${-br * 0.7})`}><path d="M-80 1100V420Q-40 300 120 250Q250 110 430 84Q640 64 780 190Q850 262 838 330Q760 220 640 236Q530 262 560 400Q610 600 900 730Q1120 820 1400 860V1100Z" fill={I} />{arr(7, (i) => { const d = i * 46, q = t * 360 * 2; return <path key={i} d={`M${-60 + d * 0.3} ${1090}Q${30 + d} ${560 + d * 0.6} ${150 + d * 0.75} ${330 + d * 0.5}Q${300 + d * 0.3} ${150 + d * 0.5} ${520 + d * 0.12} ${150 + d * 0.3}`} stroke={i % 2 ? PB : CR} strokeWidth={17 - i * 1.5} fill="none" strokeLinecap="round" strokeDasharray="270 90" strokeDashoffset={-q} />; })}{arr(5, (i) => <path key={'u' + i} d={`M${500 - i * 50} ${420 + i * 62}Q${570 - i * 42} ${640 + i * 50} ${900 - i * 20} ${790 + i * 44}T${1400} ${900 + i * 36}`} stroke={i % 2 ? I2 : PB} strokeWidth={14 - i} fill="none" strokeDasharray="230 70" strokeDashoffset={-t * 300 * 2} strokeLinecap="round" />)}
      {crest.map(([x, y], i) => claw(x, y, -46 + i * 23, 1.35, i))}{arr(11, (i) => claw(70 + i * 74, 300 - 190 * Math.sin((i + 1) * 0.26) + 24, -60 + i * 15, 0.85, 20 + i))}{[[800, 330], [760, 276], [830, 390]].map(([x, y], i) => claw(x, y, 62 + i * 14, 0.9, 40 + i))}</g>
    {rnd(8, 60, (r, i) => { const q = mod(r() + t * 2), x = 560 + r() * 360 + q * 170, y = 220 + r() * 130 + 420 * q * q - 90 * q, s = 4 + r() * 8; return <circle key={i} cx={x} cy={y} r={s * (1 - q * 0.6)} fill={CR} stroke={I} strokeWidth={2} opacity={i > 50 ? 0.9 : Math.min(1, q * 6, (1 - q) * 5)} />; })}
    <g transform={`translate(${br * 1.6} ${10 * wave(t, 2, 0.2)}) rotate(${15 + 2.4 * wave(t, 2)} 1060 812)`}><Bike x={1060} y={812} s={1.28} kind="city" a={t * 360 * 4} k={t * 360 * 2} n={14} fender={CR} c={{f: '#d8432e', tire: I, rim: CR, sp: I, seat: I, bar: I, metal: I2}} /></g>
    {sea(916, 30, 0.4, I, 3)}{sea(1000, 24, 2.2, '#122a4a', 4)}
    {arr(18, (i) => { const x = mod(i / 18 + t) * 2160 - 120, y = 896 + 26 * Math.sin(i * 1.7); return <g key={i} fill={CR} stroke={I} strokeWidth={3}><circle cx={x} cy={y} r={15} /><circle cx={x + 20} cy={y + 7} r={10} /><circle cx={x - 19} cy={y + 8} r={9} /></g>; })}
    <rect x={0} y={0} width={1920} height={1080} fill="none" stroke={I} strokeWidth={16} />
  </S>;
};
