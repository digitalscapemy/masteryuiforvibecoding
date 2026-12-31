import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Inkubator penetasan isometrik: tiga dulang telur menyenget kiri kanan, kipas berputar, haba beralun, lampu penunjuk. */
type V = [number, number, number];
const C = Math.cos(Math.PI / 6), S = 0.5, OX = 1250, OY = 640, U = 1.12;
const iso = ([x, y, z]: V): [number, number] => [OX + (x - y) * C * U, OY + (x + y) * S * U - z * U];
const P = (...v: V[]) => 'M' + v.map((q) => iso(q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const r = mulberry32(81);
const EGG = Array.from({length: 3 * 40}, () => ({c: Math.floor(r() * 4), s: 0.94 + r() * 0.12}));
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; t: string; l: string; r: string; s?: string}> = ({x, y, z, w, d, h, t, l, r: rr, s = '#6f97a0'}) => (
  <g stroke={s} strokeWidth={2.4} strokeLinejoin="round"><path d={P([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={l} /><path d={P([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={rr} /><path d={P([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={t} /></g>
);
const EC = [['#fffaf0', '#ecd9bd'], ['#fbe6cb', '#dcb48a'], ['#ffffff', '#dfe3e2'], ['#f3d3b0', '#cf9d70']];

export const F081IncubatorTray: React.FC = () => {
  const t = useT(), X = -230, Y = -170, WD = 460, DP = 340, HT = 620, tilt = (k: number) => { const v = wave(t, 1, k * 0.06); return Math.sign(v) * Math.pow(Math.abs(v), 0.55) * 0.33; };
  const glow = 0.5 + 0.12 * wave(t, 2);
  const tray = (k: number) => {
    const z0 = 118 + k * 172, a = tilt(k), pt = (x: number, y: number, h = 0): V => [x * Math.cos(a) - h * Math.sin(a), y, z0 + x * Math.sin(a) + h * Math.cos(a)];
    const L = 176, D = 132, eggs: React.ReactNode[] = [];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const e = EGG[k * 40 + j * 8 + i], p = iso(pt(-150 + i * 43, -104 + j * 52, 30)); eggs.push(<g key={`${i}${j}`} transform={`translate(${p[0]} ${p[1]}) rotate(${a * -26}) scale(${e.s})`}><ellipse cx={5} cy={17} rx={18} ry={8} fill="#7a4a1c" opacity={0.35} /><path d="M0 -29C13 -29 21 -9 21 5C21 18 12 25 0 25C-12 25 -21 18 -21 5C-21 -9 -13 -29 0 -29Z" fill={`url(#e${e.c})`} /><ellipse cx={-7} cy={-10} rx={5} ry={8} fill="#fff" opacity={0.8} transform="rotate(20 -7 -10)" /></g>); }
    return (
      <g key={k}>
        <path d={P([-L, -D, z0 - 70], [L, -D, z0 - 70], [L, D, z0 - 70], [-L, D, z0 - 70])} fill="#8a4d12" opacity={0.2} />
        <g stroke="#3f8f86" strokeWidth={2.6} strokeLinejoin="round"><path d={P(pt(-L, D, 0), pt(L, D, 0), pt(L, D, 26), pt(-L, D, 26))} fill="#6cc4b5" /><path d={P(pt(L, -D, 0), pt(L, D, 0), pt(L, D, 26), pt(L, -D, 26))} fill="#3f9d91" /><path d={P(pt(-L, -D, 26), pt(L, -D, 26), pt(L, D, 26), pt(-L, D, 26))} fill="#a7e2d4" /></g>
        {[-104, -52, 0, 52, 104].map((y) => <path key={y} d={`M${iso(pt(-L, y + 26, 26))}L${iso(pt(L, y + 26, 26))}`} stroke="#5fb8a9" strokeWidth={3} />)}
        {eggs}
        <path d={P(pt(-L, D, 0), pt(L, D, 0), pt(L, D, 30), pt(-L, D, 30))} fill="#6cc4b5" stroke="#3f8f86" strokeWidth={2.6} /><path d={P(pt(L, -D, 0), pt(L, D, 0), pt(L, D, 30), pt(L, -D, 30))} fill="#3f9d91" stroke="#3f8f86" strokeWidth={2.6} opacity={0.96} />
        <circle cx={iso([0, D + 4, z0])[0]} cy={iso([0, D + 4, z0])[1]} r={13} fill="#f4f8f7" stroke="#4d6b72" strokeWidth={5} />
      </g>
    );
  };
  const fc = iso([X + 4, 0, 500]);
  return (
    <AbsoluteFill style={{background: '#d6efe9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0fbf7" /><stop offset="0.6" stopColor="#c6e8e0" /><stop offset="1" stopColor="#92c9c1" /></linearGradient>
          {EC.map((c, i) => <radialGradient key={i} id={`e${i}`} cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></radialGradient>)}
          <linearGradient id="hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf7a" /><stop offset="0.6" stopColor="#ff9f4a" /><stop offset="1" stopColor="#d9702a" /></linearGradient>
          <linearGradient id="ho2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a6" /><stop offset="1" stopColor="#f0a052" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb45a" stopOpacity="0" /></radialGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#fff" stopOpacity="0.28" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(1250 790) scale(0.72) translate(-1250 -640)">
        {Array.from({length: 27}, (_, i) => <g key={i} stroke="#a7d6cd" strokeWidth={2.4}><path d={`M${iso([-1950 + i * 150, -1950, 0])}L${iso([-1950 + i * 150, 1950, 0])}M${iso([-1950, -1950 + i * 150, 0])}L${iso([1950, -1950 + i * 150, 0])}`} /></g>)}
        <path d={P([X - 30, Y - 30, 0], [X + WD + 150, Y - 30, 0], [X + WD + 150, Y + DP + 90, 0], [X - 30, Y + DP + 90, 0])} fill="#3f7f78" opacity={0.18} />
        <circle cx={iso([0, 0, 260])[0]} cy={iso([0, 0, 260])[1]} r={640} fill="url(#gl)" opacity={glow * 0.6} />
        {/* badan: lantai + dinding belakang + dinding kiri dalam */}
        <Box x={X} y={Y} z={0} w={WD} d={DP} h={44} t="#ffd48a" l="#ffffff" r="#cfe0e0" />
        <path d={P([X, Y, 44], [X + WD, Y, 44], [X + WD, Y, HT], [X, Y, HT])} fill="url(#ho2)" stroke="#6f97a0" strokeWidth={2.4} /><path d={P([X, Y, 44], [X, Y + DP, 44], [X, Y + DP, HT], [X, Y, HT])} fill="url(#hot)" stroke="#6f97a0" strokeWidth={2.4} />
        {/* pemanas */}
        {[0, 1, 2, 3].map((k) => { const a = iso([X + 60 + k * 100, Y + 4, 100]), b = iso([X + 60 + k * 100, Y + 4, 580]); return <g key={k}><path d={`M${a}L${b}`} stroke="#c9582a" strokeWidth={13} strokeLinecap="round" /><path d={`M${a}L${b}`} stroke="#fff0b0" strokeWidth={5} strokeLinecap="round" opacity={0.6 + 0.35 * wave(t, 3, k * 0.25)} /></g>; })}
        {/* kipas pada dinding kiri dalam */}
        <g transform={`translate(${fc[0]} ${fc[1]}) matrix(${-C} ${S} 0 1 0 0)`}><circle r={92} fill="#7a3d18" opacity={0.6} /><circle r={84} fill="#5a3320" />{[0, 1, 2, 3, 4].map((k) => <path key={k} transform={`rotate(${k * 72 + t * 360 * 12})`} d="M0 -8C24 -30 34 -58 20 -78C-6 -80 -22 -50 -8 -10Z" fill="#f3e4cc" stroke="#a5764a" strokeWidth={2} />)}<circle r={17} fill="#fff" />{[34, 60, 84].map((q) => <circle key={q} r={q} fill="none" stroke="#fff4dc" strokeWidth={4} opacity={0.8} />)}<path d="M-84 0H84M0 -84V84" stroke="#fff4dc" strokeWidth={4} opacity={0.8} /></g>
        {[0, 1, 2].map(tray)}
        {/* gelombang haba */}
        {Array.from({length: 9}, (_, i) => { const p = (t * 3 + i / 9) % 1, q = iso([-170 + (i % 5) * 80, -60 + (i % 3) * 70, 60 + p * 520]); return <path key={i} d={`M${q[0] - 34} ${q[1]}q17 ${-13} 34 0t34 0`} stroke="#fff3c8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.6} />; })}
        {/* rangka hadapan + kaca */}
        <path d={P([X, Y + DP, 44], [X + WD, Y + DP, 44], [X + WD, Y + DP, HT], [X, Y + DP, HT])} fill="url(#gs)" /><path d={P([X + WD, Y, 44], [X + WD, Y + DP, 44], [X + WD, Y + DP, HT], [X + WD, Y, HT])} fill="url(#gs)" />
        {([[X, Y + DP], [X + WD, Y + DP], [X + WD, Y]] as const).map(([x, y], i) => <g key={i}><path d={`M${iso([x, y, 20])}L${iso([x, y, HT + 10])}`} stroke="#6f97a0" strokeWidth={25} strokeLinecap="round" /><path d={`M${iso([x, y, 20])}L${iso([x, y, HT + 10])}`} stroke="#ffffff" strokeWidth={19} strokeLinecap="round" /></g>)}
        <Box x={X - 14} y={Y - 14} z={HT} w={WD + 28} d={DP + 28} h={92} t="#ffffff" l="#eef7f6" r="#c3dadb" />
        {/* panel kawalan: bar + lampu, tanpa huruf */}
        <g transform={`translate(${iso([X + 40, Y + DP + 14, HT + 74])}) matrix(${C} ${S} 0 1 0 0)`}><rect width={210} height={50} rx={9} fill="#21454b" />{Array.from({length: 15}, (_, i) => { const h = 8 + 26 * (0.5 + 0.5 * wave(t, 2, i / 15)); return <rect key={i} x={12 + i * 12.6} y={44 - h} width={7} height={h} rx={2} fill={i % 4 === 1 ? '#ffb45a' : '#7fe0cd'} />; })}{[0, 1, 2].map((k) => <circle key={k} cx={250 + k * 42} cy={25} r={13} fill={['#7fe07a', '#ffc24a', '#ff7a5a'][k]} opacity={0.45 + 0.5 * Math.max(0, wave(t, 5, k / 3))} stroke="#fff" strokeWidth={4} />)}</g>
        {/* corong pengudaraan atas */}
        <Box x={-60} y={-50} z={HT + 92} w={110} d={90} h={40} t="#dff0ee" l="#ffffff" r="#c3dadb" />{[0, 1, 2].map((k) => { const p = (t * 2 + k / 3) % 1, q = iso([0, 0, HT + 140 + p * 110]); return <ellipse key={k} cx={q[0] + wave(t, 2, k * 0.3) * 10} cy={q[1]} rx={18 + p * 34} ry={9 + p * 16} fill="#fff" opacity={Math.sin(p * Math.PI) * 0.6} />; })}
        {/* dulang + telur di lantai kiri */}
        {[[-520, 260], [-520, 190]].slice(0, 1).map(([x, y], i) => <g key={i}><Box x={x} y={y} z={0} w={170} d={130} h={30} t="#a7e2d4" l="#6cc4b5" r="#3f9d91" s="#3f8f86" />{[0, 1, 2].flatMap((a) => [0, 1].map((b) => { const p = iso([x + 34 + a * 50, y + 36 + b * 56, 46]); return <g key={`${a}${b}`} transform={`translate(${p})`}><path d="M0 -29C13 -29 21 -9 21 5C21 18 12 25 0 25C-12 25 -21 18 -21 5C-21 -9 -13 -29 0 -29Z" fill={`url(#e${(a + b) % 4})`} /></g>; }))}</g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
