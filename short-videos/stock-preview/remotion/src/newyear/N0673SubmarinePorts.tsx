import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];

/** Kapal selam kuning dengan empat tingkap bertanda 2028 belayar di dasar laut, keratan rentas. */
export const N0673SubmarinePorts: React.FC = () => {
  const t = useT();
  const b = wave(t, 2) * 14, rl = wave(t, 2, 0.2) * 1.4;
  return (
    <AbsoluteFill style={{background: '#0f5f73'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fc0c4" /><stop offset="0.5" stopColor="#18788c" /><stop offset="1" stopColor="#0a3348" /></linearGradient><linearGradient id="y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset="0.5" stopColor="#f7b92c" /><stop offset="1" stopColor="#c47f12" /></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><radialGradient id="l" cx="0" cy="0.5" r="1"><stop offset="0" stopColor="#fff6c0" stopOpacity="0.7" /><stop offset="1" stopColor="#fff6c0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[200, 640, 1180, 1620].map((x, i) => <path key={x} d={`M${x} 0h120L${x - 60 + wave(t, 1, i * 0.25) * 40} 820h-260Z`} fill="url(#r)" opacity={0.6 + 0.35 * wave(t, 2, i * 0.3)} />)}
{[0, 1].map((k) => <path key={k} transform={`translate(${k * 1920 - t * 1920} 0)`} d="M0 1080V860L160 760L300 840L460 700L620 830L860 780L1040 860L1240 720L1420 840L1640 760L1800 850L1920 860V1080Z" fill="#0e4a60" />)}
{Array.from({length: 14}, (_, i) => { const x = md(i * 280 - t * 3920, 3920) - 200; return <g key={i} transform={`translate(${x} 1010)`}>{i % 3 === 0 ? <path d={`M0 0Q${-20 + wave(t, 2, i * 0.1) * 20} -90 ${wave(t, 2, i * 0.1) * 40} -200M24 0Q${40 + wave(t, 2, i * 0.13) * 20} -70 ${30 + wave(t, 2, i * 0.13) * 30} -140`} stroke="#2fa37c" strokeWidth={20} fill="none" strokeLinecap="round" /> : i % 3 === 1 ? <path d="M0 10V-60M0 -20Q-50 -30 -50 -90M0 -40Q50 -50 46 -110M0 -60V-120" stroke="#ff7d6b" strokeWidth={20} fill="none" strokeLinecap="round" /> : <path d="M-70 14Q-60 -50 0 -46Q60 -50 74 14Z" fill="#17394d" />}</g>; })}
<path d="M0 1000Q480 970 960 1000T1920 1000V1080H0Z" fill="#d9c08a" />
<g transform={`translate(930 ${480 + b}) rotate(${rl})`}><path d="M760 20L1300 -160V260Z" fill="url(#l)" />
  <g transform="translate(-770 20)"><ellipse rx={14} ry={120} fill="#fff" opacity={0.25} /><path d={`M-10 0Q-30 ${-60 * wave(t, 14)} 0 ${-120 * wave(t, 14)}Q20 ${-50 * wave(t, 14)} 10 0ZM-10 0Q-30 ${60 * wave(t, 14)} 0 ${120 * wave(t, 14)}Q20 ${50 * wave(t, 14)} 10 0Z`} fill="#e0574a" /><rect x={0} y={-22} width={60} height={44} rx={10} fill="#8a5a12" /></g>
  <path d="M-620 -40L-740 -170H-640L-540 -90ZM-620 80L-740 210H-640L-540 130Z" fill="#e0574a" /><path d="M-120 -240L-90 -380H150L190 -240Z" fill="url(#y)" /><rect x={-104} y={-404} width={268} height={30} rx={14} fill="#e0574a" /><path d="M60 -400V-520H130" stroke="#8a5a12" strokeWidth={22} fill="none" strokeLinejoin="round" /><rect x={118} y={-540} width={42} height={42} rx={8} fill="#8a5a12" /><circle cx={160} cy={-519} r={13} fill="#bff0ff" />
  <path d="M-730 20C-700 -180 -460 -260 0 -260C460 -260 740 -180 760 20C740 210 460 290 0 290C-460 290 -700 220 -730 20Z" fill="url(#y)" /><path d="M-640 -120C-500 -210 -300 -230 0 -232C360 -232 560 -190 660 -110" stroke="#fff6cf" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />{Array.from({length: 30}, (_, i) => <circle key={i} cx={-620 + i * 43} cy={210 - Math.abs(i - 14.5) ** 2 * 0.42} r={6} fill="#a8690c" />)}
  <circle cx={700} cy={20} r={40} fill="#8a5a12" /><circle cx={710} cy={20} r={28} fill="#fff6c0" />
  {YR.map((d, n) => <g key={n} transform={`translate(${-480 + n * 300} 10)`}><circle r={146} fill="#8a5a12" /><circle r={138} fill="#d9932a" />{Array.from({length: 10}, (_, i) => <circle key={i} cx={Math.cos(i * 0.628) * 126} cy={Math.sin(i * 0.628) * 126} r={7} fill="#7a4c0c" />)}<circle r={112} fill="#17394d" /><circle r={112} fill="#ffdf9a" opacity={0.18 + 0.1 * wave(t, 3, n * 0.25)} /><g transform="translate(-50 -76) scale(1 0.95)"><path d={DP[d]} stroke="#ffe9a8" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><path d="M-84 -40A94 94 0 0 1 -30 -88" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} /></g>)}</g>
{Array.from({length: 26}, (_, i) => { const u = md(i * 0.0385 * 7 + t * 2); return <circle key={i} cx={150 - u * 60 + (i % 5) * 16} cy={500 + (i % 7) * 12 - u * 520} r={6 + (i % 4) * 5} fill="#fff" fillOpacity={0.14} stroke="#dffbff" strokeWidth={3} opacity={Math.sin(Math.PI * u)} />; })}
{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${2050 - md(i * 420 + t * 4200, 2100) * 1 - (i % 2) * 0} ${800 + (i % 3) * 50 + wave(t, 3, i * 0.2) * 14}) scale(${0.8 + (i % 2) * 0.3})`}><path d={`M-50 0Q0 -40 50 0Q0 40 -50 0ZM44 0L84 ${-26 + wave(t, 12, i * 0.3) * 10}V${26 + wave(t, 12, i * 0.3) * 10}Z`} fill={i % 2 ? '#ff9b6b' : '#ffd24a'} /><circle cx={-28} cy={-5} r={5} fill="#17394d" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
