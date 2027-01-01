// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X0 = 420, X1 = 1500, Y = 640, PT = 268;
const Cloud = ({x, y, s, f = '#fff'}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-190 40a52 52 0 0 1 20-98a84 84 0 0 1 150-44a76 76 0 0 1 128 34a56 56 0 0 1 60 108Z" fill={f} /></g>;
const Ring = ({x, half}) => <g fill="none" strokeLinecap="butt">{[[46, '#8f5a1f'], [36, '#f2b84a'], [12, '#ffe9ae']].map(([w, c], i) => <path key={i} d={`M${x} ${Y - 250}A92 250 0 0 ${half} ${x} ${Y + 210}`} stroke={c} strokeWidth={w} />)}</g>;
/** kereta api masuk satu gelang keluar gelang lain: gerabak meluncur, awan hanyut. */
export const Z0848PortalTrain: React.FC = () => {
  const t = useT();
  const m = fr(t) * PT * 4 * 1;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#7cc3ee'], [0.55, '#cdeaf7'], [1, '#ffe6cf']]} /><clipPath id="c"><path d={`M${X0} ${Y - 250}A92 250 0 0 1 ${X0} ${Y + 210}H${X0}V${H}H${X1}V${Y + 210}A92 250 0 0 1 ${X1} ${Y - 250}V0H${X0}Z`} /></clipPath><clipPath id="c2"><rect x={X0} width={X1 - X0} height={H} /></clipPath><RG id="p" s={[[0, '#fff'], [0.45, '#ffb7e2', 0.95], [1, '#8f6be8', 0.95]]} /><LG id="r" s={[[0, '#f2644c'], [1, '#b8323a']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={960} cy={520} r={430} fill="#fff" opacity={0.25} />
        {rg(6, (i) => <Cloud key={i} x={fr(i / 6 + t) * 2500 - 300} y={360 + (i % 3) * 110} s={0.55 + (i % 3) * 0.14} f="#eaf6fd" />)}
        {[X0, X1].map((x, i) => <g key={x}><ellipse cx={x} cy={Y - 20} rx={92} ry={230} fill="url(#p)" />{rg(4, (j) => { const k = i ? 1 - fr(t * 2 + j / 4) : fr(t * 2 + j / 4); return <ellipse key={j} cx={x} cy={Y - 20} rx={92 * k} ry={230 * k} fill="none" stroke="#fff" strokeWidth={6} opacity={Math.sin(Math.PI * k) * 0.8} />; })}<Ring x={x} half={i ? 1 : 0} /></g>)}
        <g clipPath="url(#c2)"><path d={`M${X0} ${Y + 106}H${X1}`} stroke="#6b5140" strokeWidth={10} />{rg(44, (i) => { const x = X0 - 60 + i * 30; return <rect key={i} x={x} y={Y + 110} width={16} height={12} fill="#8a6a52" />; })}
          {rg(10, (i) => { const x = X0 - PT * 4 - 150 + i * PT + m, k = i % 4; return x > X0 - 300 && x < X1 + 260 && <g key={i} transform={`translate(${x} ${Y + 3 * wave(t, 8, i * 0.25 * 0)})`}>
            <rect x={-142} y={64} width={30} height={10} fill="#3a2b2a" /><rect x={-122} y={-74} width={244} height={150} rx={k === 3 ? 20 : 16} fill={k === 3 ? '#2f6fb5' : 'url(#r)'} /><rect x={-130} y={-88} width={260} height={24} rx={12} fill={k === 3 ? '#1f4f8a' : '#8d2430'} /><rect x={-122} y={28} width={244} height={13} fill="#ffd98a" />
            {k === 3 ? <g><path d="M122-46h40q26 0 26 32v90h-66Z" fill="#2f6fb5" /><path d="M134-32h26q14 0 14 20v14h-40Z" fill="#fff3c9" /><rect x={-70} y={-130} width={34} height={46} rx={6} fill="#1f4f8a" /><rect x={-78} y={-142} width={50} height={16} rx={8} fill="#ffd98a" /><circle cx={184} cy={34} r={13} fill="#fff3c9" />{[-70, 0].map((a) => <rect key={a} x={a - 26} y={-44} width={52} height={50} rx={10} fill="#fff3c9" />)}<circle cx={-18} cy={-18} r={12} fill="#9ad8e6" /></g> : [-78, 0, 78].map((a, j) => <g key={a}><rect x={a - 30} y={-46} width={60} height={56} rx={12} fill="#fff3c9" />{(j + k) % 2 === 0 && <g><rect x={a - 14} y={-22} width={28} height={26} rx={7} fill="#9fb3c8" /><circle cx={a - 6} cy={-11} r={3.5} fill="#1f4f8a" /><circle cx={a + 6} cy={-11} r={3.5} fill="#1f4f8a" /></g>}</g>)}
            {[-78, 78].map((a) => <g key={a} transform={`translate(${a} 82) rotate(${t * 360 * 6})`}><circle r={24} fill="#3a2b2a" /><circle r={15} fill="#d9b06b" /><path d="M-15 0H15M0-15V15" stroke="#3a2b2a" strokeWidth={4} /></g>)}</g>; })}</g>
        {[X0, X1].map((x, i) => <Ring key={x} x={x} half={i ? 0 : 1} />)}
        {rg(7, (i) => <Cloud key={i} x={60 + i * 300} y={Y + 230 + (i % 2) * 46 + 10 * wave(t, 1, i * 0.2)} s={1.15 + (i % 3) * 0.16} f={i % 2 ? '#fff' : '#f3f9fd'} />)}<rect y={Y + 300} width={W} height={200} fill="#fff" />
        {rg(18, (i) => { const k = fr(t * 2 + hs(i, 1)), b = i % 2, x = (b ? X1 : X0) + (hs(i, 2) - 0.5) * 260 * (0.4 + k), y = Y - 20 + (hs(i, 3) - 0.5) * 560, R = 11 * Math.sin(Math.PI * k); return <path key={i} d={`M${x} ${y - R * 1.6}L${x + R * 0.4} ${y - R * 0.4}L${x + R * 1.6} ${y}L${x + R * 0.4} ${y + R * 0.4}L${x} ${y + R * 1.6}L${x - R * 0.4} ${y + R * 0.4}L${x - R * 1.6} ${y}L${x - R * 0.4} ${y - R * 0.4}Z`} fill="#fff6cf" />; })}
      </svg>
    </AbsoluteFill>
  );
};
