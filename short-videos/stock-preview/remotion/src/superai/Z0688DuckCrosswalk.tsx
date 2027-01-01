import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** lintasan pejalan menyala untuk keluarga itik | itik melintas, jalur menyala */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const PK = '#ef5b45', BL = '#2b4fa3', CRM = '#f8efdc', off = 1920 * 1.3 * t, head = -260 + 2500 * mod(t + 0.42);
const duck = (x: number, y: number, s: number, ph: number, c: string, i: number) => { const w = wave(t, 14, ph), a = mod(t * 14 + ph); return <g key={i} transform={`translate(${x} ${y - Math.abs(w) * 7 * s}) scale(${s}) rotate(${w * 3})`}>{[0, 0.5].map((o) => { const l = Math.sin((a + o) * TAU) * 20; return <path key={o} d={`M-10 60L${-10 + l} ${102 + Math.abs(w) * 7 - Math.max(0, Math.cos((a + o) * TAU)) * 14}h24`} stroke="#f2a01f" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}<path d="M-110 0C-130 -30 -104 -40 -80 -26C-40 -44 0 -40 26 -24C40 -60 20 -110 62 -124C100 -132 118 -92 96 -64C84 -40 92 0 70 34C40 76 -60 78 -92 42Q-106 24 -110 0Z" fill={c} /><path d="M-70 4C-40 -24 10 -16 26 10C4 44 -50 44 -70 4Z" fill={i ? '#f2a01f' : '#dfe6f4'} /><path d="M96 -98L138 -88Q130 -72 100 -74Z" fill={PK} /><circle cx={76} cy={-98} r={7} fill={BL} /></g>; };
const DK = [[0, 1], [210, 0.5], [320, 0.5], [430, 0.5], [540, 0.5]], ps = DK.map(([o]) => head - o);
return <>
  <rect width={W} height={H} fill={CRM} /><path d={`M0 420V${260}h150v-60h170v90h130v-130h190v150h140v-70h200v100h150v-170h180v120h150v-60h210v130h250V420Z`} fill="#b9c8ea" />{N(40).map((i) => <rect key={i} x={30 + i * 48} y={330 + (i % 3) * 24} width={16} height={22} fill={CRM} />)}<rect y={420} width={W} height={40} fill="#9fb2df" /><rect y={456} width={W} height={630} fill={BL} /><rect y={456} width={W} height={630} fill="#1f3f8a" opacity={0.4} transform="translate(0 420)" />
  {N(12).map((i) => { const x = 40 + i * 160, on = Math.min(1, ps.reduce((s, p) => s + Math.exp(-(((x + 50 - p) / 90) ** 2)), 0)); return <g key={i}><path d={`M${x + 60} 640H${x + 150}L${x + 70} 960H${x - 40}Z`} fill={CRM} opacity={0.9} /><path d={`M${x + 60} 640H${x + 150}L${x + 70} 960H${x - 40}Z`} fill="#ffcf3f" opacity={on} /><path d={`M${x + 60} 640H${x + 150}L${x + 70} 960H${x - 40}Z`} fill="none" stroke={PK} strokeWidth={6} opacity={on} transform="translate(5 4)" /></g>; })}
  {[...DK].map(([o, s], i) => <g key={i}><ellipse cx={head - o} cy={862} rx={100 * s} ry={14 * s} fill="#16306e" opacity={0.5} />{duck(head - o, 858 - 102 * s, s, i * 0.23, i ? '#ffcf3f' : '#ffffff', i)}</g>)}
  <g transform={`translate(1560 ${560 + 1.6 * wave(t, 20)})`}><ellipse cx={0} cy={66} rx={230} ry={16} fill="#16306e" opacity={0.6} /><path d="M-220 50V0Q-216 -28 -170 -32L-110 -96Q-100 -106 -80 -106H60Q84 -106 100 -90L150 -34Q216 -30 220 8V50Z" fill={PK} /><path d="M-130 -36L-84 -86H-14V-36ZM6 -36V-86H62L106 -36Z" fill="#cfe0fb" /><path d="M-220 20H220" stroke={BL} strokeWidth={6} opacity={0.5} /><circle cx={-130} cy={50} r={36} fill="#16306e" /><circle cx={130} cy={50} r={36} fill="#16306e" /><circle cx={-130} cy={50} r={14} fill={CRM} /><circle cx={130} cy={50} r={14} fill={CRM} /><path d={`M-226 4L-520 -30V90Z`} fill="#ffcf3f" opacity={0.25 + 0.08 * wave(t, 6)} /><circle cx={-208} cy={6} r={12} fill="#fff6c9" /></g>
  <g transform="translate(300 460)"><rect x={-9} y={-250} width={18} height={260} fill={BL} /><path d="M0 -330L70 -260L0 -190L-70 -260Z" fill="#ffcf3f" stroke={BL} strokeWidth={9} strokeLinejoin="round" /><g transform="translate(-4 -254) scale(0.34)"><path d="M-110 0C-130 -30 -104 -40 -80 -26C-40 -44 0 -40 26 -24C40 -60 20 -110 62 -124C100 -132 118 -92 96 -64C84 -40 92 0 70 34C40 76 -60 78 -92 42Q-106 24 -110 0Z" fill={BL} /><path d="M96 -98L138 -88Q130 -72 100 -74Z" fill={BL} /></g></g>
  <Gr c={BL} o={0.22} n={900} /><Gr c={CRM} o={0.4} n={600} s={3} />
</>;
};

export const Z0688DuckCrosswalk: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
