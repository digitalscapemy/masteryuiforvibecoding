import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro 80-an: kaset terapung, pita magnet terburai jadi gelombang panjang membawa bit data. */
const R = mulberry32(225);
const STAR = Array.from({length: 90}, () => ({x: R() * W, y: R() * 560, r: 1 + R() * 2.4, p: R()}));
const CX = 960, CY = 350;

export const Y225CassetteUnspool: React.FC = () => {
  const t = useT(), tilt = -7 + 2 * wave(t, 1), by = CY + 12 * wave(t, 2);
  const rot = (x: number, y: number) => { const a = (tilt * Math.PI) / 180; return [CX + x * Math.cos(a) - y * Math.sin(a), by + x * Math.sin(a) + y * Math.cos(a)]; };
  const A = rot(-150, 226), B = rot(150, 226);
  const tape = (s: [number, number], dir: number, ph: number) => { const p: number[][] = []; for (let i = 0; i <= 90; i++) { const u = i / 90, am = 118 * Math.min(1, u * 2.4), x = s[0] + dir * u * 1060 + dir * 0 , y = s[1] + 70 * Math.min(1, u * 5) + 210 * Math.min(1, u * 1.6) * (1 - Math.exp(-u * 4)) + am * Math.sin(TAU * (u * 2.2 - t * 2 + ph)) - am * Math.sin(TAU * ph - TAU * t * 2) * Math.exp(-u * 9); p.push([x + 26 * Math.sin(TAU * (u * 3 - t * 2 + ph)) * Math.min(1, u * 3), y]); } return p; };
  const T1 = tape(A as [number, number], -1, 0.1), T2 = tape(B as [number, number], 1, 0.55);
  const rib = (p: number[][]) => { const w = (i: number) => 13 + 15 * Math.abs(Math.sin(i / 90 * TAU * 1.1 - TAU * t + 0.8)); return 'M' + p.map((q, i) => `${q[0].toFixed(1)} ${(q[1] - w(i)).toFixed(1)}`).join('L') + 'L' + [...p].map((q, i) => `${q[0].toFixed(1)} ${(q[1] + w(i)).toFixed(1)}`).reverse().join('L') + 'Z'; };
  const reel = (x: number, r: number) => <g transform={`translate(${x} -6)`}><circle r={r} fill="#3a1f2a" /><circle r={r} fill="none" stroke="#7a4a4a" strokeWidth={3} /><circle r={r * 0.8} fill="none" stroke="#57303a" strokeWidth={3} /><g transform={`rotate(${-360 * 2 * t})`}><circle r={40} fill="#fff3dc" />{Array.from({length: 6}, (_, i) => <rect key={i} x={-6} y={-40} width={12} height={19} fill="#2b1140" transform={`rotate(${i * 60})`} />)}<circle r={18} fill="#2b1140" /></g></g>;
  return (
    <AbsoluteFill style={{background: '#2b1140'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1b0b3a" /><stop offset="0.5" stopColor="#5a1d6e" /><stop offset="0.8" stopColor="#c23a6e" /><stop offset="1" stopColor="#ff8a4a" /></linearGradient>
          <linearGradient id="sn" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe07a" /><stop offset="0.6" stopColor="#ff7a4a" /><stop offset="1" stopColor="#e0357a" /></linearGradient>
          <linearGradient id="tp" x1="0" x2="1"><stop offset="0" stopColor="#2a1016" /><stop offset="0.25" stopColor="#8a4a34" /><stop offset="0.5" stopColor="#3a1a1c" /><stop offset="0.75" stopColor="#9a5638" /><stop offset="1" stopColor="#2a1016" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffe9d0" opacity={0.45 + 0.4 * wave(t, 2, s.p)} />)}
        <circle cx={CX} cy={470} r={430} fill="url(#sn)" />
        {Array.from({length: 8}, (_, i) => { const u = (i + ((t * 2) % 1)) / 8, y = 500 + u * 420; return <rect key={i} x={480} y={y} width={960} height={4 + u * 26} fill="#8f2b70" opacity={0.85 * Math.min(1, u * 5)} />; })}
        <path d="M0 860L240 770L420 830L640 740L860 822L1080 760L1290 836L1500 744L1700 820L1920 760V1080H0Z" fill="#3a1358" /><path d="M0 960L300 880L620 950L980 892L1330 960L1640 890L1920 948V1080H0Z" fill="#240a42" />
        {[T1, T2].map((p, k) => <g key={k}><path d={rib(p)} fill="#14062a" opacity={0.5} transform="translate(14 26)" /><path d={rib(p)} fill="url(#tp)" /><path d={'M' + p.map((q) => q.join(' ')).join('L')} stroke="#e8a06a" strokeWidth={3} fill="none" opacity={0.65} />
          {Array.from({length: 24}, (_, i) => { const u = (i / 24 + t * 2) % 1, f = u * 89, a = Math.floor(f), q = p[a], n = p[a + 1], s = 15 * Math.min(1, u * 9); return <rect key={i} x={q[0] + (n[0] - q[0]) * (f - a) - s / 2} y={q[1] + (n[1] - q[1]) * (f - a) - s / 2} width={s} height={s} fill={i % 3 ? '#ffe07a' : '#7ff0ea'} />; })}</g>)}
        <g transform={`translate(${CX} ${by}) rotate(${tilt})`}>
          <rect x={-392} y={-236} width={784} height={480} rx={36} fill="#12062a" opacity={0.5} transform="translate(22 30)" />
          <rect x={-392} y={-236} width={784} height={480} rx={36} fill="#f2e3c6" /><rect x={-392} y={-236} width={784} height={480} rx={36} fill="none" stroke="#2b1140" strokeWidth={10} />
          <rect x={-340} y={-196} width={680} height={312} rx={18} fill="#ff7a4a" /><path d="M-340 -90H340V-54H-340Z" fill="#ffb24a" /><path d="M-340 -54H340V-18H-340Z" fill="#ffe07a" /><path d="M-340 60H340V98Q340 116 322 116H-322Q-340 116 -340 98Z" fill="#e0357a" /><rect x={-300} y={-176} width={600} height={62} rx={8} fill="#fff8ea" /><path d="M-276 -146H140" stroke="#d9c9b0" strokeWidth={7} strokeLinecap="round" /><circle cx={258} cy={-145} r={17} fill="#5a1d6e" />
          <rect x={-226} y={-74} width={452} height={136} rx={68} fill="#2b1140" /><rect x={-86} y={-52} width={172} height={92} rx={10} fill="#6b3f7e" />
          <clipPath id="wn"><rect x={-86} y={-52} width={172} height={92} rx={10} /></clipPath><g clipPath="url(#wn)"><circle cx={-150} cy={-6} r={118 + 14 * wave(t, 1)} fill="#3a1f2a" /><circle cx={150} cy={-6} r={118 - 14 * wave(t, 1)} fill="#3a1f2a" /></g>
          {reel(-150, 58)}{reel(150, 58)}
          <path d="M-250 244L-218 148H218L250 244Z" fill="#dcc8a2" stroke="#2b1140" strokeWidth={8} strokeLinejoin="round" />{[-150, 150].map((x) => <circle key={x} cx={x} cy={214} r={17} fill="#2b1140" />)}{[-62, 62].map((x) => <rect key={x} x={x - 13} y={192} width={26} height={26} rx={5} fill="#2b1140" />)}
          {[[-362, -206], [362, -206], [-362, 214], [362, 214]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={11} fill="#b8a27c" /><path d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} stroke="#2b1140" strokeWidth={3} /></g>)}
          <path d="M-370 -190V120" stroke="#fff" strokeWidth={7} opacity={0.7} strokeLinecap="round" />
        </g>
        {Array.from({length: 27}, (_, i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#120428" strokeWidth={2} opacity={0.09} />)}
      </svg>
    </AbsoluteFill>
  );
};
