// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** zon capaian ibu jari atas telefon | lengkung zon mengembang ikut sudut | latar rata | depan | infografik lengkung | hijau ke merah | kanan */
export const U0480ReachZones: React.FC = () => {
  const t = useT();
  const X = 600, Y = 60, w = 480, h = 960, cx = X + w - 20, cy = Y + h - 60, q = (k) => 1 + 0.035 * wave(t, 1, -k * 0.12);
  const Z = [[980, '#ff8d7e'], [760, '#ffc36b'], [520, '#8fdc9f'], [260, '#4fc283']], sweep = 205 + 50 * (0.5 - 0.5 * Math.cos(TAU * t));
  return (
    <AbsoluteFill style={{background: '#eef1f6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="s"><rect x={X} y={Y} width={w} height={h} rx={60} /></clipPath></defs>
        <rect width={W} height={H} fill="#eef1f6" />{A(18, (i) => A(10, (j) => <circle key={`${i}${j}`} cx={i * 110 + 30} cy={j * 110 + 40} r={3.5} fill="#d2d9e6" />))}
        {Z.slice(0, 3).map(([r, c], i) => <circle key={i} cx={cx} cy={cy} r={r * q(i)} fill="none" stroke={c} strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" opacity={0.7} />)}
        <rect x={X - 20} y={Y - 20} width={w + 40} height={h + 40} rx={80} fill="#7b88a6" opacity={0.28} transform="translate(22 26)" /><rect x={X - 20} y={Y - 20} width={w + 40} height={h + 40} rx={80} fill="#20263a" />
        <g clipPath="url(#s)"><rect x={X} y={Y} width={w} height={h} fill="#ff8d7e" />{Z.slice(1).map(([r, c], i) => <circle key={i} cx={cx} cy={cy} r={r * q(i + 1)} fill={c} />)}
          {A(28, (i) => { const c = i % 4, r = Math.floor(i / 4), x = X + 75 + c * 110, y = Y + 130 + r * 112, d = Math.hypot(x - cx, y - cy), on = pulse(fr(t * 2 - d / 1000), 0.5, 0.08); return <rect key={i} x={x - 38 - 5 * on} y={y - 38 - 5 * on} width={76 + 10 * on} height={76 + 10 * on} rx={22} fill="#fff" opacity={0.45 + 0.5 * on} />; })}
          <rect x={X + 24} y={Y + h - 120} width={w - 48} height={88} rx={44} fill="#fff" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={X + 84 + i * 104} cy={Y + h - 76} r={20} fill={i === 3 ? '#4fc283' : '#c9d2e3'} />)}</g>
        <g transform={`translate(${cx - 62} ${cy - 16})`}>{[0, 1].map((k) => { const u = fr(t * 2 + k / 2); return <circle key={k} r={26 + 70 * u} fill="none" stroke="#20263a" strokeWidth={6} opacity={0.6 * (1 - u)} />; })}<circle r={25} fill="#20263a" /></g>
        <g>{Z.map(([, c], i) => <g key={i} transform={`translate(1290 ${300 + i * 110})`}><rect width={60} height={60} rx={20} fill={c} /><rect x={86} y={14} width={250 - i * 30} height={14} rx={7} fill="#20263a" opacity={0.75} /><rect x={86} y={38} width={150 * (0.6 + 0.4 * wave(t, 1, i * 0.2))} height={10} rx={5} fill={c} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
