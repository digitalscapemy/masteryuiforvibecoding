import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const WV = (y: number, a: number, k: number, ph: number) => `M-10 1100V${y}${Array.from({length: 33}, (_, i) => `L${i * 60} ${(y + Math.sin(i * k + ph) * a).toFixed(1)}`).join('')}V1100Z`;
/** Ikan paus biru kertas memancut air yang mengangkat empat angka 2028. */
export const N0632WhaleSpout: React.FC = () => {
  const t = useT();
  const b = wave(t, 1) * 16, jet = 0.5 - 0.5 * Math.cos(TAU * (t * 2 + 0.5));
  const Sh = ({d, c, dx = 8, dy = 12}: any) => <><path d={d} fill="#0b2f4a" opacity={0.26} transform={`translate(${dx} ${dy})`} /><path d={d} fill={c} /></>;
  return (
    <AbsoluteFill style={{background: '#bfe6ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7c6" /><stop offset="1" stopColor="#bfe6ef" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><Sh d="M1660 90a110 110 0 1 0 1 0Z" c="#ffb85c" /><Sh d="M1660 130a70 70 0 1 0 1 0Z" c="#ffd08a" dx={3} dy={5} />
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 760 - t * 2280, 2280) - 280} ${90 + i * 74})`}><Sh d="M0 60q-10 -46 46 -44q20 -50 76 -34q46 -30 74 14q50 0 44 64z" c="#fffaf2" /></g>)}
<Sh d={WV(700, 24, 0.42, TAU * t)} c="#8fd0e0" dy={-10} /><Sh d={WV(760, 26, 0.5, -TAU * t * 2)} c="#5fb4d2" dy={-10} />
<g transform={`translate(0 ${b})`}>
  {YR.map((d, n) => { const a = (n - 1.5), h = 330 + jet * 70, x = 960 + a * 330, y = 560 - h * (1 - Math.abs(a) * 0.12); return <path key={n} d={`M${945 + a * 12} 690C${940 + a * 20} ${y + 40} ${x - a * 120} ${y - 30} ${x - 14} ${y + 190}L${x + 14} ${y + 190}C${x - a * 90} ${y + 20} ${975 + a * 24} ${y + 100} ${975 + a * 12} 690Z`} fill={n % 2 ? '#e9fbff' : '#a9e0f0'} stroke="#fff" strokeWidth={5} />; })}
  {Array.from({length: 26}, (_, i) => { const u = md(i * 0.137 + t * 3), a = ((i * 7) % 13) / 6 - 1; return <ellipse key={i} cx={960 + a * 560 * u} cy={660 - Math.sin(u * Math.PI * 0.9) * (380 + jet * 60) + u * u * 90} rx={9} ry={14} fill="#fff" opacity={Math.min(1, (1 - u) * 5)} />; })}
  {YR.map((d, n) => { const a = n - 1.5, h = 330 + jet * 70, x = 960 + a * 330, y = 560 - h * (1 - Math.abs(a) * 0.12) + wave(t, 2, n * 0.21) * 12; return <g key={n} transform={`translate(${x} ${y + 60}) rotate(${wave(t, 2, n * 0.3) * 5}) translate(-94 -150) scale(1.88)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={DP[d]} stroke="#0b2f4a" strokeWidth={40} opacity={0.25} transform="translate(5 7)" /><path d={DP[d]} stroke="#fffaf2" strokeWidth={42} /><path d={DP[d]} stroke={['#f2665a', '#f59b3d', '#3a8ed0', '#7a62c8'][n]} strokeWidth={29} /></g>; })}
  <g transform={`rotate(${wave(t, 1, 0.2) * 2} 960 780)`}><g transform={`translate(1480 700) rotate(${wave(t, 2) * 12})`}><Sh d="M-60 60C0 20 40 -10 60 -60C20 -100 -10 -150 20 -190C70 -180 90 -130 96 -90C130 -130 190 -140 220 -110C210 -60 150 -40 104 -40C90 20 30 90 -40 120Z" c="#2c5f9e" /></g><Sh d="M420 840C420 720 560 650 800 650C1100 650 1300 720 1500 760L1480 830C1380 960 1100 1010 860 1000C600 990 420 960 420 840Z" c="#3a76ba" /><Sh d="M424 860C520 900 700 900 900 880C1000 940 900 1000 800 998C600 990 440 960 424 860Z" c="#eaf6fb" dx={3} dy={4} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${470 + i * 20} ${900 + i * 18}Q${660 + i * 10} ${924 + i * 15} ${880 - i * 6} ${908 + i * 16}`} stroke="#9cc6de" strokeWidth={6} fill="none" />)}<circle cx={600} cy={812} r={19} fill="#12263c" /><circle cx={606} cy={805} r={7} fill="#fff" /><path d="M440 858Q540 890 640 868" stroke="#12263c" strokeWidth={7} fill="none" strokeLinecap="round" /><ellipse cx={690} cy={850} rx={34} ry={18} fill="#f59bb0" opacity={0.7} /><path d="M920 660q40 -18 80 0l-10 14h-60z" fill="#234b80" /><g transform={`rotate(${wave(t, 2, 0.3) * 10} 940 900)`}><Sh d="M900 880C960 900 1060 960 1080 1040C1000 1040 900 980 880 910Z" c="#2c5f9e" /></g></g>
</g>
<Sh d={WV(930, 24, 0.55, TAU * t * 2)} c="#3b97c2" dy={-10} /><Sh d={WV(1000, 20, 0.62, -TAU * t * 2 + 1)} c="#23719f" dy={-10} />
      </svg>
    </AbsoluteFill>
  );
};
