import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Mural pediatrik papercut: singa doktor berstetoskop, gajah dan tucan di antara daun kertas berlapis. Ruang teks tengah atas. */
const Cut: React.FC<{d: string; c: string; s?: number}> = ({d, c, s = 9}) => <g><path d={d} fill="#0a2f28" opacity={0.28} transform={`translate(${s * 0.7} ${s})`} /><path d={d} fill={c} /></g>;
const LEAF = 'M0 0C-60 -70 -64 -190 0 -300C64 -190 60 -70 0 0Z', FERN = (() => { let d = 'M-5 0L0 -290L5 0Z'; for (let i = 0; i < 9; i++) { const y = -30 - i * 28, l = 92 - i * 8; d += `M0 ${y}C${l * 0.4} ${y - 34} ${l * 0.8} ${y - 34} ${l} ${y - 42}C${l * 0.8} ${y - 6} ${l * 0.4} ${y + 6} 0 ${y + 10}Z M0 ${y}C${-l * 0.4} ${y - 34} ${-l * 0.8} ${y - 34} ${-l} ${y - 42}C${-l * 0.8} ${y - 6} ${-l * 0.4} ${y + 6} 0 ${y + 10}Z`; } return d; })();
const MONST = 'M0 0C-30 -40 -150 -60 -150 -170C-130 -150 -110 -150 -96 -156C-120 -190 -120 -230 -90 -260C-84 -232 -66 -220 -50 -220C-60 -260 -40 -300 0 -330C40 -300 60 -260 50 -220C66 -220 84 -232 90 -260C120 -230 120 -190 96 -156C110 -150 130 -150 150 -170C150 -60 30 -40 0 0Z';
const Leaf: React.FC<{x: number; y: number; r: number; s: number; k: number; c: string; v: string; t: number; ph: number; amp?: number}> = ({x, y, r, s, k, c, v, t, ph, amp = 4}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 2, ph) * amp}) scale(${s})`}><Cut d={[LEAF, FERN, MONST][k]} c={c} s={11} /><path d={k === 0 ? 'M0 -6V-270M0 -60L-34 -96M0 -60L34 -96M0 -120L-38 -160M0 -120L38 -160M0 -180L-28 -214M0 -180L28 -214' : k === 2 ? 'M0 -6V-290M0 -70L-90 -130M0 -70L90 -130M0 -140L-70 -200M0 -140L70 -200' : 'M0 0'} stroke={v} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
);
const BACK = (() => { const r = mulberry32(12); return Array.from({length: 26}, (_, i) => { const u = i / 25; return {x: u * W, y: 1120 - (1 - Math.sin(u * Math.PI)) * 220, r: (u - 0.5) * 90 + (r() - 0.5) * 50, s: 0.9 + r() * 0.7, k: Math.floor(r() * 3), c: ['#1f6d57', '#2a8264', '#18594a'][i % 3], ph: r()}; }); })();
export const D405JungleMural: React.FC = () => {
  const t = useT(), blink = 1 - Math.min(1, pulse(t, 0.28, 0.012) + pulse(t, 0.74, 0.012)), eb = 1 - Math.min(1, pulse(t, 0.5, 0.012)), nod = wave(t, 2) * 2.5, trunk = wave(t, 2, 0.2) * 7;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#fff2cf 0,#ffe0a4 42%,#f5c274 100%)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      {[620, 500, 385].map((r, i) => <circle key={r} cx={960} cy={470} r={r + wave(t, 1, i * 0.2) * 8} fill={['#ffd58d', '#ffe3ad', '#fff0cc'][i]} />)}
      {BACK.map((l, i) => <Leaf key={i} {...l} v="#134a3d" t={t} amp={3} />)}
      <Leaf x={0} y={90} r={118} s={1.35} k={2} c="#2f8f6c" v="#1b6450" t={t} ph={0} /><Leaf x={-20} y={330} r={74} s={1.2} k={0} c="#58b184" v="#2f8f6c" t={t} ph={0.3} /><Leaf x={1920} y={60} r={-116} s={1.35} k={2} c="#2f8f6c" v="#1b6450" t={t} ph={0.5} /><Leaf x={1940} y={330} r={-72} s={1.25} k={0} c="#58b184" v="#2f8f6c" t={t} ph={0.8} />
      {/* gajah */}
      <g transform={`translate(1430 760) rotate(${-nod * 0.6})`}>
        <Cut d="M-190 330C-220 120 -170 -20 0 -20C190 -20 260 120 240 330Z" c="#7fa6b8" />
        <g transform={`translate(-130 -90) rotate(${wave(t, 2, 0.1) * 6})`}><Cut d="M10 -80C-120 -120 -190 -10 -140 90C-90 150 0 110 30 50Z" c="#6d95a9" /><path d="M-10 -50C-90 -74 -136 0 -104 64C-70 96 -10 70 10 30Z" fill="#f2a59a" /></g>
        <g transform={`translate(130 -90) rotate(${-wave(t, 2, 0.1) * 6})`}><Cut d="M-10 -80C120 -120 190 -10 140 90C90 150 0 110 -30 50Z" c="#6d95a9" /><path d="M10 -50C90 -74 136 0 104 64C70 96 10 70 -10 30Z" fill="#f2a59a" /></g>
        <Cut d="M-140 -80C-140 -190 140 -190 140 -80C140 20 90 70 0 70C-90 70 -140 20 -140 -80Z" c="#93b8c8" />
        <g transform={`rotate(${trunk} 0 -10)`}><Cut d="M-44 -20C-50 90 -40 150 -84 180C-110 196 -130 170 -118 152C-150 190 -110 240 -60 218C10 190 30 90 44 -20Z" c="#a5c8d6" /><path d="M-38 40Q0 54 36 38M-36 84Q-4 98 26 84M-44 126Q-14 144 10 130" stroke="#7fa6b8" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
        {[-62, 62].map((x) => <g key={x} transform={`translate(${x} -70) scale(1 ${Math.max(0.08, eb)})`}><ellipse rx={14} ry={18} fill="#17323a" /><circle cx={5} cy={-6} r={5} fill="#fff" /></g>)}
        <Cut d="M-70 -154C-70 -232 70 -232 70 -154Z" c="#fff" s={6} /><path d="M-9 -206H9V-194H21V-178H9V-166H-9V-178H-21V-194H-9Z" fill="#1fa077" /><path d="M-76 -154H76" stroke="#dfe9e6" strokeWidth={14} strokeLinecap="round" />
      </g>
      {/* singa */}
      <g transform="translate(540 740)">
        <Cut d="M-180 350C-200 170 -140 60 0 60C140 60 200 170 180 350Z" c="#fff" /><path d="M-70 76L0 210L70 76L20 60H-20Z" fill="#f2a43c" /><path d="M-74 74L0 214L-32 260L-112 104ZM74 74L0 214L32 260L112 104Z" fill="#e4efe9" />
        <g transform={`rotate(${nod} 0 60)`}>
          {Array.from({length: 16}, (_, i) => <g key={i} transform={`translate(0 -70) rotate(${i * 22.5 + wave(t, 2, i / 16) * 4})`}><Cut d="M-46 -110C-50 -200 -20 -238 0 -252C20 -238 50 -200 46 -110Z" c={i % 2 ? '#c4552c' : '#dc6d35'} s={5} /></g>)}
          <circle cx={-112} cy={-172} r={42} fill="#f2a43c" /><circle cx={112} cy={-172} r={42} fill="#f2a43c" /><circle cx={-112} cy={-172} r={22} fill="#ffd9a0" /><circle cx={112} cy={-172} r={22} fill="#ffd9a0" />
          <Cut d="M-150 -80C-150 -200 150 -200 150 -80C150 30 90 74 0 74C-90 74 -150 30 -150 -80Z" c="#f8b850" />
          <path d="M-74 -10C-74 -50 74 -50 74 -10C74 44 40 58 0 58C-40 58 -74 44 -74 -10Z" fill="#fff0cc" /><path d="M-26 -32H26L0 -4Z" fill="#7a3322" /><path d="M0 -6V14M-30 20Q-14 34 0 14Q14 34 30 20" stroke="#7a3322" strokeWidth={7} fill="none" strokeLinecap="round" />
          {[-66, 66].map((x) => <g key={x}><g transform={`translate(${x} -78) scale(1 ${Math.max(0.08, blink)})`}><ellipse rx={16} ry={21} fill="#40201a" /><circle cx={5} cy={-7} r={6} fill="#fff" /></g><circle cx={x * 1.5} cy={-32} r={18} fill="#f28d6a" opacity={0.7} /></g>)}
          {[-52, -30, 30, 52].map((x) => <circle key={x} cx={x} cy={4} r={4} fill="#c98a50" />)}
        </g>
        <path d={`M-92 92C-110 200 -60 260 ${wave(t, 2) * 5} 268C60 260 110 200 92 92`} fill="none" stroke="#0a2f28" strokeWidth={15} opacity={0.25} transform="translate(6 9)" /><path d={`M-92 92C-110 200 -60 260 ${wave(t, 2) * 5} 268C60 260 110 200 92 92`} fill="none" stroke="#1b7f8f" strokeWidth={15} />
        <g transform={`translate(${wave(t, 2) * 5} 286)`}><circle r={38} cx={5} cy={7} fill="#0a2f28" opacity={0.28} /><circle r={38} fill="#d7e6ea" /><circle r={25} fill="#f5fbfb" /><path transform={`scale(${1 + 0.2 * pulse((t * 10) % 1, 0.3, 0.14)})`} d="M0 14C-22 -4 -12 -20 0 -9C12 -20 22 -4 0 14Z" fill="#ef6f61" /></g>
      </g>
      {/* tucan */}
      <g transform={`translate(985 852) rotate(${wave(t, 2, 0.35) * 4} 0 90)`}><Cut d="M-14 40L-50 190L-6 176L10 60Z" c="#153f4a" /><Cut d="M-60 20C-70 -60 0 -90 40 -50C80 0 60 90 0 110C-40 100 -56 60 -60 20Z" c="#1d5563" /><path d="M-10 -40C30 -60 56 -30 48 20C30 40 -6 24 -10 -40Z" fill="#fff6dd" /><g transform={`rotate(${wave(t, 4, 0.1) * 3} 40 -30)`}><Cut d="M36 -62C110 -96 170 -50 160 6C130 -22 90 -20 44 -10Z" c="#ff9d3d" s={6} /><path d="M160 6C166 -20 152 -52 128 -66C134 -40 138 -20 134 -10Z" fill="#c4392c" /></g><circle cx={22} cy={-34} r={13} fill="#4db8c9" /><circle cx={23} cy={-34} r={7} fill="#0d2a32" /></g>
      <path d="M800 990C900 958 1060 960 1180 992L1180 1012C1060 984 900 984 800 1010Z" fill="#7a4a2c" />
      {[[60, 1130, -14, 1.2, 0, '#3fa678'], [210, 1150, 16, 1.0, 1, '#83c99a'], [330, 1160, -22, 0.9, 2, '#57b588'], [800, 1170, -12, 0.75, 1, '#83c99a'], [1010, 1190, 8, 0.8, 2, '#3fa678'], [1200, 1170, 18, 0.75, 0, '#83c99a'], [1660, 1160, 14, 1.0, 2, '#57b588'], [1790, 1150, -14, 1.05, 1, '#83c99a'], [1900, 1130, 10, 1.25, 0, '#3fa678']].map((q, i) => <Leaf key={i} x={q[0] as number} y={q[1] as number} r={q[2] as number} s={q[3] as number} k={q[4] as number} c={q[5] as string} v="#2b7d5b" t={t} ph={i * 0.17} amp={5} />)}
      {[[150, 880, '#ef6f61'], [1760, 860, '#ef6f61'], [700, 1010, '#fff'], [1240, 1020, '#ef6f61']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.3) * 14})`}>{[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><Cut d="M0 0C-30 -20 -30 -58 0 -64C30 -58 30 -20 0 0Z" c={c as string} s={4} /></g>)}<circle r={13} fill="#ffd166" /></g>)}
    </svg></AbsoluteFill>
  );
};
