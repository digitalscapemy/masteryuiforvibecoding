import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari dalam bangsal gelap: dua pintu gelongsor membuka ke ladang keemasan, cahaya merebak di lantai, kemudian menutup semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * v * (v * (v * 6 - 15) + 10); };
const D = {x: 960, t: 250, b: 850, w: 330}; // bukaan
const rnd = mulberry32(265);
const DUST = Array.from({length: 110}, () => ({a: rnd() * 2 - 1, z: rnd(), y: rnd(), p: rnd(), k: 1 + Math.floor(rnd() * 3), r: 1 + rnd() * 3.4}));
const WHEAT = Array.from({length: 90}, (_, i) => ({x: 590 + i * 8.4, h: 50 + rnd() * 66, y: 770 + rnd() * 70, p: rnd()})).sort((a, b) => a.y - b.y);

export const F265BarnDoors: React.FC = () => {
  const t = useT();
  const o = 0.16 + 0.84 * ss((0.5 + 0.5 * Math.cos(TAU * t)) * 1.35 - 0.17); // terbuka penuh pada t = 0
  const gap = D.w * o;
  const fl = (s: number, z: number) => D.x + s * gap * (1 + z * 2.3);
  return (
    <AbsoluteFill style={{background: '#0c0705'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s265" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset=".6" stopColor="#fff0c2" /><stop offset="1" stopColor="#ffd06a" /></linearGradient>
          <linearGradient id="fl265" gradientUnits="userSpaceOnUse" x1="0" y1="850" x2="0" y2="1080"><stop offset="0" stopColor="#ffd98c" stopOpacity=".95" /><stop offset="1" stopColor="#e08a2c" stopOpacity=".18" /></linearGradient>
          <radialGradient id="g265"><stop offset="0" stopColor="#ffdf9a" stopOpacity=".75" /><stop offset=".45" stopColor="#ffb74a" stopOpacity=".22" /><stop offset="1" stopColor="#ffb74a" stopOpacity="0" /></radialGradient>
          <linearGradient id="d265" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c0f08" /><stop offset="1" stopColor="#3b2012" /></linearGradient>
          <linearGradient id="w265" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0503" /><stop offset="1" stopColor="#22130a" /></linearGradient>
          <linearGradient id="y265" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe2a0" stopOpacity="0" /><stop offset=".5" stopColor="#ffe2a0" stopOpacity=".3" /><stop offset="1" stopColor="#ffe2a0" stopOpacity="0" /></linearGradient>
          <clipPath id="o265"><rect x={D.x - D.w} y={D.t} width={D.w * 2} height={D.b - D.t} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#w265)" />
        {/* luar */}
        <g clipPath="url(#o265)">
          <rect x={600} y={240} width={720} height={620} fill="url(#s265)" /><circle cx={1010} cy={560} r={330} fill="url(#g265)" /><circle cx={1010} cy={572} r={48} fill="#fffbea" />
          <path d="M600 640C720 600 820 630 940 640C1080 610 1200 590 1340 630V700H600Z" fill="#dc9f4b" /><path d="M600 690C760 660 960 690 1340 668V860H600Z" fill="#c07f2c" />
          {[700, 770, 1180, 1246].map((x, i) => <g key={x}><path d={`M${x} 660V${590 + i * 4}`} stroke="#6d4219" strokeWidth={6} /><circle cx={x + wave(t, 1, i * 0.2) * 2} cy={584 + i * 4} r={24} fill="#8a5a22" /><circle cx={x + 13} cy={596} r={16} fill="#734817" /></g>)}
          <path d="M912 700L700 860H1220L1010 700Z" fill="#e8b765" />
          {WHEAT.map((w, i) => { const s = wave(t, 3, -w.x / 700 + w.p * 0.1) * 9; const near = Math.abs(w.x - 960) < 120 ? 0.35 : 1; return <g key={i}><path d={`M${w.x} ${w.y + 60}Q${w.x} ${w.y} ${w.x + s} ${w.y - w.h * near}`} stroke="#8f5a1a" strokeWidth={4} fill="none" /><ellipse cx={w.x + s} cy={w.y - w.h * near} rx={5} ry={17 * near} fill="#6f4212" transform={`rotate(${s} ${w.x + s} ${w.y})`} /></g>; })}
        </g>
        {/* pintu */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${D.x + s * gap} 0) scale(${s} 1)`}>
            <path d={`M0 ${D.t - 6}H346V${D.b + 6}H0Z`} fill="url(#d265)" />
            {Array.from({length: 9}, (_, i) => <path key={i} d={`M${38 * (i + 1)} ${D.t}V${D.b}`} stroke="#0c0603" strokeWidth={4} />)}
            {Array.from({length: 8}, (_, i) => <path key={`g${i}`} d={`M${38 * (i + 1) + 1} ${D.t + 20 + ((i * 47) % 60)}V${D.b - 40 - ((i * 71) % 90)}`} stroke="#ffc766" strokeWidth={1.8} opacity={0.55} />)}
            <path d={`M10 ${D.t + 24}H336M10 550H336M10 ${D.b - 22}H336M22 ${D.t + 24}V${D.b - 22}M324 ${D.t + 24}V${D.b - 22}M24 540L322 ${D.t + 34}M24 ${D.b - 32}L322 560`} stroke="#1a0d06" strokeWidth={34} /><path d={`M10 ${D.t + 18}H336M10 544H336M10 ${D.b - 28}H336M22 ${D.t + 24}V${D.b - 22}M24 536L322 ${D.t + 30}M24 ${D.b - 36}L322 556`} stroke="#4a2a16" strokeWidth={22} />
            <path d={`M2 ${D.t}V${D.b}`} stroke="#ffcf7a" strokeWidth={5} opacity={0.9} />
            <rect x={44} y={510} width={14} height={90} rx={7} fill="#0a0503" stroke="#8a5a2c" strokeWidth={3} />
            {[70, 276].map((x) => <g key={x}><path d={`M${x} ${D.t - 40}V${D.t + 30}`} stroke="#0a0503" strokeWidth={15} /><g transform={`translate(${x} ${D.t - 44}) rotate(${(gap / 17) * (180 / Math.PI)})`}><circle r={17} fill="#2a1a10" stroke="#a87440" strokeWidth={4} /><path d="M-11 0H11M0 -11V11" stroke="#a87440" strokeWidth={3} /></g></g>)}
          </g>
        ))}
        <rect x={200} y={D.t - 24} width={1520} height={14} fill="#120905" stroke="#7a4d26" strokeWidth={2.5} />
        {/* dinding dalam di atas/bawah bukaan */}
        <path d={`M0 0H${W}V${D.t - 30}H0Z`} fill="#0a0503" opacity={0.75} />
        {/* lantai dan cahaya */}
        <rect y={D.b} width={W} height={H - D.b} fill="#120905" />
        <path d={`M${fl(-1, 0)} ${D.b}H${fl(1, 0)}L${fl(1, 1)} ${H}H${fl(-1, 1)}Z`} fill="url(#fl265)" />
        {Array.from({length: 19}, (_, i) => { const s = (i - 9) / 9; return <path key={i} d={`M${D.x + s * 620} ${D.b}L${D.x + s * 2050} ${H}`} stroke="#080402" strokeWidth={4} opacity={0.75} />; })}
        <circle cx={D.x} cy={560} r={300 + 560 * o} fill="url(#g265)" opacity={0.35 + 0.35 * o} />
        {/* tiang dan kekuda siluet */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${D.x} 0) scale(${s} 1)`}><path d="M480 0H540V900H480Z" fill="#0b0604" /><path d="M480 60L300 0H400L480 150Z" fill="#0b0604" /><path d="M482 150V890" stroke="#d58d3c" strokeWidth={4} opacity={0.25 + 0.6 * o} /><path d="M740 0H850V1080H740Z" fill="#060302" /><path d="M742 0V1080" stroke="#c27c30" strokeWidth={5} opacity={0.12 + 0.36 * o} />
          <path d="M850 420H1000M850 700H1000" stroke="#060302" strokeWidth={34} /></g>)}
        {/* objek siluet: bale, garpu, tong susu */}
        <g><path d="M250 770H420V900H250Z" fill="#0b0604" /><path d="M300 660H440V770H300Z" fill="#0b0604" /><path d="M420 772V898M440 662V768M302 661H438" stroke="#e29a45" strokeWidth={4} opacity={0.3 + 0.6 * o} /><path d="M1518 900V470M1484 560C1484 520 1552 520 1552 560V660M1518 530V660M1484 556V660" stroke="#0b0604" strokeWidth={13} fill="none" transform="rotate(7 1518 900)" />
          <path d="M1340 900V792C1340 768 1364 764 1364 742V722H1416V742C1416 764 1440 768 1440 792V900Z" fill="#0b0604" /><path d="M1341 896V792C1341 768 1365 764 1365 742" stroke="#e29a45" strokeWidth={4} fill="none" opacity={0.3 + 0.6 * o} /></g>
        {[-0.6, 0, 0.6].map((s, i) => <path key={i} d={`M${D.x + s * gap - 60} ${D.t}h120L${D.x + s * gap * 3.6 + 260} ${H}h-520Z`} fill="url(#y265)" opacity={o * (0.6 + 0.25 * wave(t, 2, i * 0.3))} />)}
        {DUST.map((d, i) => { const x = D.x + d.a * (gap + 60) * (1 + d.z * 1.5) + wave(t, d.k, d.p) * 26, y = 300 + d.y * 700 + wave(t, 1, d.p * 3) * 40; return <circle key={i} cx={x} cy={y} r={d.r} fill="#fff0c0" opacity={o * (0.4 + 0.4 * wave(t, 2, d.p * 5))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
