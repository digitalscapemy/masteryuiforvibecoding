import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** jongkang-jongkit hadiah besar lawan kecil | bergilir berat, memantul | taman | sisi | flat geometri | tangerin, langit, putih | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };


export const C0291SeesawGifts: React.FC = () => {
  const t = useT();
const a = 11 * Math.sin(TAU * 2 * t) + 2 * Math.sin(TAU * 6 * t), hop = Math.max(0, Math.sin(TAU * (2 * t + 0.02))) ** 2 * 54, hb = Math.max(0, -Math.sin(TAU * (2 * t + 0.02))) ** 2 * 22;
  const G = ({x, y, s, c, r, d}: {x: number; y: number; s: number; c: string; r: string; d?: number}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${d ?? 0})`}><rect x={-100} y={-170} width={200} height={170} fill={c} /><path d="M20 -170H100V0H20Z" fill={mix(c, '#3a1a4a', 0.18)} /><rect x={-112} y={-206} width={224} height={44} fill={mix(c, '#ffffff', 0.18)} /><rect x={-20} y={-206} width={40} height={206} fill={r} /><Bow x={0} y={-212} s={0.9} c={r} tail={false} /></g>;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#8fd6f7" /><circle cx={1560} cy={250} r={130} fill="#ffe27a" /><circle cx={1560} cy={250} r={170 + 10 * wave(t, 2)} fill="#ffe27a" opacity={0.3} />
    {[[260, 220, 1], [820, 150, 0.8], [1250, 300, 0.7]].map((c, i) => <g key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 50} ${c[1]}) scale(${c[2]})`} fill="#fff"><rect x={-130} y={-10} width={260} height={60} rx={30} /><circle cx={-40} cy={-14} r={50} /><circle cx={40} cy={-4} r={40} /></g>)}
    <circle cx={260} cy={1180} r={420} fill="#5ec07a" /><circle cx={960} cy={1420} r={700} fill="#74d08c" /><circle cx={1700} cy={1220} r={450} fill="#4fb26c" /><path d="M0 900H1920V1080H0Z" fill="#3f9e5e" />
    {[[170, 900, 1], [1760, 900, 1.2]].map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${p[2]}) rotate(${wave(t, 2, i * 0.3) * 1.5})`}><rect x={-13} y={-190} width={26} height={190} fill="#8a5a3a" /><circle cy={-250} r={104} fill="#2f8a50" /><path d="M0 -354A104 104 0 0 1 0 -146Z" fill="#26774a" /></g>)}
    <ellipse cx={960} cy={906} rx={640} ry={16} fill="#23693c" opacity={0.5} /><path d="M960 720L1080 905H840Z" fill="#ff8a3a" /><path d="M960 720L1080 905H960Z" fill="#e06a1c" /><circle cx={960} cy={740} r={26} fill="#fff" />
    <g transform={`rotate(${a} 960 720)`}><rect x={350} y={696} width={1220} height={38} rx={19} fill="#ffffff" /><rect x={350} y={718} width={1220} height={16} rx={8} fill="#d6e4ee" /><rect x={396} y={650} width={12} height={50} fill="#ff8a3a" /><rect x={1512} y={650} width={12} height={50} fill="#ff8a3a" />
      <G x={560} y={698 - hb} s={1.55} c="#ff5f6d" r="#ffffff" d={-hb * 0.15} />
      <G x={1300} y={698 - hop * 0.7} s={0.62} c="#ffd23e" r="#ff5f6d" d={hop * 0.16} /><G x={1450} y={698 - hop} s={0.62} c="#7a6af0" r="#ffe27a" d={-hop * 0.2} /><G x={1376} y={570 - hop * 1.5} s={0.56} c="#2fc0a0" r="#ffffff" d={hop * 0.24} /></g><circle cx={960} cy={716} r={16} fill="#3a2a4a" />
  </Svg></AbsoluteFill>;
};
