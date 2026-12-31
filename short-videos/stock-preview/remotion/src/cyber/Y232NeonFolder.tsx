import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan neon: folder terbuka, helaian menyala bergilir seolah-olah terbang keluar, dinding bata gelap. */
const R = mulberry32(232);
const BR = Array.from({length: 17}, (_, r) => Array.from({length: 15}, (_, c) => ({x: c * 140 - 70 + (r % 2) * 70, y: r * 66, k: R()}))).flat();
const Tube: React.FC<{d: string; c: string; o: number; w?: number}> = ({d, c, o, w = 13}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#05030a" strokeWidth={w + 5} opacity={0.55} transform="translate(9 14)" /><path d={d} stroke="#4b4456" strokeWidth={w} />{o > 0.02 ? <><path d={d} stroke={c} strokeWidth={w * 5.4} opacity={0.07 * o} /><path d={d} stroke={c} strokeWidth={w * 3} opacity={0.13 * o} /><path d={d} stroke={c} strokeWidth={w * 1.5} opacity={0.6 * o} /><path d={d} stroke={c} strokeWidth={w} opacity={o} /><path d={d} stroke="#fff" strokeWidth={w * 0.42} opacity={0.92 * o} /></> : null}</g>
);
const sheet = (x: number, y: number, a: number, s: number) => ({t: `translate(${x} ${y}) rotate(${a}) scale(${s})`});
const SH = [sheet(640, 470, -6, 0.9), sheet(760, 345, 9, 0.95), sheet(925, 245, 20, 1), sheet(1110, 195, 34, 0.95), sheet(1300, 225, 52, 0.85)];
const PAGE = 'M-52 -70H22L52 -40V70H-52Z', LINES = 'M-28 -26H14M-28 4H28M-28 34H20';

export const Y232NeonFolder: React.FC = () => {
  const t = useT(), step = (t * 15) % 5, cyc = (i: number) => { const d = (((step - i) % 5) + 5) % 5; return d < 1 ? Math.min(1, d * 4) : d < 2.2 ? 1 - (d - 1) / 1.2 * 0.78 : 0.22 - Math.min(0.22, (d - 2.2) * 0.12); };
  const buzz = 0.9 + 0.06 * wave(t, 30) * wave(t, 7) - 0.35 * Math.exp(-(((t - 0.62) / 0.006) ** 2)) - 0.3 * Math.exp(-(((t - 0.645) / 0.005) ** 2));
  const bright = Math.max(...SH.map((_, i) => cyc(i)));
  return (
    <AbsoluteFill style={{background: '#120a1a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pk" gradientUnits="userSpaceOnUse" cx="640" cy="700" r="820"><stop offset="0" stopColor="#ff3d8f" stopOpacity="0.6" /><stop offset="0.5" stopColor="#a01c6a" stopOpacity="0.24" /><stop offset="1" stopColor="#a01c6a" stopOpacity="0" /></radialGradient>
          <radialGradient id="cy" gradientUnits="userSpaceOnUse" cx="980" cy="270" r="640"><stop offset="0" stopColor="#35e6ff" stopOpacity="0.42" /><stop offset="1" stopColor="#35e6ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0a0610" /><stop offset="1" stopColor="#1f0e26" /></linearGradient>
          <linearGradient id="rt" x1="0" x2="1"><stop offset="0.5" stopColor="#08040d" stopOpacity="0" /><stop offset="1" stopColor="#08040d" stopOpacity="0.8" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#1a0f22" />
        {BR.map((b, i) => <g key={i}><rect x={b.x + 4} y={b.y + 4} width={132} height={58} rx={4} fill={`rgb(${46 + b.k * 22},${28 + b.k * 14},${50 + b.k * 18})`} /><path d={`M${b.x + 8} ${b.y + 7}h122`} stroke="#8d6a94" strokeWidth={3} opacity={0.32} /></g>)}
        <rect width={W} height={H} fill="url(#pk)" opacity={buzz} /><rect width={W} height={H} fill="url(#cy)" opacity={0.35 + 0.65 * bright} />
        {/* pendawaian + pemegang */}
        <path d="M250 0V470M250 470Q250 560 330 560M1060 1080V960M1300 330Q1420 420 1440 620T1500 1080" stroke="#07040b" strokeWidth={11} fill="none" /><path d="M247 0V470M1437 620T1497 1080" stroke="#6b5674" strokeWidth={3} fill="none" opacity={0.5} />
        <g transform="translate(0 30)">
          {/* folder belakang */}
          <Tube d="M300 880V480Q300 450 330 450H470Q492 450 504 468L528 506H900Q930 506 930 536V610" c="#ff3d8f" o={buzz} w={15} />
          <Tube d="M300 880Q300 906 330 906H900Q926 906 936 880L1024 648Q1034 618 1002 618H432Q408 618 398 642L312 868" c="#ff3d8f" o={buzz} w={15} />
          <Tube d="M470 706H640M454 750H560" c="#ffb03d" o={0.85 + 0.12 * wave(t, 5)} w={11} />
          {SH.map((s, i) => <g key={i} transform={s.t}><Tube d={PAGE} c="#35e6ff" o={cyc(i)} w={12} /><Tube d={LINES} c="#d9fbff" o={cyc(i) * 0.9} w={8} /></g>)}
          <Tube d="M1400 300C1450 330 1480 372 1496 420M1448 444L1500 432L1528 384" c="#ffb03d" o={Math.max(0.05, cyc(4))} w={11} />
        </g>
        {[[300, 700], [640, 936], [936, 910], [330, 480], [900, 536], [1024, 660]].map(([x, y], i) => <g key={i}><rect x={x - 13} y={y - 7} width={26} height={14} rx={4} fill="#c9bdd0" opacity={0.75} /></g>)}
        <path d="M0 1000H1920V1080H0Z" fill="url(#fl)" /><path d="M0 1001H1920" stroke="#ff7ab0" strokeWidth={3} opacity={0.35 * buzz} />
        {Array.from({length: 24}, (_, i) => <rect key={i} x={330 + i * 28 + 8 * wave(t, 2, i * 0.13)} y={1012 + (i % 4) * 14} width={60} height={5} rx={2} fill="#ff3d8f" opacity={0.2 * buzz} />)}
        <rect width={W} height={H} fill="url(#rt)" />
      </svg>
    </AbsoluteFill>
  );
};
