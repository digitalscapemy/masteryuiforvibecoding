import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** basikal membawa gugusan belon | roda berputar, belon condong angin | lorong tepi pantai | sisi | gouache | krem, koral, toska | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Belon getah: asal di tengah, simpul di bawah. */
const Bal: React.FC<{x: number; y: number; r: number; c: string; a?: number; o?: number; sx?: number}> = ({x, y, r, c, a = 0, o = 1, sx = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r * sx) / 100} ${r / 100})`}><radialGradient id={'bl' + c.slice(1)} cx={0.36} cy={0.28} r={0.8}><stop offset="0" stopColor={mix(c, '#ffffff', 0.5)} /><stop offset="0.3" stopColor={mix(c, '#ffffff', 0.12)} /><stop offset="0.68" stopColor={c} /><stop offset="1" stopColor={mix(c, '#1a0526', 0.42)} /></radialGradient><path d="M-9 128L9 128L4 113L-4 113Z" fill={mix(c, '#1a0526', 0.3)} /><path d="M0 -106C62 -106 98 -58 96 -4C94 54 40 100 0 117C-40 100 -94 54 -96 -4C-98 -58 -62 -106 0 -106Z" fill={`url(#bl${c.slice(1)})`} fillOpacity={o} /><path d="M-66 -18C-68 -56 -46 -80 -20 -86C-44 -68 -54 -46 -54 -18Q-60 -8 -66 -18Z" fill="#fff" opacity={0.62} /><path d="M78 24C70 54 44 78 18 92C46 68 62 46 70 22Z" fill="#fff" opacity={0.16} /></g>;
const B = many(13, 77, (r, i) => ({x: -250 + Math.cos(i * 2.4) * 30 * Math.sqrt(i) * 1.9, y: -430 + Math.sin(i * 2.4) * 28 * Math.sqrt(i) * 1.8, r: 62 + r() * 18, c: ['#ff7b6b', '#ffd27a', '#f7f1e3', '#48b5b0', '#ffa69e', '#2f7f93'][i % 6], p: r()}));
const Wh: React.FC<{x: number; a: number}> = ({x, a}) => <g transform={`translate(${x} 0)`}><circle r={126} fill="none" stroke="#37313a" strokeWidth={15} /><circle r={113} fill="none" stroke="#e9dcc2" strokeWidth={7} /><g transform={`rotate(${a})`} stroke="#8c8478" strokeWidth={3}>{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 0L${Math.cos((i / 14) * TAU) * 112} ${Math.sin((i / 14) * TAU) * 112}`} />)}<circle cx={70} r={9} fill="#ff7b6b" stroke="none" /></g><circle r={15} fill="#5d5560" /></g>;

export const C0209BicycleBouquet: React.FC = () => {
  const t = useT();
const a = t * 360 * 5, bob = wave(t, 10) * 2, tile = (n: number, w: number) => -md(t * n) * w;
  return <AbsoluteFill><Svg>
    <defs><Lg id="sk" s={[[0, '#bfe3df'], [0.5, '#f8ead0'], [0.62, '#ffd9b5']]} /><Lg id="se" s={[[0, '#7cc9c4'], [1, '#2f8d9c']]} /></defs>
    <rect width={W} height={H} fill="url(#sk)" /><circle cx={420} cy={380} r={86} fill="#fff4d8" />{[[200, 210, 1], [900, 150, 1.4], [1640, 260, 1]].map((c, i) => <path key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 40} ${c[1]}) scale(${c[2]})`} d="M-150 20Q-120 -14 -70 0Q-40 -46 20 -24Q70 -44 96 -4Q140 -8 150 20Z" fill="#fff" opacity={0.75} />)}
    <rect y={560} width={W} height={260} fill="url(#se)" />{Array.from({length: 26}, (_, i) => { const y = 572 + (i % 9) * 26, s = 1 + (i % 9) * 0.25, x = md(i * 0.383 + (wave(t, 1, i * 0.19) * 0.02)) * 2040 - 60; return <path key={i} d={`M${x} ${y}q${40 * s} -9 ${80 * s} 0t${80 * s} 0`} stroke="#eafaf3" strokeWidth={2 + (i % 9) * 0.5} fill="none" opacity={0.6} strokeLinecap="round" />; })}
    <g transform={`translate(${1500 - 260 * wave(t, 1, 0.1) * 0.25} 590)`}><path d="M-60 0H60L40 24H-44Z" fill="#fff" /><path d="M0 -6V-130L56 -16Z" fill="#ff7b6b" /><path d="M-6 -6V-110L-44 -16Z" fill="#fff8e8" /></g>
    <rect y={800} width={W} height={280} fill="#e7cfa4" /><rect y={800} width={W} height={16} fill="#c9aa79" /><g transform={`translate(${tile(10, 240)} 0)`}>{Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${i * 240} 0)`}><path d="M40 1080L110 816" stroke="#d2b486" strokeWidth={6} /><rect x={20} y={650} width={22} height={160} fill="#fff7e6" /><path d="M12 650h38l-8 -20h-22Z" fill="#fff7e6" /></g>)}</g><rect y={672} width={W} height={13} fill="#fff7e6" /><rect y={738} width={W} height={10} fill="#fff7e6" />
    <Sh x={1230} y={1012} r={420} k={0.09} o={0.45} c="#5a3a20" />
    <g transform={`translate(1220 ${880 + bob})`}>
      {B.map((b, i) => { const X = b.x + wave(t, 2, b.p) * 14 - 20, Y = b.y + wave(t, 3, b.p) * 10 - 90; return <path key={i} d={`M-196 -196Q${-210 + wave(t, 2, b.p) * 10} ${(Y - 100) / 2} ${X} ${Y + b.r * 1.25}`} stroke="#7a6a5c" strokeWidth={2.5} fill="none" />; })}
      {B.map((b, i) => <Bal key={i} x={b.x + wave(t, 2, b.p) * 14 - 20} y={b.y + wave(t, 3, b.p) * 10 - 90} r={b.r} c={b.c} a={-10 + wave(t, 2, b.p) * 5} />)}
      <g transform="translate(0 0)"><Wh x={-205} a={a} /><Wh x={225} a={a} /></g>
      <g fill="none" stroke="#2f7f93" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round"><path d="M-205 0L0 14L-76 -190M-205 0L-62 -152L150 -176L0 14M225 0Q196 -60 142 -226" /></g>
      <path d="M-205 -152Q-90 -160 -70 -60" fill="none" stroke="#48b5b0" strokeWidth={10} /><path d="M-205 -12L0 2M-205 12L0 26" stroke="#4a434c" strokeWidth={4} /><circle cy={14} r={28} fill="none" stroke="#4a434c" strokeWidth={8} /><g transform={`translate(0 14) rotate(${a / 2})`}><path d="M0 0V56M0 0V-56" stroke="#4a434c" strokeWidth={9} /><rect x={-22} y={50} width={44} height={12} rx={5} fill="#37313a" transform={`rotate(${-a / 2} 0 56)`} /><rect x={-22} y={-62} width={44} height={12} rx={5} fill="#37313a" transform={`rotate(${-a / 2} 0 -56)`} /></g>
      <path d="M-76 -190L-84 -214" stroke="#4a434c" strokeWidth={10} /><path d="M-134 -226Q-90 -240 -30 -222Q-60 -206 -126 -208Z" fill="#8a4a33" /><path d="M142 -226Q128 -262 92 -258" stroke="#4a434c" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g transform="translate(222 -176)"><path d="M-64 -48H64L48 40H-48Z" fill="#c98f4e" /><path d="M-60 -22H60M-54 2H54M-34 -48L-26 40M0 -48V40M34 -48L26 40" stroke="#8a5a2a" strokeWidth={4} />{[-44, -14, 18, 46].map((x, i) => <g key={i} transform={`translate(${x} ${-62 - (i % 2) * 16}) rotate(${wave(t, 4, i * 0.2) * 8})`}>{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.257) * 13} cy={Math.sin(j * 1.257) * 13} r={11} fill={i % 2 ? '#fff' : '#ff7b6b'} />)}<circle r={8} fill="#ffd27a" /></g>)}</g>
    </g>
    <g transform={`translate(${tile(14, 480)} 0)`}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${i * 480 + 90} 1092)`} fill="#3a7f63">{[-44, -22, 0, 22, 44].map((k, j) => <path key={j} d={`M-6 0Q${k * 0.4} -60 ${k} ${-96 + Math.abs(k)}Q${k * 0.4 + 12} -50 8 0Z`} fill={j % 2 ? '#2f6b55' : '#4f9a72'} />)}</g>)}</g>
  </Svg></AbsoluteFill>;
};
