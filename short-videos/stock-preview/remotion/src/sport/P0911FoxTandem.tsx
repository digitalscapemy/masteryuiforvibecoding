import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, blob, C, G, Limb, mod, P2, rnd, S, Wheel} from './kit1720';

/** Buku bergambar: dua musang mengayuh tandem di jalan hutan luruh. */
const OR = '#e8792b', OD = '#b9521a', CRM = '#fdf0dc', MR = '#7a2231', IK = '#3a1f1c';
const Fox: React.FC<{x: number; k: number; t: number; ph: number; sc: string}> = ({x, k, t, ph, sc}) => {
  const ped = (d: number): P2 => [x + 72 * Math.cos(k + d), 30 + 72 * Math.sin(k + d)], hip: P2 = [x - 84, -236 + 4 * wave(t, 8, ph)], nod = 5 * wave(t, 4, ph), tl = 16 * wave(t, 4, ph + 0.1), sh: P2 = [x - 26, -400 + 4 * wave(t, 8, ph)];
  return <g strokeLinejoin="round">
    <Limb h={[hip[0] + 12, hip[1] + 14]} p={ped(Math.PI)} a={142} b={150} w={34} c={OD} s={-1} w2={24} foot={IK} />
    <path d={C([[hip[0] - 10, hip[1] + 10], [hip[0] - 110, hip[1] + 40 + tl], [hip[0] - 210, hip[1] - 20 + tl * 1.6], [hip[0] - 236, hip[1] - 120 + tl * 2], [hip[0] - 170, hip[1] - 100 + tl * 1.4], [hip[0] - 96, hip[1] - 46 + tl]], true)} fill={OR} /><path d={C([[hip[0] - 186, hip[1] - 40 + tl * 1.5], [hip[0] - 236, hip[1] - 120 + tl * 2], [hip[0] - 176, hip[1] - 102 + tl * 1.4]], true)} fill={CRM} />
    <path d={`M${hip[0] - 50} ${hip[1] + 22}Q${hip[0] - 70} ${hip[1] - 90} ${sh[0] - 46} ${sh[1]}Q${sh[0]} ${sh[1] - 40} ${sh[0] + 34} ${sh[1] + 10}Q${hip[0] + 90} ${hip[1] - 60} ${hip[0] + 52} ${hip[1] + 26}Z`} fill={sc} /><path d={`M${sh[0] + 24} ${sh[1] + 20}Q${hip[0] + 76} ${hip[1] - 60} ${hip[0] + 44} ${hip[1] + 20}L${hip[0] + 10} ${hip[1] + 18}Q${hip[0] + 36} ${hip[1] - 70} ${sh[0] + 2} ${sh[1] + 26}Z`} fill={CRM} opacity={0.9} />
    <Limb h={[sh[0] + 6, sh[1] + 34]} p={[x + 116, -296]} a={74} b={84} w={26} c={OD} s={-1} />
    <g transform={`translate(${sh[0] + 24} ${sh[1] - 48}) rotate(${nod})`}><path d="M-62 -18L-66 -104L-14 -62ZM22 -62L66 -106L66 -22Z" fill={OR} /><path d="M-54 -34L-56 -82L-24 -56ZM34 -58L57 -84L56 -36Z" fill={MR} /><path d={C([[-66, -10], [-46, -60], [6, -72], [60, -46], [76, -4], [132, 22], [126, 40], [70, 50], [10, 56], [-44, 40]], true)} fill={OR} /><path d={C([[128, 24], [124, 42], [70, 52], [14, 56], [-20, 44], [30, 22], [76, 8]], true)} fill={CRM} /><circle cx={130} cy={26} r={13} fill={IK} /><path d={Math.abs(mod(t * 2 + ph) - 0.5) < 0.02 ? 'M30 -14h20' : 'M40 -22a10 10 0 1 0 0.1 0Z'} fill={IK} stroke={IK} strokeWidth={4} /><circle cx={44} cy={-16} r={3.5} fill="#fff" /><path d={C([[-50, 44], [-10, 62], [40, 60], [20, 84], [-40, 70]], true)} fill="#f2c14e" /><path d={C([[-40, 60], [-100, 70 + 10 * wave(t, 6, ph)], [-160, 50 + 18 * wave(t, 6, ph + 0.15)], [-156, 74 + 18 * wave(t, 6, ph + 0.15)], [-96, 94 + 10 * wave(t, 6, ph)], [-34, 80]], true)} fill="#f2c14e" /></g>
    <Limb h={[hip[0] + 12, hip[1] + 14]} p={ped(0)} a={142} b={150} w={36} c={OR} s={-1} w2={26} foot={IK} />
  </g>;
};
export const P0911FoxTandem: React.FC = () => {
  const t = useT(), k = t * TAU * 5, A = t * 360 * 9, F = '#2f7f79', tb = (a: P2, b: P2, w: number, c = F) => <path d={`M${a}L${b}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return <S bg="#f7dfb6">
    <defs><G id="s" s={[[0, '#f3b673'], [0.6, '#fbe3b8'], [1, '#fdf0d2']]} /></defs><rect width={1920} height={1080} fill="url(#s)" /><circle cx={360} cy={260} r={120} fill="#fff4d6" />
    {[[1, '#e8b27a', 640], [2, '#cf7f4a', 690]].map(([v, c, y], j) => <g key={j} transform={`translate(${-mod(t * (v as number)) * 1920} 0)`}>{[0, 1].map((q) => rnd(4 + j, 9, (r, i) => { const x = q * 1920 + i * 213 + r() * 60; return <g key={q + '-' + i}><path d={`M${x - 12} ${(y as number) + 130}L${x - 7} ${(y as number) - 160}h14L${x + 12} ${(y as number) + 130}Z`} fill={j ? '#6b3a2a' : '#b9805a'} />{arr(3, (n) => <path key={n} d={blob(i * 3 + n + j * 40, x + (n - 1) * 62, (y as number) - 190 - (n % 2) * 70, 96, 82)} fill={j ? ['#c9481f', '#e0702a', '#a83a28'][n] : c as string} />)}</g>; }))}<path d={`M0 ${(y as number) + 60}Q960 ${(y as number) - 20} 1920 ${(y as number) + 60}Q2880 ${(y as number) - 20} 3840 ${(y as number) + 60}V1100H0Z`} fill={c as string} opacity={0.75} /></g>)}
    <path d="M-20 850C500 830 1400 860 1940 840V1100H-20Z" fill="#9c5a2c" /><path d="M-20 890C500 876 1400 900 1940 884V996C1400 1010 500 984 -20 1000Z" fill="#e6c08a" /><g transform={`translate(${-mod(t * 4) * 1920} 0)`}>{[0, 1].map((q) => rnd(9, 40, (r, i) => <path key={q + '-' + i} d="M0 0q10 -16 30 -10q-4 18 -30 10z" fill={['#d9541e', '#f0a02e', '#8f2f26'][i % 3]} transform={`translate(${q * 1920 + r() * 1920} ${880 + r() * 180}) rotate(${r() * 360})`} />))}</g>
    <ellipse cx={980} cy={946} rx={560} ry={17} fill="#5b3318" opacity={0.45} />
    {/* tandem: hab belakang -360, hadapan 420, dua engkol */}
    <g transform={`translate(950 ${944 - 150})`} fill="none">{[-400, 440].map((x) => <g key={x} transform={`translate(${x} 0) scale(1.5)`}><Wheel r={100} a={A} tw={10} n={18} deep={6} c={{tire: IK, rim: CRM, sp: '#d9b98a', metal: '#8a6a4a'}} /></g>)}
      <path d="M-400 -16L-130 -14M-400 16L-130 74M-130 -14L210 -14M-130 74L210 74" stroke="#8a6a4a" strokeWidth={4} strokeDasharray="8 5" strokeDashoffset={-t * 13 * 60} />
      {tb([-400, 0], [-130, 30], 11)}{tb([-130, 30], [210, 30], 17)}{tb([-400, 0], [-186, -176], 9)}{tb([-130, 30], [-198, -214], 15)}{tb([-186, -176], [350, -190], 15)}{tb([210, 30], [142, -214], 15)}{tb([210, 30], [366, -150], 17)}{tb([-130, 30], [142, -176], 11)}{tb([348, -216], [372, -140], 22)}{tb([370, -142], [440, 0], 14)}
      {tb([350, -216], [342, -262], 10, IK)}<path d="M342 -262L300 -292L322 -300" stroke={IK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />{tb([142, -214], [150, -262], 9, IK)}<path d="M150 -262L-20 -292" stroke={IK} strokeWidth={10} strokeLinecap="round" />
      {[[-212, -222], [128, -222]].map(([x, y], i) => <path key={i} d={`M${x - 46} ${y - 4}q44 -18 110 0q-18 18 -60 16q-50 8 -50 -16z`} fill={IK} />)}
      <Fox x={-130} k={k} t={t} ph={0} sc="#c9402f" /><Fox x={210} k={k} t={t} ph={0.25} sc="#35688c" />
      {[-130, 210].map((x) => <g key={x}><circle cx={x} cy={30} r={44} stroke="#8a6a4a" strokeWidth={8} /><path d={`M${x} 30l${72 * Math.cos(k)} ${72 * Math.sin(k)}`} stroke="#8a6a4a" strokeWidth={11} strokeLinecap="round" /><path d={`M${x + 72 * Math.cos(k) - 22} ${30 + 72 * Math.sin(k) + 9}h44`} stroke={IK} strokeWidth={10} strokeLinecap="round" /></g>)}</g>
    {rnd(13, 34, (r, i) => { const q = mod(r() + t * (1 + (i % 2))), x = mod(r() - t * (1 + (i % 3))) * 2050 - 60; return <path key={i} d="M0 0q12 -20 38 -12q-4 24 -38 12z" fill={['#d9541e', '#f0a02e', '#8f2f26'][i % 3]} transform={`translate(${x + 40 * wave(t, 2, r())} ${q * 1120 - 20}) rotate(${360 * (t * 2 + r())})`} />; })}
  </S>;
};
