import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, mod, S} from './kit1720';

/** Poster Swiss: separuh roda raksasa, jejari bertukar jadi blok warna, grid tegas merah putih hitam. */
const R = '#e3221b', K = '#111111', P = '#f4f1ea';
export const P0951SwissWheelPoster: React.FC = () => {
  const t = useT(), CX = 1560, CY = 560, a0 = t * 90;
  const sec = (r0: number, r1: number, a: number, b: number) => { const p = (r: number, q: number) => `${CX + r * Math.cos(q)} ${CY + r * Math.sin(q)}`; return `M${p(r0, a)}L${p(r1, a)}A${r1} ${r1} 0 0 1 ${p(r1, b)}L${p(r0, b)}A${r0} ${r0} 0 0 0 ${p(r0, a)}Z`; };
  return <S bg={P}>
    <rect x={0} y={0} width={1920} height={1080} fill={P} />
    <circle cx={CX} cy={CY} r={820} fill={K} /><circle cx={CX} cy={CY} r={730} fill={P} /><circle cx={CX} cy={CY} r={712} fill="none" stroke={K} strokeWidth={7} />
    {arr(24, (i) => { const a = ((a0 + i * 15) * Math.PI) / 180, w = 0.05 + 0.075 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + (i % 6) / 6))), q = 0.5 + 0.5 * Math.sin(TAU * (t * 2 + (i % 6) / 6 + 0.25)); return i % 6 === 0 ? <path key={i} d={sec(120, 704, a - w, a + w)} fill={R} /> : i % 2 ? <path key={i} d={sec(150 + 260 * q, 704, a - 0.012, a + 0.012)} fill={K} /> : <path key={i} d={sec(330 + 130 * q, 704, a - 0.035, a + 0.035)} fill={K} />; })}
    <circle cx={CX} cy={CY} r={124} fill={K} /><circle cx={CX} cy={CY} r={58} fill={R} /><circle cx={CX} cy={CY} r={22} fill={P} />
    {arr(72, (i) => { const a = ((a0 + i * 5) * Math.PI) / 180; return <path key={i} d={sec(784, 820, a - 0.012, a + 0.012)} fill={P} />; })}
    {/* grid kiri */}<rect x={96} y={96} width={12} height={888} fill={K} /><rect x={96} y={96} width={560} height={12} fill={K} /><rect x={96} y={972} width={560} height={12} fill={K} />
    {arr(5, (i) => { const u = 0.5 + 0.5 * wave(t, 1, i * 0.13); return <rect key={i} x={140} y={778 + i * 34} width={90 + u * 330} height={17} fill={i === 2 ? R : K} />; })}
    <g transform="translate(228 228)"><circle r={84} fill={R} /><path d="M0 0V-84A84 84 0 0 1 84 0Z" fill={K} transform={`rotate(${t * 360})`} /></g>
    {arr(3, (i) => <circle key={i} cx={380 + i * 96} cy={188} r={30} fill={mod(t * 3 - i / 3) < 0.34 ? R : K} />)}
  </S>;
};
