import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pelan biru paip kewangan: syiling mengalir dalam rangkaian paip, sambungan retak menitis keluar, injap dan tolok bergerak. */
const L = '#eaf4ff', r = mulberry32(185);
type P = [number, number][];
const RT: {p: P; n: number; c: number}[] = [{p: [[-60, 210], [430, 210], [430, 520], [980, 520], [980, 250], [1500, 250], [1500, 640], [1990, 640]], n: 26, c: 2}, {p: [[430, 520], [430, 860], [840, 860]], n: 8, c: 2}, {p: [[980, 520], [980, 830], [1300, 830], [1300, 1140]], n: 10, c: 2}];
const len = (p: P) => { const a = [0]; for (let i = 1; i < p.length; i++) a.push(a[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return a; };
const LS = RT.map((q) => len(q.p)), at = (k: number, s: number) => { const p = RT[k].p, S = LS[k]; let i = 1; while (i < S.length - 1 && S[i] < s) i++; const u = (s - S[i - 1]) / (S[i] - S[i - 1]); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u]; };
const LK = [{x: 690, y: 558, d: 0}, {x: 1254, y: 288, d: 0}, {x: 1538, y: 450, d: 1}];
const DR = LK.flatMap((_, k) => Array.from({length: 9}, (_, i) => ({k, p: i / 9, v: (r() - 0.5) * 150, s: 0.7 + r() * 0.4})));
const dp = (p: P) => 'M' + p.map((q) => q.join(' ')).join('L');
const Fl: React.FC<{x: number; y: number; v?: boolean}> = ({x, y, v}) => <g transform={`translate(${x} ${y}) rotate(${v ? 90 : 0})`} stroke={L} strokeWidth={4} fill="#1a5296"><rect x={-13} y={-56} width={26} height={112} rx={4} />{[-42, 42].map((q) => <circle key={q} cy={q} r={5} fill={L} />)}</g>;
export const W085PipeLeak: React.FC = () => {
  const t = useT();
  const Coin: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><circle r={23} fill="#f4c04a" stroke="#fff3c8" strokeWidth={4} /><circle r={13} fill="none" stroke="#a86c18" strokeWidth={3.5} /><path d="M-5 -5H5V5H-5Z" fill="#a86c18" /></g>;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 45%, #2167b5 0%, #174c8e 60%, #0f3364 100%)'}}>
      <svg width={W} height={H}>
        {Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#cfe4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={0.14} />)}{Array.from({length: 28}, (_, i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#cfe4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={0.14} />)}
        {RT.map((q, i) => <path key={i} d={dp(q.p)} fill="none" stroke={L} strokeWidth={84} strokeLinejoin="round" />)}{RT.map((q, i) => <path key={i} d={dp(q.p)} fill="none" stroke="#123c74" strokeWidth={74} strokeLinejoin="round" />)}
        {RT.map((q, i) => <path key={i} d={dp(q.p)} fill="none" stroke="#8fc0f5" strokeWidth={3} strokeDasharray="26 16" strokeDashoffset={-t * 42 * 24} opacity={0.55} />)}
        {RT.flatMap((q, k) => Array.from({length: q.n}, (_, i) => { const T = LS[k][LS[k].length - 1], u = (t * q.c + i / q.n) % 1, [x, y] = at(k, u * T); return <Coin key={`${k}-${i}`} x={x} y={y + 5 * wave(t, 6, i * 0.3)} s={k ? Math.min(1, u * 12, k === 1 ? (1 - u) * 12 : 1) : 1} a={u * 900} />; }))}
        {[[250, 210], [430, 370, 1], [640, 520], [830, 520], [980, 390, 1], [1160, 250], [1360, 250], [1500, 420, 1], [1700, 640], [430, 700, 1], [600, 860], [980, 690, 1], [1140, 830], [1300, 960, 1]].map(([x, y, v], i) => <Fl key={i} x={x} y={y} v={!!v} />)}
        {LK.map((k, i) => <g key={i} transform={`translate(${k.x} ${k.y}) rotate(${k.d ? -90 : 0})`} stroke={L} strokeWidth={5} strokeLinejoin="round" fill="#123c74"><path d="M-34 0L-20 -16L-8 -4L6 -20L18 -4L34 -12L30 8H-32Z" /><path d="M-20 -16L-32 -40M6 -20L12 -48M34 -12L52 -26" fill="none" strokeLinecap="round" /></g>)}
        {DR.map((d, i) => { const k = LK[d.k], u = (t * 3 + d.p) % 1, x = k.x + (k.d ? 60 + 240 * u : d.v * u), y = k.y + (k.d ? -20 + 700 * u * u - 90 * u : 14 + 60 * u + 760 * u * u); return <Coin key={i} x={x} y={y} s={d.s * Math.min(1, u * 9) * (u > 0.82 ? (1 - u) / 0.18 : 1)} a={u * 500} />; })}
        <g transform="translate(840 860)"><rect x={-20} y={-70} width={150} height={140} rx={10} fill="#174c8e" stroke={L} strokeWidth={6} /><path d="M10 34L36 0L60 16L100 -36" stroke={L} strokeWidth={5} fill="none" transform="scale(1 -1)" /></g>
        {[[1160, 120, 1], [250, 90, 2]].map(([x, y, n], i) => <g key={i} transform={`translate(${x} ${y})`} stroke={L} strokeWidth={5} fill="none"><path d={`M0 ${i ? 78 : 84}V42`} strokeWidth={9} /><g transform={`rotate(${90 * wave(t, 1, i * 0.3)}) scale(1 .5)`}><circle r={60} />{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-60 0H60" />)}<circle r={13} fill={L} /></g><path d={`M0 0V${8 * n}`} /></g>)}
        <g transform="translate(1700 480)" stroke={L} fill="#174c8e" strokeWidth={5}><path d="M0 118V84" strokeWidth={10} /><circle r={84} /><path d="M-58 34A67 67 0 1 1 58 34" fill="none" strokeWidth={3} strokeDasharray="4 13" /><g transform={`rotate(${-62 + 14 * wave(t, 2) + 7 * wave(t, 7)})`}><path d="M0 14V-58" stroke="#ff9a86" strokeWidth={8} strokeLinecap="round" /></g><circle r={9} fill={L} /></g>
        <g stroke="#cfe4ff" strokeWidth={2.5} fill="none" opacity={0.75}><path d="M430 1000H980M430 986v28M980 986v28M444 992l-14 8l14 8M966 992l14 8l-14 8" /><path d="M1860 250V640M1846 250h28M1846 640h28" />{LK.map((k, i) => <circle key={i} cx={k.x} cy={k.y} r={86 + 7 * wave(t, 3, i / 3)} strokeDasharray="14 11" stroke="#ffb3a2" strokeWidth={4} />)}</g>
        <rect x={26} y={26} width={1868} height={1028} fill="none" stroke="#cfe4ff" strokeWidth={4} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
