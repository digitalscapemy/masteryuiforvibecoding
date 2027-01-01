import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Ilustrasi pelangi: badan bersegmen keluar masuk liang, mata berpusing bebas, kaki renang beralun. */
const SG = ['#1f9f6b', '#2fb56f', '#3fc47a', '#5fce6a', '#8fd454', '#c9d84a', '#f2b93c'];
export const G0702MantisShrimp: React.FC = () => {
  const t = useT();
  const o = 26 * wave(t, 1), K = '#10243c', br = wave(t, 3);
  const Eye = (x: number, y: number, k: number) => { const a = 34 * wave(t, 1, k) + 16 * wave(t, 3, k + 0.3); return <g transform={`translate(${x} ${y})`}><path d="M0 74Q-8 30 0 4" stroke="#f0663c" strokeWidth={26} strokeLinecap="round" fill="none" /><g transform={`rotate(${a})`}><path d="M-60 0C-60 -46 60 -46 60 0C60 46 -60 46 -60 0Z" fill="#7fe0d8" stroke={K} strokeWidth={8} /><path d="M-58 -8H58V10H-58Z" fill="#e84f8a" stroke={K} strokeWidth={4} />{R(7, (i) => <path key={i} d={`M${-42 + i * 14} -30v20M${-42 + i * 14} 12v20`} stroke="#2f9f9a" strokeWidth={4} />)}<ellipse cx={12} cy={0} rx={13} ry={17} fill={K} /><circle cx={17} cy={-7} r={5} fill="#fff" /></g></g>; };
  return (
    <Sv bg="#0f5f8f">
      <defs><G id="b" r c={['#3fc4d6', '#1a86b8 1 .5', '#0a3f74']} u="0.35 0.25 1" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(5, (i) => <path key={i} d={`M${120 + i * 330} -10L${-60 + i * 350 + 30 * wave(t, 1, i * 0.2)} 900h130L${250 + i * 330} -10Z`} fill="#bff4f2" opacity={0.09} />)}
      {[[150, 930, 1, '#e0518a'], [420, 970, 0.8, '#f2934a'], [690, 960, 0.7, '#8f5cc8']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={c as string} strokeLinecap="round" fill="none">{[[0, 0, 0, -210], [0, -70, -80, -170], [0, -90, 84, -200], [-50, -130, -120, -230], [46, -140, 130, -270], [0, -160, -30, -290]].map(([a, b, e, f], k) => <path key={k} d={`M${a} ${b}Q${(a + e) / 2 + 8} ${(b + f) / 2} ${e + 5 * wave(t, 1, k * 0.1)} ${f}`} strokeWidth={30 - k * 2} />)}</g>)}
      {/* batu karang dan liang */}
      <path d="M1930 180C1760 170 1640 230 1560 330C1470 440 1440 640 1420 800C1410 920 1380 1010 1330 1090H1930Z" fill="#7a3f6b" /><path d="M1930 240C1800 230 1690 290 1620 380C1560 470 1560 640 1540 800C1530 920 1500 1010 1470 1090H1930Z" fill="#5a2c58" /><ellipse cx={1600} cy={690} rx={150} ry={235} fill={K} transform="rotate(8 1600 690)" />
      {R(26, (i) => { const x = 1440 + ((i * 97) % 470), y = 300 + ((i * 173) % 740); return Math.hypot((x - 1600) / 190, (y - 690) / 280) > 1 ? <g key={i}><circle cx={x} cy={y} r={17 + (i % 3) * 7} fill={['#f2934a', '#e0518a', '#3fc4a8'][i % 3]} opacity={0.85} /><circle cx={x} cy={y} r={7} fill={K} opacity={0.6} /></g> : null; })}
      <g transform={`translate(${-o} ${6 * br})`}>
        {/* kaki renang */}
        {R(5, (i) => { const s = Math.sin(TAU * (4 * t - i * 0.14)); return <g key={i} transform={`translate(${1270 + i * 62} 790) rotate(${20 + 26 * s})`}><path d="M-15 0Q-34 64 -10 116Q26 110 24 50Q22 16 15 0Z" fill="#e84f5f" stroke={K} strokeWidth={7} /><path d="M2 20Q-4 60 4 100" stroke="#ffc2b0" strokeWidth={5} fill="none" /></g>; })}
        {/* segmen belakang ke depan */}
        {[...SG].reverse().map((c, j) => { const i = 6 - j, x = 1120 + i * 78, y = 650 + i * 7 + 5 * wave(t, 2, i * 0.1); return <g key={i}><path d={`M${x - 64} ${y - 96 + i * 3}Q${x + 20} ${y - 138 + i * 4} ${x + 92} ${y - 92 + i * 3}V${y + 120}Q${x + 20} ${y + 152} ${x - 58} ${y + 120}Q${x - 30} ${y + 10} ${x - 64} ${y - 96 + i * 3}Z`} fill={c} stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={`M${x - 46} ${y - 84 + i * 3}Q${x + 18} ${y - 112 + i * 4} ${x + 76} ${y - 78 + i * 3}`} stroke="#fff" strokeWidth={11} fill="none" opacity={0.45} strokeLinecap="round" /><circle cx={x - 6} cy={y + 86} r={13} fill="#f0663c" stroke={K} strokeWidth={5} /><path d={`M${x - 42} ${y + 40}h56`} stroke={K} strokeWidth={6} opacity={0.35} strokeLinecap="round" /></g>; })}
        {/* kepala + perisai */}
        <path d="M1000 560C1060 520 1130 530 1150 580C1166 660 1150 740 1100 790C1040 800 980 780 950 730C930 670 940 600 1000 560Z" fill="#158a72" stroke={K} strokeWidth={9} /><path d="M1000 590C1050 560 1110 566 1124 600" stroke="#8ff0c8" strokeWidth={12} fill="none" strokeLinecap="round" />{[[1050, 660], [1090, 700], [1040, 730], [1100, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#f2e24a" stroke={K} strokeWidth={4} />)}
        {/* sisik antena */}
        {[[-30, '#3f6fe0'], [24, '#2f56c4']].map(([a, c], i) => <g key={i} transform={`translate(960 690) rotate(${180 + +a + 7 * wave(t, 2, i * 0.3)})`}><path d="M0 -22Q90 -66 170 -10Q100 50 0 22Z" fill={c as string} stroke={K} strokeWidth={8} /><path d="M20 0Q90 -14 146 -8" stroke="#f0663c" strokeWidth={8} fill="none" /></g>)}
        {[-0.5, -0.1, 0.3].map((a, i) => <path key={i} d={`M950 660Q${800 - i * 20} ${560 + i * 70 + 26 * wave(t, 2, i * 0.2)} ${640 - i * 30} ${470 + i * 120 + 50 * wave(t, 2, i * 0.2 + 0.1)}`} stroke={i % 2 ? '#f2b93c' : '#e84f5f'} strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {/* kelab */}
        <g transform={`rotate(${4 * br} 1040 800)`}><path d="M1080 780Q1010 850 940 830" stroke={K} strokeWidth={60} fill="none" strokeLinecap="round" /><path d="M1080 780Q1010 850 940 830" stroke="#f0663c" strokeWidth={43} fill="none" strokeLinecap="round" /><ellipse cx={920} cy={806} rx={43} ry={54} fill="#ff8a4c" stroke={K} strokeWidth={9} /><ellipse cx={908} cy={790} rx={13} ry={18} fill="#ffe0c0" /></g>
        {Eye(980, 490, 0)}{Eye(1104, 470, 0.35)}</g>
      <path d="M1510 430C1470 560 1460 760 1480 920C1400 900 1400 800 1410 700C1420 590 1450 490 1510 430Z" fill="#8f4f7f" /><path d={wl(-10, W + 10, 50, (x) => 960 + 16 * Math.sin(x / 130) + 8 * Math.sin(x / 47)) + 'V1090H-10Z'} fill="#f0d9a0" />{R(40, (i) => <circle key={i} cx={(i * 197) % W} cy={990 + ((i * 41) % 80)} r={4 + (i % 4) * 3} fill={i % 2 ? '#c99f5c' : '#fff6da'} />)}
      {R(12, (i) => { const u = fr(t * 2 + i * 0.381); return <circle key={i} cx={920 - (i % 4) * 60 + 20 * Math.sin(u * 9 + i)} cy={760 - 800 * u} r={6 + (i % 4) * 5} fill="none" stroke="#dffcff" strokeWidth={4} opacity={hp(u)} />; })}
    </Sv>
  );
};
