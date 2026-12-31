import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pena buluh menitis dakwat ke piring air: cincin suminagashi mengembang dari titisan dan berpusar. Meja penulis, tiada tulisan. */
const CX = 640, CY = 610, R = 366, NR = 15;
const ring = (u: number, t: number) => {
  // u 0 pusat .. 1 tepi; medan herot berkala
  let d = ''; const r0 = Math.pow(u, 0.72) * R * 1.12;
  for (let i = 0; i <= 150; i++) {
    const a = (i / 150) * TAU, g = Math.sin(Math.PI * Math.min(1, u * 1.05));
    const r = r0 * (1 + g * (0.11 * Math.sin(3 * a + 1.1 * u * TAU + TAU * t) + 0.05 * Math.sin(5 * a - 0.8 * u * TAU - TAU * t + 1) + 0.02 * Math.sin(11 * a + 1 * u * TAU + TAU * t * 2)));
    const tw = a + 1.5 * (1 - u) + 0.32 * g * Math.sin(2 * a + TAU * t);
    d += `${i ? 'L' : 'M'}${(Math.cos(tw) * r).toFixed(1)} ${(Math.sin(tw) * r).toFixed(1)}`;
  }
  return d + 'Z';
};
const GRAIN = (() => { const r = mulberry32(5); return Array.from({length: 70}, () => ({y: r() * H, a: r() * 26, l: r() * 900, x: r() * W, w: 1 + r() * 3, o: 0.08 + r() * 0.2})); })();
const FIB = (() => { const r = mulberry32(9); return Array.from({length: 130}, () => ({x: 1130 + r() * 700, y: 70 + r() * 930, l: 12 + r() * 36, a: r() * 6, o: 0.12 + r() * 0.2})); })();

const Pen: React.FC<{l: number; c1: string; c2: string}> = ({l, c1, c2}) => (
  <g>
    <path d={`M0 0L52 -10L74 -20H${l}V20H74L46 12L4 8Z`} fill={c1} /><path d={`M52 -10L74 -20H${l}V-6H74Z`} fill="#ffe3a8" opacity={0.65} /><path d={`M74 10H${l}V20H74L46 12Z`} fill={c2} opacity={0.8} />
    <path d="M0 0L52 -10L44 3L4 8Z" fill="#1b120c" /><path d="M22 0L60 0" stroke="#3b2410" strokeWidth={2.4} />
    {[0.36, 0.7].map((k) => <g key={k}><path d={`M${l * k} -22q8 22 0 44h12q8 -22 0 -44Z`} fill={c2} /><path d={`M${l * k + 14} -20q8 20 0 40`} stroke="#ffe3a8" strokeWidth={3} fill="none" opacity={0.7} /></g>)}
  </g>
);

export const M016InkCalligraphyTools: React.FC = () => {
  const t = useT();
  const N2 = 3; // titisan setiap loop = NR/5
  const td = (t * N2 + 0.5) % 1;
  return (
    <AbsoluteFill style={{background: '#7d5432'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a87446" /><stop offset="1" stopColor="#5a371d" /></linearGradient>
          <linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3cd" /><stop offset="1" stopColor="#ecd298" /></linearGradient>
          <radialGradient id="wt" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#fbfaf2" /><stop offset="1" stopColor="#d9dccb" /></radialGradient>
          <radialGradient id="rim" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#5fb3b0" /><stop offset="0.7" stopColor="#1d6d72" /><stop offset="1" stopColor="#0c3f46" /></radialGradient>
          <radialGradient id="edge"><stop offset="0.8" stopColor="#0a2a2e" stopOpacity="0" /><stop offset="1" stopColor="#0a2a2e" stopOpacity="0.5" /></radialGradient>
          <radialGradient id="brs" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#ffe9a9" /><stop offset="0.5" stopColor="#c68f34" /><stop offset="1" stopColor="#5e3a10" /></radialGradient>
          <clipPath id="c"><circle r={R} /></clipPath>
          <filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {GRAIN.map((g, i) => <path key={i} d={`M${g.x - 500} ${g.y}q${g.l / 2 + 200} ${-g.a} ${g.l + 400} 0`} stroke={i % 2 ? '#3c220f' : '#d9a56e'} strokeWidth={g.w} fill="none" opacity={g.o} />)}
        <path d="M0 356H1920M0 742H1920" stroke="#2f1a0b" strokeWidth={5} opacity={0.6} />
        {/* kertas kosong */}
        <rect x={1100} y={50} width={770} height={990} fill="#2a1507" opacity={0.5} filter="url(#b)" transform="rotate(3 1480 540) translate(16 24)" />
        <g transform="rotate(3 1480 540)"><rect x={1090} y={40} width={770} height={990} fill="url(#pp)" /><rect x={1126} y={76} width={698} height={918} fill="none" stroke="#c2913e" strokeWidth={5} /><rect x={1140} y={90} width={670} height={890} fill="none" stroke="#2c6f74" strokeWidth={2.5} />{FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke="#b98d4c" strokeWidth={1.5} opacity={f.o} />)}<path d={`M1090 40h770l-60 26H1130Z`} fill="#fff" opacity={0.25} /></g>
        {/* piring */}
        <circle cx={CX + 24} cy={CY + 34} r={R + 74} fill="#1f0f05" opacity={0.55} filter="url(#b)" />
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={R + 66} fill="url(#rim)" /><circle r={R + 60} fill="none" stroke="#bfeae4" strokeWidth={4} opacity={0.6} /><circle r={R + 12} fill="#0c3f46" />
          {Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${i * 10}) translate(${R + 38} 0)`} d="M-16 0L0 -9L16 0L0 9Z" fill={i % 2 ? '#e9c36a' : '#d9f3ee'} opacity={0.85} />)}
          <circle r={R} fill="url(#wt)" />
          <g clipPath="url(#c)">
            {Array.from({length: NR + 2 * N2}, (_, i) => (i - N2 + t * N2) / NR).filter((u) => u > 0).sort((a, b) => b - a).map((u) => { const k = Math.round(u * NR - t * N2), band = ((k % N2) + N2) % N2; const fade = Math.max(0, Math.min(1, (1.12 - u) * 6)), o = 0.94 * fade; return u < 1.2 && <g key={k}><path d={ring(u, t)} fill={['#15161c', '#20324a', '#15161c'][band]} opacity={o} /><path d={ring(Math.max(0.0001, u - 0.5 / NR), t)} fill="#efeee0" opacity={0.97 * fade} /></g>; })}
          </g>
          <circle r={R} fill="url(#edge)" />
          <path d="M-270 -190A330 330 0 0 1 -60 -322M-300 -120A330 330 0 0 1 -288 -152" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} />
          {[0, 1].map((k) => { const u = ((td + 0.35 + k * 0.5) % 1); return <ellipse key={k} rx={20 + u * 90} ry={20 + u * 90} fill="none" stroke="#fff" strokeWidth={5} opacity={0.55 * (1 - u) * Math.min(1, u * 6)} />; })}
        </g>
        {/* pena di atas piring + titis */}
        <g transform={`translate(${CX + 40} ${CY + 50}) rotate(-38)`} opacity={0.4} filter="url(#b)"><rect x={10} y={-16} width={620} height={34} fill="#1f0f05" /></g>
        <circle cx={CX} cy={CY} r={td < 0.55 ? 0 : 12 * Math.sin(Math.PI * (td - 0.55) / 0.45)} fill="#15161c" />
        <g transform={`translate(${CX + 2} ${CY - 6 + 5 * wave(t, N2)}) rotate(-38)`}><Pen l={680} c1="#c98f4c" c2="#7a4a1e" /></g>
        {/* bekas dakwat loyang */}
        <g transform="translate(190 210)"><circle cx={16} cy={22} r={128} fill="#1f0f05" opacity={0.5} filter="url(#b)" /><path d={Array.from({length: 8}, (_, i) => { const a = (i + 0.5) * TAU / 8; return `${i ? 'L' : 'M'}${Math.cos(a) * 134} ${Math.sin(a) * 134}`; }).join('') + 'Z'} fill="url(#brs)" stroke="#5e3a10" strokeWidth={4} /><circle r={98} fill="none" stroke="#5e3a10" strokeWidth={4} strokeDasharray="10 7" /><circle r={76} fill="#4a2c0c" /><circle r={68} fill="#14151b" />
          <g transform={`rotate(${wave(t, 1) * 20})`}><path d="M-44 -30A54 54 0 0 1 20 -50" stroke="#8fa6c9" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} /></g><circle cx={Math.cos(TAU * t) * 26} cy={Math.sin(TAU * t) * 26} r={7} fill="#55698c" opacity={0.5} /></g>
        {/* pena rehat */}
        <g transform="translate(90 1010) rotate(-8)"><rect x={14} y={2} width={350} height={28} fill="#1f0f05" opacity={0.4} filter="url(#b)" /><Pen l={350} c1="#8a4b28" c2="#4a2410" /></g>
      </svg>
    </AbsoluteFill>
  );
};
