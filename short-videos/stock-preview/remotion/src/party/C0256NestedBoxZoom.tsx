import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kotak dalam kotak tanpa henti | zum masuk melalui kotak terbuka | ruang | atas tegak | zum rekursif | pelangi bergilir | tengah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const C = ['#ff4f6d', '#ff9a3c', '#ffd43c', '#4fce7c', '#36b6f0', '#8d62f0'];

export const C0256NestedBoxZoom: React.FC = () => {
  const t = useT();
const F = 1.62, L = Array.from({length: 13}, (_, i) => i - 3), z = md(t * 6), base = Math.floor(t * 6);
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#1d1238" />
    <g transform={`translate(960 540) rotate(${t * 360})`}>{L.map((i) => { const s = Math.pow(F, 4.4 - i + z) * 62, id = (((i - base) % 6) + 6) % 6, c = C[id], r = (i - z) * 15 - base * 15 + base * 15; if (s < 2) return null; const c2 = C[(id + 3) % 6]; return <g key={i} transform={`rotate(${r - t * 90 + 0}) scale(${s / 100})`}><rect x={-100} y={-100} width={200} height={200} fill={mix(c, '#1d1238', 0.1)} />{[0, 1, 2, 3].map((k) => <g key={k} transform={`rotate(${k * 90})`}><path d="M-100 -100H100L66 -66H-66Z" fill={mix(c, k === 0 ? '#ffffff' : '#1d1238', [0.3, 0.1, 0.34, 0.2][k])} /><path d="M-13 -100H13L9 -66H-9Z" fill={mix(c2, k === 0 ? '#ffffff' : '#1d1238', [0.35, 0.05, 0.3, 0.15][k])} /><path d="M-100 -100H100" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} /><path d="M-66 -66H66" stroke="#1d1238" strokeOpacity={0.35} strokeWidth={2} />{[-70, -44, 44, 70].map((x) => <circle key={x} cx={x * 0.86} cy={-83} r={4.5} fill="#fff" opacity={0.6} />)}</g>)}<rect x={-66} y={-66} width={132} height={132} fill={mix(c, '#1d1238', 0.55)} /></g>; })}</g>
    <Gl x={960} y={540} r={260} c="#fff6d0" o={0.55 + 0.12 * wave(t, 6)} />
    {many(40, 3, (r) => [r() * TAU, r(), 0.6 + r()]).map((p, i) => { const u = md(p[1] + t * 2), d = Math.pow(u, 2.2) * 1150 + 20; return <path key={i} d={star(13 * p[2], 5 * p[2], 5)} fill="#fff" transform={`translate(${960 + Math.cos(p[0]) * d} ${540 + Math.sin(p[0]) * d}) scale(${u * 1.9 * Math.min(1, u * 5)}) rotate(${u * 200})`} opacity={0.85} />; })}
  </Svg></AbsoluteFill>;
};
