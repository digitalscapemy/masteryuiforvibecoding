// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const LN = [['#e8453c', [[-60, 760], [360, 760], [560, 560], [1180, 560], [1380, 360], [1980, 360]]], ['#2f7be8', [[300, -60], [300, 360], [500, 560], [700, 760], [1340, 760], [1540, 960], [1540, 1140]]], ['#20a870', [[760, 1140], [760, 860], [960, 660], [960, 300], [1160, 100], [1980, 100]]], ['#f5a623', [[-60, 420], [600, 420], [860, 680], [1400, 680], [1620, 460], [1620, -60]]], ['#8b5cf0', [[560, -60], [560, 200], [760, 400], [1240, 400], [1640, 800], [1980, 800]]]];
const RD = (P, k = 46) => { let d = `M${P[0][0]} ${P[0][1]}`; for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i], c = P[i + 1], u = Math.hypot(a[0] - b[0], a[1] - b[1]), v = Math.hypot(c[0] - b[0], c[1] - b[1]); d += `L${b[0] + (a[0] - b[0]) * k / u} ${b[1] + (a[1] - b[1]) * k / u}Q${b[0]} ${b[1]} ${b[0] + (c[0] - b[0]) * k / v} ${b[1] + (c[1] - b[1]) * k / v}`; } const e = P[P.length - 1]; return d + `L${e[0]} ${e[1]}`; };
const SMP = LN.map(([, P]) => { const O = []; let s = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(l / 8)); for (let j = 0; j < n; j++) { let q = [lp(a[0], b[0], j / n), lp(a[1], b[1], j / n)]; O.push(q); } } O.push(P[P.length - 1]); return O.map((q, i) => { const A = O[Math.max(0, i - 4)], B = O[Math.min(O.length - 1, i + 4)]; return [(A[0] + B[0] + 2 * q[0]) / 4, (A[1] + B[1] + 2 * q[1]) / 4]; }); });
const IX = [[560, 560, 2], [1080, 560, 1], [960, 560, 2], [500, 560, 0], [700, 520, 0], [860, 680, 0], [960, 680, 2], [960, 400, 2], [1340, 400, 1], [300, 420, 2], [1300, 680, 0], [1520, 680, 2], [1620, 360, 2], [780, 560, 2], [700, 760, 1], [1100, 760, 1], [1400, 680, 1], [1180, 560, 1], [180, 760, 1], [160, 420, 1], [1160, 100, 1], [1480, 100, 1], [760, 940, 1], [1800, 360, 1], [1780, 800, 1], [1540, 1000, 1], [1100, 400, 1], [300, 180, 1], [560, 120, 1]].filter((q) => q[2] > 0);
/** garis laluan transit dengan titik data bergerak: titik berhenti dan bertukar laluan. */
export const Z0926DataTransitMap: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 540, 1150]} s={[[0, '#ffffff'], [1, '#eaeef4']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M-20 900C300 820 420 960 720 980S1200 900 1420 1010S1800 980 1960 1060V1140H-20Z" fill="#d6e9f8" />
        {LN.map(([c, P], i) => <g key={i}><path d={RD(P)} fill="none" stroke="#3b4a63" strokeWidth={24} opacity={0.1} transform="translate(4 8)" strokeLinecap="round" /><path d={RD(P)} fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" /><path d={RD(P)} fill="none" stroke={c} strokeWidth={20} strokeLinecap="round" /></g>)}
        {LN.map(([c], i) => rg(5, (j) => { const S2 = SMP[i], dir = (j % 2 ? 1 : -1), u = fr(t * 1 + j / 5 + i * 0.07), n = S2.length - 1, at = (v) => { const q = cl(v) * n, k = Math.min(n - 1, Math.floor(q)), e = q - k; return [lp(S2[k][0], S2[k + 1][0], e), lp(S2[k][1], S2[k + 1][1], e)]; }, v = dir > 0 ? u : 1 - u, H0 = at(v), TL = rg(8, (m) => at(v - dir * m * 0.005)); return <g key={`${i}${j}`}><path d={pl(TL, 0)} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} /><circle cx={H0[0]} cy={H0[1]} r={17} fill="#fff" stroke={c} strokeWidth={6} /><circle cx={H0[0]} cy={H0[1]} r={6} fill={c} /></g>; }))}
        {IX.map(([x, y, k], i) => { const pu = Math.pow(0.5 + 0.5 * wave(t, 2, hs(i, 3)), 6); return <g key={i}>{k === 2 && <circle cx={x} cy={y} r={30 + 34 * (1 - pu)} fill="none" stroke="#1c2740" strokeWidth={4} opacity={0.35 * pu} />}<circle cx={x} cy={y} r={k === 2 ? 25 : 16} fill="#1c2740" /><circle cx={x} cy={y} r={k === 2 ? 16 : 9} fill="#fff" />{k === 2 && <circle cx={x} cy={y} r={7} fill="#1c2740" opacity={0.3 + 0.7 * pu} />}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
