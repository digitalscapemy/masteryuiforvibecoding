import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const BC = [['#ff5a5f', '#fff'], ['#2f7fe0', '#fff'], ['#ffb52e', '#fff'], ['#19b38a', '#fff']];
/** Empat anjing laut mengimbang bola pantai bertanda 2028 yang berputar di hidung. */
export const N0625SealBalls: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#bfe3f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.2" r="1"><stop offset="0" stopColor="#f2fbff" /><stop offset="1" stopColor="#8cc8ea" /></radialGradient><radialGradient id="s" cx="0.35" cy="0.2" r="0.95"><stop offset="0" stopColor="#8fa3b8" /><stop offset="0.5" stopColor="#50657d" /><stop offset="1" stopColor="#26364a" /></radialGradient><linearGradient id="i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8fd0f0" /></linearGradient><radialGradient id="o" cx="0.32" cy="0.26" r="0.9"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#001a33" stopOpacity="0.42" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
<path d="M0 560L160 430L300 520L470 380L640 560L900 470L1100 560L1330 400L1500 530L1700 420L1920 560V800H0Z" fill="#c9e8f7" /><path d="M470 380L640 560H400ZM1330 400L1500 530H1280Z" fill="#a9d5ee" />
<rect y={720} width={W} height={360} fill="#4aa6d6" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${md(i * 260 + t * 2080 * (i % 2 ? 1 : -1), 2080) - 150} ${760 + i * 20}q36 -12 72 0t72 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} />)}
{YR.map((d, n) => { const p = n * 0.21, sw = wave(t, 2, p) * 6, x = 282 + n * 452, bob = wave(t, 1, p) * 9; return <g key={n} transform={`translate(${x} ${840 + (n % 2) * 40 + bob})`}><ellipse cy={96} rx={220} ry={34} fill="#2b7fb0" opacity={0.5} /><path d="M-200 30Q-210 90 -170 104H170Q214 90 200 30Z" fill="url(#i)" /><ellipse cy={32} rx={201} ry={44} fill="#fff" />
  <path d={`M-90 30Q-190 ${-10 + wave(t, 4, p) * 14} -184 ${-70 + wave(t, 4, p) * 20}Q-130 -40 -120 -6Q-110 -50 -80 -60Q-60 0 -90 30Z`} fill="#3c5068" /><path d={`M-110 40C-120 -90 -60 -170 -30 -250C0 -330 90 -330 90 -250C90 -150 130 -60 110 40Q0 70 -110 40Z`} fill="url(#s)" /><path d="M-10 40C-30 -60 20 -150 50 -220C80 -150 110 -60 84 40Q30 56 -10 40Z" fill="#b9c8d6" opacity={0.55} />{[[-1, -70, 20], [1, 90, 24]].map(([s, a, b]) => <path key={s} d={`M${a} -40Q${a + s * 90} ${0 + wave(t, 4, p + 0.2) * 10} ${a + s * 110} 52Q${a + s * 40} 60 ${a - s * 10} 20Z`} fill="#3c5068" />)}
  <g transform={`translate(30 -260) rotate(${sw * 0.7})`}><path d="M-70 30C-90 -50 -30 -110 24 -124C40 -128 56 -118 54 -100C80 -60 84 10 50 46Q-20 74 -70 30Z" fill="url(#s)" /><ellipse cx={30} cy={-120} rx={20} ry={12} fill="#16202c" /><circle cx={-22} cy={-44} r={11} fill="#0d141c" /><circle cx={-18} cy={-48} r={4} fill="#fff" /><circle cx={48} cy={-44} r={9} fill="#0d141c" /><circle cx={51} cy={-47} r={3.4} fill="#fff" /><path d="M-4 -86l-50 -14M-4 -78l-52 6M50 -82l46 -12M50 -74l46 8" stroke="#dfe9f2" strokeWidth={3.5} /><path d="M0 -30q24 18 44 0" stroke="#16202c" strokeWidth={5} fill="none" />
    <g transform={`translate(${30 - sw * 1.6} -262) rotate(${-sw * 1.2})`}><circle r={130} fill="#fff" /><g transform={`rotate(${wave(t, 1, p) * 34})`}>{[0, 1, 2].map((i) => <path key={i} d={`M0 0L${130 * Math.cos(i * 2.094)} ${130 * Math.sin(i * 2.094)}A130 130 0 0 1 ${130 * Math.cos(i * 2.094 + 1.047)} ${130 * Math.sin(i * 2.094 + 1.047)}Z`} fill={BC[n][0]} />)}</g><circle r={86} fill="#fff" /><g transform="translate(-40 -64) scale(0.8)"><path d={DP[d]} stroke={BC[n][0]} strokeWidth={33} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><circle r={130} fill="url(#o)" /></g></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
