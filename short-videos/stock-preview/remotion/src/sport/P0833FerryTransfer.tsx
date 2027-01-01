import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, L, mod, P2, rnd, S} from './kit1720';

/** Kolaj kertas koyak: feri membawa barisan basikal lumba antara peringkat. */
const torn = (seed: number, y: number, amp: number, n = 60): P2[] => rnd(seed, n + 1, (r, i) => [(i / n) * 2400 - 240, y + amp * Math.sin(i * 0.5 + seed) + (r() - 0.5) * 16] as P2);
const TR = [1, 2, 3, 4, 5].map((k) => torn(k * 7, 0, 22));
const Sheet: React.FC<{k: number; y: number; c: string; dx: number; dy: number}> = ({k, y, c, dx, dy}) => { const p = L(TR[k]) + 'L2160 700L-240 700Z'; return <g transform={`translate(${dx} ${y + dy})`}><path d={p} fill="#0b1a2c" opacity={0.25} transform="translate(0 -14)" /><path d={p} fill="#fbf4e4" transform="translate(0 -9)" /><path d={p} fill={c} transform="translate(0 6)" /></g>; };
export const P0833FerryTransfer: React.FC = () => {
  const t = useT(), bob = 12 * wave(t, 2), rl = 1.5 * wave(t, 2, 0.2);
  return <S bg="#f3e6c8">
    <defs><pattern id="n" width={26} height={26} patternUnits="userSpaceOnUse"><path d="M0 5H18M4 13H26M0 21H14" stroke="#cdb98d" strokeWidth={2.5} /></pattern><pattern id="d" width={20} height={20} patternUnits="userSpaceOnUse"><circle cx={10} cy={10} r={3} fill="#f6b73c" /></pattern></defs>
    <rect width={1920} height={1080} fill="#f3e6c8" /><rect width={1920} height={1080} fill="url(#n)" opacity={0.35} />
    <g transform={`rotate(${t * 30} 1480 250)`}><path d={L(arr(48, (i) => { const a = (i / 48) * 6.283, q = i % 2 ? 205 : 178; return [1480 + q * Math.cos(a), 250 + q * Math.sin(a)]; }), true)} fill="#fbf4e4" /><path d={L(arr(24, (i) => { const a = (i / 24) * 6.283, q = 160 + 5 * Math.sin(i * 5); return [1480 + q * Math.cos(a), 250 + q * Math.sin(a)]; }), true)} fill="#f6b73c" /></g>
    {[[300, 190, 1, 0], [860, 130, 0.75, 0.5]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 50 * wave(t, 1, p)} ${y}) scale(${s})`}><path d="M-200 50L-170 0L-110 -8L-80 -58L-10 -50L30 -86L90 -40L150 -30L200 50Z" fill="#fff" transform="scale(1.06)" /><path d="M-200 50L-170 0L-110 -8L-80 -58L-10 -50L30 -86L90 -40L150 -30L200 50Z" fill="#8fc1cf" /></g>)}
    <path d={L([[-20, 620], [140, 470], [300, 540], [470, 420], [660, 560], [820, 600], [1940, 610], [1940, 700], [-20, 700]], true)} fill="#fbf4e4" transform="translate(0 -9)" /><path d={L([[-20, 620], [140, 470], [300, 540], [470, 420], [660, 560], [820, 600], [1940, 610], [1940, 700], [-20, 700]], true)} fill="#5f8f83" />
    <Sheet k={0} y={650} c="#7db7c9" dx={60 * wave(t, 1)} dy={6 * wave(t, 2)} /><Sheet k={1} y={710} c="#3f86a6" dx={-70 * wave(t, 1, 0.1)} dy={8 * wave(t, 2, 0.3)} />
    {/* feri */}
    <g transform={`translate(960 ${720 + bob}) rotate(${rl})`}>
      <path d="M-720 0H720L610 160H-620Z" fill="#fbf4e4" transform="translate(0 -10) scale(1.02)" /><path d="M-720 0H720L610 160H-620Z" fill="#14304f" /><path d="M-700 28H700L682 54H-684Z" fill="#f6b73c" />
      <path d="M-660 0V-26H680V0Z" fill="#e4572e" />
      {arr(5, (i) => <Bike key={i} x={-500 + i * 205} y={-26} s={0.66} n={12} a={10 * wave(t, 2, i * 0.1) + i * 20} k={40} rot={1.2 * wave(t, 2, 0.3 + i * 0.05)} deep={8} c={{f: ['#e4572e', '#f6b73c', '#14304f', '#5f8f83', '#e4572e'][i], tire: '#1c2733', rim: '#fbf4e4', sp: '#6b7b88', seat: '#1c2733', bar: '#1c2733'}} />)}
      <path d="M-650 -92H500M-650 -52H500" stroke="#fbf4e4" strokeWidth={7} />{arr(12, (i) => <path key={i} d={`M${-650 + i * 104} -26V-96`} stroke="#fbf4e4" strokeWidth={8} />)}
      <path d="M440 -26V-250H660V-26Z" fill="#fbf4e4" /><path d="M462 -228H640V-150H462Z" fill="#8fc1cf" /><path d="M505 -228V-150M552 -228V-150M598 -228V-150" stroke="#fbf4e4" strokeWidth={9} /><path d="M420 -250H684L664 -276H440Z" fill="#e4572e" /><path d="M500 -276V-400H580V-276Z" fill="#14304f" /><path d="M500 -356H580V-320H500Z" fill="#f6b73c" /><rect x={470} y={-120} width={160} height={80} fill="url(#d)" />
      <path d="M-640 -26V-330" stroke="#14304f" strokeWidth={11} />{arr(3, (i) => <path key={i} d={`M-636 ${-326 + i * 66}L${-560 + 10 * wave(t, 4, i * 0.2)} ${-304 + i * 66 + 8 * wave(t, 4, i * 0.2 + 0.2)}L-636 ${-278 + i * 66}Z`} fill={['#e4572e', '#f6b73c', '#8fc1cf'][i]} />)}
      {arr(6, (i) => { const q = mod(t * 2 + i / 6); return <path key={i} d={L(arr(9, (k) => { const a = (k / 9) * 6.283, r = (20 + 56 * q) * (k % 2 ? 1 : 0.84); return [540 - 300 * q + r * Math.cos(a), -420 - 190 * q + r * Math.sin(a)]; }), true)} fill={i % 2 ? '#fff' : '#d9cfb8'} opacity={Math.min(1, q * 6) * (1 - q)} />; })}
    </g>
    <Sheet k={2} y={840} c="#23648a" dx={80 * wave(t, 1, 0.3)} dy={10 * wave(t, 2, 0.5)} /><Sheet k={3} y={920} c="#1c4c73" dx={-90 * wave(t, 1, 0.5)} dy={10 * wave(t, 2, 0.75)} /><Sheet k={4} y={1000} c="#14304f" dx={70 * wave(t, 1, 0.7)} dy={8 * wave(t, 2)} />
    {rnd(5, 6, (r, i) => { const x = mod(r() + t) * 2300 - 190, y = 200 + i * 52, f = 24 * wave(t, 6, r()); return <path key={i} d={`M${x - 54} ${y - f}L${x - 6} ${y - 8}L${x + 54} ${y - f}L${x + 10} ${y + 12}L${x + 26} ${y + 16}L${x - 14} ${y + 12}Z`} fill="#fff" stroke="#14304f" strokeWidth={3} />; })}
  </S>;
};
