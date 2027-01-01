import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(614);
const ST = Array.from({length: 150}, () => [r() * W, r() * 760, 1.4 + r() * 3.4, r()]);
/** Rakun di atas bumbung mengikut komet dengan teleskop tembaga. */
export const N0614RaccoonTelescope: React.FC = () => {
  const t = useT();
  const u = md(t + 0.4), cx = 300 + 1700 * ss(0.05, 0.95, u), cy = 430 - Math.sin(u * Math.PI) * 230, v = Math.sin(u * Math.PI), ang = -32 + 8 * Math.cos(TAU * u);
  return (
    <AbsoluteFill style={{background: '#1c2350'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#151a42" /><stop offset="0.6" stopColor="#3b3f86" /><stop offset="1" stopColor="#c67a86" /></linearGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd59a" /><stop offset="0.4" stopColor="#d98a45" /><stop offset="1" stopColor="#7a3f1f" /></linearGradient><linearGradient id="ct" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff6d0" /><stop offset="1" stopColor="#8fb8ff" stopOpacity="0" /></linearGradient><radialGradient id="cg"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ffe9b0" stopOpacity="0.7" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
<path d="M0 420Q500 200 1000 300T1920 90V260Q1300 420 900 440T0 600Z" fill="#6a68b8" opacity={0.25} />
{ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s * (0.75 + 0.35 * wave(t, 3, p))} fill={i % 7 ? '#fdf6e0' : '#ffcf8a'} />)}
<g transform={`translate(${cx} ${cy}) rotate(${-24 + 48 * u})`} opacity={cl(v * 3)}><path d="M0 -15Q-240 -34 -520 -6Q-240 24 0 15Z" fill="url(#ct)" /><path d="M0 -6Q-160 20 -380 60Q-180 12 0 8Z" fill="url(#ct)" opacity={0.6} /><circle r={60} fill="url(#cg)" /><circle r={15} fill="#fff" /></g>
<path d="M0 900V800h70v-60h40v60h90v-110l60 -60l60 60v150h120v-70h90v110h170v-130h50v130h120V900Z" fill="#2a2a5e" />{Array.from({length: 11}, (_, i) => <rect key={i} x={30 + i * 66} y={836 + (i % 2) * 22} width={16} height={20} fill="#ffcf8a" opacity={0.55 + 0.35 * wave(t, 1, i * 0.27)} />)}
<path d="M420 926H1120V1080H420Z" fill="#4d2433" /><rect x={400} y={906} width={740} height={30} rx={6} fill="#a9596a" />{Array.from({length: 24}, (_, i) => <rect key={i} x={430 + (i % 8) * 88 + (i > 7 && i < 16 ? 44 : 0)} y={950 + Math.floor(i / 8) * 44} width={80} height={36} fill="#5e2c3c" />)}<path d="M560 1080L1240 760L1960 1060V1080Z" fill="#6b3040" />{Array.from({length: 9}, (_, j) => <path key={j} d={`M${560 + j * 20} ${1086 + j * 2}L1240 ${790 + j * 34}L1960 ${1082 + j * 26}`} stroke="#8d4552" strokeWidth={12} fill="none" />)}<path d="M540 1092L1240 760L1980 1070" stroke="#a9596a" strokeWidth={26} fill="none" strokeLinejoin="round" />
<rect x={1560} y={720} width={130} height={220} fill="#8d4a48" /><rect x={1545} y={700} width={160} height={34} fill="#6b3040" />{[0, 1, 2].map((i) => { const q = md(t * 2 + i / 3); return <circle key={i} cx={1625 + wave(q, 1, i * 0.3) * 24 + q * 60} cy={690 - q * 260} r={24 + q * 50} fill="#cfc6e8" opacity={0.34 * Math.sin(Math.PI * q)} />; })}
<path d="M905 560L850 920M905 560L960 880M905 560L1010 850" stroke="#4a2a22" strokeWidth={13} strokeLinecap="round" />
<g transform={`translate(905 560) rotate(${ang})`}><rect x={-190} y={-26} width={110} height={52} rx={8} fill="url(#br)" /><rect x={-225} y={-18} width={40} height={36} rx={6} fill="#4a2a22" /><rect x={-90} y={-38} width={220} height={76} rx={8} fill="url(#br)" /><rect x={120} y={-50} width={190} height={100} rx={8} fill="url(#br)" /><rect x={296} y={-60} width={30} height={120} rx={8} fill="#ffd59a" /><rect x={112} y={-54} width={18} height={108} rx={4} fill="#7a3f1f" /><ellipse cx={326} cy={0} rx={10} ry={52} fill="#bfe0ff" /></g>
<g transform={`translate(${690 - ang * 0.6 - 18} ${640 + Math.cos(TAU * u) * 6})`}>{Array.from({length: 7}, (_, i) => <circle key={i} cx={-110 - i * 34 + wave(t, 2, i * 0.06) * i * 3} cy={210 - i * i * 4.5 + wave(t, 2, i * 0.06) * i * 5} r={44 - i * 2} fill={i % 2 ? '#3a3448' : '#9a90a8'} />)}
  <path d="M-110 260C-150 120 -90 10 20 10C130 10 150 140 130 250Z" fill="#8c829c" /><path d="M-40 254C-60 160 -20 90 30 90C80 90 100 170 90 250Z" fill="#cfc4d4" /><path d="M-90 236h80v44h-96zM50 236h84v40h-92z" fill="#3a3448" /><path d="M70 90Q150 60 150 -36" stroke="#8c829c" strokeWidth={38} fill="none" strokeLinecap="round" /><circle cx={150} cy={-40} r={24} fill="#3a3448" />
  <path d="M-80 -60L-92 -140L-20 -112H50L112 -146L104 -56C130 40 -110 40 -80 -60Z" fill="#9a90a8" /><path d="M-76 -128l34 20l-26 24zM96 -132l-32 20l28 24z" fill="#f0c0b8" /><path d="M-84 -46Q-30 -84 12 -40Q50 -84 104 -52Q96 -6 50 -14Q14 -20 12 -8Q-4 -22 -40 -10Q-80 -6 -84 -46Z" fill="#3a3448" /><path d="M-40 2Q12 -40 64 0Q40 40 12 40T-40 2Z" fill="#f3ecf0" /><ellipse cx={14} cy={4} rx={16} ry={11} fill="#211c2c" /><circle cx={-34} cy={-44} r={11} fill="#fff" /><circle cx={-30} cy={-46} r={6} fill="#15121f" /><path d={`M44 -42q16 ${-10} 32 2`} stroke="#fff" strokeWidth={6} fill="none" /></g>
      </svg>
    </AbsoluteFill>
  );
};
