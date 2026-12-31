import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: heliks pita gen melintang, gunting kertas buka tutup, segmen kuning masuk ke celah lalu pita berulang. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const CX = 960, CY = 690, AMP = 128, LAM = 480;
const Layer: React.FC<{children: React.ReactNode; d?: number; o?: number}> = ({children, d = 9, o = 0.28}) => <g><g transform={`translate(${d * 0.7} ${d * 1.3})`} style={{filter: 'brightness(0)'}} opacity={o}>{children}</g>{children}</g>;
const Y = (x: number, ph: number, s: number) => CY + s * Math.sin((x / LAM + ph) * TAU) * AMP;
const band = (x0: number, x1: number, ph: number, s: number, w: number) => { const n = Math.max(2, Math.ceil((x1 - x0) / 16)); const a: string[] = [], b: string[] = []; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = Y(x, ph, s); a.push(`${x.toFixed(1)} ${(y - w).toFixed(1)}`); b.unshift(`${x.toFixed(1)} ${(y + w).toFixed(1)}`); } return `M${a.join('L')}L${b.join('L')}Z`; };
const RUNG = ['#f7b32b', '#2ec4b6', '#fdf0d5', '#ff8c61'];
const Leaf: React.FC<{x: number; y: number; a: number; s: number; c: string; c2: string}> = ({x, y, a, s, c, c2}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0C-70 -60 -70 -190 0 -270C70 -190 70 -60 0 0Z" fill={c} /><path d="M0 0C70 -60 70 -190 0 -270Z" fill={c2} /><path d="M-3 0V-230H3V0ZM0 -60l-34 -40l0 10l34 44ZM0 -60l34 -40l0 10l-34 44ZM0 -120l-34 -40l0 10l34 44ZM0 -120l34 -40l0 10l-34 44Z" fill="#0b2545" opacity={0.35} /></g>;

const Strands: React.FC<{x0: number; x1: number; ph: number; gene?: boolean; t: number}> = ({x0, x1, ph, gene}) => {
  const rungs: number[] = []; for (let x = Math.ceil(x0 / 40) * 40 + 20; x < x1 - 6; x += 40) rungs.push(x);
  return (
    <g>
      <Layer><path d={band(x0, x1, ph, -1, 19)} fill={gene ? '#e09f1f' : '#9d2f45'} /></Layer>
      {rungs.map((x) => { const y0 = Y(x, ph, -1), y1 = Y(x, ph, 1), m = (y0 + y1) / 2, i = Math.abs(Math.round(x / 40)); if (Math.abs(y1 - y0) < 44) return null; return <g key={x}><path d={`M${x - 7 + 5} ${y0 + 9}H${x + 12}V${y1 + 9}H${x - 2}Z`} fill="#000" opacity={0.18} /><rect x={x - 8} y={Math.min(y0, m)} width={16} height={Math.abs(m - y0)} fill={gene ? '#fff3c4' : RUNG[i % 4]} /><rect x={x - 8} y={Math.min(y1, m)} width={16} height={Math.abs(m - y1)} fill={gene ? '#ffd45e' : RUNG[(i + 2) % 4]} /></g>; })}
      <Layer><path d={band(x0, x1, ph, 1, 19)} fill={gene ? '#ffca3a' : '#ff5d5d'} /></Layer>
    </g>
  );
};

export const F360GeneScissors: React.FC = () => {
  const t = useT(), ph = -t; // heliks mengalir tepat satu gelombang
  const cut = ss(0.1, 0.2, t) - ss(0.72, 0.82, t);         // celah terbuka
  const ins = ss(0.3, 0.48, t) - ss(0.86, 0.98, t);         // segmen turun, kemudian naik semula selepas sambungan ditutup
  const gap = 118, glow = ss(0.46, 0.52, t) - ss(0.6, 0.78, t);
  const open = 13 + 11 * Math.cos(TAU * t * 5) ;
  const scX = 960, scY = 235 + 105 * (ss(0.02, 0.12, t) - ss(0.2, 0.32, t));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.5" cy="0.62" r="0.8"><stop offset="0" stopColor="#1d4e78" /><stop offset="1" stopColor="#0b2545" /></radialGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#ffe9a0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <Layer d={14}><path d="M0 0H1920V120C1700 200 1500 96 1260 130C1040 160 900 70 640 116C400 158 220 70 0 170Z" fill="#134074" /></Layer>
      <Layer d={14}><path d="M0 1080V930C200 860 420 960 660 915C900 870 1100 965 1360 920C1600 880 1780 950 1920 900V1080Z" fill="#134074" /></Layer>
      <Layer d={12}><g>{[[80, 1010, -24, 1.05], [250, 1080, 12, 0.9], [1710, 1070, -10, 1], [1860, 1020, 22, 1.1], [1500, 1110, 8, 0.7], [450, 1120, -14, 0.66]].map(([x, y, a, s], i) => <Leaf key={i} x={x} y={y} a={a + wave(t, 1, i * 0.17) * 3} s={s} c={i % 2 ? '#1b998b' : '#2ec4b6'} c2={i % 2 ? '#147568' : '#1b998b'} />)}</g></Layer>
      <Layer d={12}><g>{[[60, -10, 160, 0.8], [300, -30, 196, 0.7], [1660, -30, 164, 0.75], [1880, 0, 205, 0.9]].map(([x, y, a, s], i) => <Leaf key={i} x={x} y={y} a={a + wave(t, 1, i * 0.23) * 3} s={s} c="#1b998b" c2="#147568" />)}</g></Layer>
      <circle cx={CX} cy={CY} r={330} fill="url(#gl)" opacity={0.18 + 0.6 * glow} />
      <Strands x0={-40} x1={CX - gap * cut} ph={ph} t={t} /><Strands x0={CX + gap * cut} x1={W + 40} ph={ph} t={t} />
      {/* segmen baharu */}
      <g transform={`translate(${(1 - ins) * 520} ${-(1 - ins) * 420}) rotate(${(1 - ins) * 24} ${CX} ${CY})`} opacity={Math.min(1, ins * 8)}><g opacity={Math.min(1, cut * 6)}><Strands x0={CX - gap + 7} x1={CX + gap - 7} ph={ph} gene t={t} /></g></g>
      {/* gunting */}
      <g transform={`translate(${scX - 330 * (1 - ss(0.02, 0.12, t) + ss(0.22, 0.34, t))} ${scY}) rotate(${-18 * (1 - ss(0.02, 0.12, t) + ss(0.22, 0.34, t))})`}>
        {[-1, 1].map((d) => (
          <Layer key={d} d={10}><g transform={`rotate(${d * open})`}>
            <path d={`M${-d * 15} -8L${d * 3} 285L${d * 20} -8Z`} fill={d < 0 ? '#fdf0d5' : '#e6d3ab'} /><path d={`M${d * -4} 0L${d * -34} -120H${d * -6}L${d * 18} 0Z`} fill={d < 0 ? '#ff5d5d' : '#d94452'} />
            <path fillRule="evenodd" d={`M${d * -30} -100m-58 -52a58 66 0 1 0 116 0a58 66 0 1 0 -116 0ZM${d * -30} -152m-34 0a34 42 0 1 0 68 0a34 42 0 1 0 -68 0Z`} fill={d < 0 ? '#ff5d5d' : '#d94452'} />
          </g></Layer>
        ))}
        <circle r={17} fill="#f7b32b" /><circle r={7} fill="#0b2545" />
      </g>
      {/* keratan kertas berterbangan */}
      {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU + 0.2, u = ss(0.12, 0.42, t), o = ss(0.1, 0.13, t) - ss(0.32, 0.44, t); return <rect key={i} x={-9} y={-6} width={18} height={12} fill={RUNG[i % 4]} opacity={o} transform={`translate(${CX + Math.cos(a) * u * (190 + (i % 3) * 70)} ${CY + Math.sin(a) * u * (170 + (i % 4) * 40) + u * u * 60}) rotate(${u * 360 + i * 40})`} />; })}
    </svg>
  );
};
