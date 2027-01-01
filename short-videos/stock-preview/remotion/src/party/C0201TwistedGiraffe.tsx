import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** zirafah belon pilin | leher mengayun, ekor berpusing, badan memantul | studio pic | sisi | render lembut 3D-look | kuning, jingga, pic | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Laluan tebal berlorek seperti tiub belon berkilat. */
const Tube: React.FC<{d: string; w: number; c: string; hi?: number}> = ({d, w, c, hi = 0.75}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={mix(c, '#200818', 0.34)} strokeWidth={w} /><path d={d} stroke={mix(c, '#200818', 0.12)} strokeWidth={w * 0.88} transform={`translate(${-w * 0.03} ${-w * 0.04})`} /><path d={d} stroke={c} strokeWidth={w * 0.72} transform={`translate(${-w * 0.06} ${-w * 0.08})`} /><path d={d} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={w * 0.46} transform={`translate(${-w * 0.1} ${-w * 0.14})`} /><path d={d} stroke="#ffffff" strokeOpacity={hi} strokeWidth={w * 0.1} transform={`translate(${-w * 0.16} ${-w * 0.24})`} /></g>;
const Y = '#ffbe2e', O = '#f08a24';
const Dot: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.82} fill="#a84f12" opacity={0.75} />;

export const C0201TwistedGiraffe: React.FC = () => {
  const t = useT();
const n = wave(t, 2) * 5, b = wave(t, 4, 0.1) * 8, tl = wave(t, 3) * 22;
  const leg = (x: number, k: number, w: number, c: string) => { const s = wave(t, 2, k) * 10; return <g><Tube d={`M${x} ${690 + b}L${x + s * 0.5} ${806}`} w={w} c={c} /><Tube d={`M${x + s * 0.5} ${832}L${x} ${928}`} w={w * 0.94} c={c} /></g>; };
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#ffd9c0'], [0.62, '#ffc2a3'], [0.78, '#f9ab8c'], [1, '#ffcdb2']]} /></defs>
    <rect width={W} height={H} fill="url(#bg)" /><Gl x={1250} y={420} r={820} c="#fff1df" o={0.85} /><Gl x={330} y={900} r={620} c="#ff9e8c" o={0.35} />
    <Sh x={1300} y={976} r={520} k={0.12} o={0.42} c="#8a2f2a" />
    {leg(1120, 0.5, 62, '#e89c1c')}{leg(1452, 0, 62, '#e89c1c')}
    <g transform={`translate(1545 ${585 + b}) rotate(${tl})`}><Tube d="M0 0Q50 20 62 96" w={24} c={O} /><Tube d="M62 124L64 140" w={40} c="#a84f12" /></g>
    <Tube d={`M1130 ${632 + b}L1235 ${622 + b}`} w={118} c={Y} /><Tube d={`M1322 ${620 + b}L1478 ${612 + b}`} w={122} c={Y} />
    {[[1150, 610, 20], [1216, 650, 16], [1340, 590, 21], [1408, 640, 23], [1470, 590, 17]].map((d, i) => <Dot key={i} x={d[0]} y={d[1] + b} r={d[2]} />)}
    {leg(1172, 0, 68, Y)}{leg(1402, 0.5, 68, Y)}
    <g transform={`rotate(${n} 1130 620) translate(0 ${b})`}>
      <Tube d="M1098 556L1062 424" w={74} c={Y} /><Dot x={1084} y={500} r={15} /><Dot x={1066} y={444} r={12} />
      <g transform={`rotate(${n * 0.9} 1052 392)`}><Tube d="M1046 380L1020 262" w={68} c={Y} /><Dot x={1036} y={330} r={13} /><Dot x={1020} y={280} r={11} />
        {[0, 1, 2].map((i) => <Tube key={i} d={`M${1092 - i * 20} ${372 - i * 52}l10 -6`} w={30} c={O} />)}
        <g transform={`rotate(${n * 1.4} 1014 226)`}>
          <Tube d="M1040 168l6 -38" w={17} c={O} /><Tube d="M1002 162l-2 -38" w={17} c={O} /><circle cx={1047} cy={118} r={19} fill="#a84f12" /><circle cx={1000} cy={112} r={19} fill="#a84f12" />
          <Tube d={`M1066 196L1104 ${178 + wave(t, 4) * 10}`} w={36} c={O} /><Tube d="M1014 208L1022 206" w={92} c={Y} /><Tube d="M940 234L900 246" w={66} c="#ffd774" />
          <circle cx={1000} cy={200} r={13} fill="#35160c" /><circle cx={996} cy={195} r={4.5} fill="#fff" /><circle cx={882} cy={238} r={5} fill="#8a4512" /><path d="M892 262Q916 276 942 260" stroke="#8a4512" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g></g></g>
    {many(9, 4, (r) => [r() * 860 + 60, 120 + r() * 700, r(), r() * 20 + 12]).map((p, i) => <circle key={i} cx={p[0] + wave(t, 1, p[2]) * 30} cy={p[1] + wave(t, 1, p[2] + 0.25) * 30} r={p[3]} fill="#fff6ea" opacity={0.35} />)}
  </Svg></AbsoluteFill>;
};
