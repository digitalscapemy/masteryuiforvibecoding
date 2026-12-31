import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (k * 6 - 15) + 10); };
/** Token keselamatan perkakas: masuk ke port komputer, cincin sentuh bernafas lime, garis tenaga mengalir di tepi komputer. */
export const Y014HardwareToken: React.FC = () => {
  const t = useT();
  const inn = ss(0.05, 0.24, t) - ss(0.76, 0.96, t), on = ss(0.23, 0.29, t) - ss(0.72, 0.78, t), x = -330 * (1 - inn), g = on * (0.75 + 0.25 * wave(t, 8));
  return (
    <AbsoluteFill style={{background: '#eef1f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfcfc" /><stop offset="0.66" stopColor="#e4e9ea" /><stop offset="0.67" stopColor="#d3dadc" /><stop offset="1" stopColor="#f0f3f3" /></linearGradient>
          <linearGradient id="al" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.12" stopColor="#c9d1d4" /><stop offset="0.5" stopColor="#aab4b8" /><stop offset="0.9" stopColor="#7e898e" /><stop offset="1" stopColor="#5a6468" /></linearGradient>
          <linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6165" /><stop offset="0.1" stopColor="#2c3134" /><stop offset="0.8" stopColor="#15181a" /><stop offset="1" stopColor="#050607" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a6" /><stop offset="1" stopColor="#c2913a" /></linearGradient>
          <linearGradient id="us" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7fafb" /><stop offset="0.5" stopColor="#c0c9cd" /><stop offset="1" stopColor="#808b90" /></linearGradient>
          <radialGradient id="lm"><stop offset="0" stopColor="#d6ff4a" stopOpacity="0.95" /><stop offset="0.5" stopColor="#b8f02a" stopOpacity="0.35" /><stop offset="1" stopColor="#b8f02a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1c2a30" stopOpacity="0.55" /><stop offset="1" stopColor="#1c2a30" stopOpacity="0" /></radialGradient>
          <clipPath id="out"><rect x={0} y={0} width={1106} height={H} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={400} cy={250} r={520} fill="#fff" opacity={0.7} />
        <ellipse cx={1500} cy={838} rx={620} ry={46} fill="url(#sh)" /><ellipse cx={690 + x} cy={836} rx={420} ry={30} fill="url(#sh)" opacity={0.75} />
        {/* token */}
        <g transform={`translate(${x} ${(1 - inn) * wave(t, 2) * 6})`}>
          <g clipPath={undefined}><rect x={1000} y={632} width={250} height={96} rx={8} fill="url(#us)" /><rect x={1010} y={640} width={232} height={30} fill="#15181a" opacity={0.85} />{[0, 1, 2, 3].map((i) => <rect key={i} x={1070} y={644 + i * 6} width={160} height={3.4} fill="url(#gd)" />)}<rect x={1120} y={690} width={34} height={22} rx={3} fill="#5a6468" /></g>
          <path d="M340 560H960Q1020 560 1020 620V740Q1020 800 960 800H340Q220 800 220 680Q220 560 340 560Z" fill="url(#bk)" />
          <path d="M340 570H955Q1008 570 1010 616" fill="none" stroke="#a9b4b9" strokeWidth={4} opacity={0.8} />
          <circle cx={345} cy={680} r={56} fill="#e4e9ea" /><circle cx={345} cy={680} r={56} fill="none" stroke="#5a6165" strokeWidth={9} /><circle cx={345} cy={680} r={61} fill="none" stroke="#0a0c0d" strokeWidth={4} />
          <circle cx={690} cy={680} r={260} fill="url(#lm)" opacity={g} />
          <circle cx={690} cy={680} r={86} fill="#0a0c0d" /><circle cx={690} cy={680} r={74} fill="url(#gd)" /><circle cx={690} cy={680} r={80} fill="none" stroke="#d6ff4a" strokeWidth={9} opacity={0.12 + 0.88 * g} />
          {[18, 32, 46, 60].map((q, i) => <path key={q} d={`M${690 - q} ${696}A${q} ${q * 1.05} 0 0 1 ${690 + q} 696v${20 - i * 6}`} fill="none" stroke="#8a6222" strokeWidth={5} strokeLinecap="round" opacity={0.75} />)}
          <g transform="translate(890 680)" fill="none" stroke="#7d888d" strokeWidth={8}><path d="M-18 -8V-20a18 18 0 0 1 36 0V-8" /><rect x={-27} y={-8} width={54} height={40} rx={8} fill="#7d888d" /></g>
          {[1, 2].map((i) => { const u = (t * 4 + i / 2) % 1; return <circle key={i} cx={690} cy={680} r={86 + u * 110} fill="none" stroke="#c6f53a" strokeWidth={6 * (1 - u)} opacity={on * (1 - u)} />; })}
        </g>
        {/* komputer */}
        <path d="M1120 560H1920V830H1120Q1090 830 1090 800V590Q1090 560 1120 560Z" fill="url(#al)" /><path d="M1100 572H1920" stroke="#fff" strokeWidth={6} opacity={0.9} />
        <path d="M1060 440Q1060 430 1072 430H1920V556H1130Q1080 552 1060 440Z" fill="#c3ccd0" /><path d="M1066 438H1920" stroke="#fff" strokeWidth={6} /><path d="M1100 552H1920" stroke="#596367" strokeWidth={9} />
        <rect x={1084} y={620} width={26} height={120} rx={10} fill="#1a1e20" /><rect x={1090} y={628} width={12} height={104} rx={6} fill="#000" />
        <path d="M1112 612V748" stroke="#fff" strokeWidth={3} opacity={0.6} />
        {[0, 1].map((i) => <g key={i}><rect x={1330 + i * 190} y={640} width={130} height={78} rx={14} fill="#5c666a" /><rect x={1338 + i * 190} y={648} width={114} height={62} rx={9} fill="#14181a" /><rect x={1352 + i * 190} y={672} width={86} height={14} rx={3} fill="#7f8a8f" /></g>)}
        <circle cx={1765} cy={679} r={26} fill="#14181a" /><circle cx={1765} cy={679} r={32} fill="none" stroke="#5c666a" strokeWidth={6} />
        <rect x={1140} y={776} width={740} height={12} rx={6} fill="#5c666a" opacity={0.5} /><rect x={1140} y={776} width={740 * on} height={12} rx={6} fill="#c6f53a" />
        <circle cx={1140 + ((t * 5) % 1) * 740} cy={782} r={80} fill="url(#lm)" opacity={on * Math.sin(Math.PI * ((t * 5) % 1))} />
        <circle cx={1236} cy={679} r={14} fill={on > 0.5 ? '#c6f53a' : '#6a7479'} /><circle cx={1236} cy={679} r={56} fill="url(#lm)" opacity={0.8 * g} />
        <circle cx={1100} cy={680} r={120} fill="url(#lm)" opacity={pulse(t, 0.24, 0.02)} />
      </svg>
    </AbsoluteFill>
  );
};
