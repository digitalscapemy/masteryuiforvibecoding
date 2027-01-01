// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const A = ({y = 0}) => null;
const Arm = () => <g><path d="M-110 0v-90q0-26 26-26h168q26 0 26 26v90Z" fill="#e8743b" /><path d="M-84-70v-96q0-34 34-34h100q34 0 34 34v96Z" fill="#f28d54" /><rect x={-70} y={-88} width={140} height={34} rx={14} fill="#ffb07c" /><rect x={-96} y={-4} width={20} height={22} fill="#5a3623" /><rect x={76} y={-4} width={20} height={22} fill="#5a3623" /></g>;
const Lamp = () => <g><rect x={-5} y={-250} width={10} height={262} fill="#3a3a33" /><ellipse cx={0} cy={14} rx={46} ry={9} fill="#3a3a33" /><path d="M-58-230L-34-310H34L58-230Z" fill="#ffd978" /><path d="M-58-230h116l90 244h-296Z" fill="#ffe9a8" opacity={0.18} /></g>;
const Shelf = () => <g><rect x={-120} y={-230} width={240} height={248} fill="#7a4a2c" />{[0, 1, 2].map((j) => <g key={j}><rect x={-106} y={-216 + j * 76} width={212} height={64} fill="#4b2b18" />{rg(8, (i) => <rect key={i} x={-102 + i * 25} y={-206 + j * 76 + ((i * 5 + j * 3) % 4) * 5} width={20} height={54 - ((i * 5 + j * 3) % 4) * 5} fill={['#d9534a', '#3f8f86', '#f0c25a', '#e9e0cb', '#47608f'][(i + j * 2) % 5]} />)}</g>)}</g>;
const Table = () => <g><rect x={-130} y={-120} width={260} height={20} rx={6} fill="#5b7f4c" /><path d="M-104-100L-116 18M104-100L116 18" stroke="#5b7f4c" strokeWidth={14} /><path d="M-30-120v-34h60v34Z" fill="#fff" /><path d="M30-146q26 4 6 22" stroke="#fff" strokeWidth={8} fill="none" /><path d="M-92-120q-8-60 14-90q22 30 14 90Z" fill="#3f8f86" /></g>;
const Plant = () => <g>{rg(7, (i) => <path key={i} d={`M0-70Q${(i - 3) * 30}-190 ${(i - 3) * 44} ${-210 + Math.abs(i - 3) * 30}Q${(i - 3) * 14}-120 0-70`} fill={i % 2 ? '#2f7a5c' : '#48a078'} />)}<path d="M-42-76h84l-14 94h-56Z" fill="#c95a3a" /><rect x={-48} y={-84} width={96} height={18} fill="#e07350" /></g>;
const Win = () => <g><rect x={-90} y={-60} width={180} height={220} rx={90} fill="#fff7e2" /><rect x={-76} y={-46} width={152} height={192} rx={76} fill="#9bd0d8" /><path d="M-76 90q40-34 76-8t76-16v40q0 40-76 40t-76-30Z" fill="#6aa67b" /><path d="M0-46V146M-76 50H76" stroke="#fff7e2" strokeWidth={9} /></g>;
/** bilik berperabot pada empat dinding: bilik berputar suku demi suku. */
export const Z0805FourGravityRoom: React.FC = () => {
  const t = useT();
  const u = t * 4, st = Math.floor(u), e = ss(0.42, 0.95, u - st), a = (st + e) * 90, R = 330;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#dfe7d3'], [1, '#b9caa9']]} /><RG id="g" s={[[0, '#fff6c8', 0.95], [0.3, '#ffc76b', 0.5], [1, '#ffc76b', 0]]} /><RG id="o" c={[0.36, 0.34, 0.75]} s={[[0, '#fff'], [0.45, '#ffd878'], [1, '#ee7b3a']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(6, (i) => <circle key={i} cx={960} cy={540} r={960 - i * 90} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />)}
        <g transform={`translate(960 540) rotate(${a})`}>
          <rect x={-R - 62} y={-R - 62} width={2 * R + 124} height={2 * R + 124} rx={26} fill="#4d6b52" opacity={0.28} transform={`rotate(${-a}) translate(26 34) rotate(${a})`} />
          <rect x={-R - 50} y={-R - 50} width={2 * R + 100} height={2 * R + 100} rx={20} fill="#48634b" />
          <rect x={-R} y={-R} width={2 * R} height={2 * R} fill="#f2ead6" />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-R} ${R}L0 0L${R} ${R}Z`} fill={['#f4e3c4', '#d8e4cf', '#f1d2bb', '#cfdfe0'][k]} transform={`rotate(${k * 90})`} />)}
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`rotate(${k * 90})`}><rect x={-R} y={R - 16} width={2 * R} height={16} fill={['#a5683c', '#6d8f64', '#b3543c', '#4f7f86'][k]} /><g transform={`translate(0 ${R - 26}) scale(0.72)`}>{k === 0 ? <><g transform="translate(-70 0)"><Arm /></g><g transform="translate(160 0)"><Lamp /></g></> : k === 1 ? <><g transform="translate(-110 0)"><Shelf /></g><g transform="translate(130 0) scale(0.8)"><Plant /></g></> : k === 2 ? <><Table /><g transform="translate(-215 0) scale(0.7)"><Plant /></g></> : <><g transform="translate(-120 -130) scale(0.75)"><Win /></g><g transform="translate(120 0) scale(0.9)"><Arm /></g></>}</g></g>)}
        </g>
        <circle cx={960} cy={540} r={210} fill="url(#g)" opacity={0.75 + 0.2 * wave(t, 4)} /><circle cx={960} cy={540} r={52} fill="url(#o)" />
        {rg(2, (i) => <ellipse key={i} cx={960} cy={540} rx={92} ry={26} fill="none" stroke="#e8743b" strokeWidth={5} transform={`rotate(${i * 90 + t * 360} 960 540)`} />)}
      </svg>
    </AbsoluteFill>
  );
};
