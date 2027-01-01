// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const FC = ['#ff6fa3', '#ffb3cf', '#ff8f6b', '#ffd27a', '#c58bff', '#ff4f7b'];

/** gelombang suara menumbuhkan bunga | bar suara jadi tangkai dan bunga kembang | ladang hitam | sisi | botani rata | hitam, merah jambu | atas */
export const U0479VoiceBlooms: React.FC = () => {
  const t = useT();
  const N = 23;
  return (
    <AbsoluteFill style={{background: '#0b0b10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="gw" cx="0.5" cy="1" r="0.8" c="#3a1230,#170a18,#0b0b10" /></defs>
        <rect width={W} height={H} fill="url(#gw)" />
        {A(N, (i) => { const r = mulberry32(i + 14), env = 0.35 + 0.65 * Math.exp(-(((i - 11) / 7.5) ** 2)), v = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - i * 0.13)), v2 = 0.5 + 0.5 * Math.sin(TAU * (t + i * 0.21)), h = env * (170 + 290 * v + 130 * v2), x = 168 + i * 72, b = ss(0.25, 0.85, v * 0.6 + v2 * 0.4), y = 930 - h, sw = 10 * wave(t, 1, i * 0.1), c = FC[i % 6], np = 5 + (i % 3), R = 26 + 20 * env;
          return <g key={i}><path d={`M${x} 930Q${x - sw * 0.4} ${930 - h * 0.5} ${x + sw} ${y}`} stroke="#3fbf7f" strokeWidth={13} fill="none" strokeLinecap="round" />{h > 240 && [0.35, 0.58].map((k, j) => <path key={j} d="M0 0Q34 -38 70 -26Q48 12 0 0Z" fill={j ? '#2f9e68' : '#57d394'} transform={`translate(${x + sw * k * 0.4} ${930 - h * k}) scale(${(j ? -1 : 1) * cl((h - 240) / 200)} ${cl((h - 240) / 200)})`} />)}
            <g transform={`translate(${x + sw} ${y}) rotate(${i * 20 + 20 * v})`}>{A(np, (j) => <path key={j} d={`M0 0Q${-R * 0.55 * b} ${-R * 0.7} 0 ${-R * (0.7 + 0.6 * b)}Q${R * 0.55 * b + 2} ${-R * 0.7} 0 0Z`} fill={c} stroke="#0b0b10" strokeWidth={1.5} transform={`rotate(${j * 360 / np * (0.25 + 0.75 * b)})`} />)}<circle r={R * 0.26} fill="#ffe9a8" /></g></g>; })}
        <path d="M90 930H1830" stroke="#57d394" strokeWidth={9} strokeLinecap="round" />{A(N, (i) => { const v = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - i * 0.13)), h = 14 + 74 * v; return <rect key={i} x={162 + i * 72} y={946} width={13} height={h} rx={6} fill="#57d394" opacity={0.28} />; })}
      </svg>
    </AbsoluteFill>
  );
};
