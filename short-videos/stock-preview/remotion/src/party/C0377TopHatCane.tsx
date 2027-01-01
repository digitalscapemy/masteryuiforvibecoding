import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** topi tinggi, tongkat dan sarung tangan | topi melambung berputar, tongkat berpusing | pentas lampu | depan | poster kabaret | hitam, krem, merah | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;


export const C0377TopHatCane: React.FC = () => {
  const t = useT();
const u = md(t * 2), h = hold(u, 0.05, 0.36, 0.42, 0.74), hr = seg(u, 0.05, 0.74) * 360, K = '#17131a', C = '#f6e8cf', R = '#b81f2e', sq = Math.exp(-cl((u - 0.74) * 14, 0, 9)) * (u > 0.74 ? 1 : 0) * 0.14, ca = t * 360 * 4;
  return <AbsoluteFill><Svg><defs><Lg id="ht" a={[0, 0, 1, 0]} s={[[0, '#0a080c'], [0.25, '#4a4454'], [0.4, '#1c1822'], [0.8, '#0c0a0f'], [1, '#332d3a']]} /></defs><rect width={W} height={H} fill="#7a101e" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120 - 20} -20Q${i * 120 + 10 + wave(t, 1, i * 0.12) * 16} 500 ${i * 120 - 20} 860H${i * 120 + 44}Q${i * 120 + 74 + wave(t, 1, i * 0.12) * 16} 500 ${i * 120 + 44} -20Z`} fill={i % 2 ? '#a81a2a' : '#8f1424'} />)}<path d="M0 0H1920V90Q1760 190 1600 90Q1440 190 1280 90Q1120 190 960 90Q800 190 640 90Q480 190 320 90Q160 190 0 90Z" fill="#5a0a16" /><path d="M0 90Q160 190 320 90Q480 190 640 90Q800 190 960 90Q1120 190 1280 90Q1440 190 1600 90Q1760 190 1920 90" fill="none" stroke="#e8b04a" strokeWidth={11} strokeDasharray="3 15" strokeLinecap="round" />
    <path d="M1100 -20H1400L1790 880H710Z" fill={C} opacity={0.16} /><rect y={850} width={W} height={250} fill="#4a2414" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 130} 850L${960 + (i - 6) * 220} 1080`} stroke="#2f140a" strokeWidth={5} />)}<ellipse cx={1250} cy={920} rx={540} ry={76} fill={C} opacity={0.4} /><ellipse cx={1180} cy={924} rx={200 - h * 90} ry={24 - h * 9} fill="#1a0808" opacity={0.6 - h * 0.3} />
    <g transform={`translate(1690 ${470 + wave(t, 2, 0.3) * 40}) rotate(${ca})`}><rect x={-11} y={-270} width={22} height={540} rx={6} fill={K} /><rect x={-5} y={-260} width={5} height={520} fill="#6a6474" /><rect x={-12} y={216} width={24} height={56} rx={6} fill={C} /><rect x={-12} y={-236} width={24} height={16} fill="#e8b04a" /><circle cy={-278} r={29} fill={C} /><circle cx={-9} cy={-287} r={9} fill="#fff" /></g>
    <g transform={`translate(1180 ${900 - h * 470}) rotate(${hr} 0 -160) scale(${1 + sq} ${1 - sq})`}><path d="M-142 -40C-134 -150 -136 -230 -156 -320Q0 -366 156 -320C136 -230 134 -150 142 -40Z" fill="url(#ht)" /><ellipse cy={-322} rx={156} ry={30} fill="#2a2532" /><path d="M-141 -102Q0 -66 141 -102L142 -40H-142Z" fill={R} /><path d="M-230 -44Q-240 -72 -206 -66Q-120 -30 0 -30T206 -66Q240 -72 230 -44Q150 14 0 14T-230 -44Z" fill="url(#ht)" /><path d="M-204 -50Q-110 -14 0 -14T204 -50" stroke="#6a6474" strokeWidth={5} fill="none" /></g>
    <g transform={`translate(940 896) rotate(${wave(t, 2) * 2})`}><path d="M-130 20C-170 0 -160 -36 -110 -34L0 -40C10 -70 40 -74 46 -48L70 -36C96 -60 112 -40 92 -22C120 -34 130 -12 104 0C126 2 120 24 96 20L-10 34C-50 40 -100 36 -130 20Z" fill={C} stroke="#b8a488" strokeWidth={4} /><path d="M-84 -32V34M-20 -10L50 -16M-20 4L60 2M-20 18L50 18" stroke="#b8a488" strokeWidth={4} /></g>
    {Array.from({length: 13}, (_, i) => { const o = 0.6 + 0.4 * wave(t, 4, -i / 6.5); return <g key={i} transform={`translate(${i * 160} 1060)`}><path d="M-90 20L-180 -330H180L90 20Z" fill="#ffe0a0" opacity={0.05 * o} /><circle cy={-20} r={68} fill="#ffe0a0" opacity={0.25 * o} /><path d="M-54 30A54 54 0 0 1 54 30Z" fill="#e8b04a" /><circle cy={-18} r={22} fill={mix('#ffc04a', '#fffbe0', o)} /></g>; })}{many(24, 5, (r) => [820 + r() * 900, r(), r(), 8 + r() * 14]).map((p, i) => <path key={i} d={star(p[3], p[3] * 0.25, 4)} transform={`translate(${p[0]} ${150 + p[1] * 640}) scale(${Math.max(0, wave(t, 2 + (i % 2), p[2]))})`} fill="#ffe8b0" />)}</Svg></AbsoluteFill>;
};
