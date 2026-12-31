import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan minyak: topi keselamatan kuning ditinggalkan atas bangku; cahaya tingkap merayap, labah-labah turun dari benangnya. */
const r = mulberry32(319);
const pick = (a: string[]) => a[Math.floor(r() * a.length)];
const WALL = Array.from({length: 420}, () => { const x = r() * W, y = r() * 760, d = Math.hypot(x - 760, y - 380) / 900; return {x, y, l: 50 + r() * 110, w: 14 + r() * 24, a: -30 + r() * 70, c: d < 0.35 ? pick(['#8b9a7a', '#9aa883', '#7c8d73', '#a8b08a']) : d < 0.7 ? pick(['#66785f', '#5a6c5b', '#718267', '#4f6157']) : pick(['#3d4d48', '#34433f', '#465750'])}; });
const WOOD = Array.from({length: 150}, () => ({x: r() * W, y: 770 + r() * 300, l: 120 + r() * 260, w: 8 + r() * 16, c: pick(['#7a4e30', '#93613b', '#5f3a24', '#a9754a', '#4c2e1e'])}));
const HAT = Array.from({length: 230}, () => { const a = Math.PI * (1.02 + r() * 0.96), q = Math.sqrt(r()), x = Math.cos(a) * 310 * q, y = Math.sin(a) * 285 * q, li = (-x * 0.7 - y * 0.9) / 300 + r() * 0.35; return {x, y, l: 26 + r() * 60, w: 10 + r() * 16, a: Math.atan2(x * 0.8, -y + 60) * 57 + (r() * 20 - 10), c: li > 1.02 ? pick(['#fff0a8', '#ffe27a']) : li > 0.62 ? pick(['#fbc93c', '#f5bb2c', '#ffd65a']) : li > 0.25 ? pick(['#dd9a1e', '#cf8b1b', '#e8a92a']) : pick(['#9a5f16', '#854f17', '#b0711a'])}; });
const DUST = Array.from({length: 44}, () => ({x: 300 + r() * 1100, y: 120 + r() * 620, p: r(), s: 2 + r() * 4}));
export const W319HardHat: React.FC = () => {
  const t = useT(), sh = 60 * wave(t, 1), sy = 360 + 170 * wave(t, 1, -0.25), sw = 14 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#46574f'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b319" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stopColor="#ffefb0" stopOpacity=".6" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></linearGradient><radialGradient id="v319" cx=".4" cy=".5" r=".75"><stop offset=".45" stopColor="#0d1614" stopOpacity="0" /><stop offset="1" stopColor="#0d1614" stopOpacity=".7" /></radialGradient><radialGradient id="h319" cx=".32" cy=".24" r=".85"><stop offset="0" stopColor="#ffe88e" /><stop offset=".4" stopColor="#f4b92b" /><stop offset="1" stopColor="#7c4814" /></radialGradient></defs>
      <rect width={W} height={H} fill="#56685c" /><g strokeLinecap="round">{WALL.map((s, i) => <path key={i} d={`M${-s.l / 2} 0Q0 ${s.w * 0.3} ${s.l / 2} 0`} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} stroke={s.c} strokeWidth={s.w} fill="none" opacity={0.75} />)}</g>
      {/* cahaya tingkap pada dinding */}
      <g transform={`translate(${sh} 0)`} fill="#fff0b4" opacity={0.34 + 0.08 * wave(t, 1, 0.25)}><path d="M420 90L640 130L620 380L400 330Z" /><path d="M670 136L900 178L878 440L650 386Z" /><path d="M396 360L616 412L596 640L376 580Z" /><path d="M646 420L874 474L852 720L626 652Z" /></g>
      <rect y={770} width={W} height={310} fill="#6d4429" /><g strokeLinecap="round">{WOOD.map((s, i) => <path key={i} d={`M${s.x - s.l / 2} ${s.y}q${s.l / 2} ${(i % 3) * 4 - 4} ${s.l} 0`} stroke={s.c} strokeWidth={s.w} fill="none" opacity={0.7} />)}<path d="M-10 774C500 766 1300 780 1930 770" stroke="#c99560" strokeWidth={12} fill="none" /><path d="M-10 900C600 892 1300 906 1930 896" stroke="#2f1b12" strokeWidth={14} fill="none" opacity={0.8} /></g>
      {/* topi */}
      <ellipse cx={740 - sh * 0.3} cy={852} rx={430} ry={42} fill="#22130d" opacity={0.62} />
      <g transform="translate(690 800)"><path d="M-314 0C-320 -190 -190 -300 0 -300S320 -190 314 0Z" fill="url(#h319)" /><g strokeLinecap="round">{HAT.map((s, i) => <path key={i} d={`M${-s.l / 2} 0Q0 ${-s.w * 0.5} ${s.l / 2} 0`} transform={`translate(${s.x} ${s.y * 0.98 - 4}) rotate(${s.a})`} stroke={s.c} strokeWidth={s.w} fill="none" opacity={0.62} />)}
        <path d="M-52 -4C-66 -170 -50 -290 -30 -308C-10 -322 26 -322 44 -306C66 -280 72 -170 58 -4Z" fill="#f7c137" /><path d="M-40 -20C-52 -170 -40 -270 -22 -298" stroke="#fff2ae" strokeWidth={14} fill="none" /><path d="M46 -14C60 -160 56 -256 42 -296" stroke="#a3661a" strokeWidth={15} fill="none" />{[-150, 160].map((x) => <path key={x} d={`M${x - 18} -10C${x - 24} -120 ${x * 0.8 - 10} -210 ${x * 0.6} -252`} stroke={x < 0 ? '#ffe486' : '#94591a'} strokeWidth={12} fill="none" opacity={0.7} />)}</g>
        <path d="M-396 26C-400 -10 -330 -20 -300 -22H300C350 -20 440 -4 446 28C446 52 380 50 340 44C160 22 -160 22 -340 44C-376 48 -394 44 -396 26Z" fill="#e3a025" /><path d="M-386 14C-330 -8 -160 -10 0 -10S360 -8 428 18" stroke="#fff0a4" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M-330 40C-160 22 160 22 350 42" stroke="#744312" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
      {/* sepana atas bangku */}
      <g transform="translate(1290 868) rotate(6)" strokeLinejoin="round"><path d="M-190 30H200" stroke="#22130d" strokeWidth={30} strokeLinecap="round" opacity={0.5} /><path d="M-216 -30C-190 -46 -150 -34 -136 -14H150C168 -40 214 -46 244 -26L206 -10V16L244 32C214 50 168 42 150 20H-136C-150 40 -190 48 -216 34L-180 14V-10Z" fill="#7d8a88" /><path d="M-206 -28C-184 -36 -154 -28 -140 -10H152C170 -32 208 -38 232 -26" stroke="#e8ead2" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-130 16H150M-200 34C-170 38 -150 30 -138 18" stroke="#3b4543" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-90 3H100" stroke="#5f6c6a" strokeWidth={10} strokeLinecap="round" /></g>
      <path d="M-50 40L330 -40L1500 900L520 1080Z" fill="url(#b319)" opacity={0.42 + 0.14 * wave(t, 1, 0.2)} transform={`translate(${sh} 0)`} />
      {DUST.map((d, i) => { const q = (t + d.p) % 1; return <circle key={i} cx={d.x + 40 * Math.sin(TAU * q)} cy={d.y - q * 70} r={d.s} fill="#fff1bd" opacity={Math.sin(Math.PI * q) * 0.75} />; })}
      {/* labah-labah */}
      <g transform={`rotate(${sw * 0.12} 1120 -40)`}><path d={`M1120 -40V${sy}`} stroke="#f2ecd2" strokeWidth={2.4} opacity={0.75} /><g transform={`translate(1120 ${sy})`} stroke="#17120f" fill="none" strokeWidth={4.5} strokeLinecap="round">{[-1, 1].map((s) => [0, 1, 2, 3].map((k) => <path key={`${s}${k}`} d={`M0 ${4 + k * 4}Q${s * 26} ${-20 + k * 14 + 4 * wave(t, 6, k * 0.25)} ${s * 36} ${2 + k * 15 + 6 * wave(t, 6, k * 0.25)}`} />))}<ellipse cy={22} rx={14} ry={18} fill="#17120f" /><circle cy={2} r={9} fill="#17120f" /><path d="M-5 16C-6 22 -4 28 -2 30" stroke="#d98f3a" strokeWidth={4} /></g></g>
      <rect width={W} height={H} fill="url(#v319)" />
    </svg></AbsoluteFill>
  );
};
