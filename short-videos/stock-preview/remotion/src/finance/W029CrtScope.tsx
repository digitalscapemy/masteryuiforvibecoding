import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Osiloskop CRT lama di meja bengkel; isyarat fosfor hijau tenang menjadi huru-hara lalu reda. */
const r = mulberry32(23), SX = 210, SY = 250, SW = 690, SH = 500;
const HM = Array.from({length: 16}, (_, i) => ({k: 3 + i * 2 + Math.floor(r() * 2), n: 1 + Math.floor(r() * 9), p: r(), a: (0.35 + r()) / (1 + i * 0.16)}));
const sig = (u: number, t: number) => { let s = 0; for (const h of HM) s += h.a * Math.sin(TAU * (h.k * u - h.n * t + h.p)); return s; };
const PEG = Array.from({length: 40}, () => ({x: r() * W, y: r() * 760, l: 16 + r() * 60, o: 0.05 + r() * 0.09}));
const trace = (t: number, N = 220) => { const w = 0.16 + 0.84 * (0.5 - 0.5 * Math.cos(TAU * t)) ** 1.4; return 'M' + Array.from({length: N + 1}, (_, i) => { const u = i / N, e = 0.35 + 0.65 * Math.exp(-(((u - 0.5 - 0.3 * Math.sin(TAU * t)) / 0.26) ** 2)); return `${(SX + 14 + u * (SW - 28)).toFixed(1)} ${(SY + SH / 2 + Math.max(-225, Math.min(225, sig(u, t) * 76 * w * e)) + 90 * w * (u - 0.5)).toFixed(1)}`; }).join('L'); };
const Knob: React.FC<{x: number; y: number; R: number; a: number}> = ({x, y, R, a}) => <g transform={`translate(${x} ${y})`}>{Array.from({length: 11}, (_, i) => { const q = -2.3 + i * 0.46; return <path key={i} d={`M${(R + 9) * Math.sin(q)} ${-(R + 9) * Math.cos(q)}L${(R + 17) * Math.sin(q)} ${-(R + 17) * Math.cos(q)}`} stroke="#5a5344" strokeWidth={3} />; })}<circle r={R + 3} cy={5} fill="#3b372e" opacity={0.4} /><circle r={R} fill="url(#w29k)" /><g transform={`rotate(${a})`}><rect x={-5} y={-R + 4} width={10} height={R} rx={5} fill="#f3ead2" /></g></g>;
export const W029CrtScope: React.FC = () => {
  const t = useT(), sweep = (t * 4) % 1;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#39484a, #2a3638)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w29c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#efe5cb" /><stop offset=".5" stopColor="#dccfae" /><stop offset="1" stopColor="#b3a582" /></linearGradient>
          <linearGradient id="w29d" x1="0" x2="1"><stop offset="0" stopColor="#9d9070" /><stop offset="1" stopColor="#6e6449" /></linearGradient>
          <radialGradient id="w29s"><stop offset="0" stopColor="#0f3b26" /><stop offset=".7" stopColor="#08210f" /><stop offset="1" stopColor="#031008" /></radialGradient>
          <radialGradient id="w29k" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#6c6a66" /><stop offset=".5" stopColor="#33322f" /><stop offset="1" stopColor="#151412" /></radialGradient>
          <radialGradient id="w29g"><stop offset="0" stopColor="#5dffa0" stopOpacity=".35" /><stop offset="1" stopColor="#5dffa0" stopOpacity="0" /></radialGradient>
          <linearGradient id="w29w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f6440" /><stop offset="1" stopColor="#4b301c" /></linearGradient>
          <linearGradient id="w29q" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".4" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="w29p"><rect x={SX} y={SY} width={SW} height={SH} rx={84} /></clipPath>
        </defs>
        {PEG.map((p, i) => <path key={i} d={`M${p.x} ${p.y}h${p.l}`} stroke="#fff" strokeWidth={3} opacity={p.o} />)}
        <rect y={890} width={W} height={190} fill="url(#w29w)" /><path d="M0 892H1920" stroke="#c99566" strokeWidth={5} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 300 - 60} ${925 + (i % 3) * 42}q150 10 320 0`} stroke="#2d1a0d" strokeWidth={4} opacity={0.35} fill="none" />)}
        <ellipse cx={760} cy={930} rx={700} ry={36} fill="#1a0f08" opacity={0.55} />
        <path d="M1290 170L1385 215V850L1290 905Z" fill="url(#w29d)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M1312 ${330 + i * 34}l52 6`} stroke="#3d3726" strokeWidth={9} strokeLinecap="round" />)}
        <rect x={130} y={165} width={1165} height={740} rx={34} fill="url(#w29c)" /><rect x={142} y={177} width={1141} height={716} rx={26} fill="none" stroke="#fffbe9" strokeWidth={4} opacity={0.6} />
        <path d="M480 165q0 -70 60 -70h340q60 0 60 70" fill="none" stroke="#4a4432" strokeWidth={26} strokeLinecap="round" /><path d="M484 160q0 -58 58 -58h336" fill="none" stroke="#8f8768" strokeWidth={6} strokeLinecap="round" />
        {[210, 1180].map((x) => <rect key={x} x={x} y={900} width={90} height={26} rx={8} fill="#2a2720" />)}
        <rect x={SX - 34} y={SY - 34} width={SW + 68} height={SH + 68} rx={104} fill="#6f6650" /><rect x={SX - 20} y={SY - 20} width={SW + 40} height={SH + 40} rx={98} fill="#28261f" /><rect x={SX} y={SY} width={SW} height={SH} rx={84} fill="url(#w29s)" />
        <g clipPath="url(#w29p)">
          {Array.from({length: 11}, (_, i) => <path key={i} d={`M${SX + i * SW / 10} ${SY}V${SY + SH}`} stroke="#58d98c" strokeWidth={i === 5 ? 3 : 1.6} opacity={0.24} />)}{Array.from({length: 9}, (_, i) => <path key={i} d={`M${SX} ${SY + i * SH / 8}H${SX + SW}`} stroke="#58d98c" strokeWidth={i === 4 ? 3 : 1.6} opacity={0.24} />)}
          {[4, 3, 2, 1].map((k) => <path key={k} d={trace(t - k * 0.006 + 1, 130)} fill="none" stroke="#38d47c" strokeWidth={5} opacity={0.3 - k * 0.055} />)}
          <path d={trace(t)} fill="none" stroke="#38f08a" strokeWidth={26} opacity={0.14} strokeLinejoin="round" /><path d={trace(t)} fill="none" stroke="#4dff9c" strokeWidth={12} opacity={0.4} strokeLinejoin="round" /><path d={trace(t)} fill="none" stroke="#e2ffee" strokeWidth={5} strokeLinejoin="round" />
          <rect x={SX + sweep * (SW + 240) - 240} y={SY} width={240} height={SH} fill="#5dffa0" opacity={0.05} />
          {Array.from({length: 50}, (_, i) => <rect key={i} x={SX} y={SY + i * 10} width={SW} height={3} fill="#000" opacity={0.17} />)}
          <path d={`M${SX} ${SY}h${SW * 0.7}q-260 120 -${SW * 0.7} 420Z`} fill="url(#w29q)" />
        </g>
        <ellipse cx={SX + SW / 2} cy={SY + SH / 2} rx={620} ry={470} fill="url(#w29g)" opacity={0.5 + 0.35 * (0.5 - 0.5 * Math.cos(TAU * t))} />
        <Knob x={1050} y={330} R={56} a={-60 + 110 * (0.5 - 0.5 * Math.cos(TAU * t))} /><Knob x={1200} y={330} R={40} a={-30 + 50 * wave(t, 1)} /><Knob x={1050} y={510} R={40} a={40 * wave(t, 2, 0.2)} /><Knob x={1200} y={510} R={40} a={-80} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1034 + i * 84} 640)`}><rect x={-26} y={-16} width={52} height={84} rx={9} fill="#3a362b" /><rect x={-18} y={-8 + (i === 1 ? 32 : 0)} width={36} height={36} rx={6} fill={['#d8503f', '#e8e0c8', '#e8e0c8'][i]} /></g>)}
        <circle cx={1050} cy={800} r={26} fill="#8a8068" /><circle cx={1050} cy={800} r={12} fill="#1b1912" /><circle cx={1200} cy={800} r={15} fill={wave(t, 6) > 0 ? '#ff5a45' : '#6b2018'} /><circle cx={1200} cy={800} r={34} fill="#ff5a45" opacity={wave(t, 6) > 0 ? 0.2 : 0} />
        <path d={`M1050 800C1090 1010 1330 ${1000 + 8 * wave(t, 1)} 1500 960S1760 1010 1960 960`} fill="none" stroke="#15130f" strokeWidth={16} strokeLinecap="round" /><path d={`M1050 796C1090 1004 1330 ${995 + 8 * wave(t, 1)} 1500 955S1760 1005 1960 955`} fill="none" stroke="#5a564b" strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
