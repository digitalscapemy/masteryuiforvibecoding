import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Kepala driver gergasi; kilat bercabang menyambar berkala, cincin halftone berkembang, percikan elektrik berkelip. */
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Kepala driver dari sisi muka, hosel di (0,0). */
const DRIVER = 'M-10 -70L10 -70L13 -14C40 -34 96 -40 140 -20C182 0 190 44 168 70C146 92 70 98 24 86C-14 76 -26 40 -14 6Z';
const bolt = (s: number, x0: number, y0: number, x1: number, y1: number, j: number, w: number) => { const r = mulberry32(s), n = 9, p = A(n + 1, (i) => { const k = i / n, q = i && i < n ? (r() - 0.5) * 2 * j : 0; return [lp(x0, x1, k) + q, lp(y0, y1, k) + q * 0.3]; }); const L = p.map(([x, y], i) => `${(x - w * (1 - i / n) - 2).toFixed(0)} ${y.toFixed(0)}`), R = p.map(([x, y], i) => `${(x + w * (1 - i / n) + 2).toFixed(0)} ${(y - 6).toFixed(0)}`).reverse(); return `M${L.join('L')}L${R.join('L')}Z`; };

export const P0096ThunderDriver: React.FC = () => {
  const t = useT();
  const ST = [[0.02, 3], [0.1, 8], [0.52, 14], [0.58, 21]], f = Math.min(1, ST.reduce((s, [p]) => s + pulse(t, p, 0.022), 0)), sk = f * 10 * wave(t, 60);
  return (
    <AbsoluteFill style={{background: '#3b1f8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.58} cy={0.55} r={0.85} c={['#7a4fe0', '#4a2aa8', '#240f5c']} /><pattern id="d" width={30} height={30} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={15} cy={15} r={8} fill="#1a0a48" /></pattern><LG id="fa" c={['#00000000', '#ffffff']} /><mask id="m"><rect width={W} height={H} fill="url(#fa)" /></mask><LG id="h" x={0.5} c={['#5f6ad0', '#2a2c78', '#12123f']} /><LG id="h2" x={1} y={0} c={['#ffe14a', '#ff9a2e']} /></defs><rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="#b894ff" opacity={f * 0.55} /><rect width={W} height={H} fill="url(#d)" mask="url(#m)" opacity={0.55} />
        <g transform={`translate(1150 640) rotate(${t * 20})`}>{A(18, (i) => <path key={i} d={`M-26 -330L0 ${-1300}L26 -330Z`} fill={i % 2 ? '#ffe14a' : '#9a78ff'} opacity={0.12 + 0.45 * f} transform={`rotate(${i * 20})`} />)}</g>{[0, 1, 2].map((i) => { const q = fr(t * 2 + i / 3); return <circle key={i} cx={1150} cy={640} r={240 + 800 * q} fill="none" stroke="#ffe14a" strokeWidth={26 * (1 - q)} strokeDasharray="14 22" opacity={Math.sin(Math.PI * q) * 0.55} />; })}
        {ST.map(([p, s], i) => { const k = pulse(t, p, 0.026); return k > 0.03 && <g key={i} opacity={Math.min(1, k * 1.5)} stroke="#1a0a48" strokeWidth={9} strokeLinejoin="round"><path d={bolt(s, 700 + i * 190, -40, 1080 + i * 30, 470, 90, 32)} fill="#fff7c0" /><path d={bolt(s + 1, 1000 - i * 60, 190, 620 - i * 50, 620, 70, 15)} fill="#ffe14a" strokeWidth={7} /><path d={bolt(s + 2, 1120, 260, 1560 + i * 60, 560, 70, 14)} fill="#ffe14a" strokeWidth={7} /></g>; })}
        <g transform={`translate(${860 + sk} ${560 + sk * 0.6}) rotate(-7) scale(3.3)`}><path d="M-9 -260L9 -260L11 -62H-11Z" fill="#d9def0" stroke="#1a0a48" strokeWidth={4} /><path d="M-11 -84H11V-58H-11Z" fill="#1a0a48" /><path d={DRIVER} fill="#1a0a48" transform="translate(5 7)" /><path d={DRIVER} fill="url(#h)" stroke="#1a0a48" strokeWidth={5} /><path d="M14 -10C44 -28 96 -34 136 -15C168 1 178 36 164 58C110 74 50 72 20 64C-6 52 0 12 14 -10Z" fill="#2c2f86" /><path d="M14 -10C44 -28 96 -34 136 -15C142 -12 148 -8 152 -4C110 -16 50 -14 8 20C8 8 10 -4 14 -10Z" fill="#8a94ff" />{A(7, (i) => <path key={i} d={`M${44 + i * 3} ${0 + i * 9}H${140 - i * 2}`} stroke="#8a94ff" strokeWidth={2.4} opacity={0.8} />)}<path d="M98 4L74 36H90L80 62L116 24H98L110 4Z" fill="url(#h2)" stroke="#1a0a48" strokeWidth={3} strokeLinejoin="round" /></g>
        {A(14, (i) => { const on = wave(t, 9 + (i % 4), i * 0.37) > 0.25, g = i * 1.3, x = 1160 + Math.cos(g) * (330 + (i % 3) * 70), y = 620 + Math.sin(g) * (210 + (i % 4) * 30); return on && <path key={i} d={`M${x} ${y}l18 -24l-6 20l24 -8l-30 36l8 -24Z`} fill="#fff7c0" stroke="#1a0a48" strokeWidth={4} strokeLinejoin="round" />; })}
        <g transform={`translate(1480 ${870 - 26 * Math.abs(wave(t, 2)) })`}><circle r={74} fill="#1a0a48" transform="translate(8 10)" /><circle r={74} fill="#fff" stroke="#1a0a48" strokeWidth={9} />{A(16, (i) => { const q = 14 + Math.sqrt(i) * 13; return <circle key={i} cx={Math.cos(i * 2.4) * q} cy={Math.sin(i * 2.4) * q} r={6.5} fill="#b9b0ea" />; })}<path d="M-62 -6A62 62 0 0 1 -10 -61" stroke="#ffe14a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={f} /></g><rect width={W} height={H} fill="#fff" opacity={f * 0.18} />
      </svg>
    </AbsoluteFill>
  );
};
