import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tanah liat: penyejuk air pejabat berisi bit data, pilinya menitis dan lopak merebak di lantai. */
const R = mulberry32(242);
const BIT = Array.from({length: 40}, () => ({x: R() * 2 - 1, p: R(), k: 1 + Math.floor(R() * 2), s: 22 + R() * 22, c: Math.floor(R() * 3), r: R() * 90}));
const DENT = Array.from({length: 40}, () => ({x: R(), y: R(), r: 5 + R() * 12, a: R() * 180}));
const PC = [['#fff3e2', '#e5cdb5'], ['#ffb49a', '#e08468'], ['#ffe08a', '#e0b244']];
const Lump: React.FC<{s: number; c: number}> = ({s, c}) => <g><rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.3} fill={PC[c][1]} transform="translate(2.5 4)" /><rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.3} fill={PC[c][0]} /><ellipse cx={-s * 0.16} cy={-s * 0.2} rx={s * 0.17} ry={s * 0.1} fill="#fff" opacity={0.65} /></g>;
const X = 1300;

export const Y242WaterCooler: React.FC = () => {
  const t = useT(), c = (t * 5) % 1, pud = 1 + 0.05 * wave(t, 5), glug = wave(t, 2);
  const jug = `M${X - 60} 470C${X - 66} 440 ${X - 150} 430 ${X - 176} 390C${X - 190} 330 ${X - 172} 300 ${X - 178} 250C${X - 186} 190 ${X - 176} 120 ${X - 130} 104C${X - 60} 88 ${X + 60} 88 ${X + 130} 104C${X + 176} 120 ${X + 186} 190 ${X + 178} 250C${X + 172} 300 ${X + 190} 330 ${X + 176} 390C${X + 150} 430 ${X + 66} 440 ${X + 60} 470Z`;
  const bub = [0, 0.37, 0.71];
  return (
    <AbsoluteFill style={{background: '#ffcfae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffe6d2" /><stop offset="0.6" stopColor="#ffc9a8" /><stop offset="1" stopColor="#ea9b7a" /></radialGradient>
          <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fb2d9" /><stop offset="1" stopColor="#4d80b0" /></linearGradient>
          <linearGradient id="wt" x1="0" x2="1"><stop offset="0" stopColor="#3f97d6" /><stop offset="0.3" stopColor="#7cc9f2" /><stop offset="0.75" stopColor="#4aa3de" /><stop offset="1" stopColor="#2c78b8" /></linearGradient>
          <linearGradient id="bd" x1="0" x2="1"><stop offset="0" stopColor="#e9e2f3" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.75" stopColor="#efe4ee" /><stop offset="1" stopColor="#bfb0cc" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1f3f66" stopOpacity="0.55" /><stop offset="1" stopColor="#1f3f66" stopOpacity="0" /></radialGradient>
          <clipPath id="jc"><path d={jug} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {DENT.map((d, i) => <ellipse key={i} cx={d.x * W} cy={d.y * 860} rx={d.r * 2.4} ry={d.r} transform={`rotate(${d.a} ${d.x * W} ${d.y * 860})`} fill={i % 2 ? '#fff' : '#c2694a'} opacity={0.1} />)}
        <path d="M0 872C500 854 1300 862 1920 876V1080H0Z" fill="url(#fl)" /><path d="M0 860C500 842 1300 850 1920 864V886C1300 872 500 864 0 882Z" fill="#fff3e2" /><path d="M0 866C500 848 1300 856 1920 870" stroke="#fff" strokeWidth={7} fill="none" opacity={0.8} />
        {/* jam bulat tanpa angka */}
        <g transform="translate(1700 260)"><circle r={92} fill="#c2694a" transform="translate(7 11)" /><circle r={92} fill="#ff9d7a" /><circle r={70} fill="#fff3e2" />{[0, 90, 180, 270].map((a) => <rect key={a} x={-5} y={-60} width={10} height={16} rx={5} fill="#7a4a63" transform={`rotate(${a})`} />)}<path d="M0 6V-34" stroke="#7a4a63" strokeWidth={13} strokeLinecap="round" transform="rotate(60)" /><path d="M0 6V-48" stroke="#4d80b0" strokeWidth={9} strokeLinecap="round" transform={`rotate(${360 * t})`} /><circle r={9} fill="#7a4a63" /></g>
        <ellipse cx={X + 20} cy={1010} rx={330} ry={46} fill="url(#sh)" />
        {/* lopak */}
        <g transform={`translate(1010 985) scale(${pud} 1)`}><path d="M-330 6C-350 -26 -250 -44 -170 -36C-90 -60 60 -56 130 -36C230 -40 300 -20 280 8C250 40 120 44 20 40C-110 52 -300 44 -330 6Z" fill="#2c78b8" transform="translate(4 9)" /><path d="M-330 6C-350 -26 -250 -44 -170 -36C-90 -60 60 -56 130 -36C230 -40 300 -20 280 8C250 40 120 44 20 40C-110 52 -300 44 -330 6Z" fill="#6cc0ee" /><path d="M-290 0C-280 -22 -200 -28 -140 -22" stroke="#d6f1ff" strokeWidth={13} fill="none" strokeLinecap="round" />{[-210, -120, -30, 90, 190].map((x, i) => <g key={x} transform={`translate(${x} ${-6 + (i % 2) * 14 + 3 * wave(t, 2, i * 0.2)}) rotate(${i * 25 + 8 * wave(t, 1, i * 0.3)})`}><Lump s={34 + (i % 3) * 5} c={i % 3} /></g>)}</g>
        {/* badan mesin */}
        <path d={`M${X - 168} 500C${X - 170} 480 ${X - 150} 470 ${X - 130} 470H${X + 130}C${X + 152} 470 ${X + 170} 480 ${X + 168} 502L${X + 160} 980C${X + 158} 1002 ${X + 140} 1008 ${X + 120} 1008H${X - 124}C${X - 146} 1008 ${X - 160} 1000 ${X - 162} 980Z`} fill="#a898bb" transform="translate(9 9)" /><path d={`M${X - 168} 500C${X - 170} 480 ${X - 150} 470 ${X - 130} 470H${X + 130}C${X + 152} 470 ${X + 170} 480 ${X + 168} 502L${X + 160} 980C${X + 158} 1002 ${X + 140} 1008 ${X + 120} 1008H${X - 124}C${X - 146} 1008 ${X - 160} 1000 ${X - 162} 980Z`} fill="url(#bd)" />
        <path d={`M${X - 122} 540Q${X} 526 ${X + 122} 540L${X + 116} 720Q${X} 736 ${X - 116} 720Z`} fill="#8fb6d6" /><path d={`M${X - 122} 540Q${X} 526 ${X + 122} 540L${X + 120} 566Q${X} 554 ${X - 120} 566Z`} fill="#5f8db5" />
        <path d={`M${X - 110} 790Q${X} 778 ${X + 110} 790V950Q${X} 964 ${X - 110} 950Z`} fill="#e3d6ea" /><path d={`M${X - 110} 790Q${X} 778 ${X + 110} 790`} stroke="#fff" strokeWidth={8} fill="none" /><rect x={X + 66} y={840} width={18} height={54} rx={9} fill="#a898bb" />
        {/* pili */}
        {[-56, 56].map((d, i) => <g key={d} transform={`translate(${X + d} 590)`}><rect x={-27} y={-22} width={54} height={36} rx={15} fill={i ? '#c9503f' : '#2c78b8'} transform="translate(3 5)" /><rect x={-27} y={-22} width={54} height={36} rx={15} fill={i ? '#ff8069' : '#56abe4'} /><path d="M-14 12H14V40Q0 48 -14 40Z" fill="#fff3e2" /><ellipse cx={-10} cy={-12} rx={9} ry={5} fill="#fff" opacity={0.7} /></g>)}
        {/* titisan dari pili biru jatuh ke dulang lalu melimpah ke lantai */}
        <g transform={`translate(${X - 56} ${c < 0.4 ? 634 + 10 * (c / 0.4) : 644 + 62 * ((c - 0.4) / 0.25) ** 2})`} opacity={c < 0.65 ? 1 : 0}><path d="M0 -24C16 -2 18 14 0 20C-18 14 -16 -2 0 -24Z" fill="#6cc0ee" transform={`scale(${Math.min(1, 0.3 + c * 1.8)})`} /></g>
        <path d={`M${X - 132} 716C${X - 60} 736 ${X + 60} 736 ${X + 132} 716L${X + 126} 756C${X + 60} 772 ${X - 60} 772 ${X - 128} 756Z`} fill="#5f8db5" /><path d={`M${X - 122} 720C${X - 60} 736 ${X + 60} 736 ${X + 122} 720C${X + 60} 704 ${X - 60} 704 ${X - 122} 720Z`} fill="#6cc0ee" />
        <path d={`M${X - 128} 726C${X - 178} 736 ${X - 184} 780 ${X - 180 + 4 * wave(t, 3)} 850C${X - 178} 910 ${X - 190 + 5 * wave(t, 2)} 950 ${X - 206} 978L${X - 150} 984C${X - 146} 930 ${X - 150} 860 ${X - 148} 800C${X - 146} 770 ${X - 130} 764 ${X - 112} 758Z`} fill="#6cc0ee" /><path d={`M${X - 158} 760C${X - 168} 800 ${X - 164} 870 ${X - 172} 940`} stroke="#d6f1ff" strokeWidth={9} fill="none" strokeLinecap="round" />
        {[0, 0.25, 0.5, 0.75].map((p, i) => { const u = (t * 3 + p) % 1; return <g key={p} transform={`translate(${X - 164 - 14 * u} ${756 + 222 * u}) rotate(${u * 200})`}><Lump s={30 * Math.min(1, u * 6, (1 - u) * 6)} c={i % 3} /></g>; })}
        {/* botol */}
        <path d={jug} fill="#2c78b8" opacity={0.35} transform="translate(9 9)" /><path d={jug} fill="#d3eefc" /><g clipPath="url(#jc)"><path d={`M${X - 220} ${196 + 7 * glug}C${X - 110} ${184 - 8 * glug} ${X + 100} ${208 + 8 * glug} ${X + 220} ${194 - 7 * glug}V500H${X - 220}Z`} fill="url(#wt)" /><path d={`M${X - 220} ${196 + 7 * glug}C${X - 110} ${184 - 8 * glug} ${X + 100} ${208 + 8 * glug} ${X + 220} ${194 - 7 * glug}`} stroke="#d6f1ff" strokeWidth={10} fill="none" />
          {BIT.map((b, i) => { const u = (b.p + t * b.k) % 1, y = 215 + u * 230, hw = y > 400 ? 100 - (y - 400) : 150; return <g key={i} transform={`translate(${X + b.x * hw + 8 * wave(t, 2, b.p)} ${y}) rotate(${b.r + 90 * u})`}><Lump s={b.s * Math.min(1, u * 7, (1 - u) * 7)} c={b.c} /></g>; })}
          {bub.map((p, i) => { const u = (t * 2 + p) % 1; return <g key={p}><circle cx={X + (i - 1) * 46 + 10 * wave(t, 4, p)} cy={440 - u * 240} r={(13 + u * 20) * Math.min(1, (1 - u) * 12)} fill="#d6f1ff" opacity={0.75} /></g>; })}</g>
        <path d={`M${X - 180} 262C${X - 90} 284 ${X + 90} 284 ${X + 180} 262M${X - 180} 330C${X - 90} 352 ${X + 90} 352 ${X + 180} 330`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.35} /><path d={`M${X - 146} 146C${X - 158} 190 ${X - 150} 260 ${X - 150} 372`} stroke="#fff" strokeWidth={24} opacity={0.6} fill="none" strokeLinecap="round" />
        <path d={`M${X - 84} 456H${X + 84}L${X + 100} 486H${X - 100}Z`} fill="#56abe4" /><path d={`M${X - 84} 458H${X + 60}`} stroke="#a9dcf8" strokeWidth={7} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
