import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Noir: tin minyak antik menitiskan minyak keemasan ke atas gegancu berantai di bangku bengkel; satu sumber cahaya. 3 titis setiap loop. */
const ND = 3, TIP = {x: 1080, y: 420}, HIT = 690;
const rnd = mulberry32(277);
const SM = Array.from({length: 26}, () => ({p: rnd(), x: rnd(), r: 60 + rnd() * 120, k: 1}));
const GRAIN = Array.from({length: 34}, () => ({x: rnd() * W, y: 884 + rnd() * 180, l: 120 + rnd() * 500, o: 0.08 + rnd() * 0.2}));
const NT = 24, GR = 172, GC = {x: 1080, y: 884};
const gearD = () => { let d = ''; for (let i = 0; i < NT; i++) { const a = (i / NT) * TAU, p = (q: number, r: number) => `${(Math.sin(a + (q * TAU) / NT) * r).toFixed(1)} ${(-Math.cos(a + (q * TAU) / NT) * r).toFixed(1)}`; d += `${i ? 'L' : 'M'}${p(-0.5, GR - 9)}Q${p(-0.3, GR - 14)} ${p(-0.16, GR + 13)}L${p(0.16, GR + 13)}Q${p(0.3, GR - 14)} ${p(0.5, GR - 9)}`; } return d + 'Z'; };
const GD = gearD();

export const F277OilCan: React.FC = () => {
  const t = useT(), T = t * ND + 0.62, f = T % 1;
  // 0..0.6 titis membesar, 0.6..0.78 jatuh, selepas itu merebak
  const grow = f < 0.6 ? (f / 0.6) ** 1.6 : 0, fall = f >= 0.6 && f < 0.76 ? (f - 0.6) / 0.16 : -1, sp = f >= 0.76 ? (f - 0.76) / 0.24 : -1;
  const s = 5 + grow * 19, y0 = TIP.y + 6;
  const rot = t * (360 / NT) * 6;
  return (
    <AbsoluteFill style={{background: '#060505'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b277" gradientUnits="userSpaceOnUse" cx="1330" cy="250" r="1000"><stop offset="0" stopColor="#6a4a1c" /><stop offset=".35" stopColor="#2c1e10" /><stop offset="1" stopColor="#070505" /></radialGradient>
          <linearGradient id="cn277" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#120d08" /><stop offset=".3" stopColor="#3a2a16" /><stop offset=".62" stopColor="#c08a34" /><stop offset=".76" stopColor="#ffe3a0" /><stop offset=".84" stopColor="#d89c3a" /><stop offset="1" stopColor="#5b3d14" /></linearGradient>
          <linearGradient id="sp277" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3a0" /><stop offset=".4" stopColor="#b98231" /><stop offset="1" stopColor="#2a1c0c" /></linearGradient>
          <radialGradient id="o277" cx=".38" cy=".7" r=".75"><stop offset="0" stopColor="#fff2b0" /><stop offset=".35" stopColor="#ffb928" /><stop offset="1" stopColor="#8a4a06" /></radialGradient>
          <linearGradient id="g277" gradientUnits="userSpaceOnUse" x1="160" y1="-180" x2="-140" y2="160"><stop offset="0" stopColor="#d9cbb0" /><stop offset=".35" stopColor="#6b6152" /><stop offset="1" stopColor="#1a1612" /></linearGradient>
          <linearGradient id="w277" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2f18" /><stop offset=".12" stopColor="#24160b" /><stop offset="1" stopColor="#070403" /></linearGradient>
          <linearGradient id="r277" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" stopOpacity=".34" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></linearGradient>
          <radialGradient id="s277"><stop offset="0" stopColor="#c9a56a" stopOpacity=".13" /><stop offset="1" stopColor="#c9a56a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b277)" />
        {/* bayang bidai pada dinding */}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M1040 ${90 + i * 84}L1720 ${20 + i * 84}V${62 + i * 84}L1040 ${132 + i * 84}Z`} fill="#e0a848" opacity={0.085 + 0.02 * wave(t, 1, i * 0.1)} />)}
        <path d="M1920 0L1500 0L540 1080H1920Z" fill="url(#r277)" opacity={0.6 + 0.08 * wave(t, 2)} />
        {SM.map((m, i) => { const q = (t * m.k + m.p) % 1; return <ellipse key={i} cx={500 + m.x * 1300 + Math.sin(q * TAU + i) * 60} cy={900 - q * 900} rx={m.r * 1.6} ry={m.r} fill="url(#s277)" opacity={Math.sin(q * Math.PI)} />; })}
        <rect y={870} width={W} height={210} fill="url(#w277)" /><path d="M0 872H1920" stroke="#d99b45" strokeWidth={3} opacity={0.55} />
        {GRAIN.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${g.l / 2} ${(i % 3) * 5 - 5} ${g.l} 0`} stroke="#c98a45" strokeWidth={2} fill="none" opacity={g.o} />)}
        {/* gegancu berdiri dalam slot bangku, separuh kelihatan */}
        <ellipse cx={GC.x - 60} cy={890} rx={330} ry={22} fill="#000" opacity={0.7} />
        <clipPath id="c277"><rect x={600} y={400} width={1000} height={486} /></clipPath>
        <g clipPath="url(#c277)"><g transform={`translate(${GC.x} ${GC.y})`}>
          <g transform={`rotate(${rot})`}><path d={GD} fill="#4a4338" /></g><g transform={`rotate(${rot})`}><path d={GD} fill="none" stroke="#0a0807" strokeWidth={3} /></g><circle r={GR - 22} fill="url(#g277)" /><circle r={GR - 26} fill="none" stroke="#efe0bd" strokeOpacity={0.5} strokeWidth={3} />
          <circle r={84} fill="#0b0806" /><circle r={58} fill="url(#g277)" stroke="#0a0807" strokeWidth={5} /><g transform={`rotate(${rot})`}>{Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos((i * TAU) / 8) * 113} cy={Math.sin((i * TAU) / 8) * 113} r={17} fill="#0b0806" stroke="#8c7f69" strokeWidth={3} />)}</g>
          {/* rantai melilit separuh atas */}
          {Array.from({length: NT + 2}, (_, i) => { const a = ((i / NT) * 360 + rot); const w = i % 2; return <g key={i} transform={`rotate(${a}) translate(0 ${-GR - 2})`}><rect x={-26} y={w ? -15 : -12} width={52} height={w ? 30 : 24} rx={14} fill={w ? '#8f8574' : '#3b352c'} stroke="#0a0807" strokeWidth={3} />{w ? <path d="M-14 -9H14" stroke="#fff0c9" strokeWidth={4} strokeLinecap="round" opacity={0.8} /> : null}</g>; })}
          {Array.from({length: NT}, (_, i) => <circle key={i} transform={`rotate(${((i + 0.5) / NT) * 360 + rot}) translate(0 ${-GR - 2})`} r={6} fill="#d9cbb0" stroke="#0a0807" strokeWidth={2.5} />)}
        </g></g>
        {/* kilat minyak pada rantai */}
        <path d={`M${GC.x - 110} ${GC.y - 146}A${GR + 12} ${GR + 12} 0 0 1 ${GC.x + 110} ${GC.y - 146}`} stroke="#ffb928" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.42 + 0.35 * (sp >= 0 ? 1 - sp : 0)} />
        {sp >= 0 && Array.from({length: 9}, (_, i) => { const a = -Math.PI * (0.12 + (i / 8) * 0.76), v = 60 + ((i * 37) % 50), x = GC.x + Math.cos(a) * v * sp * 1.5, y = HIT + Math.sin(a) * v * sp * 1.5 + 130 * sp * sp; return <circle key={i} cx={x} cy={y} r={6 * (1 - sp)} fill="url(#o277)" />; })}
        {sp >= 0 && <ellipse cx={GC.x} cy={HIT + 6} rx={20 + 80 * sp} ry={8 + 6 * sp} fill="none" stroke="#ffd36a" strokeWidth={6 * (1 - sp)} />}
        {/* tin minyak */}
        <g>
          <ellipse cx={1500} cy={892} rx={240} ry={24} fill="#000" opacity={0.75} />
          <path d="M1312 880C1316 780 1344 700 1410 660H1590C1656 700 1684 780 1688 880C1600 904 1400 904 1312 880Z" fill="url(#cn277)" /><path d="M1312 880C1400 904 1600 904 1688 880L1686 850C1600 874 1400 874 1314 850Z" fill="#1a1008" opacity={0.6} /><path d="M1410 660C1420 610 1450 590 1462 566H1538C1550 590 1580 610 1590 660C1540 676 1460 676 1410 660Z" fill="url(#cn277)" /><rect x={1452} y={534} width={96} height={38} rx={8} fill="url(#cn277)" stroke="#120d08" strokeWidth={3} />{[1466, 1482, 1498, 1514, 1530].map((x) => <path key={x} d={`M${x} 538V568`} stroke="#2a1c0c" strokeWidth={4} opacity={0.6} />)}
          <path d="M1486 536C1480 430 1400 360 1280 340C1190 326 1110 350 1072 404L1088 418C1124 374 1192 356 1274 368C1380 388 1450 446 1456 536Z" fill="url(#sp277)" stroke="#120d08" strokeWidth={3} /><path d="M1470 500C1454 430 1382 372 1276 354C1200 344 1130 360 1092 396" stroke="#fff3cd" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />
          <path d="M1590 690C1720 640 1790 740 1690 836" stroke="#1a1008" strokeWidth={27} fill="none" strokeLinecap="round" /><path d="M1592 690C1716 646 1776 738 1690 828" stroke="#c98f38" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M1604 682C1700 650 1756 720 1714 790" stroke="#ffe9b3" strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M1370 760C1450 776 1560 776 1636 760" stroke="#1a1008" strokeWidth={5} fill="none" opacity={0.6} /><path d="M1364 774C1450 790 1560 790 1642 774" stroke="#ffe3a0" strokeWidth={2.5} fill="none" opacity={0.5} />
        </g>
        {/* titis */}
        {fall < 0 ? <path transform={`translate(${TIP.x} ${y0}) scale(${s / 24})`} d="M-7 -12C-8 0 -24 14 -24 32C-24 48 -12 56 0 56C12 56 24 48 24 32C24 14 8 0 7 -12Z" fill="url(#o277)" /> : <g transform={`translate(${TIP.x} ${y0 + 30 + fall * fall * (HIT - y0 - 40)}) scale(${1 - fall * 0.12} ${1 + fall * 0.4})`}><path d="M0 -40C4 -16 24 -2 24 16C24 32 12 40 0 40C-12 40 -24 32 -24 16C-24 -2 -4 -16 0 -40Z" fill="url(#o277)" /><ellipse cx={-8} cy={14} rx={5} ry={10} fill="#fffbe0" opacity={0.9} /></g>}
        {fall < 0 && s > 10 && <ellipse cx={TIP.x - s * 0.3} cy={y0 + s * 1.3} rx={s * 0.18} ry={s * 0.36} fill="#fffbe0" opacity={0.85} />}
      </svg>
    </AbsoluteFill>
  );
};
