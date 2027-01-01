// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const X = 1130, LY = [250, 440, 630], DX = [256, 128, 64], GX = rg(3, (L) => rg(2 ** L, (k) => X + (k * 2 - (2 ** L - 1)) * DX[L] * (L ? 1 : 1) * (L === 0 ? 0 : 1))), NX = (L, k) => X + (2 * k + 1 - 2 ** L) * 512 / 2 ** L;
const pth8 = (j) => { const b = [j & 1, (j >> 1) & 1, (j >> 2) & 1]; let k = 0; const P = [[NX(0, 0), 120], [NX(0, 0), LY[0] - 34]]; for (let L = 0; L < 3; L++) { const s = b[L] ? 1 : -1, d = 512 / 2 ** (L + 1); const x0 = NX(L, k); P.push([x0 + s * 52, LY[L] + 6], [x0 + s * d, LY[L] + 104]); k = k * 2 + b[L]; if (L < 2) P.push([NX(L + 1, k), LY[L + 1] - 34]); } P.push([P[P.length - 1][0], 860]); return {P, k, b}; }, PT = rg(8, pth8), TM = [0, 0.1, 0.17, 0.27, 0.32, 0.39, 0.49, 0.54, 0.61, 0.71, 0.86];
/** guli melalui get logik kayu: guli jatuh, suis berayun. */
export const Z0912MarbleLogicGates: React.FC = () => {
  const t = useT();
  const tilt = (L, k) => { let s = -1, v = -1; const u = fr(t); let ang = null; const ev = []; for (let j = 0; j < 8; j++) { let q = 0; for (let m = 0; m < L; m++) q = q * 2 + PT[j].b[m]; if (q === k) ev.push([j / 8 + TM[1 + L * 3 + (L ? 0 : 0) + 1] * 0.36, PT[j].b[L]]); } let st = -1; ev.forEach(([e, b]) => { for (const o of [-1, 0]) { const x = u - (e + o); if (x > -0.5 && x < 1) 0; } }); let a = -1; const n = ev.length; let best = -9, bi = 0; ev.forEach(([e], i) => { let d = fr(u - e); if (best === -9 || d < best) { best = d; bi = i; } }); const cur = ev[bi][1] ? 1 : -1; return lp(cur, -cur, ss(0.002, 0.03, best)) * 1; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#e9e2cf'], [1, '#cfc4a6']]} /><LG id="bd" u={[520, 80, 1700, 980]} s={[[0, '#e6bd88'], [0.5, '#d6a468'], [1, '#bd8548']]} /><LG id="gt" s={[[0, '#7d9a5c'], [1, '#4b6636']]} />{[['#ffe0c4', '#ff7a3c', '#a33508'], ['#d9f0ff', '#3f8fe0', '#123f86'], ['#fff6d0', '#f5b82e', '#9a6205'], ['#e0ffe9', '#3fb57a', '#0f5c38']].map((q, i) => <RG key={i} id={`m${i}`} c={[0.36, 0.32, 0.75]} s={[[0, '#fff'], [0.2, q[0]], [0.55, q[1]], [1, q[2]]]} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect x={530} y={70} width={1230} height={950} rx={34} fill="#5d4420" opacity={0.3} transform="translate(18 26)" /><rect x={530} y={70} width={1230} height={950} rx={34} fill="#9a6a36" /><rect x={530} y={62} width={1230} height={950} rx={34} fill="url(#bd)" />{rg(13, (i) => <path key={i} d={`M540 ${110 + i * 72}q300 ${i % 2 ? 22 : -20} 620 0t590 0`} stroke="#a87440" strokeWidth={4} fill="none" opacity={0.35} />)}{[[568, 100], [1722, 100], [568, 974], [1722, 974]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={14} fill="#8d9298" /><path d={`M${x - 9} ${y}h18`} stroke="#4b5056" strokeWidth={4} /></g>)}
        <path d={`M${X - 70} 62h140l-34 74h-72Z`} fill="#7a4f26" /><path d={`M${X - 46} 62h92l-22 60h-48Z`} fill="#3f2812" />
        {rg(3, (L) => rg(2 ** L, (k) => rg(2, (b) => { const x = NX(L, k), s = b ? 1 : -1, d = 512 / 2 ** (L + 1); return <g key={`${L}${k}${b}`}><path d={`M${x + s * 62} ${LY[L] + 34}L${x + s * d} ${LY[L] + 128}`} stroke="#8a5a2a" strokeWidth={15} strokeLinecap="round" transform="translate(4 7)" opacity={0.5} /><path d={`M${x + s * 62} ${LY[L] + 34}L${x + s * (d - (L === 2 ? 24 : 22))} ${LY[L] + 112}`} stroke="#f0d2a4" strokeWidth={15} strokeLinecap="round" /></g>; })))}
        {rg(9, (i) => <rect key={i} x={X - 512 + i * 128 - 9} y={758} width={18} height={196} rx={6} fill="#8a5a2a" />)}<rect x={X - 521} y={940} width={1042} height={22} rx={8} fill="#7a4f26" />{rg(8, (k) => { const j = PT.findIndex((p) => p.k === k), d = fr(t - (j / 8 + 0.86 * 0.36)), on = Math.exp(-d * 9); return <g key={k}><rect x={X - 512 + k * 128 + 12} y={764} width={104} height={174} fill="#5d3b1a" opacity={0.45} /><rect x={X - 512 + k * 128 + 12} y={896} width={104} height={42} fill="#fff2b8" opacity={0.15 + 0.85 * on} /></g>; })}
        {PT.map(({P}, j) => { const u = fr(t - j / 8) / 0.36; if (u > 1.25) return null; const v = Math.min(u, 0.9999) * TM[10] / TM[10]; let i = 1; while (i < P.length - 1 && TM[i] < v * 0.86) i++; const e = cl((v * 0.86 - TM[i - 1]) / (TM[i] - TM[i - 1])), g = i === P.length - 1 ? e * e : e, x = lp(P[i - 1][0], P[i][0], e), y = lp(P[i - 1][1], P[i][1], g), o = u > 1 ? 1 - (u - 1) / 0.25 : Math.min(1, u * 20); return <g key={j} opacity={o}><circle cx={x + 7} cy={y + 12} r={23} fill="#4d3212" opacity={0.35} /><circle cx={x} cy={y} r={24} fill={`url(#m${j % 4})`} /></g>; })}
        {rg(3, (L) => rg(2 ** L, (k) => { const a = tilt(L, k), x = NX(L, k); return <g key={`${L}${k}`} transform={`translate(${x} ${LY[L] + 30})`}><g transform={`rotate(${a * 24})`}><path d="M-60 -6H60V12H-60Z" fill="#33471f" opacity={0.5} transform="translate(5 9)" /><rect x={-60} y={-9} width={120} height={20} rx={9} fill="url(#gt)" /><path d="M-8 -52H8V0H-8Z" fill="url(#gt)" /><rect x={-60} y={-9} width={120} height={6} rx={3} fill="#a9c484" /></g><circle r={17} fill="#f0d2a4" /><circle r={8} fill="#8a5a2a" /></g>; }))}
      </svg>
    </AbsoluteFill>
  );
};
