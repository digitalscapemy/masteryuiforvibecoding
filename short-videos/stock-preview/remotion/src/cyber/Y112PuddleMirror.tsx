import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Skrin pelayar biru di dinding lorong; pantulannya dalam lopak ialah versi merah yang berbahaya. */
const HZ = 640, N = 88, SH = 4.8;
const r0 = mulberry32(112);
const DROPS = Array.from({length: 16}, () => ({x: 780 + r0() * 940, y: 700 + r0() * 320, p: r0(), k: 1 + Math.floor(r0() * 2)}));
const RAIN = Array.from({length: 90}, () => ({x: r0() * W, p: r0(), k: 5 + Math.floor(r0() * 4), l: 34 + r0() * 50}));

const Win: React.FC<{bad?: boolean}> = ({bad}) => {
  const c = bad ? '#ff3b4e' : '#57c8ff', d = bad ? '#5a0d1c' : '#123a66', f = bad ? '#2a0710' : '#0b2344';
  return (
    <g>
      <rect x={910} y={150} width={680} height={430} rx={22} fill={f} stroke={c} strokeWidth={9} /><path d="M910 226H1590" stroke={c} strokeWidth={6} />{[952, 990, 1028].map((x) => <circle key={x} cx={x} cy={189} r={12} fill={c} />)}
      <rect x={1070} y={172} width={470} height={34} rx={17} fill={d} />
      {bad ? <g><path d="M1250 286L1352 462H1148Z" fill={c} stroke={c} strokeWidth={26} strokeLinejoin="round" /><path d="M1250 338V398" stroke={f} strokeWidth={22} strokeLinecap="round" /><circle cx={1250} cy={436} r={13} fill={f} /><rect x={1090} y={510} width={320} height={26} rx={13} fill={d} /></g>
        : <g><circle cx={1250} cy={330} r={56} fill="none" stroke={c} strokeWidth={12} /><path d="M1222 332L1244 354L1282 308" stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={1080} y={420} width={340} height={40} rx={20} fill={d} /><rect x={1080} y={484} width={340} height={48} rx={24} fill={c} /></g>}
    </g>
  );
};

export const Y112PuddleMirror: React.FC = () => {
  const t = useT();
  const fl = 0.9 + 0.1 * wave(t, 7) * wave(t, 3);
  return (
    <AbsoluteFill style={{background: '#070c18'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1428" /><stop offset="1" stopColor="#141f3a" /></linearGradient>
          <radialGradient id="gb"><stop offset="0" stopColor="#4ab6ff" stopOpacity=".5" /><stop offset="1" stopColor="#4ab6ff" stopOpacity="0" /></radialGradient>
          <radialGradient id="gr"><stop offset="0" stopColor="#ff3048" stopOpacity=".5" /><stop offset="1" stopColor="#ff3048" stopOpacity="0" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2338" /><stop offset="1" stopColor="#05080f" /></linearGradient>
          <clipPath id="pd"><path d="M640 742C700 690 900 676 1160 680C1440 676 1700 684 1800 760C1880 830 1760 900 1700 950C1600 1040 1240 1030 1000 1022C800 1016 700 960 640 890C590 840 600 780 640 742Z" /></clipPath>
          {Array.from({length: N}, (_, i) => <clipPath key={i} id={`s${i}`}><rect x={500} y={HZ + i * SH} width={1400} height={SH + 0.8} /></clipPath>)}
          <g id="bad"><Win bad /></g>
        </defs>
        <rect width={W} height={HZ} fill="url(#wl)" />
        {Array.from({length: 13 * 11}, (_, i) => { const r = Math.floor(i / 11), x = (i % 11) * 190 - (r % 2) * 95; return <rect key={i} x={x + 4} y={r * 50 + 4} width={182} height={42} fill={['#18233f', '#1c2848', '#151f39'][(i * 7) % 3]} />; })}
        <circle cx={1250} cy={365} r={720} fill="url(#gb)" opacity={fl} />
        <path d="M150 640V210H430V640Z" fill="#0a1122" stroke="#25345a" strokeWidth={10} /><path d="M290 210V640M176 236H264V420H176ZM316 236H404V420H316Z" stroke="#25345a" strokeWidth={6} fill="none" /><circle cx={272} cy={450} r={8} fill="#6fa9d8" />
        <path d="M560 0V600C560 630 590 640 620 640" stroke="#0a1020" strokeWidth={30} fill="none" /><path d="M552 0V600" stroke="#35486f" strokeWidth={5} />
        <path d="M1100 150V60H1400V150" stroke="#0a1020" strokeWidth={14} fill="none" /><g opacity={fl}><Win /></g>
        <rect y={HZ} width={W} height={H - HZ} fill="url(#gd)" />
        {Array.from({length: 60}, (_, i) => <ellipse key={i} cx={(i * 331) % W} cy={HZ + 30 + ((i * 97) % 410)} rx={26 + (i % 5) * 12} ry={5 + (i % 3) * 3} fill="#2a3654" opacity={0.35} />)}
        <g clipPath="url(#pd)">
          <rect y={HZ} width={W} height={440} fill="#0b0f1e" /><ellipse cx={1250} cy={870} rx={640} ry={260} fill="url(#gr)" opacity={fl} />
          {Array.from({length: N}, (_, i) => { const d = (2.5 + i * 0.17) * (wave(t, 2, i * 0.048) + 0.6 * wave(t, 3, -i * 0.083)); return <g key={i} clipPath={`url(#s${i})`}><use href="#bad" transform={`translate(${d.toFixed(2)} ${HZ * 1.86 - 60}) scale(1 -0.86)`} /></g>; })}
          {Array.from({length: 11}, (_, i) => <path key={i} d={`M${640 + (i * 173) % 500} ${720 + i * 29}q${160 + i * 10} ${wave(t, 2, i * 0.2) * 8} ${300 + i * 30} 0`} stroke="#ffb9c0" strokeWidth={2.5} fill="none" opacity={0.28} />)}
        </g>
        <path d="M640 742C700 690 900 676 1160 680C1440 676 1700 684 1800 760C1880 830 1760 900 1700 950C1600 1040 1240 1030 1000 1022C800 1016 700 960 640 890C590 840 600 780 640 742Z" fill="none" stroke="#7d8fb8" strokeWidth={4} opacity={0.5} />
        {DROPS.map((d, i) => { const u = (t * d.k + d.p) % 1; return <ellipse key={i} cx={d.x} cy={d.y} rx={4 + u * 80} ry={1.5 + u * 20} fill="none" stroke="#ffd7dc" strokeWidth={3 * (1 - u)} opacity={(1 - u) * 0.9} />; })}
        {RAIN.map((r, i) => { const u = (t * r.k + r.p) % 1; return <path key={i} d={`M${r.x - u * 60} ${u * 1240 - 100}l-4 ${r.l}`} stroke="#a9c9f0" strokeWidth={2} opacity={0.32 * Math.sin(TAU * u / 2)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
