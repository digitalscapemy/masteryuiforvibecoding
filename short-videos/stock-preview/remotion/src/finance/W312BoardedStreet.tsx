import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut: deretan kedai dipaku papan bergerak perlahan; daun kering dan akhbar kosong berguling melintas. */
const U = 430, N = 6, r = mulberry32(312);
const C = ['#d9774f', '#efc48a', '#b5523d', '#e9a35c', '#8f4338', '#f3dcb2'], D = '#4b241f';
const LEAF = Array.from({length: 22}, () => ({x: r(), y: 640 + r() * 350, k: 1 + Math.floor(r() * 2), p: r(), s: 0.7 + r() * 0.8, c: ['#c5512f', '#e2933c', '#7e3527'][Math.floor(r() * 3)]}));
const Sh: React.FC<{d: string; f: string; o?: number}> = ({d, f, o = 9}) => <g><path d={d} fill="#3a1712" opacity={0.32} transform={`translate(${o} ${o})`} /><path d={d} fill={f} /></g>;
const Shop: React.FC<{i: number}> = ({i}) => {
  const c = C[i], h = [470, 540, 430, 580, 500, 450][i], top = 880 - h, tr = C[(i + 5) % 6];
  const roof = i % 3 === 0 ? `M0 880V${top}L${U / 2} ${top - 110}L${U} ${top}V880Z` : i % 3 === 1 ? `M0 880V${top}H70V${top - 46}H${U - 70}V${top}H${U}V880Z` : `M0 880V${top + 30}C${U * 0.25} ${top - 60} ${U * 0.75} ${top - 60} ${U} ${top + 30}V880Z`;
  const board = (x: number, y: number, w: number, a: number, k: number) => <g key={`${x}${y}${a}`} transform={`translate(${x} ${y}) rotate(${a})`}><Sh d={`M${-w / 2} -14L${w / 2} -11L${w / 2 - 4} 14L${-w / 2 + 3} 12Z`} f={k % 2 ? '#d8a873' : '#c08a55'} o={5} /><circle cx={-w / 2 + 14} r={3.4} fill={D} /><circle cx={w / 2 - 14} r={3.4} fill={D} /></g>;
  return <g transform={`translate(${i * U} 0)`}><Sh d={roof} f={c} o={12} />
    {[90, U / 2, U - 90].map((x) => <g key={x}><Sh d={`M${x - 36} ${top + 60}H${x + 36}V${top + 150}H${x - 36}Z`} f={tr} o={5} /><rect x={x - 26} y={top + 70} width={52} height={70} fill={D} /><path d={`M${x} ${top + 70}V${top + 140}M${x - 26} ${top + 104}H${x + 26}`} stroke={tr} strokeWidth={6} /></g>)}
    <Sh d={`M24 640H${U - 24}V690H24Z`} f={D} o={7} /><Sh d={`M${U / 2 - 110} 650H${U / 2 + 110}V680H${U / 2 - 110}Z`} f={tr} o={3} />
    <rect x={40} y={706} width={214} height={150} fill="#331612" /><rect x={286} y={706} width={106} height={174} fill="#331612" />
    {board(147, 738, 232, -7, i)}{board(147, 782, 236, 5, i + 1)}{board(147, 828, 230, -3, i)}{board(339, 760, 132, 14, i)}{board(339, 822, 130, -12, i + 1)}
  </g>;
};
const Lamp: React.FC<{x: number; t: number}> = ({x, t}) => <g transform={`translate(${x} 0)`}><Sh d="M-12 1000V470H12V1000Z" f="#3b1b1b" o={12} /><Sh d="M-46 1010L-22 960H22L46 1010Z" f="#3b1b1b" o={10} /><Sh d="M-44 470L-28 372H28L44 470Z" f="#5c2b26" o={8} /><path d="M-32 462L-20 382H20L32 462Z" fill="#f6d79b" opacity={0.75 + 0.2 * wave(t, 3)} /><Sh d="M-50 372L0 334L50 372Z" f="#3b1b1b" o={6} /></g>;
export const W312BoardedStreet: React.FC = () => {
  const t = useT(), P = U * N, o1 = -t * P * 1, far = -t * 960;
  return (
    <AbsoluteFill style={{background: '#f7e6c6'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s312" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9ecd2" /><stop offset="1" stopColor="#efc79a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s312)" /><Sh d="M1560 210a90 90 0 1 0 0.1 0Z" f="#ee9f63" o={10} />
      {[0, 1, 2].map((k) => { const x = ((k / 3 + t) % 1) * (W + 700) - 350; return <Sh key={k} d={`M${x} ${190 + k * 70}h210a36 36 0 0 0 -34 -48a52 52 0 0 0 -96 -14a38 38 0 0 0 -60 26a24 24 0 0 0 -20 36Z`} f="#fff6e4" />; })}
      {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${far + k * 960} 0)`}><Sh d="M0 900V560H90V480H200V560H300V430H420V540H560V500L620 450L680 500V590H800V470H900V560H960V900Z" f="#e3b083" o={0} />{[40, 140, 350, 610, 850].map((x) => <rect key={x} x={x} y={600} width={26} height={36} fill="#c98f66" />)}</g>)}
      <g transform={`translate(${o1} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * P} 0)`}>{C.map((_, i) => <Shop key={i} i={i} />)}</g>)}</g>
      <Sh d="M-20 880H1940V1100H-20Z" f="#c9a27c" o={-10} /><Sh d="M-20 1000H1940V1100H-20Z" f="#7f4a3c" o={-8} />
      <g transform={`translate(${o1 * 1} 0)`}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 215} 880L${i * 215 - 60} 1000`} stroke="#a98261" strokeWidth={5} />)}</g>
      <g transform={`translate(${-t * 3000} 0)`}>{[300, 1800, 3300, 4800].map((x) => <Lamp key={x} x={x} t={t} />)}</g>
      {LEAF.map((l, i) => { const q = (t * l.k + l.p) % 1, x = W + 120 - q * (W + 240), y = l.y - Math.abs(Math.sin(q * 16 + i)) * 90; return <g key={i} transform={`translate(${x} ${y}) rotate(${-q * 1080 * l.k + i * 40}) scale(${l.s})`}><Sh d="M-22 0C-10 -20 12 -18 26 0C12 14 -10 16 -22 0Z" f={l.c} o={5} /><path d="M-28 0H20" stroke={D} strokeWidth={2.5} /></g>; })}
      {(() => { const q = t, x = W + 200 - q * (W + 400); return <g transform={`translate(${x} ${900 - Math.abs(Math.sin(q * 13)) * 130}) rotate(${-q * 720})`}><Sh d="M-70 -46L64 -54L74 40L-62 52Z" f="#fff3dc" /><path d="M-50 -26L46 -32M-48 -6L0 -9M-47 10L2 7M-45 26L4 23" stroke="#b79a83" strokeWidth={6} /><rect x={14} y={-10} width={42} height={36} fill="#c9ae97" transform="rotate(-4)" /></g>; })()}
    </svg></AbsoluteFill>
  );
};
