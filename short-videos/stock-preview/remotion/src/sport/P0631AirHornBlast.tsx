import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {ease, fr, G, hold, seq, Sv} from './P0601StartCorral';

const K = '#15151f';
/** Hon udara memulakan perlumbaan: pop art halftone. */
export const P0631AirHornBlast: React.FC = () => {
  const t = useT(), u = fr(t * 2 + 0.25), b = hold(u, 0.1, 0.16, 0.5, 0.62), sh = b * 5 * Math.sin(TAU * u * 22), mx = 760, my = 500;
  const star = (R: number, q: number, n: number, rot: number) => 'M' + seq(n * 2, (i) => { const a = (i / (n * 2)) * TAU + rot, d = i % 2 ? q : R * (0.9 + 0.16 * Math.sin(i * 2.7)); return `${(mx + Math.cos(a) * d).toFixed(1)} ${(my + Math.sin(a) * d * 0.86).toFixed(1)}`; }).join('L') + 'Z';
  return (
    <Sv bg="#ffd21f">
      <defs><pattern id="a" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={13} cy={13} r={7.5} fill="#ff9d1f" /></pattern><pattern id="b" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5} fill="#0f86c9" /></pattern><G id="m" a={[0, 0, 1, 0]} s={[[0, '#000', 1], [0.6, '#000', 0]]} /><pattern id="c" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={8} cy={8} r={4.4} fill="#a5121f" /></pattern></defs>
      {seq(24, (i) => { const a = (i / 24) * TAU + (t * TAU) / 24; return <path key={i} d={`M${mx} ${my}L${mx + Math.cos(a) * 2200} ${my + Math.sin(a) * 2200}L${mx + Math.cos(a + TAU / 48) * 2200} ${my + Math.sin(a + TAU / 48) * 2200}Z`} fill="#ffe56b" />; })}
      <rect width={700} height={H} fill="url(#a)" opacity={0.8} /><path d="M0 1080V830L420 1080Z" fill="url(#a)" />
      <path d={star(470 + 60 * b, 330 + 40 * b, 15, 0.1)} fill={K} transform="translate(16 18)" /><path d={star(470 + 60 * b, 330 + 40 * b, 15, 0.1)} fill="#fff" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d={star(380 + 50 * b, 260 + 34 * b, 15, 0.1)} fill="#35b5ee" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={star(380 + 50 * b, 260 + 34 * b, 15, 0.1)} fill="url(#b)" />
      {/* gelombang bunyi keluar ke kanan */}
      {seq(6, (i) => { const q = fr(t * 4 + i / 6), R = 130 + q * 1080, o = Math.min(1, q * 6) * (1 - q); return <path key={i} d={`M${940 + Math.cos(-0.5) * R} ${410 + Math.sin(-0.5) * R}A${R} ${R} 0 0 1 ${940 + Math.cos(0.5) * R} ${410 + Math.sin(0.5) * R}`} fill="none" stroke={i % 2 ? '#e5202e' : K} strokeWidth={30 * (1 - q) + 6} strokeLinecap="round" opacity={o * (0.35 + 0.65 * b)} />; })}
      <g transform={`translate(${sh} ${-sh * 0.6}) rotate(${-7 - 3 * b} 620 640)`} stroke={K} strokeWidth={12} strokeLinejoin="round">
        {/* tabung */}
        <path d="M430 560Q430 520 470 512H650Q690 520 690 560V900Q690 930 650 936H470Q430 930 430 900Z" fill="#e5202e" /><path d="M560 512H650Q690 520 690 560V900Q690 930 650 936H560Z" fill="url(#c)" stroke="none" /><path d="M452 566V890" stroke="#ff9aa0" strokeWidth={16} strokeLinecap="round" />
        <path d="M430 620H690V800H430Z" fill="#fff" />{seq(3, (k) => <path key={k} d={`M${478 + k * 62} 656l36 54l-36 54h26l36 -54l-36 -54Z`} fill={k === Math.floor(t * 12) % 3 ? '#e5202e' : '#35b5ee'} strokeWidth={6} />)}
        <path d="M486 512V470H634V512Z" fill="#c9d3dd" /><rect x={512} y={372} width={96} height={100} rx={14} fill="#f4f7fa" />
        <path d={`M500 ${372 + 20 * ease(b)}V${330 + 20 * ease(b)}Q560 ${306 + 20 * ease(b)} 620 ${330 + 20 * ease(b)}V${372 + 20 * ease(b)}Z`} fill="#ffd21f" />
        {/* corong */}
        <path d={`M606 396H700C790 396 860 ${350 - 14 * b} 930 ${264 - 20 * b}V${590 + 20 * b}C860 ${506 + 14 * b} 790 458 700 458H606Z`} fill="#35b5ee" /><path d={`M606 436H700C790 436 860 ${470 + 14 * b} 930 ${560 + 20 * b}V${590 + 20 * b}C860 ${506 + 14 * b} 790 458 700 458H606Z`} fill="#0f6ca6" stroke="none" /><path d="M640 412H720C780 410 830 386 868 352" stroke="#d6f2ff" strokeWidth={12} fill="none" strokeLinecap="round" />
        <ellipse cx={930} cy={427} rx={46 + 6 * b} ry={166 + 22 * b} fill="#0f86c9" /><ellipse cx={936} cy={427} rx={26 + 4 * b} ry={118 + 16 * b} fill={K} />
      </g>
      {seq(12, (i) => { const q = fr(t * 2 + i * 0.31), a = -1.25 + fr(i * 0.618) * 2.5, d = 200 + q * 820, x = 960 + Math.cos(a) * d, y = 430 + Math.sin(a) * d * 0.75, s = 26 * Math.sin(Math.PI * q); return <path key={i} d={`M${x} ${y - s}L${x + s * 0.3} ${y - s * 0.3}L${x + s} ${y}L${x + s * 0.3} ${y + s * 0.3}L${x} ${y + s}L${x - s * 0.3} ${y + s * 0.3}L${x - s} ${y}L${x - s * 0.3} ${y - s * 0.3}Z`} fill={i % 2 ? '#fff' : '#e5202e'} stroke={K} strokeWidth={4} />; })}
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={K} strokeWidth={28} /><rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#fff" strokeWidth={10} opacity={0.9 + 0.1 * wave(t, 1)} />
    </Sv>
  );
};
