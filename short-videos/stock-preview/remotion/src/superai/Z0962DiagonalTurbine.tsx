// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const X = 1230, Y = 620;
/** turbin pepenjuru gaya konstruktivis: bilah berputar, jalur gelongsor. */
export const Z0962DiagonalTurbine: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="nz" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#1a1512" opacity="0.16" /><circle cx="7" cy="6" r="1" fill="#fff" opacity="0.2" /></pattern></defs>
        <rect width={W} height={H} fill="#eadfc6" /><path d="M1920 0V1080H300Z" fill="#d93425" /><path d="M1920 0V190L560 1080H300Z" fill="#1a1512" />
        {rg(7, (i) => { const k = fr(t * 2 + i / 7), d = -500 + 2900 * k; return <g key={i} transform={`translate(1110 540) rotate(-33.7) translate(${d - 950} ${-310 + (i % 4) * 30})`}><rect width={120 + (i % 3) * 130} height={13} fill={i % 2 ? '#1a1512' : '#d93425'} /></g>; })}
        <circle cx={X + 16} cy={Y + 20} r={366} fill="#1a1512" opacity={0.35} /><circle cx={X} cy={Y} r={366} fill="#eadfc6" /><circle cx={X} cy={Y} r={366} fill="none" stroke="#1a1512" strokeWidth={26} /><circle cx={X} cy={Y} r={326} fill="none" stroke="#d93425" strokeWidth={9} />
        <g transform={`rotate(${t * 360} ${X} ${Y})`}>{rg(12, (i) => <g key={i} transform={`translate(${X} ${Y}) rotate(${i * 30})`}><path d="M-15 -66C-84 -140 -96 -240 -56 -312A318 318 0 0 1 58 -312C8 -240 12 -150 21 -66Z" fill={i % 3 === 0 ? '#d93425' : '#1a1512'} /><path d="M-10 -80C-62 -150 -70 -236 -42 -300" stroke="#eadfc6" strokeWidth={6} fill="none" /></g>)}</g>
        <circle cx={X} cy={Y} r={86} fill="#eadfc6" stroke="#1a1512" strokeWidth={15} /><g transform={`rotate(${-t * 360} ${X} ${Y})`}><path d={`M${X} ${Y - 62}A62 62 0 0 1 ${X} ${Y + 62}Z`} fill="#d93425" /></g><circle cx={X} cy={Y} r={18} fill="#1a1512" />{rg(8, (i) => { const p = pol(X, Y, 346, i * TAU / 8 + 0.39); return <circle key={i} cx={p[0]} cy={p[1]} r={9} fill="#1a1512" />; })}
        <g transform="translate(360 1010) rotate(-33.7)">{rg(3, (i) => <g key={i} transform={`translate(${-60 + i * 128} -40)`}><rect y={-150 - 30 * wave(t, 4, i / 3)} width={84} height={260} fill="#eadfc6" /><rect y={-150 - 30 * wave(t, 4, i / 3)} width={84} height={34} fill="#d93425" /><rect x={-10} y={-10} width={104} height={160} fill="#1a1512" stroke="#eadfc6" strokeWidth={5} /></g>)}</g>
        {[[1700, 250, 92], [1810, 900, 70]].map(([x, y, q], i) => <g key={i} transform={`rotate(${(i ? -1 : 1) * t * 360} ${x} ${y})`}>{rg(12, (j) => <rect key={j} x={x - 11} y={y - q - 15} width={22} height={28} fill="#eadfc6" transform={`rotate(${j * 30} ${x} ${y})`} />)}<circle cx={x} cy={y} r={q} fill="#eadfc6" /><circle cx={x} cy={y} r={q * 0.6} fill="#1a1512" />{rg(4, (j) => <rect key={`s${j}`} x={x - 7} y={y - q * 0.66} width={14} height={q * 0.66} fill="#eadfc6" transform={`rotate(${j * 90} ${x} ${y})`} />)}</g>)}
        <rect width={W} height={H} fill="url(#nz)" />
      </svg>
    </AbsoluteFill>
  );
};
