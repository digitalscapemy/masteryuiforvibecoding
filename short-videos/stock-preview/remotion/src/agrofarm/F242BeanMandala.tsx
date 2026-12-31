import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mandala kacang: tujuh gelang kacang sebenar atas batu gelap; setiap gelang berputar tepat beberapa petak simetri. */
const KID = 'M-34 -6C-36 -26 -14 -32 4 -26C20 -20 36 -18 36 2C36 24 14 30 -2 18C-14 10 -32 14 -34 -6Z';
type Kind = 'kidney' | 'chick' | 'mung' | 'pinto' | 'black' | 'eyed' | 'navy' | 'broad';
const Bean: React.FC<{k: Kind; v: number}> = ({k, v}) => {
  const hl = <path d="M-18 -14C-8 -21 6 -19 16 -13" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={k === 'black' ? 0.55 : 0.75} />;
  const sh = <path d={KID} fill="#000" opacity={0.45} transform="translate(5 8)" />;
  if (k === 'kidney') return <g>{sh}<path d={KID} fill="url(#kr)" />{hl}<path d="M-6 13Q0 9 6 13" stroke="#fff2dc" strokeWidth={5} strokeLinecap="round" fill="none" /></g>;
  if (k === 'black') return <g>{sh}<path d={KID} fill="url(#kb)" />{hl}<path d="M-6 13Q0 9 6 13" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" fill="none" /></g>;
  if (k === 'navy') return <g>{sh}<path d={KID} fill="url(#kw)" />{hl}</g>;
  if (k === 'pinto') return <g>{sh}<path d={KID} fill="url(#kp)" />{Array.from({length: 11}, (_, i) => { const r = mulberry32(i + Math.floor(v * 90)); return <ellipse key={i} cx={-24 + r() * 50} cy={-16 + r() * 28} rx={2 + r() * 6} ry={1.6 + r() * 3.4} fill="#7a2f1c" opacity={0.8} transform={`rotate(${r() * 90})`} />; })}{hl}</g>;
  if (k === 'eyed') return <g>{sh}<path d={KID} fill="url(#kw)" /><ellipse cy={13} rx={11} ry={8} fill="#1d1512" /><ellipse cy={14} rx={5} ry={3} fill="#fff6e4" />{hl}</g>;
  if (k === 'mung') return <g><ellipse cx={4} cy={6} rx={19} ry={15} fill="#000" opacity={0.45} /><ellipse rx={19} ry={15} fill="url(#kg)" /><path d="M-5 -13H5" stroke="#f6fbe0" strokeWidth={4.4} strokeLinecap="round" /><ellipse cx={-6} cy={-5} rx={6} ry={3} fill="#fff" opacity={0.55} /></g>;
  if (k === 'broad') return <g><path d="M-30 0C-32 -26 -10 -36 10 -34C34 -30 40 -8 34 10C26 32 -2 36 -18 26C-28 20 -29 10 -30 0Z" fill="#000" opacity={0.45} transform="translate(5 8)" /><path d="M-30 0C-32 -26 -10 -36 10 -34C34 -30 40 -8 34 10C26 32 -2 36 -18 26C-28 20 -29 10 -30 0Z" fill="url(#kf)" /><path d="M-18 -12C-6 -24 14 -22 24 -12" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} /><path d="M-27 6C-24 18 -18 24 -10 27" stroke="#2f2416" strokeWidth={7} strokeLinecap="round" fill="none" /></g>;
  return <g><circle cx={5} cy={7} r={26} fill="#000" opacity={0.45} /><path d="M0 -30C8 -26 24 -20 26 0C26 18 14 27 0 27C-14 27 -26 18 -26 0C-24 -18 -10 -24 0 -30Z" fill="url(#kc)" /><path d="M0 -28C-2 -14 -2 4 0 24" stroke="#a8742a" strokeWidth={2.4} fill="none" opacity={0.6} /><ellipse cx={-10} cy={-9} rx={8} ry={5} fill="#fff" opacity={0.7} /></g>;
};
const RINGS: {r: number; n: number; k: [Kind, Kind]; s: number; d: number; a: number}[] = [
  {r: 262, n: 32, k: ['mung', 'mung'], s: 1, d: 4, a: 0}, {r: 322, n: 24, k: ['kidney', 'navy'], s: 1, d: -2, a: 90}, {r: 394, n: 32, k: ['chick', 'black'], s: 1, d: 4, a: 0}, {r: 470, n: 32, k: ['pinto', 'pinto'], s: 1.12, d: -4, a: 90}, {r: 552, n: 56, k: ['mung', 'chick'], s: 1, d: 6, a: 0}, {r: 632, n: 48, k: ['eyed', 'kidney'], s: 1.12, d: -4, a: 90}, {r: 726, n: 48, k: ['broad', 'black'], s: 1.2, d: 4, a: 0}, {r: 822, n: 64, k: ['navy', 'pinto'], s: 1.14, d: -4, a: 90}, {r: 916, n: 64, k: ['kidney', 'chick'], s: 1.2, d: 4, a: 0}, {r: 1010, n: 72, k: ['black', 'broad'], s: 1.2, d: -4, a: 90},
];

export const F242BeanMandala: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#23262a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.42" cy="0.36" r="0.8"><stop offset="0" stopColor="#4b5157" /><stop offset="0.6" stopColor="#2b2f34" /><stop offset="1" stopColor="#15171a" /></radialGradient>
          {([['kr', '#e0523c', '#9c2018', '#4f0a0c'], ['kb', '#5a5560', '#241f28', '#0a080c'], ['kw', '#fffdf4', '#f0e3c6', '#b9a57e'], ['kp', '#f3c9a0', '#d99a6c', '#94583a'], ['kg', '#a9cf5a', '#5f9130', '#2c5216'], ['kc', '#f9deA2', '#e2b366', '#a87432'], ['kf', '#cfd68a', '#a3a552', '#62652a']] as const).map(([id, a, b, c]) => <radialGradient key={id} id={id} cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>)}
          <radialGradient id="cn"><stop offset="0" stopColor="#3b4147" /><stop offset="0.85" stopColor="#2a2e33" /><stop offset="1" stopColor="#1c1f23" /></radialGradient>
          <radialGradient id="vg" cx="0.5" cy="0.5" r="0.62"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 240}, (_, i) => { const r = mulberry32(i + 5); return <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 2.4} fill={i % 2 ? '#7d858c' : '#0c0d0f'} opacity={0.4} />; })}
        {RINGS.map((g, j) => {
          const step = 360 / g.n * 2, rot = t * step * (g.d / 2);
          return <g key={j}>{Array.from({length: g.n}, (_, i) => { const a = (i * 360 / g.n + rot) * Math.PI / 180, x = 960 + Math.cos(a) * g.r, y = 540 + Math.sin(a) * g.r; if (x < -50 || x > W + 50 || y < -50 || y > H + 50) return null; const p = Math.sin(TAU * (t * 2 - g.r / 620)), s = g.s * (1 + 0.11 * p), sw = 9 * Math.sin(TAU * (t * 2 - g.r / 620 + 0.2)); return <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(a * 57.2958 + g.a + (i % 2 ? sw : -sw)).toFixed(2)}) scale(${s.toFixed(3)})`}><Bean k={g.k[i % 2]} v={0.4} /></g>; })}</g>;
        })}
        <circle cx={960} cy={540} r={226} fill="#000" opacity={0.35} /><circle cx={960} cy={540} r={220} fill="url(#cn)" /><circle cx={960} cy={540} r={214} fill="none" stroke="#5a6269" strokeWidth={2.4} opacity={0.7} />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
