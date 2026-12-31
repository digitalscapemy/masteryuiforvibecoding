import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Celah sinaps gaya clay: vesikel turun dan bercantum pada membran, bebola neurotransmiter menyeberang lalu masuk ke reseptor. */
const R = mulberry32(153), CX = 1230;
const FR = Array.from({length: 9}, (_, i) => ({x: -220 + (i % 5) * 108 + R() * 26, y: 130 + Math.floor(i / 5) * 104 + R() * 34, p: R(), s: 0.86 + R() * 0.3}));
const DK = [[-196, 0], [-66, 0.36], [66, 0.7], [196, 0.18]]; // vesikel berlabuh
const RC = [-250, -150, -50, 50, 150, 250];
const e3 = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const Ball: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="url(#nt)" /><circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.25} fill="#fff" opacity={0.75} /></g>;
const inside = [[-15, -12], [14, -14], [0, 10], [-20, 12], [20, 12]];
export const D153SynapseCleft: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e7dcf6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3ecfc" /><stop offset="0.6" stopColor="#dccdf2" /><stop offset="1" stopColor="#bba5e0" /></linearGradient>
          <linearGradient id="pr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b795ec" /><stop offset="0.35" stopColor="#a47fe2" /><stop offset="1" stopColor="#6f4cb4" /></linearGradient>
          <linearGradient id="po" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b6ad0" /><stop offset="1" stopColor="#4c2f8c" /></linearGradient>
          <radialGradient id="in" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#d5bff7" /><stop offset="1" stopColor="#a585e0" /></radialGradient>
          <radialGradient id="vs" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff8fd" stopOpacity="0.95" /><stop offset="0.7" stopColor="#f3bcd8" stopOpacity="0.85" /><stop offset="1" stopColor="#d77fae" /></radialGradient>
          <radialGradient id="nt" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff2b0" /><stop offset="0.55" stopColor="#ffc93f" /><stop offset="1" stopColor="#d88a17" /></radialGradient>
          <radialGradient id="cl"><stop offset="0" stopColor="#fff6d2" stopOpacity="0.85" /><stop offset="1" stopColor="#fff6d2" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={140 + i * 170} cy={200 + ((i * 271) % 700) + wave(t, 1, i / 5) * 24} r={26 + (i % 3) * 22} fill="#fff" opacity={0.28} />)}
        <g transform={`translate(${CX} 0)`}>
          {/* pasca sinaps */}
          <path d="M-1300 1100V930C-900 890 -560 812 -350 806H350C470 812 600 850 900 890V1100Z" fill="#3c2473" opacity={0.25} transform="translate(12 18)" /><path d="M-1300 1100V930C-900 890 -560 812 -350 806H350C470 812 600 850 900 890V1100Z" fill="url(#po)" /><path d="M-700 890C-560 856 -440 832 -346 828H346" stroke="#c2a8f2" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.65} />
          {/* pra sinaps */}
          <path d="M-96 -20C-96 90 -130 130 -240 170C-400 230 -430 420 -380 540C-350 616 -270 636 -180 636H180C270 636 350 616 380 540C430 420 400 230 240 170C130 130 96 90 96 -20Z" fill="#4a2d86" opacity={0.25} transform="translate(16 22)" /><path d="M-96 -20C-96 90 -130 130 -240 170C-400 230 -430 420 -380 540C-350 616 -270 636 -180 636H180C270 636 350 616 380 540C430 420 400 230 240 170C130 130 96 90 96 -20Z" fill="url(#pr)" />
          <path d="M-66 -20C-66 100 -110 156 -226 200C-364 254 -392 420 -348 526C-326 584 -258 602 -178 602H178C258 602 326 584 348 526C392 420 364 254 226 200C110 156 66 100 66 -20Z" fill="url(#in)" />
          <path d="M-300 270C-360 340 -372 430 -346 500" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.6} />
          {/* mitokondria */}
          <g transform={`translate(196 296) rotate(${-26 + 4 * wave(t, 1)})`}><ellipse rx={88} ry={42} fill="#e98a6a" stroke="#b85c44" strokeWidth={7} /><path d="M-64 0q12 -34 24 0t24 0t24 0t24 0t24 0" stroke="#fbd0b4" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
          <ellipse cy={718} rx={420} ry={78} fill="url(#cl)" />
          {FR.map((v, i) => <g key={i} transform={`translate(${v.x + 10 * wave(t, 1, v.p) - 10} ${v.y + 170 + 9 * wave(t, 1, v.p + 0.25)}) scale(${v.s})`}><circle r={42} fill="url(#vs)" />{inside.map(([a, b], k) => <Ball key={k} x={a} y={b} r={9} />)}</g>)}
          {/* reseptor */}
          {RC.map((x, i) => { const near = Math.max(...DK.map(([dx, p]) => { const u = (t * 3 + p) % 1; return Math.abs(dx - x) < 120 ? Math.exp(-(((u - 0.86) / 0.07) ** 2)) : 0; })), o = 8 + 9 * near; return <g key={i} transform={`translate(${x} 806)`}>{[-1, 1].map((s) => <path key={s} transform={`translate(${s * o} 0)`} d={`M0 -44C${s * 30} -54 ${s * 34} -20 ${s * 24} 0C${s * 32} 30 ${s * 28} 62 0 60Z`} fill={near > 0.2 ? '#6fe0c6' : '#49b8a6'} stroke="#23766d" strokeWidth={5} strokeLinejoin="round" />)}{near > 0.05 && [0, 1, 2].map((k) => <circle key={k} cx={(k - 1) * 9} cy={70 + near * 60 + k * 26} r={7 * near} fill="#ffe27a" />)}</g>; })}
          {/* vesikel berlabuh → bercantum → lepas */}
          {DK.map(([x, p], i) => { const u = (t * 3 + p) % 1, dn = e3(u / 0.3), fu = e3((u - 0.34) / 0.16), y = 470 + 128 * dn, gone = e3((u - 0.46) / 0.14), s = e3(u / 0.12); return <g key={i}>
            {u < 0.62 && <g transform={`translate(${x} ${y + 22 * fu})`}><path d={`M${-42 * s} 0A${42 * s} ${42 * s} 0 1 1 ${42 * s} 0Q${42 * s + 10 * fu} ${34 * s} ${20 + 34 * fu} ${40 * s}H${-20 - 34 * fu}Q${-42 * s - 10 * fu} ${34 * s} ${-42 * s} 0Z`} fill="url(#vs)" opacity={1 - gone} transform={`scale(1 ${1 - 0.6 * gone})`} /></g>}
            {fu > 0.02 && <ellipse cx={x} cy={634} rx={34 * fu * (1 - e3((u - 0.62) / 0.15))} ry={12} fill="#fff3d6" />}
            {inside.map(([a, b], k) => { const f = Math.min(1, Math.max(0, (u - 0.42 - k * 0.018) / 0.42)), tx = RC.reduce((m, r) => (Math.abs(r - x - a * 3) < Math.abs(m - x - a * 3) ? r : m), 999), yy = f > 0 ? y + 22 + b + (788 - y - 22 - b) * f : y + 22 * fu + b, xx = x + a + (tx - x - a) * e3(f) + 26 * Math.sin(f * Math.PI) * (k % 2 ? 1 : -1); return <g key={k} opacity={f > 0.94 ? (1 - f) / 0.06 : 1}><Ball x={xx} y={yy} r={(9 + 4 * e3(f * 3)) * s} /></g>; })}</g>; })}
        </g>
        {Array.from({length: 7}, (_, i) => { const u = (i / 7 + t) % 1; return <circle key={i} cx={240 + i * 80} cy={960 - u * 40} r={8 * Math.sin(Math.PI * u)} fill="#a47fe2" opacity={0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
