import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran linocut 3 warna: gerobak penuh labu di bawah pokok maple; daun luruh berpusar, lampu berayun, asap cerobong. */
const K = '#1c1512', C = '#f4e8d0', O = '#e0662a', Y = '#f0a93c';
/** Goresan ukiran melengkung ikut rusuk labu. */
const Pumpkin: React.FC<{x: number; y: number; s: number; c?: string; r?: number}> = ({x, y, s, c = O, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-6 -78C-10 -100 -26 -112 -20 -124L6 -128C6 -112 14 -96 14 -78Z" fill={K} stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M-8 -118l8 34M2 -120l5 36" stroke={C} strokeWidth={3} />
    <path d="M0 -84C40 -96 116 -80 122 -8C126 60 70 86 0 84C-70 86 -126 60 -122 -8C-116 -80 -40 -96 0 -84Z" fill={c} stroke={K} strokeWidth={9} />
    {[-88, -52, -16, 22, 58, 92].map((a, i) => <path key={i} d={`M${a * 0.16} -80C${a * 0.95} -76 ${a * 1.16} ${50} ${a * 0.42} 80`} stroke={K} strokeWidth={6 + (i > 3 ? 4 : 0)} fill="none" />)}
    {[-100, -70, -36, 4].map((a, i) => <g key={i}>{[0, 1, 2].map((q) => <path key={q} d={`M${a * 0.7 + q * 9} ${-52 + q * 5}Q${a * 1.02 + q * 8} ${-10} ${a * 0.82 + q * 9} ${28 - q * 8}`} stroke={C} strokeWidth={3.600 - q * 0.8} fill="none" strokeLinecap="round" />)}</g>)}
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${54 + i * 6} ${66 - i * 7}l${26 - i} ${-14 - i * 2}`} stroke={K} strokeWidth={5} strokeLinecap="round" />)}</g>);
const MAPLE = 'M0 46L-3 16C-14 20 -26 20 -30 16L-24 8C-34 4 -44 -6 -48 -14L-36 -14C-42 -24 -40 -32 -40 -36L-24 -26C-22 -36 -14 -46 0 -62C14 -46 22 -36 24 -26L40 -36C40 -32 42 -24 36 -14L48 -14C44 -6 34 4 24 8L30 16C26 20 14 20 3 16Z';
const FALL = (() => { const r = mulberry32(33); return Array.from({length: 24}, () => ({x: 100 + r() * 1760, s: 0.5 + r() * 0.75, k: 1 + Math.floor(r() * 2), p: r(), c: [O, Y, K][Math.floor(r() * 3)], sp: r() > 0.5 ? 1 : -1, a: 40 + r() * 90})); })();
const PILE = (() => { const r = mulberry32(34); return Array.from({length: 74}, () => ({x: r() * W, y: 930 + r() * 130, s: 0.55 + r() * 0.5, a: r() * 360, c: [O, Y, C, K][Math.floor(r() * 4)]})); })();
const CAN = (() => { const r = mulberry32(35); return Array.from({length: 120}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: 1610 + 430 * q * Math.cos(a), y: 170 + 250 * q * Math.sin(a), s: 0.9 + r() * 0.7, a: r() * 360, c: r() > 0.55 ? O : r() > 0.4 ? Y : K, p: r()}; }).sort((a, b) => a.y - b.y); })();
const Leaf: React.FC<{c: string}> = ({c}) => <g><path d={MAPLE} fill={c} stroke={K} strokeWidth={5} strokeLinejoin="round" /><path d="M0 40V-48M0 8L-30 -20M0 8L30 -20" stroke={c === K ? C : K} strokeWidth={3.600} fill="none" strokeLinecap="round" /></g>;

const Wheel: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="none" stroke={K} strokeWidth={34} /><circle r={r} fill="none" stroke={O} strokeWidth={13} /><circle r={r + 5} fill="none" stroke={C} strokeWidth={3} strokeDasharray="16 9" />{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 8})`}><path d={`M-9 0L-7 ${-r + 12}H7L9 0Z`} fill={K} /><path d={`M-1 -30V${-r + 20}`} stroke={Y} strokeWidth={5} /></g>)}<circle r={27} fill={K} /><circle r={15} fill={O} /><circle r={6} fill={C} /></g>;

export const F033PumpkinCart: React.FC = () => {
  const t = useT(), lan = 9 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="f33i" width={170} height={170} patternUnits="userSpaceOnUse">{Array.from({length: 130}, (_, i) => <circle key={i} cx={(i * 71 + i * i) % 170} cy={(i * 43 + i * i * 5) % 170} r={0.8 + (i % 4) * 0.5} fill={C} opacity={0.42} />)}</pattern></defs>
        {/* langit: goresan mendatar */}
        {Array.from({length: 40}, (_, i) => { const y = 30 + i * 17, x = 40 + ((i * 173) % 300), dx = 26 * wave(t, 1, i * 0.13); return <path key={i} d={`M${x + dx} ${y}q${160} ${-10 + (i % 3) * 8} ${330 + (i % 5) * 50} 0M${x + 640 + (i % 4) * 60 - dx} ${y + 6}q120 9 ${300 + (i % 3) * 90} -2`} stroke={i % 4 === 0 ? O : Y} strokeWidth={3.500 + (i % 3)} fill="none" strokeLinecap="round" opacity={i % 4 === 0 ? 0.34 : 0.5} />; })}
        {/* bukit + rumah */}
        <path d="M0 720C200 640 420 650 640 690C900 730 1200 640 1920 700V1080H0Z" fill={O} stroke={K} strokeWidth={9} />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${20 + i * 74} ${716 + 10 * Math.sin(i)}q30 -22 64 ${-6 + (i % 3) * 5}M${50 + i * 74} ${752 + 8 * Math.sin(i * 2)}q24 -14 50 0`} stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <g transform="translate(330 646)"><path d="M-90 30V-50H90V30Z" fill={C} stroke={K} strokeWidth={8} /><path d="M-116 -46L0 -128L116 -46Z" fill={K} /><path d="M-84 -58L0 -116L84 -58M-52 -58L0 -94L52 -58" stroke={C} strokeWidth={4} fill="none" /><rect x={-22} y={-24} width={44} height={54} fill={K} /><rect x={-70} y={-26} width={30} height={30} fill={Y} stroke={K} strokeWidth={6} /><rect x={42} y={-26} width={30} height={30} fill={Y} stroke={K} strokeWidth={6} /><rect x={48} y={-138} width={26} height={54} fill={K} />
          {[0, 1, 2, 3].map((i) => { const u = (2 * t + i / 4) % 1; return <path key={i} transform={`translate(${61 + 34 * Math.sin(u * 5)} ${-146 - 170 * u}) scale(${(0.5 + 1.200 * u)}) rotate(${60 * u})`} d="M-18 0C-18 -20 14 -22 16 -2C16 12 -4 12 -4 0" stroke={K} strokeWidth={6 / (0.5 + 1.200 * u)} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}</g>
        {/* tanah */}
        <path d="M0 880C400 850 900 868 1300 856C1600 850 1800 866 1920 856V1080H0Z" fill={K} />{Array.from({length: 90}, (_, i) => <path key={i} d={`M${(i * 211) % 1920} ${890 + ((i * 37) % 180)}q26 ${-8 + (i % 4) * 4} ${40 + (i % 5) * 16} 0`} stroke={i % 3 ? C : O} strokeWidth={3.600} fill="none" strokeLinecap="round" opacity={0.85} />)}
        {/* pokok */}
        <path d="M1650 900C1690 760 1676 600 1650 480C1620 400 1560 330 1500 290L1520 268C1590 300 1640 350 1672 400C1690 330 1690 250 1680 180L1716 176C1724 260 1722 340 1716 400C1750 340 1800 300 1860 270L1876 296C1810 330 1756 400 1742 480C1736 620 1750 770 1810 900Z" fill={K} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${1682 + (i % 3) * 18} ${470 + i * 26}q8 20 0 38`} stroke={C} strokeWidth={4} fill="none" strokeLinecap="round" />)}
        {CAN.map((l, i) => <g key={i} transform={`translate(${l.x + 7 * wave(t, 2, l.p)} ${l.y + 5 * wave(t, 2, l.p + 0.25)}) rotate(${l.a + 9 * wave(t, 2, l.p)}) scale(${l.s * 1.150})`}><Leaf c={l.c} /></g>)}
        {/* gerobak */}
        <ellipse cx={1000} cy={962} rx={560} ry={30} fill="#000" opacity={0.65} />
        <Pumpkin x={760} y={560} s={1.1} r={-6} /><Pumpkin x={1010} y={500} s={1.35} c={O} /><Pumpkin x={1240} y={566} s={1.050} c={Y} r={7} /><Pumpkin x={880} y={606} s={0.9} c={Y} r={4} /><Pumpkin x={1130} y={620} s={0.92} r={-4} /><Pumpkin x={700} y={640} s={0.74} r={-10} /><Pumpkin x={1320} y={640} s={0.78} r={10} />
        <path d="M596 640H1414L1372 838H640Z" fill={O} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M606 690L1404 690M618 742L1393 742M630 792L1382 792" stroke={K} strokeWidth={9} />{Array.from({length: 46}, (_, i) => { const row = i % 4, y = 656 + row * 51; return <path key={i} d={`M${640 + ((i * 97) % 700)} ${y + 8}q30 ${-6 + (i % 3) * 5} ${50 + (i % 4) * 14} 0`} stroke={i % 3 ? K : C} strokeWidth={3.600} fill="none" strokeLinecap="round" />; })}{[690, 1006, 1322].map((x, i) => <path key={x} d={`M${x - 14} 632H${x + 14}L${x + 12 - (i - 1) * 6} 846H${x - 12 - (i - 1) * 6}Z`} fill={K} />)}
        <path d="M1400 780L1760 900L1752 926L1384 816Z" fill={K} /><path d="M1412 798L1740 908" stroke={Y} strokeWidth={5} />
        <Wheel x={790} y={830} r={124} /><Wheel x={1220} y={830} r={124} />
        {/* tiang lampu */}
        <path d="M618 660L560 380C556 350 580 340 610 344L640 348" stroke={K} strokeWidth={17} fill="none" strokeLinecap="round" /><g transform={`translate(640 350) rotate(${lan})`}><circle cy={92} r={104} fill={Y} opacity={0.35 + 0.1 * wave(t, 5)} /><path d="M0 0V34" stroke={K} strokeWidth={6} /><path d="M-30 44Q0 14 30 44Z" fill={K} /><path d="M-28 46H28L36 132H-36Z" fill={C} stroke={K} strokeWidth={8} /><path d={`M0 ${70 - 6 * wave(t, 9)}C16 92 14 118 0 118C-14 118 -16 92 0 ${70 - 6 * wave(t, 9)}Z`} fill={O} stroke={K} strokeWidth={5} /><path d="M-42 130H42V146H-42Z" fill={K} /></g>
        {PILE.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) scale(${l.s} ${l.s * 0.62}) rotate(${l.a})`}><Leaf c={l.c} /></g>)}
        <Pumpkin x={450} y={930} s={1.080} r={-5} /><Pumpkin x={1590} y={956} s={0.84} c={Y} r={6} />
        {/* daun luruh: berpusar, setiap satu pusingan integer */}
        {FALL.map((l, i) => { const u = (l.k * t + l.p) % 1, x = l.x + l.a * Math.sin(TAU * (2 * u + l.p)), y = -70 + 1080 * u, f = Math.cos(TAU * (3 * u + l.p)); return <g key={i} transform={`translate(${x} ${y}) rotate(${l.sp * 360 * u + 40 * Math.sin(TAU * 2 * u)}) scale(${l.s * (0.25 + 0.75 * Math.abs(f))} ${l.s})`} opacity={Math.min(1, (1 - u) * 12)}><Leaf c={l.c} /></g>; })}
        <rect width={W} height={H} fill="url(#f33i)" />
      </svg>
    </AbsoluteFill>
  );
};
