// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const LF = Array.from({length: 84}, (_, i) => [(i % 14) * 150 + (Math.floor(i / 14) % 2) * 75 - 20, Math.floor(i / 14) * 190 + 40]), r = mulberry32(2), ST = Array.from({length: 26}, () => [r() * 150 - 75, r() * 170 - 85, 1.5 + r() * 3]);
/** rumah jam dinding kayu dengan pintu ke angkasa: pintu buka, burung keluar, pemberat turun. */
export const Z0822CuckooPortal: React.FC = () => {
  const t = useT();
  const X = 640, u = fr(t * 2 + 0.45), o = ss(0.1, 0.24, u) * (1 - ss(0.76, 0.9, u)), b = ss(0.2, 0.34, u) * (1 - ss(0.66, 0.78, u)), pk = b * Math.max(0, wave(u, 7)), pa = 20 * wave(t, 8);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="d"><path d={`M${X - 75} 400V290a75 75 0 0 1 150 0V400Z`} /></clipPath><LG id="w" h s={[[0, '#a65f2e'], [0.5, '#bd7238'], [1, '#8a4a22']]} /><LG id="sp" s={[[0, '#1b1450'], [1, '#6a3fa0']]} /></defs>
        <rect width={W} height={H} fill="#e3ab2f" />
        {LF.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} fill="#d1951f"><path d="M0 70V-10" stroke="#d1951f" strokeWidth={6} /><path d="M0-50Q30-20 0 10Q-30-20 0-50ZM4 40Q50 30 54-10Q10-6 4 40ZM-4 40Q-50 30-54-10Q-10-6-4 40Z" /></g>)}
        <g transform="translate(22 26)" opacity={0.22}><path d={`M${X - 330} 380L${X} 110L${X + 330} 380L${X + 280} 420V780H${X - 280}V420Z`} /></g>
        {/* rantai dan pemberat */}{[-120, 120].map((x, i) => { const L = 900 + (i ? -1 : 1) * 70 * Math.cos(TAU * t); return <g key={i}><path d={`M${X + x} 760V${L}`} stroke="#5d4a1e" strokeWidth={9} strokeDasharray="12 7" /><path d={`M${X + x - 30} ${L}q30-22 60 0l-8 84q-22 42-44 0Z`} fill="#4d3018" />{[18, 42, 66].map((y) => <path key={y} d={`M${X + x - 27} ${L + y}q13 16 27 0q13 16 27 0`} stroke="#7d5430" strokeWidth={7} fill="none" />)}</g>; })}
        <g transform={`rotate(${pa} ${X} 740)`}><rect x={X - 6} y={740} width={12} height={210} fill="#7d4a22" /><path d={`M${X} 900q66 20 52 76q-52 20-52 66q0-46-52-66q-14-56 52-76Z`} fill="#2f6b4a" /><path d={`M${X} 916V1020`} stroke="#7fc08c" strokeWidth={5} /></g>
        {/* rumah */}<rect x={X - 270} y={370} width={540} height={400} fill="url(#w)" />{[440, 510, 580, 650, 720].map((y) => <path key={y} d={`M${X - 270} ${y}H${X + 270}`} stroke="#7c411c" strokeWidth={5} opacity={0.7} />)}
        <path d={`M${X - 345} 404L${X} 112L${X + 345} 404L${X + 300} 446L${X} 196L${X - 300} 446Z`} fill="#24543c" /><path d={`M${X - 345} 404L${X} 112L${X + 345} 404L${X + 330} 418L${X} 138L${X - 330} 418Z`} fill="#4f9468" /><path d={`M${X - 262} 392L${X} 180L${X + 262} 392Z`} fill="#8a4a22" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${X} 0) scale(${s} 1)`}><path d="M300 440Q390 520 322 620Q280 560 300 440Z" fill="#2f6b4a" /><path d="M296 600Q370 690 300 780Q262 700 296 600Z" fill="#4f9468" /><path d="M306 470L322 600M300 630L304 750" stroke="#183c2a" strokeWidth={5} /><circle cx={292} cy={600} r={15} fill="#d9432f" /><circle cx={314} cy={612} r={13} fill="#ef6a4a" /></g>)}
        {/* portal */}<path d={`M${X - 92} 408V290a92 92 0 0 1 184 0V408Z`} fill="#5b2f14" /><g clipPath="url(#d)"><rect x={X - 80} y={200} width={160} height={210} fill="url(#sp)" />{ST.map((s, i) => <circle key={i} cx={X + s[0]} cy={305 + s[1]} r={s[2]} fill="#fff" opacity={0.6 + 0.4 * wave(t, 3, i * 0.2)} />)}<circle cx={X + 34} cy={270} r={20} fill="#ffb35c" /><ellipse cx={X + 34} cy={270} rx={36} ry={8} fill="none" stroke="#ffe2a8" strokeWidth={4} transform={`rotate(-20 ${X + 34} 270)`} /></g>
        {[-1, 1].map((s) => <g key={s} transform={`translate(${X + s * 75} 0) scale(${s * lp(1, -0.72, o)} 1)`}><path d="M0 402V290Q-2 218-75 215V402Z" fill={o > 0.58 ? '#c98a4c' : '#d9432f'} /><path d="M-14 386V300Q-16 250-60 240V386Z" fill={o > 0.58 ? '#a86a34' : '#b3301f'} /><circle cx={-60} cy={316} r={6} fill="#ffd36b" /></g>)}
        {b > 0.02 && <g transform={`translate(${X} ${372 + 30 * b}) scale(${0.35 + 0.75 * b}) rotate(${10 * pk})`}><path d="M-10 40V92M10 40V92" stroke="#caa04a" strokeWidth={7} /><rect x={-46} y={84} width={92} height={12} rx={6} fill="#caa04a" /><path d="M-62-10Q-50-84 10-84Q72-80 66-14Q58 48 0 50Q-50 46-62-10Z" fill="#3fa7a0" /><path d="M-52 6Q-110-10-120-40Q-76-40-50-30Z" fill="#2b7f7c" /><path d={`M-34-10Q-8-50 34-14Q14 34-28 24Z`} fill="#7fd6c8" transform={`rotate(${-34 * pk} -30 0)`} /><path d={`M58-44L104 ${-40 - 12 * pk}L60-30Z`} fill="#ffb02e" /><path d={`M58-34L98 ${-26 + 16 * pk}L58-22Z`} fill="#e8891c" /><circle cx={34} cy={-46} r={13} fill="#fff6dd" /><circle cx={36} cy={-46} r={6} fill="#1b1a1f" />{rg(3, (i) => <path key={i} d={`M${-2 + i * 10} -82q${-8 + i * 8}-24 ${-10 + i * 12}-34`} stroke="#d9432f" strokeWidth={7} strokeLinecap="round" />)}</g>}
        {b > 0.3 && rg(3, (i) => { const k = fr(u * 6 + i / 3); return <path key={i} d={`M${X + 130 + k * 90} ${350 - 40 * k}q16 20 0 ${50 + 30 * k}`} stroke="#8e2c1c" strokeWidth={8} strokeLinecap="round" fill="none" opacity={Math.sin(Math.PI * k) * b} />; })}
        {/* muka jam */}<circle cx={X} cy={590} r={134} fill="#5b2f14" /><circle cx={X} cy={590} r={118} fill="#fff3d3" />{rg(12, (i) => { const a = pol(X, 590, 103, i * TAU / 12), c = pol(X, 590, i % 3 ? 90 : 78, i * TAU / 12); return <path key={i} d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`} stroke="#5b2f14" strokeWidth={i % 3 ? 6 : 12} strokeLinecap="round" />; })}<path d={`M${X} 604V520`} stroke="#1f4a36" strokeWidth={13} strokeLinecap="round" transform={`rotate(${t * 360} ${X} 590)`} /><path d={`M${X} 608V502`} stroke="#d9432f" strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 1440} ${X} 590)`} /><circle cx={X} cy={590} r={13} fill="#1f4a36" />
        <path d={`M${X - 290} 760H${X + 290}v28H${X - 290}Z`} fill="#24543c" /><path d={`M${X - 290} 760H${X + 290}v9H${X - 290}Z`} fill="#4f9468" />
      </svg>
    </AbsoluteFill>
  );
};
