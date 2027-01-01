import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, mod, rnd, S} from './kit1720';

/** Konstruktivis: basikal menghunjam atas baji merah pepenjuru, jalur dan bulatan hitam bergerak tegas. */
const R = '#cf1f1a', K = '#161314', CR = '#efe3c8', G = '#8f8676';
export const P0952ConstructivistWedge: React.FC = () => {
  const t = useT(), th = 20 * wave(t, 2);
  return <S bg={CR}>
    {rnd(3, 420, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 1080} r={0.8 + r() * 1.8} fill={i % 2 ? '#c9b88f' : '#b3a279'} opacity={0.6} />)}
    <g transform="rotate(-27 960 540)">
      <rect x={-500} y={-420} width={3000} height={210} fill={K} />{arr(7, (i) => <rect key={i} x={mod(i * 420 - t * 840, 2940) - 520} y={-176} width={300} height={20} fill={i % 2 ? R : K} />)}
      <circle cx={430} cy={290} r={250} fill={K} /><circle cx={430} cy={290} r={188} fill={CR} /><g transform={`rotate(${t * 360} 430 290)`}>{arr(4, (i) => <path key={i} d="M430 290L430 102A188 188 0 0 1 562.9 157.1Z" fill={K} transform={`rotate(${i * 90} 430 290)`} />)}</g><circle cx={430} cy={290} r={44} fill={R} />
      <g transform={`translate(${th} 0)`}><path d="M-520 660H1500L2050 830L1500 1000H-520Z" fill={R} /><path d="M-520 660H1500L1560 679H-520Z" fill="#9e1310" />{arr(9, (i) => <path key={i} d={`M${mod(i * 260 + t * 780, 2340) - 560} 850h150v26h-150zM${mod(i * 260 + 120 + t * 1560, 2340) - 560} 905h90v17h-90z`} fill={CR} />)}<path d="M1500 830L2050 830L1500 1000Z" fill="#9e1310" /></g>
      <g transform={`translate(${th * 1.4} 0)`}><Bike x={980} y={660} s={1.9} kind="track" a={t * 360 * 4} k={t * 360 * 3} n={8} deep={22} c={{f: K, tire: K, rim: CR, sp: CR, seat: K, bar: K, metal: G}} /></g>
      {arr(6, (i) => <rect key={i} x={360 - i * 64 - 60 * (0.5 + 0.5 * wave(t, 4, i * 0.12))} y={392 + i * 40} width={270 - i * 22} height={13} fill={i % 2 ? R : K} />)}
      <rect x={1380} y={-120} width={44} height={520} fill={K} /><rect x={1448} y={-120 + 60 * wave(t, 2, 0.2)} width={20} height={420} fill={R} /><rect x={1492} y={-60 - 60 * wave(t, 2, 0.2)} width={20} height={420} fill={K} />
      <rect x={-500} y={1080} width={3000} height={34} fill={K} /><rect x={-500} y={1136} width={3000} height={14} fill={K} />
    </g>
  </S>;
};
