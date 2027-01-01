import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** bunga daripada belon | kuntum berputar di hujung batang belon | padang bukit | depan rendah | vektor rata | pelangi cerah, hijau | langit atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const C = ['#ff5d8f', '#ffb52e', '#8f62ff', '#ff7a45', '#35b8ff', '#ff4f5e', '#ffffff'];
const F = [0, 1, 2].flatMap((k) => many(k === 2 ? 7 : 11, 31 + k, (r, i) => ({x: ((i + 0.2 + r() * 0.6) / (k === 2 ? 7 : 11)) * 2060 - 70, y: [700, 850, 1090][k] + r() * 40, h: [130, 220, 360][k] * (0.8 + r() * 0.4), s: [0.42, 0.72, 1.25][k], c: C[Math.floor(r() * 7)], p: r(), d: r() > 0.5 ? 1 : -1, k})));
const Fl: React.FC<{f: (typeof F)[0]; t: number}> = ({f, t}) => { const sw = wave(t, 2, -f.x / 1700 + f.p * 0.1) * 26 * f.s, X = f.x + sw, Y0 = f.y - f.h, dk = mix(f.c, '#3a0a4a', 0.25); return <g><path d={`M${f.x} ${f.y}Q${f.x} ${f.y - f.h * 0.5} ${X} ${Y0}`} stroke="#2e9d4d" strokeWidth={20 * f.s} fill="none" /><path d={`M${f.x - 4 * f.s} ${f.y}Q${f.x - 4 * f.s} ${f.y - f.h * 0.5} ${X - 4 * f.s} ${Y0}`} stroke="#8be08d" strokeWidth={5 * f.s} fill="none" /><g transform={`translate(${f.x + sw * 0.3} ${f.y - f.h * 0.42}) scale(${f.s})`}><ellipse cx={46} cy={-16} rx={50} ry={19} transform="rotate(-28)" fill="#37b25a" /><ellipse cx={34} cy={-22} rx={20} ry={5} transform="rotate(-28)" fill="#a9f0a2" /></g>
  <g transform={`translate(${X} ${Y0}) scale(${f.s}) rotate(${f.d * t * 360 + f.p * 72})`}>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`rotate(${i * 72})`}><ellipse cy={-62} rx={41} ry={52} fill={dk} /><ellipse cx={-3} cy={-64} rx={37} ry={48} fill={f.c} /><ellipse cx={-15} cy={-82} rx={8} ry={17} transform="rotate(20 -15 -82)" fill="#fff" opacity={f.c === '#ffffff' ? 0 : 0.65} /></g>)}<circle r={33} fill="#e59a00" /><circle cx={-3} cy={-3} r={29} fill="#ffd23c" /></g></g>; };

export const C0204PetalBalloonField: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Lg id="sk" s={[[0, '#2fa9f2'], [0.6, '#9fe0ff'], [1, '#e8fbff']]} /></defs><rect width={W} height={H} fill="url(#sk)" />
    {[[260, 170, 1], [1240, 120, 1.3], [1700, 300, 0.8], [700, 330, 0.7]].map((c, i) => <g key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 50} ${c[1]}) scale(${c[2]})`} fill="#fff" opacity={0.92}><ellipse rx={130} ry={30} cy={24} /><circle cx={-50} r={42} /><circle cx={14} cy={-20} r={56} /><circle cx={70} cy={4} r={36} /></g>)}
    <path d="M0 640Q420 500 900 610T1920 560V1080H0Z" fill="#9ddc6a" /><path d="M0 720Q500 640 1000 720T1920 680V1080H0Z" fill="#79cb56" />{F.filter((f) => f.k === 0).map((f, i) => <Fl key={i} f={f} t={t} />)}
    <path d="M0 850Q560 760 1120 840T1920 810V1080H0Z" fill="#55b548" />{F.filter((f) => f.k === 1).map((f, i) => <Fl key={i} f={f} t={t} />)}
    <path d="M0 990Q640 930 1260 990T1920 970V1080H0Z" fill="#359a40" />{F.filter((f) => f.k === 2).map((f, i) => <Fl key={i} f={f} t={t} />)}
  </Svg></AbsoluteFill>;
};
