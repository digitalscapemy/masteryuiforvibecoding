import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

/** telur dinosaur menetas bertopi | telur goyang, cengkerang terangkat | sarang | depan | kartun rata tebal | kuning telur, turquoise | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Topi parti kon: asal di tengah tapak. */
const Hat: React.FC<{x: number; y: number; s: number; c: string; c2: string; a?: number}> = ({x, y, s, c, c2, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-40 0Q0 14 40 0L3 -104Q0 -110 -3 -104Z" fill={c} /><path d="M-33 -18Q4 -4 34 -17L29 -32Q2 -20 -27 -35ZM-21 -52Q2 -40 23 -50L17 -66Q2 -58 -15 -69Z" fill={c2} /><path d="M8 11Q26 8 40 0L3 -104Z" fill="#000" opacity={0.13} /><circle cy={-108} r={15} fill={c2} /><circle cx={-4} cy={-112} r={6} fill="#fff" opacity={0.5} /></g>;
const E = [[330, '#ffd23f', '#ff8a3a', '#4fc3b0', 0], [750, '#ff8fb4', '#ffffff', '#8bd14f', 0.27], [1170, '#7fd6f0', '#2f7fd0', '#ffb03a', 0.52], [1590, '#b9e86a', '#4f9a3a', '#b07be8', 0.77]] as [number, string, string, string, number][];

export const C0304HatchParty: React.FC = () => {
  const t = useT();
const K = '#26304a';
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#ffe79a" /><g fill="#ffdc70">{Array.from({length: 18}, (_, i) => <path key={i} d={pl([[960, 900], [960 + 2200 * Math.cos((i / 18) * TAU + t * TAU / 18 * 2), 900 + 2200 * Math.sin((i / 18) * TAU + t * TAU / 18 * 2)], [960 + 2200 * Math.cos(((i + 0.5) / 18) * TAU + t * TAU / 18 * 2), 900 + 2200 * Math.sin(((i + 0.5) / 18) * TAU + t * TAU / 18 * 2)]])} />)}</g><path d="M-40 850Q480 800 960 846T1960 836V1120H-40Z" fill="#3fc0b4" stroke={K} strokeWidth={10} />
    {E.map(([x, c, sp, dc, p], i) => { const u = md(t * 2 + p), o = hold(u, 0.16, 0.26, 0.72, 0.84), sh = (pulse(u, 0.08, 0.04) + pulse(u, 0.14, 0.03)) * wave(t, 44) * 5, up = o * 170 + o * Math.abs(wave(t, 8, p)) * 12, bl = 1 - pulse(u, 0.5, 0.02); const zz = 'L-96 -18L-64 16L-30 -20L4 16L38 -20L70 16L104 -18'; return <g key={i} transform={`translate(${x} 850)`}>
      <ellipse cy={70} rx={200} ry={40} fill={K} opacity={0.2} />
      <g transform={`rotate(${sh})`} stroke={K} strokeWidth={9} strokeLinejoin="round">
        <path d={`M-118 -40 ${zz} L118 -40V0H-118Z`} fill={mix(c, K, 0.4)} opacity={o > 0.02 ? 1 : 0} />
        <g transform={`translate(0 ${20 - up})`} opacity={o > 0.01 ? 1 : 0}><path d="M-66 120V20C-76 -30 -60 -92 0 -94C60 -92 76 -30 66 20V120Z" fill={dc} /><path d="M-36 120V54Q0 30 36 54V120Z" fill="#fff6dc" strokeWidth={5} /><circle cx={-25} cy={-38} r={17 * 1} fill="#fff" strokeWidth={5} /><circle cx={25} cy={-38} r={17} fill="#fff" strokeWidth={5} /><g stroke="none" fill={K}><ellipse cx={-23} cy={-36} rx={8} ry={9 * bl + 1} /><ellipse cx={27} cy={-36} rx={8} ry={9 * bl + 1} /></g><path d="M-22 -6Q0 20 22 -6Z" fill="#c93a5a" strokeWidth={5} /><path d={`M-64 60Q${-104} ${40 - wave(t, 8, p) * 22} ${-110} ${10 - wave(t, 8, p) * 26}M64 60Q104 ${40 + wave(t, 8, p) * 22} 110 ${10 + wave(t, 8, p) * 26}`} stroke={K} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M-64 60Q${-104} ${40 - wave(t, 8, p) * 22} ${-110} ${10 - wave(t, 8, p) * 26}M64 60Q104 ${40 + wave(t, 8, p) * 22} 110 ${10 + wave(t, 8, p) * 26}`} stroke={dc} strokeWidth={14} fill="none" strokeLinecap="round" /><g stroke="none"><Hat x={0} y={-82} s={0.85} c={c} c2="#ffffff" a={wave(t, 4, p) * 5} /></g></g>
        <path d={`M-132 0 ${zz} L132 0C130 70 70 96 0 96C-70 96 -130 70 -132 0Z`} fill={c} />{[[-70, 46, 16], [-10, 62, 20], [58, 42, 17]].map((s, j) => <ellipse key={j} cx={s[0]} cy={s[1]} rx={s[2]} ry={s[2] * 0.8} fill={sp} stroke="none" />)}
        <g transform={`translate(${o * 20} ${-o * 318}) rotate(${o * 14 + wave(t, 4, p) * 3 * o})`}><path d={`M-132 0 ${zz} L132 0C134 -110 74 -210 0 -210C-74 -210 -134 -110 -132 0Z`} fill={c} />{[[-56, -70, 20], [14, -120, 22], [66, -60, 16], [-20, -166, 13]].map((s, j) => <ellipse key={j} cx={s[0]} cy={s[1]} rx={s[2]} ry={s[2]} fill={sp} stroke="none" />)}<path d="M-96 -90Q-84 -150 -48 -176" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.7} /></g></g>
      {Array.from({length: 13}, (_, j) => <path key={j} d={`M${-180 + j * 26} ${60 + (j % 3) * 10}l${70 - (j % 4) * 26} ${24 + (j % 2) * 18}`} stroke={j % 2 ? '#b57a3a' : '#8a5524'} strokeWidth={13} strokeLinecap="round" />)}<path d="M-190 84Q0 140 190 84" stroke="#8a5524" strokeWidth={16} fill="none" strokeLinecap="round" /></g>; })}
  </Svg></AbsoluteFill>;
};
