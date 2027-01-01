import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** belon tertambat di dasar laut | beralun arus, ikan berenang antara | terumbu | sisi | ilustrasi bawah laut | biru tua, koral | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Belon getah: asal di tengah, simpul di bawah. */
const Bal: React.FC<{x: number; y: number; r: number; c: string; a?: number; o?: number; sx?: number}> = ({x, y, r, c, a = 0, o = 1, sx = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r * sx) / 100} ${r / 100})`}><radialGradient id={'bl' + c.slice(1)} cx={0.36} cy={0.28} r={0.8}><stop offset="0" stopColor={mix(c, '#ffffff', 0.5)} /><stop offset="0.3" stopColor={mix(c, '#ffffff', 0.12)} /><stop offset="0.68" stopColor={c} /><stop offset="1" stopColor={mix(c, '#1a0526', 0.42)} /></radialGradient><path d="M-9 128L9 128L4 113L-4 113Z" fill={mix(c, '#1a0526', 0.3)} /><path d="M0 -106C62 -106 98 -58 96 -4C94 54 40 100 0 117C-40 100 -94 54 -96 -4C-98 -58 -62 -106 0 -106Z" fill={`url(#bl${c.slice(1)})`} fillOpacity={o} /><path d="M-66 -18C-68 -56 -46 -80 -20 -86C-44 -68 -54 -46 -54 -18Q-60 -8 -66 -18Z" fill="#fff" opacity={0.62} /><path d="M78 24C70 54 44 78 18 92C46 68 62 46 70 22Z" fill="#fff" opacity={0.16} /></g>;
const B = [[300, 560, 92, '#ff7f6a'], [520, 430, 110, '#ffd166'], [1000, 600, 84, '#ff9ec7'], [1240, 450, 118, '#ff6b5e'], [1480, 580, 94, '#7be0d0'], [1700, 470, 104, '#ffb347']] as [number, number, number, string][];
const F = many(15, 8, (r, i) => ({y: 330 + r() * 540, u: r(), s: 0.45 + r() * 0.75, c: [['#ffd23c', '#ff8a1f'], ['#5ff0e0', '#0c8fa8'], ['#ff8ab8', '#c83a80'], ['#ffffff', '#ff7a3c']][i % 4], d: i % 2 ? 1 : -1}));
const Fish: React.FC<{f: (typeof F)[0]; t: number}> = ({f, t}) => { const u = md(f.u + t), x = f.d > 0 ? -140 + u * 2200 : 2060 - u * 2200, w = wave(t, 9, f.u) * 14; return <g transform={`translate(${x} ${f.y + wave(t, 2, f.u) * 22}) scale(${f.s * f.d} ${f.s})`}><path d={`M-46 0L${-96 - w * 0.5} ${-34 + w}Q${-78 - w * 0.4} 0 ${-96 + w * 0.4} ${34 + w}Z`} fill={f.c[1]} /><path d="M-10 -34Q16 -66 38 -30Z" fill={f.c[1]} /><path d="M-54 0Q-10 -48 44 -30Q76 -14 80 2Q72 24 40 32Q-12 46 -54 0Z" fill={f.c[0]} /><path d="M10 -36Q26 0 8 36L-10 32Q6 0 -6 -34Z" fill={f.c[1]} opacity={0.7} /><circle cx={54} cy={-6} r={7} fill="#0a2240" /><circle cx={52} cy={-9} r={2.5} fill="#fff" /></g>; };

export const C0243ReefTether: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#39b8dc'], [0.4, '#1477b4'], [1, '#062a5e']]} /><Lg id="ry" s={[[0, '#d6fbff', 0.5], [1, '#d6fbff', 0]]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    {[0, 1, 2, 3, 4, 5].map((i) => { const x = 160 + i * 320 + wave(t, 1, i * 0.17) * 46; return <path key={i} d={pl([[x, -10], [x + 90 + i * 8, -10], [x - 80 + i * 20, 900], [x - 260 + i * 10, 900]])} fill="url(#ry)" opacity={0.35 + 0.25 * wave(t, 2, i * 0.21)} />; })}
    <path d="M0 840Q300 760 620 830T1260 800T1920 830V1080H0Z" fill="#0d4f86" opacity={0.8} />
    {F.filter((f) => f.s < 0.8).map((f, i) => <Fish key={i} f={f} t={t} />)}
    {B.map(([x, y, r, c], i) => { const s = wave(t, 1, -x / 2600) * 54, X = x + s, Y = y + Math.abs(s) * 0.2 + wave(t, 2, i * 0.2) * 7; return <g key={i}><path d={`M${x} 985Q${x - s * 0.3} ${(985 + Y) / 2} ${X} ${Y + r * 1.25}`} stroke="#d6f4ff" strokeWidth={4} fill="none" /><Bal x={X} y={Y} r={r} c={c} a={s * 0.16} /><ellipse cx={x} cy={990} rx={34} ry={20} fill="#3c5f86" /><ellipse cx={x - 7} cy={983} rx={17} ry={8} fill="#6a8fb4" /></g>; })}
    {F.filter((f) => f.s >= 0.8).map((f, i) => <Fish key={i} f={f} t={t} />)}
    <path d="M0 980Q480 930 980 976T1920 960V1080H0Z" fill="#e8cf9a" /><path d="M0 1020Q560 980 1100 1016T1920 1000V1080H0Z" fill="#d2b27a" />
    {[[90, 1000, 1.1], [760, 1010, 0.9], [1370, 1005, 1], [1860, 1000, 1.2]].map((k, j) => <g key={j} transform={`translate(${k[0]} ${k[1]}) scale(${k[2]})`}>{[-60, -26, 10, 46].map((x, i) => { const w = wave(t, 1, i * 0.1 + j * 0.2) * 26; return <path key={i} d={`M${x} 20C${x - 24} -60 ${x + 30 + w * 0.5} -110 ${x + w} ${-190 - (i % 2) * 60}C${x + 46 + w * 0.5} -100 ${x + 10} -50 ${x + 22} 20Z`} fill={i % 2 ? '#1f9e78' : '#37c48a'} />; })}</g>)}
    {[[210, 1010, '#ff6f8f'], [640, 1030, '#ff9f4a'], [1120, 1030, '#c77bff'], [1610, 1024, '#ff6f8f']].map((k, j) => <g key={j} transform={`translate(${k[0]} ${k[1]})`} stroke={k[2] as string} strokeWidth={22} strokeLinecap="round" fill="none"><path d="M0 20V-60M0 -10Q-40 -30 -44 -80M0 -20Q40 -40 46 -96M-36 -50Q-64 -60 -66 -90M38 -60Q66 -64 70 -84" /><path d="M-4 10V-60" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} /></g>)}
    {many(22, 9, (r) => [r() * W, r(), 5 + r() * 13]).map((p, i) => { const u = md(p[1] + t); return <circle key={i} cx={p[0] + wave(t, 3, p[1]) * 12} cy={1060 - u * 1120} r={p[2]} fill="#fff" fillOpacity={0.12} stroke="#eaffff" strokeOpacity={0.65} strokeWidth={2.5} />; })}
  </Svg></AbsoluteFill>;
};
