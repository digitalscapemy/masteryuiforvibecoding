import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** dua angsa belon putih berkilat | meluncur dan mengangguk, pantulan beralun | kolam cermin | sisi | gradient SVG pantulan | putih, biru kelabu | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Laluan tebal berlorek seperti tiub belon berkilat. */
const Tube: React.FC<{d: string; w: number; c: string; hi?: number}> = ({d, w, c, hi = 0.75}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={mix(c, '#200818', 0.34)} strokeWidth={w} /><path d={d} stroke={mix(c, '#200818', 0.12)} strokeWidth={w * 0.88} transform={`translate(${-w * 0.03} ${-w * 0.04})`} /><path d={d} stroke={c} strokeWidth={w * 0.72} transform={`translate(${-w * 0.06} ${-w * 0.08})`} /><path d={d} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={w * 0.46} transform={`translate(${-w * 0.1} ${-w * 0.14})`} /><path d={d} stroke="#ffffff" strokeOpacity={hi} strokeWidth={w * 0.1} transform={`translate(${-w * 0.16} ${-w * 0.24})`} /></g>;
const Swan: React.FC<{t: number; p: number}> = ({t, p}) => { const n = wave(t, 2, p) * 4; return <g>
  <Tube d="M150 -70Q196 -96 214 -140" w={38} c="#dfe8f4" /><Tube d="M-120 -40L128 -46" w={104} c="#eef3fb" /><Tube d={`M-60 -96Q40 ${-150 + n} 150 -112`} w={58} c="#f8fbff" /><Tube d={`M-20 -62Q60 ${-96 + n} 168 -70`} w={48} c="#ffffff" />
  <g transform={`rotate(${n} -140 -60)`}><Tube d="M-148 -84Q-190 -150 -150 -214" w={46} c="#f4f8ff" /><Tube d="M-136 -240Q-116 -300 -160 -322" w={44} c="#f8fbff" /><Tube d="M-184 -322L-198 -316" w={54} c="#ffffff" /><Tube d="M-236 -306L-262 -292" w={26} c="#ff9140" /><circle cx={-204} cy={-328} r={7} fill="#1a2233" /></g></g>; };

export const C0203SwanBalloonPool: React.FC = () => {
  const t = useT();
const x1 = 760 + wave(t, 1) * 70, x2 = 1310 + wave(t, 1, 0.12) * 60, b1 = wave(t, 2) * 7, b2 = wave(t, 2, 0.4) * 7;
  return <AbsoluteFill><Svg>
    <defs><Lg id="sky" s={[[0, '#dfeaf3'], [0.6, '#f4efe9'], [1, '#fbe3d4']]} /><Lg id="wat" s={[[0, '#e9d6cb'], [0.18, '#b9cad8'], [1, '#56799b']]} /><Lg id="fd" s={[[0, '#7fa0bd', 0], [1, '#56799b', 0.95]]} /></defs>
    <rect width={W} height={720} fill="url(#sky)" /><Gl x={1000} y={640} r={900} ry={330} c="#fff7e6" /><path d="M0 700Q260 610 520 672T1060 650T1560 664T1920 628V722H0Z" fill="#c5cfd8" opacity={0.7} /><path d="M0 712Q300 668 640 698T1300 690T1920 676V722H0Z" fill="#a9b9c7" opacity={0.7} />
    <rect y={718} width={W} height={362} fill="url(#wat)" />
    <g opacity={0.5}><g transform={`translate(${x1} ${806 - b1}) scale(1 -0.82)`}><Swan t={t} p={0} /></g><g transform={`translate(${x2} ${772 - b2}) scale(-0.74 -0.6)`}><Swan t={t} p={0.3} /></g></g>
    <rect y={760} width={W} height={320} fill="url(#fd)" />
    {Array.from({length: 30}, (_, i) => { const y = 726 + (i / 30) ** 1.5 * 350, h = 2 + i * 0.3, x = 960 + Math.sin(i * 7.3) * 760 + wave(t, 1, i * 0.21) * 60, w = 90 + (i % 7) * 60 + i * 8; return <path key={i} d={`M${x - w} ${y}Q${x} ${y - h + wave(t, 3, i * 0.17) * 3} ${x + w} ${y}Q${x} ${y + h} ${x - w} ${y}Z`} fill={i % 3 ? '#f2f7fb' : '#3f6387'} opacity={0.42} />; })}
    {[[x1, 806, 1], [x2, 772, 0.7]].map((s, k) => [0, 1, 2].map((i) => { const u = md(t * 2 + i / 3 + k * 0.2); return <ellipse key={`${k}${i}`} cx={s[0]} cy={s[1] + 6} rx={(180 + u * 260) * s[2]} ry={(18 + u * 34) * s[2]} fill="none" stroke="#fff" strokeWidth={3.5 * (1 - u)} opacity={0.75 * (1 - u)} />; }))}
    <g transform={`translate(${x2} ${772 + b2}) scale(-0.74 0.74)`}><Swan t={t} p={0.3} /></g><g transform={`translate(${x1} ${806 + b1})`}><Swan t={t} p={0} /></g>
  </Svg></AbsoluteFill>;
};
