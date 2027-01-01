// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const X = 1260;
/** burung timah mainan mematuk biji cahaya: mematuk, kunci berputar. */
export const Z0994TinPeckingBird: React.FC = () => {
  const t = useT();
  const p0 = Math.pow(0.5 - 0.5 * Math.cos(TAU * 5 * t), 1.6), an = lp(-14, 27, p0);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#2f5a5c'], [1, '#7fa890']]} /><LG id="wd" s={[[0, '#b87840'], [1, '#7a4520']]} /><LG id="rd" u={[-180, -260, 160, 120]} s={[[0, '#ff8a6a'], [0.3, '#e0382a'], [0.75, '#b01f1c'], [1, '#6b0f12']]} /><LG id="yl" s={[[0, '#ffe98a'], [0.6, '#f2b42a'], [1, '#b87812']]} /><RG id="g" s={[[0, '#fff6c0', 0.95], [0.3, '#ffe07a', 0.4], [1, '#ffe07a', 0]]} /><LG id="mt" h s={[[0, '#6b7480'], [0.4, '#f2f6fa'], [1, '#7a8490']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(15, (i) => <g key={i}><rect x={i * 132} width={66} height={780} fill="#fff" opacity={0.05} />{rg(6, (j) => <path key={j} d="M0 -13Q9 -4 0 13Q-9 -4 0 -13Z" fill="#fff" opacity={0.12} transform={`translate(${i * 132 + 99} ${70 + j * 130})`} />)}</g>)}<rect y={780} width={W} height={300} fill="url(#wd)" /><rect y={780} width={W} height={10} fill="#e0a868" />{rg(6, (i) => <path key={i} d={`M0 ${822 + i * 44}Q420 ${806 + i * 44} 900 ${826 + i * 44}T1920 ${816 + i * 44}`} stroke="#5c3012" strokeWidth={3} fill="none" opacity={0.4} />)}
        <ellipse cx={X + 30} cy={948} rx={330} ry={28} fill="#3a1a08" opacity={0.5} />
        {/* biji cahaya bergerak ke paruh */}<g transform="translate(-66 -214)"><path d="M400 960L380 1158M880 960L900 1158" stroke="#8a5510" strokeWidth={17} strokeLinecap="round" /><path d="M396 1060H886" stroke="#b87812" strokeWidth={11} />{rg(6, (i) => { const k = (i + fr(t * 5)) / 6, x = lp(360, 905, k), e = i === 5 ? 1 - ss(0.3, 0.55, fr(t * 5)) : 1, f = i === 0 ? ss(0, 0.5, fr(t * 5)) : 1; return <g key={i} transform={`translate(${x} 930) scale(${e * f})`}><circle r={64} fill="url(#g)" opacity={0.8} /><ellipse rx={19} ry={14} fill="#ffe27a" /><ellipse cx={-5} cy={-4} rx={7} ry={4} fill="#fff" /></g>; })}<rect x={330} y={944} width={620} height={18} rx={9} fill="url(#mt)" />{rg(20, (i) => <rect key={i} x={344 + i * 30 + fr(t * 5 * 3) * 30} y={948} width={6} height={10} fill="#4a5460" opacity={i === 19 ? 0 : 0.8} />)}{[350, 930].map((x) => <circle key={x} cx={x} cy={962} r={21} fill="#8a3a1c" stroke="#f2c45a" strokeWidth={6} />)}</g>
        {/* tapak, kaki */}<rect x={X - 130} y={908} width={330} height={34} rx={15} fill="url(#yl)" />{rg(9, (i) => <circle key={i} cx={X - 104 + i * 35} cy={925} r={7} fill="#b01f1c" />)}{[-30, 60].map((d) => <g key={d}><path d={`M${X + d + 10} 700L${X + d} 908`} stroke="url(#yl)" strokeWidth={19} strokeLinecap="round" /><path d={`M${X + d + 10} 700L${X + d + 1} 906`} stroke="#b87812" strokeWidth={17} strokeLinecap="round" /><path d={`M${X + d - 42} 910Q${X + d} 874 ${X + d + 34} 910Z`} fill="#f2b42a" /></g>)}
        {/* badan */}<g transform={`translate(${X + 24} 720) rotate(${-an})`}><g transform="translate(-24 -100)">
          <path d="M150 -60L380 -190L400 -130L360 -120L396 -70L340 -72L350 -20L170 50Z" fill="url(#yl)" stroke="#8a5510" strokeWidth={5} /><path d="M190 -46L360 -150M200 -20L360 -90M200 10L330 -40" stroke="#b01f1c" strokeWidth={9} strokeLinecap="round" />
          <path d="M-250 -140C-240 -240 -110 -270 -40 -200C0 -160 80 -150 150 -110C230 -60 230 30 160 80C80 130 -40 130 -110 70C-160 20 -170 -40 -200 -70C-230 -86 -254 -110 -250 -140Z" fill="url(#rd)" stroke="#5c0d10" strokeWidth={6} /><path d="M-90 80C-30 130 90 130 160 76C110 90 0 90 -70 30C-110 -10 -120 -40 -150 -70C-170 -20 -150 40 -90 80Z" fill="url(#yl)" />
          <path d="M-206 -178Q-170 -226 -110 -220" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.7} /><path d="M0 -140Q90 -124 140 -76" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.5} />
          <path d="M-20 -60C60 -110 180 -70 200 20C130 50 20 50 -20 -60Z" fill="#2f7f8a" stroke="#f2c45a" strokeWidth={7} /><path d="M20 -50Q90 -66 150 -10M30 -28Q84 -34 140 14M44 -4Q84 0 118 24" stroke="#f2c45a" strokeWidth={7} fill="none" strokeLinecap="round" />{rg(6, (i) => <circle key={i} cx={-130 + i * 30} cy={-30 + i * 22 - i * i * 1.5} r={7} fill="#b01f1c" />)}
          <path d="M-246 -160L-372 -116L-240 -112Z" fill="url(#yl)" stroke="#8a5510" strokeWidth={5} /><path d="M-360 -116L-240 -112L-236 -126Z" fill="#b87812" /><circle cx={-176} cy={-160} r={32} fill="#fff3d0" stroke="#5c0d10" strokeWidth={5} /><circle cx={-182} cy={-156} r={15} fill="#16141c" /><circle cx={-188} cy={-163} r={5} fill="#fff" /><path d="M-130 -232Q-120 -290 -70 -300Q-90 -262 -84 -238ZM-96 -234Q-70 -286 -20 -280Q-50 -250 -52 -222Z" fill="url(#yl)" stroke="#8a5510" strokeWidth={5} />
          <g transform="translate(60 -148)"><rect x={-9} y={-64} width={18} height={70} fill="url(#mt)" /><g transform={`translate(0 -70) scale(${Math.cos(TAU * 2 * t)} 1)`}><path d="M0 0C-22 -20 -76 -26 -76 -60C-76 -94 -22 -84 0 -52C22 -84 76 -94 76 -60C76 -26 22 -20 0 0Z" fill="#dfe6ee" stroke="#5f6874" strokeWidth={6} /><circle cx={-46} cy={-58} r={13} fill="#5f9088" /><circle cx={46} cy={-58} r={13} fill="#5f9088" /></g></g></g><circle r={19} fill="url(#yl)" stroke="#8a5510" strokeWidth={5} /><path d="M-10 0H10" stroke="#8a5510" strokeWidth={5} /></g>
      </svg>
    </AbsoluteFill>
  );
};
