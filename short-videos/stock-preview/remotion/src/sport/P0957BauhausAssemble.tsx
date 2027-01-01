import React from 'react';
import {TAU, useT} from '../lib';
import {arr, mod, S, sm, win} from './kit1720';

/** Bauhaus: bulatan, segi tiga dan bar warna primer meluncur masuk bercantum jadi basikal, kemudian berpisah. */
const R = '#d8322a', B = '#1f4f9e', Y = '#f2b81f', K = '#191919', CR = '#f3ead7';
export const P0957BauhausAssemble: React.FC = () => {
  const t = useT(), u = mod(t + 0.5), on = win(u, 0.05, 0.34, 0.72, 0.97), q = (i: number) => win(u, 0.03 + i * 0.022, 0.22 + i * 0.022, 0.74 + i * 0.014, 0.9 + i * 0.014), roll = 360 * sm(0.05, 0.97, u) * 2;
  const mv = (i: number, dx: number, dy: number, r: number, e: React.ReactNode, cx: number, cy: number) => { const k = 1 - q(i), w = 12 * Math.sin(TAU * (t * 2 + i * 0.13)) * k; return <g key={i} transform={`translate(${dx * k} ${dy * k + w}) rotate(${r * k} ${cx} ${cy})`}>{e}</g>; };
  const A = [600, 700], F = [1320, 700], BB = [930, 716], ST = [820, 430], HT = [1204, 420];
  const bar = (a: number[], b: number[], w: number, c: string) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; return <rect x={-w / 2} y={-w / 2} width={l + w} height={w} fill={c} transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} />; };
  const whl = (c: string, d: string) => <g><circle r={216} fill={c} /><circle r={164} fill={CR} /><g transform={`rotate(${roll})`}><path d="M0 0V-164A164 164 0 0 1 164 0ZM0 0V164A164 164 0 0 1 -164 0Z" fill={d} /></g><circle r={42} fill={K} /><circle r={16} fill={CR} /></g>;
  return <S bg={CR}>
    <rect x={0} y={916} width={1920} height={18} fill={K} /><rect x={0} y={934} width={1920} height={146} fill={Y} />{arr(13, (i) => <rect key={i} x={mod(i * 160 - t * 320, 2080) - 130} y={990} width={80} height={17} fill={K} />)}
    <circle cx={1590} cy={236} r={118 + 6 * Math.sin(TAU * t)} fill={Y} /><path d="M1590 118A118 118 0 0 1 1590 354Z" fill={R} transform={`rotate(${t * 360} 1590 236)`} />{arr(5, (i) => <rect key={i} x={120} y={120 + i * 34} width={180 + 70 * Math.sin(TAU * (t + i * 0.14))} height={14} fill={i % 2 ? B : K} />)}
    {mv(0, -760, 90, -200, <g transform={`translate(${A[0]} ${A[1]})`}>{whl(K, R)}</g>, A[0], A[1])}{mv(1, 740, 60, 200, <g transform={`translate(${F[0]} ${F[1]})`}>{whl(K, B)}</g>, F[0], F[1])}
    {mv(3, -430, -560, -120, <path d={`M${BB}L${ST}L${HT}Z`} fill={Y} />, 980, 520)}{mv(4, -620, 170, 90, <path d={`M${A}L${ST}L${BB}Z`} fill={R} />, 780, 620)}
    {mv(2, 330, -640, 75, bar(ST, HT, 26, K), 1010, 425)}{mv(5, 560, 220, -90, bar(BB, HT, 30, B), 1060, 570)}{mv(6, 620, -360, 120, bar([1184, 340], F, 28, K), 1250, 520)}{mv(7, -300, 320, 60, bar(ST, BB, 24, K), 870, 570)}
    {mv(8, -260, -460, -180, <g>{bar([792, 352], ST, 20, K)}<path d="M690 320H880A34 34 0 0 1 880 356H760Z" fill={R} /></g>, 800, 340)}{mv(9, 420, -420, 180, <g>{bar([1184, 340], [1290, 310], 20, K)}<path d="M1290 300A62 62 0 0 1 1290 424V396A34 34 0 0 0 1290 328Z" fill={K} /></g>, 1260, 340)}
    {mv(10, 60, 420, 200, <g transform={`translate(${BB[0]} ${BB[1]})`}><circle r={74} fill={B} /><circle r={40} fill={CR} /><g transform={`rotate(${roll})`}><rect x={-13} y={-120} width={26} height={240} fill={K} /><rect x={-42} y={-134} width={84} height={22} fill={R} /><rect x={-42} y={112} width={84} height={22} fill={R} /></g></g>, BB[0], BB[1])}
    {arr(3, (i) => <path key={i} d={`M${440 - i * 70 - on * 40} ${560 + i * 90}h${-120 * on}v16h${120 * on}z`} fill={[R, B, K][i]} />)}
  </S>;
};
