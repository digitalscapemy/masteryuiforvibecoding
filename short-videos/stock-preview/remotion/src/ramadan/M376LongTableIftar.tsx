import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Meja iftar panjang di tengah jalan dilihat dari atas, bergerak tanpa henti ke kiri; kertas potong berlapis. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(3761);
const Pc: React.FC<{d: string; c: string; s?: number; o?: number}> = ({d, c, s = 1, o = 0.3}) => <g><path d={d} fill="#3a2216" opacity={o * 0.5} transform={`translate(${9 * s} ${12 * s})`} /><path d={d} fill="#3a2216" opacity={o} transform={`translate(${4 * s} ${6 * s})`} /><path d={d} fill={c} /></g>;
const ci = (R: number) => `M${-R} 0A${R} ${R} 0 1 0 ${R} 0A${R} ${R} 0 1 0 ${-R} 0Z`;
const scal = (R: number, n: number, k: number) => N(n, (i) => { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, m = (a + b) / 2; return `${i ? '' : `M${R} 0`}Q${(Math.cos(m) * R * k).toFixed(1)} ${(Math.sin(m) * R * k).toFixed(1)} ${(Math.cos(b) * R).toFixed(1)} ${(Math.sin(b) * R).toFixed(1)}`; }).join('') + 'Z';
const PS = 1920, SEAT = 240;
const SCAT = N(90, () => ({x: r() * PS, y: r(), a: r() * 360, k: Math.floor(r() * 3), s: 0.7 + r() * 0.6}));
const Dish: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return <g><Pc d={scal(92, 16, 1.12)} c="#fff6e2" /><Pc d={ci(74)} c="#f0c24e" s={0.5} />{N(26, (i) => <ellipse key={i} cx={Math.cos(i * 2.4) * Math.sqrt(i / 26) * 66} cy={Math.sin(i * 2.4) * Math.sqrt(i / 26) * 66} rx={9} ry={3.6} transform={`rotate(${i * 47} ${Math.cos(i * 2.4) * Math.sqrt(i / 26) * 66} ${Math.sin(i * 2.4) * Math.sqrt(i / 26) * 66})`} fill={i % 4 ? '#fff6e2' : '#e08a2c'} />)}<g transform="rotate(24)"><Pc d="M-34 -8C-30 -34 20 -38 34 -12C52 -10 58 6 44 14C20 34 -30 26 -34 -8Z" c="#a8562c" s={0.5} /><path d="M-22 -8C-12 -22 10 -24 22 -12" stroke="#d98a52" strokeWidth={7} fill="none" strokeLinecap="round" /></g></g>;
    case 1: return <g><Pc d={ci(84)} c="#2f7a68" /><circle r={70} fill="#c9502c" /><circle r={70} fill="none" stroke="#e8783f" strokeWidth={8} />{N(7, (i) => { const a = i * 0.9; return <g key={i} transform={`translate(${Math.cos(a) * 36} ${Math.sin(a) * 36})`}><circle r={13} fill={['#f3b640', '#7fae4a', '#8a3a1c'][i % 3]} /></g>; })}{N(3, (i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} r={14 + u * 46} fill="none" stroke="#ffd9a8" strokeWidth={4 * (1 - u)} opacity={0.7 * (1 - u)} />; })}</g>;
    case 2: return <g><Pc d="M-104 -56H104V56H-104Z" c="#8a5230" />{N(10, (i) => <g key={i} transform={`translate(${-80 + (i % 5) * 40} ${i < 5 ? -24 : 24}) rotate(${i * 31})`}><Pc d="M-19 0C-17 -13 17 -13 19 0C17 13 -17 13 -19 0Z" c={i % 2 ? '#5a2616' : '#7a3a20'} s={0.3} /><path d="M-10 -4H8" stroke="#c98050" strokeWidth={3.4} strokeLinecap="round" /></g>)}</g>;
    case 3: return <g>{[[0, 0, 0], [36, -18, 40], [-30, 22, 80]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><Pc d={scal(62, 9, 1.1)} c={['#e8b872', '#f0c98a', '#dba45c'][i]} s={0.6} />{N(8, (q) => <circle key={q} cx={Math.cos(q * 2.4) * (12 + q * 5)} cy={Math.sin(q * 2.4) * (12 + q * 5)} r={5} fill="#b87438" />)}</g>)}</g>;
    case 4: return <g><Pc d={ci(80)} c="#fff6e2" /><circle r={66} fill="#5f9a4a" />{N(12, (i) => <path key={i} transform={`rotate(${i * 30}) translate(${22 + (i % 2) * 20} 0)`} d="M-22 0C-12 -17 12 -17 24 0C12 17 -12 17 -22 0Z" fill={['#7fbf5c', '#4f8a3c', '#a3d47a'][i % 3]} />)}{N(5, (i) => <g key={i} transform={`translate(${Math.cos(i * 1.26 + 0.4) * 38} ${Math.sin(i * 1.26 + 0.4) * 38})`}><circle r={14} fill="#e2482f" /><circle r={8} fill="#ff8a6a" /></g>)}</g>;
    default: return <g><Pc d={scal(80, 8, 1.24)} c="#3f7fa0" />{N(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0L58 -20L68 0L58 20Z" fill={i % 2 ? '#ff6a5a' : '#ff8f7a'} stroke="#2f8a4a" strokeWidth={0} />)}{N(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M56 -20L68 0L56 20" stroke="#3f9a54" strokeWidth={8} fill="none" /><circle cx={38} cy={-4} r={3} fill="#3a1a12" /><circle cx={30} cy={5} r={3} fill="#3a1a12" /></g>)}</g>;
  }
};
const SEATC = ['#d9573f', '#2f7a68', '#e8a63a', '#4f6fa0'];
const Strip: React.FC<{t: number}> = ({t}) => (
  <g>
    {/* bangku + bantal dua sisi */}
    {[-1, 1].map((s) => <g key={s}>{N(4, (i) => <Pc key={i} d={`M${i * 480 + 16} ${540 + s * 330 - 44}H${i * 480 + 464}V${540 + s * 330 + 44}H${i * 480 + 16}Z`} c="#b8824e" />)}{N(8, (i) => <g key={i} transform={`translate(${i * SEAT + 120} ${540 + s * 330}) rotate(${(i % 2) * 6 - 3})`}><Pc d="M-74 -42Q0 -52 74 -42Q84 0 74 42Q0 52 -74 42Q-84 0 -74 -42Z" c={SEATC[(i + (s > 0 ? 1 : 0)) % 4]} s={0.7} /><path d="M0 -26L34 0L0 26L-34 0Z" fill="#fff3dc" /><circle r={8} fill={SEATC[(i + 2) % 4]} /></g>)}</g>)}
    {/* meja: alas */}
    <path d={`M0 330H1920V758H0Z`} fill="#3a2216" opacity={0.32} transform="translate(0 30)" /><rect x={-2} y={322} width={PS + 4} height={436} fill="#fff3dc" />{N(48, (i) => <g key={i}>{[322, 758].map((y) => <circle key={y} cx={i * 40 + 20} cy={y} r={20} fill="#fff3dc" />)}{[322, 758].map((y) => <circle key={y} cx={i * 40 + 20} cy={y} r={7} fill="#2f7a68" />)}</g>)}<rect x={-2} y={430} width={PS + 4} height={220} fill="#2f7a68" /><rect x={-2} y={444} width={PS + 4} height={192} fill="#3f9480" />{N(16, (i) => <path key={i} d={`M${i * 120} 540L${i * 120 + 60} 452L${i * 120 + 120} 540L${i * 120 + 60} 628Z`} fill="none" stroke="#a8dcc4" strokeWidth={5} opacity={0.6} />)}
    {/* tempat duduk: pinggan, gelas, sudu */}
    {[-1, 1].map((s) => N(8, (i) => <g key={s + '-' + i} transform={`translate(${i * SEAT + 120} ${540 + s * 166}) rotate(${s < 0 ? 180 : 0})`}><Pc d={ci(54)} c={i % 2 ? '#ffffff' : '#f6d9c0'} s={0.7} /><circle r={38} fill="none" stroke={SEATC[(i + 1) % 4]} strokeWidth={5} strokeDasharray="9 7" /><path transform="translate(-2 0) scale(0.19) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={SEATC[i % 4]} /><g transform="translate(-84 0)"><Pc d="M-5 -40H5V6L10 40H-10L-5 6Z" c="#c9b08a" s={0.3} /></g><g transform="translate(86 -8)"><Pc d={ci(26)} c="#d9f0f0" s={0.6} /><circle r={19} fill={['#e8567a', '#f0a03a', '#7fb84a', '#e8567a'][i % 4]} /><path d="M-9 -7L2 -11L6 1L-5 4Z" fill="#fff" opacity={0.65} transform={`rotate(${wave(t, 2, i * 0.13) * 30})`} /></g></g>))}
    {N(8, (i) => <g key={i} transform={`translate(${i * SEAT + (i % 2 ? 0 : 0)} 540)`}><Dish k={[0, 2, 4, 3, 1, 5, 0, 1][i]} t={t} /></g>)}<g transform={`translate(${PS} 540)`}><Dish k={0} t={t} /></g>
    {N(8, (i) => <g key={i} transform={`translate(${i * SEAT + 120} 540)`}><circle r={70 + 7 * wave(t, 2, i * 0.2)} fill="#ffd98a" opacity={0.28} /><Pc d="M0 -34L10 -10L34 0L10 10L0 34L-10 10L-34 0L-10 -10Z" c="#e8a63a" s={0.5} /><circle r={13} fill="#fff6d0" /><circle r={7 + 1.6 * wave(t, 6, i * 0.3)} fill="#ff9a3c" /></g>)}
  </g>
);
export const M376LongTableIftar: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#d9a878'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#dcae80" />
        <g transform={`translate(${-t * PS} 0)`}>{[0, PS].map((o) => <g key={o} transform={`translate(${o} 0)`}>
          {N(16, (i) => N(9, (j) => <path key={i + '-' + j} d={`M${i * 120 + (j % 2) * 60 + 5} ${j * 120 + 5}h110v110h-110z`} fill={['#e4ba8c', '#d6a472', '#e0b283'][(i * 2 + j) % 3]} />))}
          {SCAT.map((q, i) => { const y = i % 2 ? 30 + q.y * 90 : 960 + q.y * 90; return <g key={i} transform={`translate(${q.x} ${y}) rotate(${q.a}) scale(${q.s})`}>{q.k === 0 ? <path d="M0 0C12 -16 34 -16 46 0C34 14 12 14 0 0Z" fill="#7fa050" /> : q.k === 1 ? <circle r={9} fill="#e8705c" /> : <path d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill="#fff3dc" />}</g>; })}
          <Strip t={t} /></g>)}</g>
        {/* bayang untaian lampu + bendera kecil melintang, pegun */}
        {[-1, 1].map((s) => <g key={s} opacity={0.9}>{N(15, (i) => { const u = (i + 0.5) / 15, x = u * W, y = 540 + s * (486 - Math.sin(u * Math.PI) * 34), a = wave(t, 2, i * 0.11) * 8; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + (s > 0 ? 180 : 0)})`}><Pc d="M-24 0H24L0 44Z" c={['#d9573f', '#fff3dc', '#2f7a68', '#e8a63a'][i % 4]} s={1.2} o={0.36} /></g>; })}<path d={'M' + N(31, (i) => `${(i / 30) * W} ${540 + s * (486 - Math.sin((i / 30) * Math.PI) * 34)}`).join('L')} stroke="#5a3422" strokeWidth={5} fill="none" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
