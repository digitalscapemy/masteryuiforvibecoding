import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ilustrasi botani: berkas wang kertas terbiar di lantai hutan diselaputi lumut; cendawan membesar dan mengecut, spora dan siput bergerak. */
const r = mulberry32(195), BX = 1240, GY = 860;
const MU = [[-330, -10, 0.9, 0], [-240, 6, 1.35, 1], [-90, -292, 1.1, 0], [30, -300, 1.6, 1], [160, -290, 0.8, 0], [330, 4, 1.15, 2], [420, 14, 0.75, 1], [-420, 16, 0.6, 2], [250, -276, 0.6, 2]].map(([x, y, s, k], i) => ({x, y, s, k, p: i * 0.045}));
const MOSS = Array.from({length: 190}, (_, i) => { const top = i < 130, x = -300 + r() * 600; return {x, y: top ? -286 + r() * 34 + Math.abs(x) * 0.02 : -40 + r() * 50, s: 15 + r() * 26, c: ['#6f9440', '#87ab4c', '#577a35', '#9dbd5c'][Math.floor(r() * 4)]}; });
const HANG = Array.from({length: 24}, () => ({x: -296 + r() * 592, l: 30 + r() * 110, w: 12 + r() * 20, c: ['#6f9440', '#577a35', '#87ab4c'][Math.floor(r() * 3)], p: r()}));
const FERN = [[190, 900, 1.2, -18], [70, 940, 0.9, 20], [700, 930, 0.7, 14], [1800, 920, 1.1, 16], [1880, 960, 1.3, -20]];
const SPO = Array.from({length: 46}, () => ({m: Math.floor(r() * 9), p: r(), a: (r() - 0.5) * 150, s: 1.8 + r() * 3.4, k: 1 + Math.floor(r() * 2)}));
const BGT = Array.from({length: 13}, (_, i) => ({x: i * 160 - 40 + r() * 60, w: 26 + r() * 60, l: r()}));
export const W095MossyBundle: React.FC = () => {
  const t = useT();
  const Fern: React.FC<{x: number; y: number; s: number; a: number; p: number}> = ({x, y, s, a, p}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a + 2.5 * wave(t, 1, p)})`}><path d="M0 0Q-8 -150 30 -300" stroke="#3f5f2c" strokeWidth={7} fill="none" />{Array.from({length: 13}, (_, i) => { const u = i / 13, yy = -20 - u * 270, xx = -8 * Math.sin(u * 3) + 34 * u * u, l = 96 * (1 - u) ** 0.8 + 10; return [-1, 1].map((d) => <path key={`${i}${d}`} d={`M${xx} ${yy}Q${xx + d * l * 0.5} ${yy - 34} ${xx + d * l} ${yy - 12}Q${xx + d * l * 0.5} ${yy - 4} ${xx} ${yy}Z`} fill={i % 2 ? '#5f8a3f' : '#4f7a38'} />); })}</g>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#e6e9cf 0%, #cfd8b0 50%, #a9b684 78%)'}}>
      <svg width={W} height={H}>
        <defs><radialGradient id="w95l"><stop offset="0" stopColor="#fffbe0" stopOpacity=".8" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></radialGradient><linearGradient id="w95n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfdcae" /><stop offset="1" stopColor="#93ab78" /></linearGradient>
          {[['#d9653f', '#a83d22'], ['#e8b06a', '#b8773a'], ['#c9b8d6', '#8f78a8']].map((c, i) => <linearGradient key={i} id={'w95c' + i} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}</defs>
        {BGT.map((b, i) => <path key={i} d={`M${b.x} -10h${b.w}l${10 + b.w * 0.2} 880h${-b.w * 1.4 - 10}Z`} fill={b.l > 0.5 ? '#9aa87a' : '#b3bf93'} opacity={0.55} />)}
        <ellipse cx={520} cy={300} rx={620} ry={440} fill="url(#w95l)" opacity={0.85 + 0.15 * wave(t, 1)} />
        <path d="M0 800C300 760 600 830 900 800S1500 770 1920 810V1090H0Z" fill="#7a7f4a" /><path d="M0 870C400 840 800 900 1200 872S1700 850 1920 880V1090H0Z" fill="#5f5a34" />
        {Array.from({length: 60}, (_, i) => <path key={i} transform={`translate(${(i * 211) % 1920} ${900 + (i * 67) % 170}) rotate(${(i * 53) % 360}) scale(${0.6 + (i % 5) * 0.14})`} d="M-40 0C-20 -20 20 -22 44 0C20 18 -20 18 -40 0Z" fill={['#8a6a34', '#a5803f', '#6d4a2a', '#7d7a3c'][i % 4]} stroke="#4a3a1c" strokeWidth={2.4} opacity={0.85} />)}
        {FERN.map((f, i) => <Fern key={i} x={f[0]} y={f[1]} s={f[2]} a={f[3]} p={i * 0.2} />)}
        <g transform={`translate(${BX} ${GY})`}>
          <ellipse cx={20} cy={16} rx={400} ry={34} fill="#2f2a14" opacity={0.4} />
          {Array.from({length: 15}, (_, i) => { const k = 14 - i, y = -12 - k * 18, j = 7 * Math.sin(k * 2.3), b = i === 14; return <path key={i} d={`M${-300 + j} ${y - 18}H${300 + j}V${y}H${-300 + j}Z`} fill={k % 2 ? '#c3d2a2' : '#aebf8c'} stroke="#5d7048" strokeWidth={b ? 3 : 2.4} />; })}
          <path d="M-296 -282L-196 -330H372L300 -282Z" fill="url(#w95n)" stroke="#5d7048" strokeWidth={4} strokeLinejoin="round" /><path d="M300 -282L372 -330V-52L304 -10Z" fill="#8ea070" stroke="#5d7048" strokeWidth={4} strokeLinejoin="round" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M302 ${-266 + i * 18.4}L371 ${-314 + i * 18.6}`} stroke="#5d7048" strokeWidth={2.2} />)}
          <path d="M-62 -282L36 -330H128L42 -282V-8H-62Z" fill="#e6d3a0" stroke="#8a744a" strokeWidth={4} strokeLinejoin="round" /><circle cx={-10} cy={-150} r={34} fill="#cbb377" stroke="#8a744a" strokeWidth={4} /><path d="M-26 -160L-12 -146L0 -154L10 -138" stroke="#8a744a" strokeWidth={5} fill="none" strokeLinecap="round" />
          {HANG.map((h, i) => { const l = h.l * (0.86 + 0.14 * wave(t, 1, h.p)); return <path key={i} d={`M${h.x - h.w} -286Q${h.x - h.w * 0.6} ${-286 + l * 0.6} ${h.x + 3 * wave(t, 2, h.p)} ${-286 + l}Q${h.x + h.w * 0.6} ${-286 + l * 0.6} ${h.x + h.w} -286Z`} fill={h.c} />; })}
          {MOSS.map((m, i) => <g key={i}><circle cx={m.x} cy={m.y} r={m.s} fill={m.c} /><path d={`M${m.x - m.s * 0.6} ${m.y - m.s * 0.3}l4 -12M${m.x} ${m.y - m.s * 0.6}l0 -12M${m.x + m.s * 0.5} ${m.y - m.s * 0.4}l5 -11`} stroke="#b9d46f" strokeWidth={2.6} strokeLinecap="round" /></g>)}
          {MU.map((m, i) => { const g = 0.62 + 0.38 * (0.5 - 0.5 * Math.cos(TAU * (t - m.p))), h = 150 * g, w = 78 * (0.6 + 0.4 * g); return <g key={i} transform={`translate(${m.x} ${m.y}) scale(${m.s}) rotate(${2 * wave(t, 1, m.p * 3)})`}><path d={`M-13 8Q-9 ${-h * 0.5} -8 ${-h}H8Q9 ${-h * 0.5} 15 8Z`} fill="#f6ecd4" stroke="#9a875c" strokeWidth={3} /><path d={`M-24 ${-h * 0.62}Q0 ${-h * 0.5} 24 ${-h * 0.62}L15 ${-h * 0.74}H-15Z`} fill="#fff7e2" stroke="#9a875c" strokeWidth={2.6} /><ellipse cy={-h} rx={w} ry={15} fill="#e6d6b2" stroke="#9a875c" strokeWidth={3} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${(k - 4) * 3} ${-h}L${(k - 4) * w * 0.23} ${-h + 11}`} stroke="#b8a578" strokeWidth={2} />)}<path d={`M${-w} ${-h}C${-w} ${-h - 74 * g} ${w} ${-h - 74 * g} ${w} ${-h}Q0 ${-h + 13} ${-w} ${-h}Z`} fill={`url(#w95c${m.k})`} stroke="#5f2f1c" strokeWidth={3} />{[[-38, -18, 9], [2, -36, 11], [36, -16, 8], [-12, -12, 6]].map(([x, y, s], k) => <ellipse key={k} cx={x * g} cy={-h + y * g} rx={s} ry={s * 0.7} fill="#fff3dc" opacity={0.9} />)}</g>; })}
          {SPO.map((s, i) => { const m = MU[s.m], u = (t * s.k + s.p) % 1; return <circle key={i} cx={m.x + s.a * u + 24 * wave(t, 2, s.p)} cy={m.y - 120 * m.s - u * 300} r={s.s * Math.sin(u * Math.PI)} fill="#fffbe0" opacity={0.85} />; })}
          <g transform={`translate(${-150 + 60 * wave(t, 1)} -330)`}><path d={`M-44 14Q-20 2 10 4T58 ${-14 + 2 * wave(t, 4)}Q66 8 44 16H-40Z`} fill="#c9a86a" stroke="#6d4a2a" strokeWidth={3.5} /><circle cx={2} cy={-14} r={27} fill="#a8653a" stroke="#6d4a2a" strokeWidth={3.5} /><path d="M2 -14m-15 0a15 15 0 1 1 15 15a9 9 0 1 1 -8 -13" stroke="#6d4a2a" strokeWidth={3.5} fill="none" /><path d={`M52 -10l${8 + 2 * wave(t, 3)} -24M58 -8l${18 + 2 * wave(t, 3, 0.3)} -18`} stroke="#6d4a2a" strokeWidth={3.5} strokeLinecap="round" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
