// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const r = mulberry32(44), DR = rg(120, () => [r() * 2000 - 40, r(), 0.5 + r() * 0.9, 2 + Math.floor(r() * 2)]), PD = [[520, 935, 330, 54], [1260, 1000, 300, 46], [980, 880, 170, 24], [1690, 905, 210, 30], [90, 1020, 190, 34]], HS = [[0, 360, 250], [240, 300, 210], [440, 390, 240], [1330, 330, 220], [1540, 420, 250], [1780, 340, 240]];
/** hujan naik dari lopak ke awan: titis naik, riak mengecil. */
export const Z0839UpwardRain: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#1a2150'], [0.6, '#394a8c'], [1, '#56659f']]} /><LG id="pu" s={[[0, '#7f93cc'], [1, '#2c3a78']]} /><RG id="lg" s={[[0, '#ffe9b0', 0.95], [0.25, '#ffd27a', 0.4], [1, '#ffd27a', 0]]} /><LG id="dr" s={[[0, '#fff', 0.95], [1, '#cfe0ff', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {HS.map(([x, h, w], i) => <g key={i}><path d={`M${x} 860V${860 - h}L${x + w / 2} ${860 - h - 90}L${x + w} ${860 - h}V860Z`} fill={i % 2 ? '#222b62' : '#1b2354'} /><rect x={x + w * 0.68} y={860 - h - 96} width={26} height={60} fill="#1b2354" />{rg(6, (j) => { const on = hs(i, j) > 0.42; return <g key={j}><rect x={x + 34 + (j % 2) * (w * 0.46)} y={860 - h + 30 + Math.floor(j / 2) * 92} width={50} height={60} rx={25} fill={on ? '#ffcf7a' : '#151b44'} opacity={on ? 0.85 + 0.15 * wave(t, 1 + (j % 3), hs(j, i)) : 1} /><path d={`M${x + 59 + (j % 2) * (w * 0.46)} ${860 - h + 30 + Math.floor(j / 2) * 92}v60`} stroke="#1b2354" strokeWidth={4} /></g>; })}</g>)}
        {[[260, 130, 1.5], [820, 90, 1.9], [1400, 140, 1.7], [1850, 90, 1.4]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.25)} ${y}) scale(${s})`}><path d="M-170 34a44 44 0 0 1 10-84a66 66 0 0 1 118-32a62 62 0 0 1 108 24a46 46 0 0 1 40 92Z" fill="#8d9bcb" /><path d="M-170 34a44 44 0 0 1-22-56q90 44 176 22t160-4a46 46 0 0 1-18 38Z" fill="#5d6ca8" /></g>)}
        <rect y={856} width={W} height={224} fill="#1c2352" /><path d={`M0 856H${W}`} stroke="#4a5ba0" strokeWidth={7} />{rg(40, (i) => <path key={i} d={`M${hs(i, 1) * W} ${880 + hs(i, 2) * 190}h${30 + hs(i, 3) * 60}`} stroke="#2c3776" strokeWidth={5} strokeLinecap="round" />)}
        {PD.map(([x, y, a, b], i) => <g key={i}><ellipse cx={x} cy={y} rx={a} ry={b} fill="url(#pu)" />{i === 0 && <ellipse cx={x + 120} cy={y} rx={60} ry={b * 0.7} fill="#ffdf9a" opacity={0.5 + 0.1 * wave(t, 4)} />}{rg(5, (j) => { const k = 1 - fr(t * 2 + hs(i, j)), px = x + (hs(i, j + 9) - 0.5) * a * 1.2, py = y + (hs(j, i + 5) - 0.5) * b * 0.7; return <g key={j}><ellipse cx={px} cy={py} rx={70 * k} ry={12 * k} fill="none" stroke="#eaf1ff" strokeWidth={3.5} opacity={(1 - k) * Math.min(1, k * 5)} /><ellipse cx={px} cy={py} rx={38 * k} ry={7 * k} fill="none" stroke="#eaf1ff" strokeWidth={3} opacity={(1 - k) * Math.min(1, k * 5)} /></g>; })}</g>)}
        {/* lampu jalan */}<g><circle cx={640} cy={400} r={330} fill="url(#lg)" opacity={0.85 + 0.1 * wave(t, 3)} /><path d="M632 900L636 440H644L648 900Z" fill="#10153c" /><path d="M610 900h60l8 22h-76Z" fill="#10153c" /><path d="M612 440L600 372H680L668 440Z" fill="#ffeab8" /><path d="M592 374h96l-20-30h-56Z" fill="#10153c" /><path d="M606 440h68v12h-68Z" fill="#10153c" /></g>
        {DR.map(([x, p, s, k], i) => { const u = fr(t * k + p), y = 960 - u * 830; return <g key={i} opacity={Math.min(1, u * 9, (1 - u) * 6) * (0.5 + 0.4 * s)}><path d={`M${x - 3 * s} ${y}Q${x} ${y - 11 * s} ${x + 3 * s} ${y}L${x} ${y + 62 * s}Z`} fill="url(#dr)" /><circle cx={x} cy={y} r={4.2 * s} fill="#fff" /></g>; })}
        {/* payung terbalik menadah ke bawah */}<g transform={`translate(1180 ${905 + 6 * wave(t, 2)}) rotate(${4 * wave(t, 1)})`}><ellipse cy={56} rx={150} ry={16} fill="#0c1136" opacity={0.5} /><path d="M-150-50Q0 120 150-50Q110-26 76-50Q38-26 0-50Q-38-26-76-50Q-110-26-150-50Z" fill="#e0526a" /><path d="M-76-50Q-60 24 0 34Q60 24 76-50Q38-26 0-50Q-38-26-76-50Z" fill="#f27d8c" /><path d="M0-44V-190q0-30 28-30t28 28" stroke="#f3d9a8" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
