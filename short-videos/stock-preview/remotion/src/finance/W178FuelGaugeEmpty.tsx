import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan pemuka gelap: tolok minyak menyala, jarum menurun ke zon merah, lampu amaran pam berkelip; cermin hujan di belakang. */
const r = mulberry32(82), X = 700, Y = 640, R = 410;
const BK = Array.from({length: 34}, () => ({x: r() * W, y: 40 + r() * 330, s: 14 + r() * 48, c: ['#ff4a4a', '#ffb04a', '#7fc4ff', '#fff0c4'][Math.floor(r() * 4)], p: r(), k: 1 + Math.floor(r() * 2)})), DR = Array.from({length: 80}, () => ({x: r() * W, y: r() * 420, s: 2 + r() * 8, p: r()}));
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const pol = (a: number, q: number, x = X, y = Y) => [x + Math.sin((a * TAU) / 360) * q, y - Math.cos((a * TAU) / 360) * q];
const arc = (a: number, b: number, q: number) => `M${pol(a, q).join(' ')}A${q} ${q} 0 ${b - a > 180 ? 1 : 0} 1 ${pol(b, q).join(' ')}`;

export const W178FuelGaugeEmpty: React.FC = () => {
  const t = (useT() + 0.45) % 1, lv = 1 - ss(0.04, 0.62, t) * 0.97 + ss(0.84, 0.98, t) * 0.97, low = Math.max(0, 1 - lv / 0.24), a = -104 + lv * 208 + (low > 0 && t < 0.84 ? wave(t, 34) * 0.7 * low : 0), bl = low > 0.1 && t < 0.86 ? (Math.sin(TAU * t * 16) > -0.2 ? 1 : 0.12) : 0;
  const PUMP = 'M-34 46V-34Q-34 -46 -22 -46H12Q24 -46 24 -34V46ZM-20 -32H10V-8H-20ZM24 -4H34Q42 -4 42 6V24Q42 32 49 32T56 24V-14L40 -32';
  return (
    <AbsoluteFill style={{background: '#090c12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101a33" /><stop offset="1" stopColor="#23304a" /></linearGradient><linearGradient id="ds" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2f38" /><stop offset=".16" stopColor="#14171d" /><stop offset="1" stopColor="#07080b" /></linearGradient><radialGradient id="fc" cx=".5" cy=".45" r=".6"><stop offset="0" stopColor="#1b2230" /><stop offset=".7" stopColor="#0d1118" /><stop offset="1" stopColor="#05070a" /></radialGradient>
          <linearGradient id="rm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6edf5" /><stop offset=".3" stopColor="#5d6876" /><stop offset=".6" stopColor="#2b323c" /><stop offset="1" stopColor="#a9b6c5" /></linearGradient><radialGradient id="rg" gradientUnits="userSpaceOnUse" cx={X} cy={Y} r={760}><stop offset="0" stopColor="#ff2a34" stopOpacity=".6" /><stop offset="1" stopColor="#ff2a34" stopOpacity="0" /></radialGradient><radialGradient id="ic" gradientUnits="userSpaceOnUse" cx={X} cy={Y} r={620}><stop offset="0" stopColor="#4fb8ff" stopOpacity=".34" /><stop offset="1" stopColor="#4fb8ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff6a5e" /><stop offset="1" stopColor="#d3121f" /></linearGradient><radialGradient id="hb" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#7a8696" /><stop offset=".5" stopColor="#2a313b" /><stop offset="1" stopColor="#0a0c10" /></radialGradient>{BK.map((b, i) => <radialGradient key={i} id={`b${i}`}><stop offset="0" stopColor={b.c} stopOpacity=".55" /><stop offset=".85" stopColor={b.c} stopOpacity=".75" /><stop offset="1" stopColor={b.c} stopOpacity="0" /></radialGradient>)}
        </defs>
        <rect width={W} height={480} fill="url(#nt)" />{BK.map((b, i) => <circle key={i} cx={((b.x + t * W * b.k) % (W + 200)) - 100} cy={b.y} r={b.s} fill={`url(#b${i})`} opacity={0.65} />)}{DR.map((d, i) => { const u = (t * 2 + d.p) % 1; return <g key={i} opacity={0.75}><path d={`M${d.x} ${d.y + u * 34}v${-u * 40}`} stroke="#bcd6f5" strokeWidth={d.s * 0.7} strokeLinecap="round" opacity={0.25} /><circle cx={d.x} cy={d.y + u * 34} r={d.s} fill="#a9c8ec" opacity={0.55} /><circle cx={d.x - d.s * 0.3} cy={d.y + u * 34 - d.s * 0.3} r={d.s * 0.35} fill="#fff" /></g>; })}
        <path d={`M-20 500C300 330 ${X - 420} 130 ${X} 130S${X + 480} 330 1300 372S1700 400 1940 420V1100H-20Z`} fill="url(#ds)" /><path d={`M-20 500C300 330 ${X - 420} 130 ${X} 130S${X + 480} 330 1300 372S1700 400 1940 420`} stroke="#5a6675" strokeWidth={6} fill="none" opacity={0.75} /><path d={`M-20 540C300 370 ${X - 420} 166 ${X} 166S${X + 480} 366 1300 408S1700 436 1940 456`} stroke="#8a96a6" strokeWidth={3} strokeDasharray="15 11" fill="none" opacity={0.4} />
        <rect width={W} height={H} fill="url(#ic)" opacity={(1 - low) * 0.9} /><rect width={W} height={H} fill="url(#rg)" opacity={0.25 * low + 0.5 * bl * low} />
        <circle cx={X} cy={Y} r={R + 34} fill="#030406" /><circle cx={X} cy={Y} r={R + 22} fill="none" stroke="url(#rm)" strokeWidth={20} /><circle cx={X} cy={Y} r={R + 6} fill="url(#fc)" />
        {/* jalur tahap */}
        <path d={arc(-104, 104, R - 44)} stroke="#1f2836" strokeWidth={26} fill="none" /><path d={arc(-104, -54, R - 44)} stroke="#ff3340" strokeWidth={26} fill="none" opacity={0.45 + 0.55 * bl} />{lv > 0.02 && <path d={arc(-104, -104 + lv * 208, R - 44)} stroke={low > 0 ? '#ff5a5a' : '#6fd0ff'} strokeWidth={11} fill="none" />}
        {Array.from({length: 17}, (_, i) => { const q = -104 + i * 13, b = i % 4 === 0, on = i / 16 <= lv + 0.01, p0 = pol(q, R - 70), p1 = pol(q, R - (b ? 122 : 94)); return <path key={i} d={`M${p0.join(' ')}L${p1.join(' ')}`} stroke={i < 4 ? '#ff5a5a' : on ? '#f1f8ff' : '#6d7a8c'} strokeWidth={b ? 11 : 6} strokeLinecap="round" />; })}
        {/* ikon: tangki penuh / kosong */}
        <g transform={`translate(${pol(-104, R - 172).join(' ')})`} opacity={0.5 + 0.5 * low}><rect x={-26} y={-34} width={52} height={68} rx={9} fill="none" stroke="#ff5a5a" strokeWidth={7} /><path d="M-14 22H14" stroke="#ff5a5a" strokeWidth={8} /></g><g transform={`translate(${pol(104, R - 172).join(' ')})`}><rect x={-26} y={-34} width={52} height={68} rx={9} fill="none" stroke="#dfeeff" strokeWidth={7} /><rect x={-16} y={-24} width={32} height={48} rx={3} fill="#dfeeff" /></g>
        {/* lampu amaran */}
        <circle cx={X} cy={Y + 226} r={110} fill="#ff9a2a" opacity={0.22 * bl} /><g transform={`translate(${X - 6} ${Y + 226}) scale(1.12)`}><path d={PUMP} fill="none" stroke="#ffb02e" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" opacity={0.15 + 0.85 * bl} /><path d="M-42 50H32" stroke="#ffb02e" strokeWidth={9} strokeLinecap="round" opacity={0.15 + 0.85 * bl} /></g>
        <g transform={`translate(${X} ${Y - 128})`} opacity={0.65}><path d="M0 -34C18 -8 26 4 26 18A26 26 0 0 1 -26 18C-26 4 -18 -8 0 -34Z" fill={low > 0.2 ? '#ff5a5a' : '#6fd0ff'} /></g>
        {/* jarum */}
        <g transform={`translate(${X} ${Y})`}><path d="M-9 70L-4 -300L4 -300L9 70Z" fill="#000" opacity={0.5} transform={`translate(12 16) rotate(${a})`} /><g transform={`rotate(${a})`}><path d="M-13 76L-5 -306L5 -306L13 76Z" fill="url(#nd)" /><path d="M-3 60L-1 -296" stroke="#ffc9c0" strokeWidth={3} /></g><circle r={52} fill="url(#hb)" stroke="#05070a" strokeWidth={5} /><circle cx={-14} cy={-16} r={10} fill="#dfe8f2" opacity={0.6} /></g>
        <path d={`M${X - 330} ${Y - 190}A380 380 0 0 1 ${X + 120} ${Y - 360}C${X - 60} ${Y - 300} ${X - 240} ${Y - 170} ${X - 330} ${Y - 190}Z`} fill="#fff" opacity={0.07} />
        {/* bolong udara kanan */}
        <g transform="translate(1540 760)"><rect x={-240} y={-160} width={480} height={270} rx={50} fill="#030406" stroke="#3a4350" strokeWidth={7} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-206} y={-126 + i * 44} width={412} height={22} rx={11} fill="#1c212a" stroke="#49535f" strokeWidth={2} />)}<circle cx={0} cy={-26} r={24} fill="#2a313b" stroke="#6d7a8c" strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
