import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Batik tulis: garis malam krem berganda, isen titik, pasang surut beralun, ketam rebab melambai. */
const WX = '#f6e7c4', r = mulberry32(40), SD = R(26, (i) => ({x: 40 + i * 74 + (r() - 0.5) * 20, h: 190 + r() * 90, p: r(), y: i % 2 ? 860 : 800})).sort((a, b) => a.y - b.y), DT = R(190, () => [r() * W, 870 + r() * 200, r()]);
const CRB: [number, number, number, number][] = [[260, 980, 1, 0], [690, 1010, 0.8, 0.3], [1180, 975, 1.05, 0.55], [1640, 1005, 0.9, 0.8]];
export const G0740MangroveNursery: React.FC = () => {
  const t = useT();
  const tide = 792 - 46 * (0.5 - 0.5 * Math.cos(TAU * t));
  const Leaf = ({a, s, k}: {a: number; s: number; k: number}) => <g transform={`rotate(${a + 4 * wave(t, 2, k)}) scale(${s})`}><path d="M0 0C-38 -30 -40 -100 0 -140C40 -100 38 -30 0 0Z" fill={k > 0.5 ? '#3f7a4a' : '#5a9a54'} stroke={WX} strokeWidth={6} /><path d="M0 -8V-126" stroke={WX} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${-26 - i * 24}l-19 -13M0 ${-26 - i * 24}l19 -13`} stroke={WX} strokeWidth={3} />)}</g>;
  return (
    <Sv bg="#ecd6a0">
      <defs><G id="b" c={['#f2dfb0', '#e3bf7a 1 .6', '#c98f4a']} /><G id="w" c={['#4f8a6a', '#2c5f4f']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {/* matahari parang */}
      <g transform="translate(1500 250)"><circle r={130} fill="#b8642c" stroke={WX} strokeWidth={9} /><g transform={`rotate(${t * 30})`}>{R(24, (i) => <path key={i} d="M-13 -146Q0 -196 13 -146Z" fill="#8a4522" stroke={WX} strokeWidth={4} transform={`rotate(${i * 15})`} />)}</g>{[40, 72, 102].map((q) => <circle key={q} r={q} fill="none" stroke={WX} strokeWidth={6} strokeDasharray="2 15" strokeLinecap="round" />)}</g>
      {/* awan megamendung */}
      {[[330, 190, 1], [860, 130, 0.8]].map(([x, y, s], n) => <g key={n} transform={`translate(${x + 26 * wave(t, 1, n * 0.4)} ${y}) scale(${s})`}>{[0, 1, 2, 3].map((k) => <path key={k} d="M-190 50C-240 50 -240 -10 -180 -10C-180 -70 -90 -80 -70 -40C-50 -100 50 -100 60 -40C100 -80 180 -50 160 0C220 0 220 50 170 50Z" transform={`translate(0 ${k * 9}) scale(${1 - k * 0.2})`} fill={['#7a3f20', '#a8602f', '#cf9252', '#efd29a'][k]} stroke={WX} strokeWidth={6} />)}</g>)}
      {/* hutan jauh */}
      {R(13, (i) => <g key={i} transform={`translate(${i * 160} 690)`}><path d={`M0 0C-10 -50 6 -80 0 -120M-40 0Q-24 -50 0 -66M40 0Q24 -50 0 -66M-20 0Q-10 -40 0 -50M20 0Q10 -40 0 -50`} stroke="#6f3f20" strokeWidth={8} fill="none" /><path d="M-90 -100C-100 -170 -40 -210 0 -200C50 -215 100 -165 90 -100Q0 -76 -90 -100Z" fill={i % 2 ? '#56805a' : '#3f6a4c'} stroke={WX} strokeWidth={6} />{R(9, (k) => <path key={k} d={`M${-66 + (k % 5) * 32 + (k > 4 ? 14 : 0)} ${-124 - (k > 4 ? 36 : 0)}q9 -15 19 0`} stroke={WX} strokeWidth={4} fill="none" />)}</g>)}
      {/* air pasang */}
      <path d={wl(-10, W + 10, 90, (x) => tide - 90 + 7 * Math.sin(TAU * (x / 320 - 2 * t))) + 'V1090H-10Z'} fill="url(#w)" stroke={WX} strokeWidth={7} />{R(5, (k) => <path key={k} d={wl(-10, W + 10, 110, (x) => tide - 66 + k * 30 + 9 * Math.sin(TAU * (x / (k % 2 ? 240 : 320) + (k % 2 ? 2 : -2) * t) + k))} stroke={WX} strokeWidth={4} strokeDasharray={k % 2 ? '2 13' : 'none'} strokeLinecap="round" fill="none" opacity={0.75} />)}
      <path d={wl(-10, W + 10, 60, (x) => 862 + 12 * Math.sin(x / 170)) + 'V1090H-10Z'} fill="#7a4524" stroke={WX} strokeWidth={8} />{DT.map((d, i) => <circle key={i} cx={d[0]} cy={d[1] + 14} r={3 + d[2] * 3} fill={WX} opacity={0.65} />)}
      {/* anak bakau */}
      {SD.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y + 30})`}><g transform={`rotate(${2.5 * wave(t, 1, s.x / 1920)} 0 0)`}><path d={`M0 -70Q6 ${-70 - s.h * 0.5} 0 ${-60 - s.h}`} stroke={WX} strokeWidth={19} /><path d={`M0 -70Q6 ${-70 - s.h * 0.5} 0 ${-60 - s.h}`} stroke="#8a5a2c" strokeWidth={10} fill="none" /><g transform={`translate(0 ${-60 - s.h})`}><Leaf a={-66} s={0.66} k={s.p} /><Leaf a={66} s={0.66} k={1 - s.p} /><Leaf a={-26} s={0.78} k={s.p * 0.9} /><Leaf a={27} s={0.78} k={s.p * 0.5 + 0.4} /></g></g><path d="M-28 -84H28L22 20H-22Z" fill={i % 3 ? '#a8602f' : '#c98a3c'} stroke={WX} strokeWidth={6} /><path d="M-24 -56H24M-23 -30H23" stroke={WX} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" /><path d="M-30 -84H30" stroke={WX} strokeWidth={10} strokeLinecap="round" /></g>)}
      {/* ketam rebab */}
      {CRB.map(([x, y, s, p], i) => { const w = 34 * Math.max(0, wave(t, 2, p)), X = x + 50 * wave(t, 1, p); return <g key={i} transform={`translate(${X} ${y}) scale(${s})`} stroke={WX} strokeLinecap="round" strokeLinejoin="round">{[-1, 1].map((d) => [0, 1, 2].map((k) => <path key={`${d}${k}`} d={`M${d * 40} 6Q${d * (76 + k * 12)} ${-18 + k * 10} ${d * (88 + k * 10)} ${34 + 6 * wave(t, 8, k * 0.3)}`} strokeWidth={9} fill="none" />))}<path d="M-20 -30V-62M20 -30V-62" strokeWidth={7} /><circle cx={-20} cy={-66} r={9} fill="#2c1a10" strokeWidth={4} /><circle cx={20} cy={-66} r={9} fill="#2c1a10" strokeWidth={4} /><path d="M-62 -24Q0 -50 62 -24L44 30Q0 46 -44 30Z" fill="#b8442c" strokeWidth={7} /><path d="M-26 -8Q0 -22 26 -8M-18 12Q0 2 18 12" strokeWidth={4} fill="none" /><g transform={`translate(52 -4) rotate(${-w})`}><path d="M0 0Q50 10 62 -30" strokeWidth={17} fill="none" /><path d="M50 -24C40 -80 90 -130 130 -120C108 -100 104 -84 110 -72C130 -88 148 -84 156 -70C140 -30 90 -10 50 -24Z" fill="#e8a84a" strokeWidth={7} /></g><path d="M-52 0Q-84 4 -78 -24" strokeWidth={8} fill="none" /></g>; })}
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#6f3a1c" strokeWidth={28} /><rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={WX} strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" />
    </Sv>
  );
};
