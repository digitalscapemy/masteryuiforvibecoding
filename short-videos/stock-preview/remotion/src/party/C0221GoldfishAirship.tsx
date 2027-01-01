import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

/** belon udara berbentuk ikan emas | ekor dan sirip mengipas | atas bandar fajar | sisi | buku cerita | jingga, biru hijau | kiri */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const row = (n: number, sd: number, y: number, h: number) => many(n, sd, (r, i) => ({x: (i / n) * 2000 - 40, w: 2000 / n + 6, h: y - h * (0.4 + r() * 0.6), k: r()}));
const A = row(22, 3, 900, 260), B = row(15, 8, 980, 300);

export const C0221GoldfishAirship: React.FC = () => {
  const t = useT();
const by = wave(t, 2) * 16, tl = wave(t, 3) * 15, fin = wave(t, 3, 0.2) * 14;
  return <AbsoluteFill><Svg>
    <defs><Lg id="sk" s={[[0, '#2b8a94'], [0.5, '#8ccbb7'], [0.78, '#ffe0a6'], [1, '#ffb77e']]} /><Lg id="fs" s={[[0, '#ffb23e'], [0.45, '#ff7f2a'], [0.8, '#f4562c'], [1, '#ffd9a0']]} /><Lg id="fn" a={[0, 0, 1, 0]} s={[[0, '#ff8a3a'], [1, '#ffd08a']]} /></defs>
    <rect width={W} height={H} fill="url(#sk)" /><circle cx={420} cy={800} r={120} fill="#fff2c8" /><Gl x={420} y={800} r={560} c="#fff0c0" o={0.8} />
    {[[240, 300, 1], [700, 180, 0.8], [1750, 220, 1.1]].map((c, i) => <path key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 60} ${c[1]}) scale(${c[2]})`} d="M-160 30Q-176 -6 -124 -10Q-110 -56 -56 -44Q-20 -92 40 -56Q100 -70 112 -20Q166 -16 160 30Z" fill="#fff6e0" opacity={0.75} />)}
    {A.map((b, i) => <g key={i}><rect x={b.x} y={b.h} width={b.w} height={1000 - b.h} fill="#5fa79f" />{b.k > 0.6 && <path d={`M${b.x} ${b.h}l${b.w / 2} -50l${b.w / 2} 50Z`} fill="#5fa79f" />}</g>)}
    {B.map((b, i) => <g key={i}><rect x={b.x} y={b.h} width={b.w} height={1100 - b.h} fill={i % 2 ? '#1f5d66' : '#286d73'} />{b.k > 0.5 && <path d={`M${b.x - 6} ${b.h}l${b.w / 2 + 6} -64l${b.w / 2 + 6} 64Z`} fill="#c8553d" />}{Array.from({length: 12}, (_, j) => { const on = pulse(t, md(b.k * 7 + j * 0.37), 0.3); return <rect key={j} x={b.x + 22 + (j % 3) * 36} y={b.h + 30 + Math.floor(j / 3) * 58} width={18} height={28} rx={4} fill="#ffdf8a" opacity={0.25 + 0.7 * on} />; })}</g>)}
    <g transform={`translate(1180 ${420 + by}) rotate(${wave(t, 1, 0.1) * 2.5}) scale(1.12)`}>
      <g transform={`translate(275 10) rotate(${tl})`}><path d={`M-20 0C60 -40 130 -190 250 -200C230 ${-130 + tl} 190 -70 172 -10C200 50 260 ${110 - tl} 262 190C150 170 60 50 -20 0Z`} fill="url(#fn)" />{[-1, -0.5, 0, 0.5, 1].map((k) => <path key={k} d={`M20 ${k * 8}Q110 ${k * 60} 200 ${k * 150}`} stroke="#e85d22" strokeWidth={4} fill="none" opacity={0.5} />)}</g>
      <path d={`M-90 -150C-40 -250 90 ${-270 + fin} 190 ${-220 + fin}C150 -170 150 -140 170 -98Z`} fill="url(#fn)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-40 + i * 50} -148Q${-10 + i * 48} -200 ${40 + i * 42} ${-226 + fin * 0.8}`} stroke="#e85d22" strokeWidth={4} fill="none" opacity={0.5} />)}
      <path d="M-330 10C-300 -120 -150 -178 0 -170C140 -160 250 -70 300 8C240 90 130 168 -10 172C-160 176 -300 120 -330 10Z" fill="url(#fs)" />
      {many(44, 7, (_, i) => [-90 + (i % 9) * 40 + (Math.floor(i / 9) % 2) * 20, -100 + Math.floor(i / 9) * 46]).filter((p) => Math.abs(p[1]) < 130 - Math.max(0, p[0]) * 0.42).map((p, i) => <path key={i} d={`M${p[0]} ${p[1] - 20}a22 22 0 0 1 0 42`} stroke="#fff1cf" strokeWidth={4} fill="none" opacity={0.25 + 0.5 * pulse(t, md(p[0] / 700 + 0.5), 0.14)} />)}
      <path d="M-190 -140Q-120 0 -186 140" stroke="#d9441c" strokeWidth={7} fill="none" opacity={0.6} /><path d="M-290 60Q-100 150 240 60Q120 168 -10 172C-150 176 -260 130 -290 60Z" fill="#ffe7c2" opacity={0.55} />
      <circle cx={-236} cy={-34} r={42} fill="#fff" /><circle cx={-244} cy={-30} r={25} fill="#173a44" /><circle cx={-252} cy={-40} r={9} fill="#fff" /><path d={`M-334 ${14 + wave(t, 2) * 4}q20 16 40 4`} stroke="#a93214" strokeWidth={8} fill="none" strokeLinecap="round" />
      <g transform={`translate(-60 60) rotate(${20 + fin})`}><path d="M0 0C40 10 100 60 110 110C60 110 10 80 -10 30Z" fill="url(#fn)" /></g>
      <path d="M-110 168L-86 238M60 168L46 238M-30 174V238" stroke="#5b3a29" strokeWidth={4} /><path d="M-110 238H70L50 300Q-20 318 -90 300Z" fill="#9b5b34" /><path d="M-104 254H64M-96 276H56" stroke="#6b3a1f" strokeWidth={5} /><rect x={-114} y={230} width={188} height={14} rx={7} fill="#ffcf70" />{[-80, -36, 8, 48].map((x, i) => <circle key={i} cx={x} cy={252} r={6} fill="#fff2b8" opacity={0.5 + 0.5 * wave(t, 4, i / 4)} />)}
      <g transform="translate(84 276)"><ellipse rx={7} ry={Math.abs(Math.cos(TAU * t * 22)) * 40 + 4} fill="#ffcf70" /><circle r={8} fill="#5b3a29" /></g></g>
  </Svg></AbsoluteFill>;
};
