import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

/** sotong kurita belon pilin | lapan lengan berombak | studio teal | depan | render lembut 3D-look | ungu, teal | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Laluan tebal berlorek seperti tiub belon berkilat. */
const Tube: React.FC<{d: string; w: number; c: string; hi?: number}> = ({d, w, c, hi = 0.75}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={mix(c, '#200818', 0.34)} strokeWidth={w} /><path d={d} stroke={mix(c, '#200818', 0.12)} strokeWidth={w * 0.88} transform={`translate(${-w * 0.03} ${-w * 0.04})`} /><path d={d} stroke={c} strokeWidth={w * 0.72} transform={`translate(${-w * 0.06} ${-w * 0.08})`} /><path d={d} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={w * 0.46} transform={`translate(${-w * 0.1} ${-w * 0.14})`} /><path d={d} stroke="#ffffff" strokeOpacity={hi} strokeWidth={w * 0.1} transform={`translate(${-w * 0.16} ${-w * 0.24})`} /></g>;
const COL = ['#8e44d6', '#a95cf0', '#7b35c4', '#b76bff'];

export const C0202BalloonOctopus: React.FC = () => {
  const t = useT();
const by = wave(t, 2) * 14, arm = (i: number, back: boolean) => { const k = i - 3.5, sg = Math.sign(k), x0 = 1290 + k * 62, pts = Array.from({length: 7}, (_, j) => { const u = j / 6; return [x0 + k * 74 * u ** 0.8 + sg * 30 * u * u + Math.sin(TAU * (2 * t - u * 0.9 + i * 0.13)) * 52 * u, 560 + by * (1 - u) + (back ? 250 : 330) * u - Math.abs(k) * 44 * u * u + Math.cos(TAU * (2 * t - u + i * 0.17)) * 22 * u]; }); return <g key={i}>{pts.slice(0, -1).map((p, j) => { const q = pts[j + 1], m = (a: number, b: number, v: number) => a + (b - a) * v; return <Tube key={j} d={`M${m(p[0], q[0], 0.2)} ${m(p[1], q[1], 0.2)}L${m(p[0], q[0], 0.72)} ${m(p[1], q[1], 0.72)}`} w={62 - j * 6} c={COL[(i + (back ? 2 : 0)) % 4]} />; })}</g>; };
  return <AbsoluteFill><Svg>
    <defs><Rg id="bg" c={[0.66, 0.42, 0.8]} s={[[0, '#58d6cf'], [0.45, '#1fa5a8'], [1, '#07596b']]} /><Rg id="hd" c={[0.36, 0.28, 0.82]} s={[[0, '#dcb0ff'], [0.3, '#b36cf5'], [0.7, '#8e44d6'], [1, '#4b1785']]} /></defs>
    <rect width={W} height={H} fill="url(#bg)" /><Gl x={1290} y={420} r={640} c="#b7fff2" o={0.5} /><Sh x={1290} y={990} r={640} k={0.11} o={0.45} c="#02303b" />
    {[0, 2, 5, 7].map((i) => arm(i, true))}{[1, 3, 4, 6].map((i) => arm(i, false))}
    <g transform={`translate(1290 ${400 + by}) rotate(${wave(t, 1) * 4}) scale(${1 + wave(t, 2, 0.5) * 0.025} ${1 - wave(t, 2, 0.5) * 0.025})`}>
      <path d="M-26 -246L26 -246L10 -222L-10 -222Z" fill="#5d23a0" /><path d="M0 -232C150 -232 218 -110 206 20C196 128 110 190 0 190C-110 190 -196 128 -206 20C-218 -110 -150 -232 0 -232Z" fill="url(#hd)" /><path d="M-146 -60C-150 -140 -100 -186 -46 -198C-96 -160 -118 -116 -118 -60Q-132 -40 -146 -60Z" fill="#fff" opacity={0.65} />
      {[-70, 74].map((x, i) => { const bl = 1 - pulse(t, 0.3, 0.012) - pulse(t, 0.78, 0.012); return <g key={i} transform={`translate(${x} 46)`}><ellipse rx={50} ry={54} fill="#fff" /><g transform={`translate(${wave(t, 1) * 14} 6) scale(1 ${Math.max(0.1, bl)})`}><circle r={28} fill="#1c0a33" /><circle cx={-9} cy={-10} r={9} fill="#fff" /></g></g>; })}
      <path d="M-34 124Q2 158 40 122" stroke="#3d116e" strokeWidth={10} strokeLinecap="round" fill="none" /><ellipse cx={-136} cy={104} rx={24} ry={15} fill="#ff8ad0" opacity={0.6} /><ellipse cx={142} cy={104} rx={24} ry={15} fill="#ff8ad0" opacity={0.6} />
    </g>
    {many(16, 8, (r) => [80 + r() * 1760, r(), 8 + r() * 24]).map((p, i) => { const u = md(p[1] + t); return <circle key={i} cx={p[0] + wave(t, 3, p[1]) * 14} cy={1120 - u * 1240} r={p[2]} fill="#d8fff8" fillOpacity={0.12} stroke="#e6fffb" strokeOpacity={0.5} strokeWidth={2.5} />; })}
  </Svg></AbsoluteFill>;
};
