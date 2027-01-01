import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kamelia putih berlapis simetri | kelopak membuka dan berputar perlahan | ruang hitam | atas | geometri kelopak | gading, hitam, emas | tepi */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;


export const C0365CamelliaNoir: React.FC = () => {
  const t = useT();
const op = 0.5 + 0.5 * wave(t, 1), Pt = ({s, l}: {s: number; l: number}) => <g transform={`scale(${s / 100})`}><path d="M0 4C-50 -14 -66 -70 -30 -98Q0 -114 30 -98C66 -70 50 -14 0 4Z" fill="#000" opacity={0.1} transform="translate(0 -3) scale(1.04)" /><path d="M0 4C-50 -14 -66 -70 -30 -98Q0 -114 30 -98C66 -70 50 -14 0 4Z" fill={`url(#p${l})`} stroke="#e0b866" strokeWidth={0.9} /><path d="M-26 -90Q0 -106 26 -90Q0 -98 -26 -90Z" fill="#fff" opacity={0.85} /></g>;
  return <AbsoluteFill><Svg><defs>{[0, 1, 2].map((k) => <Lg key={k} id={`p${k}`} s={[[0, mix('#fffdf6', '#d9c8a8', k * 0.14)], [0.16, mix('#f8f0e2', '#d8c8a8', k * 0.2)], [0.34, '#c4b294'], [0.6, '#7a6a54'], [1, '#3a3026']]} />)}</defs><rect width={W} height={H} fill="#060506" /><Gl x={960} y={540} r={860} c="#6a5230" o={0.6} />
    {many(40, 4, (r) => [r() * TAU, r(), r()]).map((p, i) => { const u = md(p[1] + t), R = 420 + u * 620; return <circle key={i} cx={960 + Math.cos(p[0]) * R * 1.3} cy={540 + Math.sin(p[0]) * R} r={2 + p[2] * 3} fill="#f0cc7a" opacity={Math.sin(u * Math.PI) * 0.75} />; })}
    <g transform="translate(960 540)">{Array.from({length: 13}, (_, k) => { const f = 1 - k / 13, n = k < 10 ? 8 : k < 12 ? 5 : 3, R = (425 * Math.pow(f, 0.86) + 26) * (0.94 + 0.06 * wave(t, 1, -k * 0.05)); return <g key={k} transform={`rotate(${k * 22.5 + t * 45 * (k < 10 ? 1 : 0) + (k >= 10 ? t * (k < 12 ? 72 : 120) : 0) + op * k * 1.6})`}>{Array.from({length: n}, (_, j) => <g key={j} transform={`rotate(${(j * 360) / n}) translate(0 ${-R * 0.06})`}><Pt s={R} l={k % 3} /></g>)}</g>; })}</g></Svg></AbsoluteFill>;
};
