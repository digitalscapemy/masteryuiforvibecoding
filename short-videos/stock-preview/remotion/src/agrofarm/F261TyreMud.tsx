import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro rendah: tayar traktor gergasi bergolek dalam lumpur basah; bunga tayar menekan tanah, lumpur melekat dan jatuh. */
const C = {x: 1330, y: 330}, R = 610, N = 20, TURN = 5; // berputar 5 bunga setiap loop
const rnd = mulberry32(261);
const STEP = (TAU * R) / N, LEN = STEP * N; // jarak tanah satu putaran
const CLOD = Array.from({length: 64}, () => ({x: rnd() * STEP * TURN, y: rnd(), r: 8 + rnd() * 34, c: Math.floor(rnd() * 3), s: rnd()}));
const PEB = Array.from({length: 40}, () => ({x: rnd() * STEP * TURN, y: rnd(), r: 5 + rnd() * 13, k: rnd()}));
const FALL = Array.from({length: 26}, () => ({p: rnd(), a: 1.9 + rnd() * 1.1, k: 2 + Math.floor(rnd() * 3), r: 5 + rnd() * 12}));
const M5 = Array.from({length: 35}, () => ({a: rnd(), q: rnd(), r: 8 + rnd() * 20}));
const MUD = Array.from({length: N * 7}, (_, i) => ({i: Math.floor(i / 7), ...M5[i % 35]}));
const blob = (r: number, k: number) => { const q = mulberry32(k * 97 + 3); return Array.from({length: 9}, (_, i) => { const a = (i / 9) * TAU, z = r * (0.72 + q() * 0.45); return `${i ? 'L' : 'M'}${(Math.cos(a) * z).toFixed(1)} ${(Math.sin(a) * z * 0.62).toFixed(1)}`; }).join('') + 'Z'; };

export const F261TyreMud: React.FC = () => {
  const t = useT();
  const rot = -((TURN * 360) / N) * t; // bergolek ke kiri
  const dx = t * STEP * TURN; // tanah ke kanan
  const gy = C.y + R + 4;
  const wrap = (x: number, z = 1) => { const L = STEP * TURN; return ((x + dx * z) % L + L) % L; };
  return (
    <AbsoluteFill style={{background: '#c9b79c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k261" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2dfbd" /><stop offset=".55" stopColor="#cfae86" /><stop offset="1" stopColor="#8d7157" /></linearGradient>
          <radialGradient id="r261" gradientUnits="userSpaceOnUse" cx="-220" cy="-260" r="980"><stop offset="0" stopColor="#5d5a58" /><stop offset=".5" stopColor="#2f2d2d" /><stop offset="1" stopColor="#131212" /></radialGradient>
          <linearGradient id="l261" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#77716c" /><stop offset=".35" stopColor="#3b3837" /><stop offset="1" stopColor="#181717" /></linearGradient>
          <linearGradient id="g261" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d5637" /><stop offset=".25" stopColor="#5a3b26" /><stop offset="1" stopColor="#24160e" /></linearGradient>
          <linearGradient id="w261" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e3c0" stopOpacity=".75" /><stop offset="1" stopColor="#a98863" stopOpacity=".15" /></linearGradient>
          {['#a5764e', '#83583a', '#6a4630'].map((c, i) => <linearGradient key={c} id={`c261${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6a878" /><stop offset=".35" stopColor={c} /><stop offset="1" stopColor="#2f1c11" /></linearGradient>)}
          <radialGradient id="s261"><stop offset="0" stopColor="#120a06" stopOpacity=".85" /><stop offset="1" stopColor="#120a06" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#k261)" />
        <path d="M0 700C260 660 520 690 800 676C1100 660 1500 690 1920 664V960H0Z" fill="#a88a66" opacity={0.7} /><path d="M0 770C300 744 700 770 1000 752C1400 740 1700 766 1920 750V980H0Z" fill="#8a694a" />
        <rect y={840} width={W} height={240} fill="url(#g261)" />
        {/* parut bunga tayar pada lumpur (belakang, kanan) */}
        {Array.from({length: 12}, (_, i) => { const x = C.x + ((i + ((t * TURN) % 1)) * STEP); return i > 0 && <g key={i} transform={`translate(${x} ${gy - 26})`}><path d="M-46 0C-40 38 44 38 58 0L40 -12H-30Z" fill="#1d110a" /><path d="M58 0C74 -18 118 -18 142 0L132 10H66Z" fill="#a8794f" /><path d="M-36 14C-10 32 34 32 46 14" stroke="#8a6a4c" strokeWidth={5} fill="none" /></g>; })}
        {/* lopak */}
        {[-1, 0, 1, 2].map((k) => <g key={k} transform={`translate(${k * STEP * TURN + (dx % (STEP * TURN)) - 200} 0)`}><path d="M80 1012C140 988 330 984 430 1002C480 1012 440 1032 330 1036C200 1040 60 1036 80 1012Z" fill="url(#w261)" /><path d="M150 1010C210 1000 300 1000 350 1006" stroke="#fff3d8" strokeWidth={4} fill="none" opacity={0.8} strokeLinecap="round" /></g>)}
        <ellipse cx={C.x} cy={gy - 10} rx={420} ry={66} fill="url(#s261)" />
        {/* tayar */}
        <g transform={`translate(${C.x} ${C.y})`}>
          <g transform={`rotate(${rot})`}>
            {Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / N})`}>
              <path d={`M-52 ${-R + 74}L-34 ${-R - 6}C-20 ${-R - 16} 20 ${-R - 16} 36 ${-R - 4}L62 ${-R + 74}Z`} fill="#201e1e" stroke="#0e0d0d" strokeWidth={5} />
              <path d={`M-30 ${-R - 2}C-16 ${-R - 11} 18 ${-R - 11} 32 ${-R}`} stroke="#8b847e" strokeWidth={7} fill="none" strokeLinecap="round" />
            </g>)}
          </g>
          <circle r={R - 40} fill="url(#r261)" />
          <g transform={`rotate(${rot})`}>
            {Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / N})`}>
              <path d={`M-40 ${-R + 46}L44 ${-R + 46}L112 ${-R + 196}C112 ${-R + 214} 84 ${-R + 222} 66 ${-R + 206}Z`} fill="#292727" stroke="#0f0e0e" strokeWidth={6} strokeLinejoin="round" />
              <path d={`M-28 ${-R + 54}L74 ${-R + 200}`} stroke="#6e6762" strokeWidth={6} strokeLinecap="round" />
            </g>)}
            {MUD.map((m, i) => <g key={i} transform={`rotate(${((m.i + m.a) * 360) / N}) translate(0 ${-R + 24 + m.q * 150})`}><path d={blob(m.r, i % 35)} fill={['#8a5f3f', '#6d482e', '#a57a52'][(i % 35) % 3]} opacity={0.92} /></g>)}
          </g>
          <circle r={R - 226} fill="#1a1818" /><circle r={R - 226} fill="none" stroke="#4d4845" strokeWidth={7} /><circle r={R - 262} fill="none" stroke="#36322f" strokeWidth={12} />
          {/* rim */}
          <circle r={320} fill="#0d0c0c" /><circle r={306} fill="#d8a02c" /><circle r={306} fill="none" stroke="#ffd67a" strokeWidth={9} /><circle r={256} fill="#b9801c" />
          <g transform={`rotate(${rot})`}>{Array.from({length: 4}, (_, i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M-58 -120L-92 -226C-40 -250 40 -250 92 -226L58 -120C24 -134 -24 -134 -58 -120Z" fill="#3b2609" stroke="#e9b548" strokeWidth={7} /></g>)}{Array.from({length: 8}, (_, i) => <circle key={i} cy={-78} r={13} fill="#6b4a12" stroke="#ffd67a" strokeWidth={4} transform={`rotate(${i * 45})`} />)}</g>
          <circle r={46} fill="#e7b346" stroke="#7a5310" strokeWidth={7} />
          <path d={`M${-R * 0.88} ${-R * 0.2}A${R * 0.9} ${R * 0.9} 0 0 1 ${-R * 0.3} ${-R * 0.85}`} stroke="#d9cfc4" strokeWidth={20} fill="none" opacity={0.22} strokeLinecap="round" />
        </g>
        {/* lumpur jatuh dari tayar di belakang */}
        {FALL.map((f, i) => { const q = (t * f.k + f.p) % 1, a = f.a - 0.9, x0 = C.x + Math.cos(a) * R * 0.98, y0 = C.y + Math.sin(a) * R * 0.98; const y = y0 + q * q * 560; return y < 930 && x0 < W + 40 && <path key={i} transform={`translate(${x0 + q * 46} ${y}) scale(1 1.5)`} d={blob(f.r * Math.min(1, q * 8), i)} fill="#6d482e" />; })}
        {/* rabung lumpur tertolak di hadapan tayar */}
        <g>{Array.from({length: 17}, (_, i) => { const q = ((i + t * 17) / 17) % 1, a = q * Math.PI; return <path key={i} transform={`translate(${C.x - 300 - Math.cos(a) * 170} ${gy + 6 - Math.sin(a) * 74}) rotate(${q * 200})`} d={blob(44 * Math.sin(a) ** 0.5, i % 17)} fill={`url(#c261${i % 3})`} />; })}</g>
        <path d={`M0 ${gy + 10}C200 ${gy - 10} 420 ${gy + 22} 700 ${gy + 2}C820 ${gy - 34} 900 ${gy - 60} 1010 ${gy - 34}C1100 ${gy + 4} 1300 ${gy + 24} 1500 ${gy + 14}C1700 ${gy} 1800 ${gy + 20} ${W} ${gy + 8}V${H}H0Z`} fill="url(#g261)" />
        {CLOD.map((c, i) => [0, 1, 2].map((k) => { const x = wrap(c.x) + k * STEP * TURN - 80; return x < W + 60 && <path key={`${i}${k}`} transform={`translate(${x} ${gy + 14 + c.y * 120})`} d={blob(c.r * (0.6 + c.y * 0.7), i)} fill={`url(#c261${c.c})`} />; }))}
        {PEB.map((c, i) => [0, 1, 2].map((k) => { const x = wrap(c.x) + k * STEP * TURN - 80; return x < W + 60 && <ellipse key={`${i}${k}`} cx={x} cy={gy + 26 + c.y * 104} rx={c.r} ry={c.r * 0.6} fill={c.k > 0.5 ? '#c9b79f' : '#937c66'} stroke="#2b1a10" strokeWidth={2.5} />; }))}
      </svg>
    </AbsoluteFill>
  );
};
