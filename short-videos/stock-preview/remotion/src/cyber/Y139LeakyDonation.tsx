import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas: balang derma di atas meja bocor melalui lantai ke gua simpanan penipu. */
const r0 = mulberry32(139);
const TOK = ['#ffc83d', '#ff8f5c', '#7fd6a8', '#ffd97a'];
const Token: React.FC<{c: string; a?: number; s?: number}> = ({c, a = 0, s = 1}) => <g transform={`rotate(${a}) scale(${s})`}><circle r={27} fill="#7a4a18" /><circle r={24} fill={c} /><path d="M0 13C-20 0 -14 -14 -6 -13C-2 -13 0 -9 0 -7C0 -9 2 -13 6 -13C14 -14 20 0 0 13Z" fill="#fff" opacity={0.85} /></g>;
const HEAP = Array.from({length: 74}, (_, i) => { const u = r0(), l = Math.floor(i / 16); return {x: 700 + (u - 0.5) * (620 - l * 130), y: 1000 - l * 32 - r0() * 12, a: r0() * 360, c: TOK[i % 4]}; });
const STONE = Array.from({length: 60}, () => ({x: r0() * W, y: 640 + r0() * 420, r: 6 + r0() * 20, a: r0() * 180}));
const JAR = Array.from({length: 26}, (_, i) => ({x: 700 + ((i % 6) - 2.5) * 46 + (Math.floor(i / 6) % 2) * 20, y: 452 - Math.floor(i / 6) * 40, a: r0() * 360, c: TOK[(i * 3) % 4]}));

export const Y139LeakyDonation: React.FC = () => {
  const t = useT();
  const N = 8;
  return (
    <AbsoluteFill style={{background: '#fdf0d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="er" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9693c" /><stop offset="1" stopColor="#5a3020" /></linearGradient><clipPath id="jc"><path d="M560 236H840V452C840 486 820 500 790 500H610C580 500 560 486 560 452Z" /></clipPath></defs>
        <rect width={W} height={620} fill="#fdf0d8" /><circle cx={700} cy={330} r={290 + wave(t, 1) * 8} fill="#ffe2a8" />
        {[[160, 0], [1240, 0.4], [1560, 0.7]].map(([x, p], i) => <g key={i} transform={`translate(${x} ${120 + i * 40 + wave(t, 1, p) * 10})`}><path d="M0 60C-90 -4 -66 -70 -28 -64C-10 -62 0 -44 0 -36C0 -44 10 -62 28 -64C66 -70 90 -4 0 60Z" fill="#f7cfa0" opacity={0.7} /></g>)}
        {/* tanah */}
        <path d="M0 620H1920V1080H0Z" fill="url(#er)" /><path d="M0 700C500 680 900 730 1920 690V800C1200 840 700 780 0 820Z" fill="#8a4f2e" opacity={0.6} />{STONE.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.r} ry={s.r * 0.66} fill={i % 2 ? '#c98f60' : '#4a2618'} opacity={0.45} transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}
        <path d="M0 606H1920V640H0Z" fill="#6ba86a" />{Array.from({length: 64}, (_, i) => <path key={i} d={`M${i * 30 + 4} 610q${wave(t, 2, -i * 0.04) * 6} -20 ${wave(t, 2, -i * 0.04) * 10} -${24 + (i * 7) % 16}q6 16 10 ${24 + (i * 7) % 16}Z`} fill="#4f8a55" />)}
        {/* gua */}
        <path d="M660 640C660 720 664 760 600 800C420 830 330 900 330 980C330 1060 380 1080 420 1080H1000C1050 1080 1080 1050 1076 970C1070 890 960 830 800 800C740 770 740 720 740 640Z" fill="#2a1420" /><path d="M660 640C660 720 664 760 600 800C420 830 330 900 330 980M740 640C740 720 740 770 800 800C960 830 1070 890 1076 970" fill="none" stroke="#e0a878" strokeWidth={9} opacity={0.6} />
        {[[430, 960], [980, 950]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y - 60} r={150} fill="#ffb03a" opacity={0.13 + 0.03 * wave(t, 5, i * 0.4)} /><path d={`M${x - 9} ${y + 90}V${y}H${x + 9}V${y + 90}Z`} fill="#8a5a34" /><path d={`M${x} ${y - 78 + wave(t, 6, i * 0.4) * 6}C${x + 34} ${y - 30} ${x + 24} ${y} ${x} ${y + 4}C${x - 24} ${y} ${x - 34} ${y - 30} ${x} ${y - 78 + wave(t, 6, i * 0.4) * 6}Z`} fill="#ff9a2e" /><path d={`M${x} ${y - 40}C${x + 14} ${y - 18} ${x + 10} ${y} ${x} ${y}C${x - 10} ${y} ${x - 14} ${y - 18} ${x} ${y - 40}Z`} fill="#fff0a8" /></g>)}
        {HEAP.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y + 40})`}><Token c={h.c} a={h.a} /></g>)}
        {/* paip + token jatuh */}
        <rect x={664} y={496} width={72} height={150} fill="#2a1420" /><rect x={664} y={496} width={72} height={150} fill="none" stroke="#c9835a" strokeWidth={9} />
        {Array.from({length: N}, (_, i) => { const u = (t * 4 + i / N * 4) % 1, v = u * u; const id = i; return i < 8 ? <g key={i} opacity={u > 0.93 ? (1 - u) / 0.07 : 1} transform={`translate(${700 + Math.sin(i * 3 + u * 5) * 13} ${470 + v * 450})`}><Token c={TOK[id % 4]} a={u * 400 + i * 40} s={0.95} /></g> : null; })}
        {/* meja */}
        <path d="M380 500H664V536H380ZM736 500H1020V536H736Z" fill="#b9743c" /><path d="M380 500H664M736 500H1020" stroke="#e8a868" strokeWidth={9} /><path d="M420 536H456L446 612H424ZM944 536H980L976 612H954Z" fill="#96582c" />
        {/* balang */}
        <g clipPath="url(#jc)"><path d="M560 236H840V500H560Z" fill="#cdeaf0" opacity={0.6} />{JAR.map((j, i) => { const d = Math.max(0, 1 - Math.abs(j.x - 700) / 150); return <g key={i} transform={`translate(${j.x} ${j.y + d * 16 + wave(t, 4, j.y * 0.004) * 4 * d})`}><Token c={j.c} a={j.a + wave(t, 2, i * 0.2) * 14 * d} /></g>; })}</g>
        <path fillRule="evenodd" d="M560 236H840V452C840 486 820 500 790 500H740V486H790C812 486 826 474 826 452V236H574V452C574 474 588 486 610 486H660V500H610C580 500 560 486 560 452Z" fill="#7fb4c4" /><path d="M590 270V430" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.8} /><path d="M612 270V330" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        <path d="M546 196H854V244H546Z" fill="#e8574a" /><path d="M640 212H760V224H640Z" fill="#5a1a1c" /><path d="M546 196H854" stroke="#ff9a8c" strokeWidth={8} />
        <g transform="translate(700 356)"><rect x={-70} y={-46} width={140} height={92} rx={12} fill="#fffaf0" stroke="#e8574a" strokeWidth={6} /><path d="M0 30C-50 -4 -36 -36 -16 -34C-6 -32 0 -24 0 -18C0 -24 6 -32 16 -34C36 -36 50 -4 0 30Z" fill="#e8574a" transform={`scale(${1 + 0.08 * wave(t, 4)})`} /></g>
        {/* token masuk dari atas */}
        {[0, 1].map((i) => { const u = (t * 2 + i / 2) % 1; return <g key={i} transform={`translate(700 ${-40 + u * u * 262}) scale(${u > 0.9 ? (1 - u) / 0.1 : 1} 1)`}><Token c={TOK[i]} a={0} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
