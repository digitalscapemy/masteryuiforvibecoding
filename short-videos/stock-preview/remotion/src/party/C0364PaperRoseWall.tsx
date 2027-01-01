import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** dinding ros kertas | setiap ros berputar mekar bergilir | dinding | hadapan | papercut spiral | blush, wain, krem | corak penuh */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const RS: number[][] = []; { const r = mulberry32(12); for (let j = 0; j < 7; j++) for (let i = 0; i < 10; i++) { const big = (i * 3 + j * 5) % 7 === 0; RS.push([i * 222 - 30 + (j % 2) * 111 + (r() - 0.5) * 34, j * 186 - 20 + (r() - 0.5) * 30, big ? 190 : 118 + r() * 42, Math.floor(r() * 5), r() * 360, big ? 1 : 0]); } RS.sort((a, b) => a[2] - b[2]); }
const CO = ['#f4c4c4', '#8a1f3a', '#f9ecd9', '#d98a94', '#5f1228'];

export const C0364PaperRoseWall: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg><rect width={W} height={H} fill="#3a0c1a" />
    {RS.map(([x, y, s, c, a], i) => { const b = 0.5 + 0.5 * wave(t, 1, -(x * 0.6 + y) / 2200), col = CO[c], dk = mix(col, '#2a0612', 0.45); return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>{[0, 1, 2, 3, 4].map((k) => { const n = [8, 7, 6, 5, 3][k], R = s * (1 - k * 0.185) * (0.9 + b * 0.1), rot = k * 23 + (b - 0.5) * (14 + k * 16); return <g key={k} transform={`rotate(${rot})`}>{Array.from({length: n}, (_, j) => <g key={j} transform={`rotate(${(j * 360) / n}) scale(${R / 100})`}><path d="M0 0C-44 -18 -58 -66 -34 -92Q0 -112 34 -92C58 -66 44 -18 0 0Z" fill={dk} opacity={0.5} transform="translate(5 5)" /><path d="M0 0C-44 -18 -58 -66 -34 -92Q0 -112 34 -92C58 -66 44 -18 0 0Z" fill={mix(mix(col, dk, 0.1 + k * 0.1), '#ffffff', j % 2 ? 0.05 : 0)} /><path d="M-34 -92Q0 -112 34 -92Q20 -86 0 -88Q-20 -86 -34 -92Z" fill={mix(col, '#ffffff', 0.45)} /><path d="M0 -8V-60" stroke={dk} strokeWidth={1.6} opacity={0.5} /></g>)}</g>; })}<path d={`M0 0` + Array.from({length: 26}, (_, q) => { const an = q * 0.5 + b * 1.2, r = q * s * 0.0068; return `L${(Math.cos(an) * r).toFixed(1)} ${(Math.sin(an) * r).toFixed(1)}`; }).join('')} stroke={mix(col, '#ffffff', 0.4)} strokeWidth={s * 0.026} fill="none" strokeLinejoin="round" /></g>; })}</Svg></AbsoluteFill>;
};
