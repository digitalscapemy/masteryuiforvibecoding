import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Garis dilukis melalui dash; pandangan muka, atas dan sisi; paksi berputar dan titik ukur bergerak. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const Ln: React.FC<{d: string; a: number; u: number; w?: number; o?: number}> = ({d, a, u, w = 5, o = 1}) => { const k = ss(a, a + 0.16, u) * (1 - ss(0.86, 0.97, u)); return <path d={d} pathLength={100} fill="none" stroke="#eaf4ff" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100 200" strokeDashoffset={100 * (1 - k)} opacity={k > 0.001 ? o : 0} />; };

export const P0177DriverBlueprint: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.55);
  return (
    <AbsoluteFill style={{background: '#12407a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.45} r={0.85} c={['#1f5fa8', '#154a8a', '#0c3263']} /><pattern id="g" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#8fc0f0" strokeWidth={1.500} fill="none" opacity={0.28} /></pattern><pattern id="gg" width={200} height={200} patternUnits="userSpaceOnUse"><path d="M200 0H0V200" stroke="#a5d0ff" strokeWidth={3} fill="none" opacity={0.3} /></pattern></defs><rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#gg)" /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#eaf4ff" strokeWidth={5} opacity={0.75} /><rect x={54} y={54} width={1812} height={972} fill="none" stroke="#eaf4ff" strokeWidth={2} opacity={0.5} />
        <g transform="translate(980 430)"><path d="M-130 -360L-96 40Q-70 -40 60 -66Q250 -96 380 -40Q480 10 470 120Q450 240 320 262Q120 290 -40 240Q-150 200 -160 90Q-160 40 -130 20L-170 -360Z" fill="#8fc8ff" opacity={0.13 * ss(0.5, 0.7, u) * (1 - ss(0.84, 0.92, u))} /><Ln u={u} a={0.02} w={8} d="M-130 -360L-96 40Q-70 -40 60 -66Q250 -96 380 -40Q480 10 470 120Q450 240 320 262Q120 290 -40 240Q-150 200 -160 90Q-160 40 -130 20L-170 -360" /><Ln u={u} a={0.14} d="M-60 60Q60 -20 250 -14Q400 0 410 100Q390 196 280 206Q90 226 -30 190Q-100 150 -60 60Z" />{A(7, (i) => <Ln key={i} u={u} a={0.24 + i * 0.012} w={4} d={`M${10 + (i === 0 || i === 6 ? 50 : 0)} ${16 + i * 27}H${350 - (i === 0 || i === 6 ? 40 : 0)}`} />)}<Ln u={u} a={0.2} w={3} d="M-150 -360L-150 -400M-190 -330H-110" /><path d="M-240 100H540M180 -150V330" stroke="#eaf4ff" strokeWidth={3} strokeDasharray="30 9 6 9" opacity={0.7} /><g transform={`translate(180 100) rotate(${360 * t})`}><circle r={120} fill="none" stroke="#ffd76a" strokeWidth={3} strokeDasharray="14 12" /><path d="M0 -140V-100M0 100V140M-140 0H-100M100 0H140" stroke="#ffd76a" strokeWidth={5} /><path d="M0 0L84 -84" stroke="#ffd76a" strokeWidth={4} /></g><circle cx={180} cy={100} r={9} fill="#ffd76a" />
          <Ln u={u} a={0.34} w={3} d="M-160 300V370M470 300V370M-150 346H460M-130 334L-154 346L-130 358M440 334L464 346L440 358" /><Ln u={u} a={0.38} w={3} d="M500 -80H580M500 262H580M556 -68V250M544 -50L556 -74L568 -50M544 232L556 256L568 232" /></g>
        <g transform="translate(420 300)"><Ln u={u} a={0.3} w={6} d="M-180 30Q-190 -90 -40 -130Q140 -160 210 -50Q240 50 130 110Q-20 150 -180 110Z" /><Ln u={u} a={0.38} w={4} d="M-180 30Q-196 70 -180 110M-150 10Q-60 -80 60 -90Q160 -80 180 -10" /><Ln u={u} a={0.4} w={4} d="M-120 110A26 26 0 1 0 -120 109.900" /><path d="M0 -190V180M-240 0H260" stroke="#eaf4ff" strokeWidth={2.500} strokeDasharray="22 8 5 8" opacity={0.6} /></g><g transform="translate(420 760)"><Ln u={u} a={0.42} w={6} d="M-130 -170L-100 -30Q-40 -80 60 -60Q170 -20 200 60Q120 100 -60 100Q-130 96 -140 40Q-140 0 -150 -40L-170 -170" /><Ln u={u} a={0.5} w={4} d="M-110 -10Q-60 30 -76 96M-20 100L10 60H110L150 86" /><path d="M-150 -190L-60 130M-240 104H250" stroke="#eaf4ff" strokeWidth={2.500} strokeDasharray="22 8 5 8" opacity={0.6} /><Ln u={u} a={0.52} w={3} d="M-60 104A170 170 0 0 1 -108 -60" /></g>
        <g transform="translate(1560 830)"><rect width={270} height={160} fill="#0c3263" stroke="#eaf4ff" strokeWidth={4} /><path d="M0 54H270M0 108H270M130 54V160" stroke="#eaf4ff" strokeWidth={3} />{[[16, 20, 170], [16, 74, 90], [146, 74, 100], [16, 128, 70], [146, 128, 60]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w * (0.6 + 0.4 * ss(0.3 + i * 0.05, 0.5 + i * 0.05, u) * (1 - ss(0.86, 0.97, u)))} height={13} fill="#eaf4ff" opacity={0.6} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
