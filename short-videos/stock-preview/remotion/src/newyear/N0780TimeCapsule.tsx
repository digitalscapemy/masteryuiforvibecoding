import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const r = mulberry32(780); const PB = Array.from({length: 70}, () => [r() * W, 330 + r() * 740, 8 + r() * 22, r()]);
/** Kapsul masa keluli terbuka di bawah tanah mendedahkan 2028, keratan rentas. */
export const N0780TimeCapsule: React.FC = () => {
  const t = useT();
  const T = md(t + 0.35), op = ss(0.06, 0.28, T) * (1 - ss(0.8, 0.97, T)), lf = op * 250, gl = op * (0.85 + 0.15 * wave(t, 4));
  return (
    <AbsoluteFill style={{background: '#cfe9ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fdcea" /><stop offset="1" stopColor="#fdf3d8" /></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f7fa" /><stop offset="0.4" stopColor="#b4bec8" /><stop offset="0.6" stopColor="#8a96a2" /><stop offset="1" stopColor="#5a6672" /></linearGradient><radialGradient id="l"><stop offset="0" stopColor="#ffe28a" stopOpacity="0.95" /><stop offset="1" stopColor="#ffc24a" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={300} fill="url(#g)" />{[0, 1, 2].map((i) => <path key={i} d="M0 40q20 -46 70 -34q34 -40 84 -6q56 -8 60 40Z" fill="#fff" opacity={0.9} transform={`translate(${md(i * 720 + t * 2160, 2160) - 220} ${40 + i * 40})`} />)}
<path d="M0 232Q480 190 960 226T1920 214V1080H0Z" fill="#6b4226" /><path d="M0 232Q480 190 960 226T1920 214V262Q1440 250 960 274T0 280Z" fill="#5da04a" /><path d="M0 470Q500 430 960 480T1920 450V1080H0Z" fill="#8a5a34" /><path d="M0 800Q420 760 960 810T1920 780V1080H0Z" fill="#a87848" /><path d="M0 980Q420 950 960 990T1920 960V1080H0Z" fill="#5c5048" />
{Array.from({length: 96}, (_, i) => <path key={i} d={`M${i * 20 + 5} ${236 - 18 * Math.sin(i * 0.033)}q${3 + wave(t, 2, i * 0.07) * 9} -18 ${wave(t, 2, i * 0.07) * 15} -38`} stroke={i % 2 ? '#4a8a3a' : '#78ba5c'} strokeWidth={6} strokeLinecap="round" fill="none" />)}{PB.map(([x, y, R, p], i) => Math.abs(x - 960) < 820 && y > 380 && y < 960 ? null : <ellipse key={i} cx={x} cy={y} rx={R} ry={R * 0.7} fill={['#c9a67c', '#4a3020', '#9a8a7c'][i % 3]} transform={`rotate(${p * 90} ${x} ${y})`} />)}
<path d="M130 660Q150 330 960 310T1790 660T960 966T130 660Z" fill="#3a2416" /><ellipse cx={960} cy={690} rx={900} ry={360} fill="url(#l)" opacity={gl * 0.8} />
<g><path d="M330 500H1590Q1740 500 1740 660T1590 830H330Q180 830 180 660T330 500Z" fill="#2a3038" /><path d="M330 524H1590Q1712 524 1712 660T1590 806H330Q208 806 208 660T330 524Z" fill="#7a2f3a" /><path d="M330 524H1590Q1712 524 1712 660H208Q208 524 330 524Z" fill="#521c28" /><ellipse cx={960} cy={690} rx={740} ry={170} fill="url(#l)" opacity={gl} />
{YR.map((d, n) => <g key={n} transform={`translate(${442 + n * 288} ${552 - op * 118 + wave(t, 2, n * 0.25) * 6 * op}) scale(1.72 1.5)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={DP[d]} stroke="#8a5a10" strokeWidth={30} transform="translate(3 5)" /><path d={DP[d]} stroke="#ffc83c" strokeWidth={26} /><path d={DP[d]} stroke="#fff3c0" strokeWidth={7} transform="translate(-3 -4)" /></g>)}
<path d="M180 690H1740Q1726 830 1590 830H330Q194 830 180 690Z" fill="url(#s)" stroke="#39434e" strokeWidth={7} />{Array.from({length: 13}, (_, i) => <circle key={i} cx={300 + i * 110} cy={726} r={11} fill="#4a5662" />)}<path d="M320 780H1600" stroke="#fff" strokeWidth={7} opacity={0.4} /></g>
<g transform={`translate(0 ${-lf * 1.2}) rotate(${-op * 2.5} 200 600)`}><path d="M180 684Q186 490 330 490H1590Q1734 490 1740 684Z" fill="url(#s)" stroke="#39434e" strokeWidth={7} opacity={1 - op * 0} transform={`translate(0 ${684 * op * 0.84}) scale(1 ${1 - op * 0.84})`} /></g>
{Array.from({length: 26}, (_, i) => { const u = md(t * 2 + i * 0.137); return <circle key={i} cx={300 + ((i * 251) % 1320) + wave(u, 1, i * 0.3) * 22} cy={690 - u * 330} r={3 + (i % 4) * 2} fill="#ffe9a0" opacity={Math.sin(Math.PI * u) * op} />; })}<path d={`M1640 ${1010 + 0}q20 ${-20 + 8 * wave(t, 3)} 44 0t44 0t44 0`} stroke="#e89a8a" strokeWidth={17} strokeLinecap="round" fill="none" transform={`translate(${wave(t, 1) * 30} 0)`} />
      </svg>
    </AbsoluteFill>
  );
};
