import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster perjalanan retro: kereta api bijirin meluncur; kamera ikut kereta, landskap bergerak tepat satu lebar. */
const O = '#e8703a', T = '#1f7f86', DT = '#12474f', CR = '#fbe8c4', Y = '#f5b945', M = '#7a2f3a';
const Pan: React.FC<{t: number; k: number; w: number; children: React.ReactNode}> = ({t, k, w, children}) => { const o = (t * k % 1) * w; return <g transform={`translate(${o} 0)`}>{Array.from({length: Math.ceil(W / w) + 1}, (_, i) => <g key={i} transform={`translate(${(i - 1) * w} 0)`}>{children}</g>)}</g>; };
const Wheel: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={DT} /><circle r={r * 0.72} fill={CR} /><g transform={`rotate(${-t * 360 * 12})`}>{[0, 45, 90, 135].map((a) => <path key={a} d={`M${-r * 0.7} 0H${r * 0.7}`} stroke={DT} strokeWidth={r * 0.2} transform={`rotate(${a})`} />)}</g><circle r={r * 0.28} fill={O} /></g>;
const Hopper: React.FC<{x: number; c: string; d: string; t: number; p: number}> = ({x, c, d, t, p}) => {
  const b = Math.sin(TAU * (t * 10 + p)) * 1.8;
  return (
    <g transform={`translate(${x} ${b})`}>
      <path d="M22 700C80 640 180 622 250 640C330 620 410 650 448 700Z" fill={Y} /><path d="M250 640C330 620 410 650 448 700H300Z" fill="#d9932e" />{Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 5); return <circle key={i} cx={70 + r() * 330} cy={668 + r() * 26} r={3.4} fill={i % 2 ? CR : '#b87420'} />; })}
      <path d="M0 692H470L446 820L370 868H330L300 820H170L140 868H100L24 820Z" fill={c} /><path d="M300 692H470L446 820L370 868H330L300 820Z" fill={d} /><path d="M-6 684H476V704H-6Z" fill={d} /><path d="M-6 684H476V690H-6Z" fill={CR} opacity={0.7} />
      {[70, 150, 235, 320, 400].map((q) => <path key={q} d={`M${q} 704V${q > 90 && q < 390 ? 818 : 812}`} stroke={d} strokeWidth={7} />)}
      <path d="M-30 878H500V892H-30Z" fill={DT} />{[60, 122, 348, 410].map((q) => <Wheel key={q} x={q} y={902 - b} r={27} t={t} />)}<path d="M40 896H142V906H40ZM328 896H430V906H328Z" fill={DT} />
    </g>
  );
};

export const F229GrainTrain: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="gr" width="180" height="180" patternUnits="userSpaceOnUse">{Array.from({length: 170}, (_, i) => { const r = mulberry32(i + 2); return <circle key={i} cx={r() * 180} cy={r() * 180} r={0.7 + r() * 1.3} fill={i % 2 ? '#fff' : M} opacity={0.18} />; })}</pattern>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2e9496" /><stop offset="0.38" stopColor="#8ecbb0" /><stop offset="0.68" stopColor="#fbe0a6" /><stop offset="1" stopColor="#f6a661" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={520} cy={430} r={150} fill={CR} /><circle cx={520} cy={430} r={206} fill={CR} opacity={0.32 + 0.05 * wave(t, 1)} /><circle cx={520} cy={430} r={270} fill={CR} opacity={0.2 + 0.05 * wave(t, 1, 0.3)} />
        {/* awan poster */}
        <Pan t={t} k={1} w={1920}>{[[200, 190, 1], [980, 120, 1.3], [1560, 270, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-190 30H190A26 26 0 0 0 150 -16C140 -56 80 -66 54 -36C30 -84 -50 -80 -62 -28C-100 -52 -146 -26 -144 6C-176 4 -194 16 -190 30Z" fill={CR} /><path d="M-120 30H190A26 26 0 0 0 150 -16C150 10 60 12 20 10C-40 6 -110 14 -120 30Z" fill="#f3b98a" opacity={0.7} /></g>)}</Pan>
        {/* bukit jauh + elevator bijirin */}
        <Pan t={t} k={1} w={1920}><path d="M0 640C200 560 420 590 640 610C900 632 1100 540 1340 570C1560 596 1760 660 1920 640V760H0Z" fill={T} opacity={0.75} /></Pan>
        <Pan t={t} k={2} w={1920}>
          <path d="M0 700C260 650 520 700 820 680C1140 660 1400 700 1920 700V820H0Z" fill="#d9932e" />
          <g transform="translate(1330 690)"><rect x={-60} y={-210} width={120} height={220} fill={M} /><rect x={8} y={-210} width={52} height={220} fill="#571f2a" /><path d="M-74 -206L-34 -262H34L74 -206Z" fill={DT} /><rect x={-26} y={-316} width={52} height={60} fill={M} /><path d="M-36 -314L0 -346L36 -314Z" fill={DT} />{[92, 162].map((x) => <g key={x}><rect x={x - 28} y={-150} width={60} height={160} fill={CR} /><rect x={x + 6} y={-150} width={26} height={160} fill="#e3bd8a" /><path d={`M${x - 30} -148Q${x + 2} -190 ${x + 34} -148Z`} fill={O} /></g>)}<path d="M20 -286L160 -178" stroke={DT} strokeWidth={9} /><rect x={-110} y={-50} width={60} height={60} fill={CR} /></g>
          {[180, 260, 330, 700, 760].map((x, i) => <g key={x} transform={`translate(${x} ${692 - (i % 2) * 6})`}><path d="M-3 0V-30H3V0Z" fill={M} /><ellipse cy={-52} rx={20} ry={34} fill={DT} /><path d="M0 -86C12 -80 20 -66 20 -52C20 -34 11 -18 0 -18Z" fill="#0c343b" /></g>)}
        </Pan>
        <Pan t={t} k={4} w={960}><path d="M0 742C160 716 320 760 480 742C640 724 800 762 960 742V960H0Z" fill={Y} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 60} 760L${i * 60 + 24} 748L${i * 60 + 66} 960H${i * 60 + 10}Z`} fill="#e39c30" opacity={0.75} />)}</Pan>
        {/* tambak rel */}
        <path d="M0 936H1920V1080H0Z" fill={M} /><rect y={930} width={W} height={10} fill={DT} />
        <Pan t={t} k={24} w={80}><rect x={8} y={942} width={46} height={17} fill="#3f1720" /><path d="M0 968l26 -8l24 8l-10 10h-30Z" fill="#a8505a" opacity={0.6} /></Pan>
        {/* kereta: menghala kiri */}
        <g transform="translate(20 0)">
          <Hopper x={1470} c={T} d={DT} t={t} p={0.3} /><Hopper x={962} c={O} d="#b04a26" t={t} p={0.6} />
          {[930, 1438].map((x) => <path key={x} d={`M${x - 14} 880H${x + 40}V892H${x - 14}Z`} fill={DT} />)}
          <g transform={`translate(330 ${Math.sin(TAU * (t * 10 + 0.1)) * 1.4})`}>
            <path d="M590 866V640H470V560H300C190 566 84 640 30 770C16 806 16 846 34 866Z" fill={O} /><path d="M590 866V780H22C16 812 18 846 34 866Z" fill="#b04a26" /><path d="M590 720H56C46 736 38 752 32 766H590Z" fill={CR} /><path d="M590 738H47L38 756H590Z" fill={T} />
            <path d="M306 584H384V676H172C200 634 246 594 306 584Z" fill={DT} /><path d="M306 584H330L236 676H172C200 634 246 594 306 584Z" fill="#8ecbb0" opacity={0.75} /><rect x={404} y={586} width={48} height={90} rx={6} fill={DT} /><rect x={404} y={586} width={20} height={90} rx={6} fill="#8ecbb0" opacity={0.6} />
            {[486, 516, 546].map((x) => <rect key={x} x={x} y={662} width={18} height={44} rx={4} fill="#b04a26" />)}<rect x={300} y={544} width={184} height={18} rx={8} fill={DT} /><rect x={500} y={618} width={40} height={24} fill={DT} />
            <circle cx={62} cy={790} r={17} fill={CR} /><circle cx={62} cy={790} r={10} fill={Y} /><path d={`M52 780L-420 ${726}V870L52 800Z`} fill={CR} opacity={0.24 + 0.04 * wave(t, 3)} />
            <path d="M10 866H596V886H40C24 886 14 878 10 866Z" fill={DT} />{[110, 172, 234, 420, 482, 544].map((x) => <Wheel key={x} x={x} y={902} r={27} t={t} />)}<path d="M90 896H256V907H90ZM400 896H564V907H400Z" fill={DT} />
            {Array.from({length: 7}, (_, i) => { const u = (t * 4 + i / 7) % 1; return <circle key={i} cx={520 + u * 380} cy={604 - u * 130 - Math.sin(u * 5) * 10} r={12 + u * 46} fill={CR} opacity={(1 - u) * 0.75 * Math.min(1, u * 6)} />; })}
          </g>
        </g>
        {/* biji berterbangan */}
        {Array.from({length: 22}, (_, i) => { const r = mulberry32(i + 44), u = (t * 5 + r()) % 1; return <ellipse key={i} cx={1010 + r() * 800 + u * 180} cy={660 - r() * 34 - Math.sin(Math.PI * u) * 40} rx={6} ry={3} fill={Y} opacity={Math.sin(Math.PI * u)} />; })}
        {/* gandum hadapan melintas pantas */}
        <Pan t={t} k={10} w={640}>{Array.from({length: 13}, (_, i) => { const r = mulberry32(i + 3), x = i * 49 + r() * 20, h = 80 + r() * 60; return <g key={i} transform={`translate(${x} 1090) rotate(${10 + r() * 12})`}><path d={`M-3 0L-2 ${-h}H2L3 0Z`} fill="#3f1720" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M0 ${-h - j * 13}c-14 -4 -16 -16 -12 -24c10 2 14 12 12 24c-2 -12 2 -22 12 -24c4 8 2 20 -12 24Z`} fill={j % 2 ? '#3f1720' : '#571f2a'} />)}</g>; })}</Pan>
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
