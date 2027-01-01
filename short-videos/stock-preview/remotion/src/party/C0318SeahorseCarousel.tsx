import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** karusel kuda laut | tiang naik turun berputar | kota karang | depan | 3D lapisan SVG | pink, aqua, mutiara | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;


export const C0318SeahorseCarousel: React.FC = () => {
  const t = useT();
const cx = 1250, N = 8, C = ['#ff9ac4', '#7fe0d8', '#c9a8f5', '#ffd08a'];
  const Sea = ({c}: {c: string}) => { const d = mix(c, '#4a1a5a', 0.28), l = mix(c, '#ffffff', 0.5); return <g><path d="M6 -60C60 -50 60 20 24 50C0 70 -6 100 16 112C40 120 46 90 28 88" stroke={c} strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M0 -84C50 -90 70 -30 52 16C36 54 -6 50 -14 14C-22 -20 -30 -50 0 -84Z" fill={c} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-16 + i * 3} ${-26 + i * 16}Q20 ${-14 + i * 16} ${54 - i * 5} ${-30 + i * 17}`} stroke={d} strokeWidth={4} fill="none" />)}<path d="M50 -40Q92 -30 84 4Q62 6 50 -2Z" fill={l} /><path d="M-4 -74C-24 -80 -58 -76 -78 -66C-84 -58 -78 -52 -70 -54C-50 -56 -30 -50 -10 -46C10 -44 28 -60 24 -86C20 -110 -6 -118 -16 -104Z" fill={c} /><path d="M-14 -106L-20 -128L-2 -116L6 -136L16 -112L32 -118L26 -94Z" fill={l} /><circle cx={-6} cy={-84} r={7} fill="#2a1a3a" /><circle cx={-8} cy={-86} r={2.5} fill="#fff" /><path d="M-6 -6Q20 -20 44 -4L38 14Q18 2 -4 12Z" fill="#ffe27a" /></g>; };
  const P = Array.from({length: N}, (_, i) => { const a = TAU * (i / N + t), z = Math.sin(a); return {i, a, z, x: cx + Math.cos(a) * 400, y: 640 + z * 60 + Math.sin(TAU * (2 * t + i * 0.25)) * 42}; }).sort((a, b) => a.z - b.z);
  const Pole = ({q}: {q: (typeof P)[0]}) => { const k = 0.82 + 0.22 * q.z, f = Math.sin(q.a) > 0 ? 1 : -1; return <g opacity={1}><path d={`M${q.x} ${330 + q.z * 44}V${870 + q.z * 66}`} stroke="#e0b04a" strokeWidth={11 * k} /><path d={`M${q.x - 3 * k} ${330 + q.z * 44}V${870 + q.z * 66}`} stroke="#fff2c0" strokeWidth={3 * k} /><g transform={`translate(${q.x} ${q.y}) scale(${k * f * 1.06} ${k * 1.06})`}><Sea c={q.z < 0 ? mix(C[q.i % 4], '#3a7a9a', 0.3) : C[q.i % 4]} /></g></g>; };
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#bff2ee'], [0.5, '#6fd0dc'], [1, '#3a86b8']]} /><Lg id="tw" a={[0, 0, 1, 0]} s={[[0, '#ff8fa0'], [0.4, '#ffd0c8'], [1, '#d85a78']]} /></defs><rect width={W} height={H} fill="url(#bg)" />{[0, 1, 2, 3].map((i) => <path key={i} d={pl([[120 + i * 460 + wave(t, 1, i * 0.24) * 46, 0], [260 + i * 460 + wave(t, 1, i * 0.24) * 46, 0], [80 + i * 480, 1000], [-200 + i * 480, 1000]])} fill="#fff" opacity={0.13} />)}
    <path d="M0 940Q500 890 1000 930T1920 920V1080H0Z" fill="#f7dfb8" /><ellipse cx={cx} cy={960} rx={580} ry={70} fill="#2a5a80" opacity={0.25} />
    <ellipse cx={cx} cy={920} rx={520} ry={84} fill="#c95a80" /><path d={`M${cx - 520} 890V920A520 84 0 0 0 ${cx + 520} 920V890Z`} fill="#c95a80" /><ellipse cx={cx} cy={890} rx={520} ry={84} fill="#ffd9e2" /><ellipse cx={cx} cy={886} rx={470} ry={72} fill="#fff0f2" />{Array.from({length: 26}, (_, i) => { const a = TAU * (i / 26 + t); return Math.sin(a) > -0.05 ? <circle key={i} cx={cx + Math.cos(a) * 520} cy={906 + Math.sin(a) * 84} r={9} fill={i % 2 ? '#fff6c8' : '#7fe0d8'} /> : null; })}
    {P.filter((q) => q.z < 0).map((q) => <Pole key={q.i} q={q} />)}
    <path d={`M${cx - 80} 890C${cx - 60} 700 ${cx - 90} 560 ${cx - 70} 340H${cx + 70}C${cx + 90} 560 ${cx + 60} 700 ${cx + 80} 890Z`} fill="url(#tw)" />{Array.from({length: 22}, (_, i) => { const a = TAU * (i / 11 + t) + i; return Math.sin(a) > 0 ? <circle key={i} cx={cx + Math.cos(a) * 66} cy={380 + i * 23} r={10} fill="#fff8f0" /> : null; })}
    {P.filter((q) => q.z >= 0).map((q) => <Pole key={q.i} q={q} />)}
    {Array.from({length: 16}, (_, i) => { const a = TAU * (i / 16 + t), b = TAU * ((i + 1) / 16 + t), z = Math.sin((a + b) / 2); return {z, e: <g key={i}><path d={`M${cx} 90L${cx + Math.cos(a) * 500} ${310 + Math.sin(a) * 76}L${cx + Math.cos(b) * 500} ${310 + Math.sin(b) * 76}Z`} fill={i % 2 ? '#ff9ac4' : '#fff6f0'} /><path d={`M${cx + Math.cos(a) * 500} ${310 + Math.sin(a) * 76}L${cx + Math.cos(b) * 500} ${310 + Math.sin(b) * 76}Q${cx + Math.cos(b) * 500} ${376 + Math.sin(b) * 76} ${cx + Math.cos((a + b) / 2) * 500} ${384 + Math.sin((a + b) / 2) * 76}Q${cx + Math.cos(a) * 500} ${376 + Math.sin(a) * 76} ${cx + Math.cos(a) * 500} ${310 + Math.sin(a) * 76}Z`} fill={i % 2 ? '#7fe0d8' : '#ffd08a'} /></g>}; }).sort((a, b) => a.z - b.z).map((q) => q.e)}
    <g transform={`translate(${cx} 86)`}>{[-60, -30, 0, 30, 60].map((r) => <path key={r} d="M0 10C-18 -20 -14 -60 0 -70C14 -60 18 -20 0 10Z" fill="#ffe3ec" stroke="#e88aa8" strokeWidth={3} transform={`rotate(${r})`} />)}<circle cy={4} r={15} fill="#fff" stroke="#e0b04a" strokeWidth={4} /></g>
    {many(26, 4, (r) => [r() * W, r(), 5 + r() * 14]).map((p, i) => { const u = md(p[1] + t); return <g key={i} transform={`translate(${p[0] + wave(t, 2, p[1]) * 16} ${1050 - u * 1110})`}><circle r={p[2]} fill="#fff" fillOpacity={0.18} stroke="#fff" strokeOpacity={0.75} strokeWidth={2.5} /><circle cx={-p[2] * 0.3} cy={-p[2] * 0.3} r={p[2] * 0.2} fill="#fff" /></g>; })}
  </Svg></AbsoluteFill>;
};
