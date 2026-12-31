import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: peti surat memuntahkan sampul bil yang menimbun di bukit. */
const r = mulberry32(21);
const COL = ['#fff4e2', '#ffe3c2', '#f7c7a0', '#dfeef2', '#fbd9d0'];
const FLY = Array.from({length: 26}, (_, i) => ({ph: i / 26, vx: 330 + r() * 760, up: 260 + r() * 330, spin: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 2)), s: 0.75 + r() * 0.5, c: COL[i % 5], land: 830 + r() * 130, red: i % 4 === 0}));
const PILE = Array.from({length: 120}, () => { const u = r(), x = 560 + u * 1300, top = 900 - 230 * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 1.2; return {x, y: top + r() * (1120 - top), a: (r() - 0.5) * 90, s: 0.85 + r() * 0.4, c: COL[Math.floor(r() * 5)], red: r() > 0.7}; }).sort((a, b) => a.y - b.y);
const Env: React.FC<{c: string; red?: boolean}> = ({c, red}) => (
  <g>
    <rect x={-62} y={-38} width={132} height={86} rx={4} fill="#5b2412" opacity={0.25} />
    <rect x={-66} y={-43} width={132} height={86} rx={4} fill={c} />
    <path d="M-66 -40L0 14L66 -40" fill="#00000010" stroke="#b06a48" strokeWidth={3} strokeLinejoin="round" />
    {red ? <><rect x={20} y={18} width={38} height={14} fill="#e0452f" /><circle cx={0} cy={8} r={11} fill="#e0452f" /></> : <rect x={-54} y={22} width={48} height={8} fill="#7aa3b5" />}
  </g>
);
const hill = (y: number, a: number, k: number, p: number) => 'M-20 1100' + Array.from({length: 41}, (_, i) => `L${i * 49 - 20} ${y + Math.sin(i * k + p) * a + Math.sin(i * k * 2.3 + p) * a * 0.3}`).join('') + 'L1960 1100Z';
const House: React.FC<{x: number; y: number; s: number; c: string; d: string}> = ({x, y, s, c, d}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0V-70L0 -120L60 -70V0Z" fill={c} /><path d="M-74 -62L0 -124L74 -62L64 -52L0 -104L-64 -52Z" fill={d} /><rect x={-14} y={-42} width={28} height={42} fill={d} /><rect x={28} y={-110} width={16} height={34} fill={d} /></g>
);

export const W104MailboxAvalanche: React.FC = () => {
  const t = useT(), sh = wave(t, 13) * 1.6 + wave(t, 7) * 1.2;
  return (
    <AbsoluteFill style={{background: '#8fc3d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#79b4cd" /><stop offset="1" stopColor="#d8ecec" /></linearGradient>
          <linearGradient id="bx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f7fa3" /><stop offset="1" stopColor="#235573" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {[210, 158, 112].map((q, i) => <circle key={q} cx={1560} cy={250} r={q} fill={['#ffe9c7', '#ffd59a', '#ffb867'][i]} opacity={[0.35, 0.6, 1][i]} />)}
        {[[180, 170, 1], [860, 120, 0.8], [1280, 330, 0.7]].map(([x, y, q], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${q})`}><path d="M-120 34C-150 34 -150 -6 -112 -8C-100 -52 -36 -56 -20 -26C4 -52 60 -40 62 -8C104 -14 116 34 80 34Z" fill="#4f93b0" opacity={0.3} transform="translate(8 12)" /><path d="M-120 34C-150 34 -150 -6 -112 -8C-100 -52 -36 -56 -20 -26C4 -52 60 -40 62 -8C104 -14 116 34 80 34Z" fill="#fbf7ee" /></g>)}
        {[['#a9cfc9', 560, 40, 0.16, 1], ['#7fb3a6', 640, 46, 0.2, 3.1], ['#e39a63', 740, 40, 0.15, 5.2]].map(([c, y, a, k, p], i) => <g key={i}><path d={hill(+y, +a, +k, +p)} fill="#2d4f55" opacity={0.2} transform="translate(0 -9)" /><path d={hill(+y, +a, +k, +p)} fill={c as string} />{i === 1 && <><House x={980} y={650} s={1} c="#fdf0dc" d="#c8573a" /><House x={1200} y={625} s={0.85} c="#f4d6b4" d="#4a7f95" /><House x={1720} y={660} s={1.1} c="#fdf0dc" d="#d98a3d" /></>}</g>)}
        <path d={hill(880, 34, 0.13, 2.2)} fill="#7a3216" opacity={0.3} transform="translate(0 -12)" /><path d={hill(880, 34, 0.13, 2.2)} fill="#cf6a3c" />
        {PILE.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y + wave(t, 2, p.x / 900) * 3}) rotate(${p.a + wave(t, 2, p.x / 700) * 2}) scale(${p.s})`}><Env c={p.c} red={p.red} /></g>)}
        {/* tiang + peti */}
        <path d="M392 1100V700H448V1100Z" fill="#6b2c15" opacity={0.35} transform="translate(14 8)" /><path d="M392 1100V700H448V1100Z" fill="#8c4526" /><path d="M392 1100V700H410V1100Z" fill="#a85a36" />
        <g transform={`rotate(${sh} 420 720)`}>
          <path d="M250 730V560C250 480 340 480 340 480H560C640 480 650 560 650 560V730Z" fill="#17374a" opacity={0.3} transform="translate(16 16)" />
          <path d="M250 730V570A84 84 0 0 1 334 486H566A84 84 0 0 1 650 570V730Z" fill="url(#bx)" />
          <path d="M482 730V570A84 84 0 0 1 650 570V730Z" fill="#142c3c" />
          <path d="M482 730V570A84 84 0 0 1 566 486H334A84 84 0 0 0 250 570V730Z" fill="#4e90b4" /><path d="M250 640H482" stroke="#2f6c8e" strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${566 + i * 8} ${590 + i * 34}) rotate(${-12 + i * 9 + wave(t, 9, i * 0.23) * 5})`}><Env c={COL[i]} red={i === 1} /></g>)}
          <path d="M482 730H650L706 800H536Z" fill="#3a7899" /><path d="M536 800H706V812H536Z" fill="#1f4c65" />
          <g transform={`rotate(${-8 + wave(t, 5) * 9} 330 560)`}><rect x={322} y={420} width={16} height={142} fill="#e0452f" /><path d="M338 420H410V470H338Z" fill="#f0593f" /></g><circle cx={330} cy={560} r={13} fill="#fbd9d0" />
        </g>
        {FLY.map((f, i) => {
          const u = (t * 2 + f.ph) % 1, x = 600 + f.vx * u, y = 610 - f.up * 4 * u * (1 - u) * 0.9 + (f.land - 610) * u * u, sc = f.s * Math.min(1, u * 9) * Math.min(1, (1 - u) * 14);
          return <g key={i} transform={`translate(${x} ${y}) rotate(${f.spin * 360 * u}) scale(${sc} ${sc * (0.65 + 0.35 * Math.cos(TAU * u * 2))})`}><Env c={f.c} red={f.red} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
