import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** kipas art deco berlapis | kipas membuka dalam gelombang | dinding | hadapan | art deco | hitam, emas | corak penuh */
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;


export const C0351DecoFans: React.FC = () => {
  const t = useT();
const R = 236, rows: React.ReactNode[] = [];
  for (let j = 0; j < 9; j++) for (let i = -1; i < 7; i++) { const x = i * 320 + (j % 2) * 160, y = j * 150 + 60, o = 0.82 + 0.18 * wave(t, 1, -(x * 0.35 + y * 0.6) / 1400), sp0 = 88 * o, n = 11, g = md(t * 2 - (x + y * 0.5) / 1900), gl = Math.pow(0.5 + 0.5 * Math.cos(TAU * g), 8); rows.push(<g key={`${j}${i}`} transform={`translate(${x} ${y})`}><path d={`M0 0L${-R * Math.sin((sp0 * Math.PI) / 180)} ${-R * Math.cos((sp0 * Math.PI) / 180)}A${R} ${R} 0 0 1 ${R * Math.sin((sp0 * Math.PI) / 180)} ${-R * Math.cos((sp0 * Math.PI) / 180)}Z`} fill="#0b0a0c" />{Array.from({length: n}, (_, k) => { const a = -sp0 + (k + 0.5) * ((2 * sp0) / n); return <g key={k} transform={`rotate(${a})`}><path d={`M0 -24L-26 ${-R + 34}Q-26 ${-R + 4} 0 ${-R}Q26 ${-R + 4} 26 ${-R + 34}Z`} fill={k % 2 ? 'url(#g1)' : 'url(#g2)'} stroke="#e0b455" strokeWidth={2.5} /><path d={`M0 -60L-9 ${-R + 46}Q0 ${-R + 24} 9 ${-R + 46}Z`} fill={k % 2 ? '#0b0a0c' : '#e3bb62'} /><circle cy={-R + 18} r={4.5} fill={k % 2 ? '#0b0a0c' : '#ffe9b0'} /></g>; })}<path d={`M0 0L${-60 * Math.sin((sp0 * Math.PI) / 180)} ${-60 * Math.cos((sp0 * Math.PI) / 180)}A60 60 0 0 1 ${60 * Math.sin((sp0 * Math.PI) / 180)} ${-60 * Math.cos((sp0 * Math.PI) / 180)}Z`} fill="url(#g1)" stroke="#0b0a0c" strokeWidth={4} /><circle r={15} fill="#ffe9b0" /><circle r={8} fill="#0b0a0c" /><ellipse cy={-R * 0.6} rx={R * 0.8} ry={R * 0.6} fill="url(#hl)" opacity={gl * 0.55} /></g>); }
  return <AbsoluteFill><Svg><defs><Lg id="g1" s={[[0, '#ffe7a6'], [0.4, '#d6a23c'], [1, '#7c5416']]} /><Lg id="g2" s={[[0, '#2c2620'], [1, '#0d0b0c']]} /><Rg id="hl" s={[[0, '#fff2c4', 0.75], [1, '#fff2c4', 0]]} /></defs><rect width={W} height={H} fill="#0b0a0c" />{rows}</Svg></AbsoluteFill>;
};
