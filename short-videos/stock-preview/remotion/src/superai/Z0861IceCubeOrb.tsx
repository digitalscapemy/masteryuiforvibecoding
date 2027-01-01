// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const CX = 1270, CY = 520, S = 250, I = (x, y, z) => [CX + (x - y) * 0.866 * S, CY + (x + y) * 0.5 * S - z * S * 1.02 + 60];
const P = {t: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], l: [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]], r: [[1, -1, 1], [1, 1, 1], [1, 1, -1], [1, -1, -1]]}, sc = 0.78;
const rd = (Q, k = 26) => { const n = Q.length; let d = ''; Q.forEach((p, i) => { const a = Q[(i + n - 1) % n], b = Q[(i + 1) % n], u = Math.hypot(a[0] - p[0], a[1] - p[1]), v = Math.hypot(b[0] - p[0], b[1] - p[1]), A = [p[0] + (a[0] - p[0]) * k / u, p[1] + (a[1] - p[1]) * k / u], B = [p[0] + (b[0] - p[0]) * k / v, p[1] + (b[1] - p[1]) * k / v]; d += `${i ? 'L' : 'M'}${A[0]} ${A[1]}Q${p[0]} ${p[1]} ${B[0]} ${B[1]}`; }); return d + 'Z'; };
const F = (k) => P[k].map((v) => I(v[0] * sc, v[1] * sc, v[2] * sc)), OUT = [[-1, -1, 1], [1, -1, 1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, 1, 1]].map((v) => I(v[0] * sc, v[1] * sc, v[2] * sc)), BUB = rg(46, (i) => [CX + (hs(i, 1) - 0.5) * 300, CY + 40 + (hs(i, 2) - 0.5) * 380, 2 + 7 * hs(i, 3) ** 2, hs(i, 4)]);
/** orb beku dalam kiub ais mencair: titis turun, orb berdenyut. */
export const Z0861IceCubeOrb: React.FC = () => {
  const t = useT();
  const pu = 0.5 + 0.5 * wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[1180, 470, 1250]} s={[[0, '#234058'], [0.5, '#12202e'], [1, '#070c12']]} /><RG id="pl" u={[1230, 880, 820]} s={[[0, '#33485a'], [0.6, '#1b2732'], [1, '#0e151c']]} /><RG id="am" s={[[0, '#fffbe2'], [0.18, '#ffd978'], [0.45, '#ff9a2e', 0.65], [1, '#ff8a1e', 0]]} /><LG id="t" s={[[0, '#eaf9ff', 0.75], [1, '#a9dcf2', 0.45]]} /><LG id="l" s={[[0, '#bfe8f8', 0.5], [1, '#4f9cc4', 0.42]]} /><LG id="r" s={[[0, '#8cc8e4', 0.5], [1, '#28668f', 0.55]]} /><RG id="dp" c={[0.4, 0.3, 0.8]} s={[[0, '#fff'], [0.5, '#a9dcf2'], [1, '#3f86ad']]} /><clipPath id="c"><path d={rd(OUT, 30)} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1230} cy={900} rx={760} ry={190} fill="url(#pl)" /><ellipse cx={1230} cy={892} rx={760} ry={188} fill="none" stroke="#6b8aa3" strokeWidth={3} opacity={0.5} /><ellipse cx={1230} cy={890} rx={600} ry={142} fill="#000" opacity={0.18} />
        <ellipse cx={CX} cy={850} rx={430} ry={96} fill="#7fc4e2" opacity={0.28} /><path d={sm(rg(22, (i) => { const a = i / 22 * TAU, k = 1 + 0.12 * Math.sin(i * 2.3) + 0.02 * wave(t, 1, i / 7); return [CX + 20 + 420 * k * Math.cos(a), 850 + 92 * k * Math.sin(a)]; }), true)} fill="#a9dcf2" opacity={0.28} stroke="#dff6ff" strokeWidth={3} /><ellipse cx={CX} cy={868} rx={260} ry={46} fill="url(#am)" opacity={0.5 + 0.3 * pu} />
        {rg(4, (i) => { const k = fr(t * 2 + i * 0.25 + 0.06), x = [CX - 300, CX + 250, CX + 40, CX - 120][i], y = [862, 866, 900, 896][i]; return <g key={i}><ellipse cx={x} cy={y} rx={10 + 90 * k} ry={3 + 20 * k} fill="none" stroke="#eafaff" strokeWidth={3} opacity={(1 - k) * 0.8} /><ellipse cx={x} cy={y} rx={6 + 50 * k} ry={2 + 11 * k} fill="none" stroke="#eafaff" strokeWidth={2.5} opacity={(1 - k) * 0.7} /></g>; })}
        <g clipPath="url(#c)"><rect x={CX - 400} y={CY - 400} width={800} height={900} fill="#1e5878" opacity={0.55} /><path d={pl([I(-sc, -sc, -sc), I(sc, -sc, -sc), I(sc, sc, -sc), I(-sc, sc, -sc)])} fill="#bfe8f8" opacity={0.16} /><path d={pl([I(-sc, -sc, sc), I(-sc, -sc, -sc), I(sc, -sc, -sc)], 0) + pl([I(-sc, -sc, -sc), I(-sc, sc, -sc)], 0)} stroke="#dff6ff" strokeWidth={4} opacity={0.35} fill="none" />
          <circle cx={CX} cy={CY + 54} r={290 + 30 * pu} fill="url(#am)" opacity={0.85} /><circle cx={CX} cy={CY + 54} r={78} fill="#ffe9ac" /><circle cx={CX} cy={CY + 54} r={78} fill="url(#am)" /><ellipse cx={CX} cy={CY + 54} rx={112} ry={30} fill="none" stroke="#ffdf9a" strokeWidth={4} transform={`rotate(${t * 180} ${CX} ${CY + 54})`} /><ellipse cx={CX} cy={CY + 54} rx={112} ry={30} fill="none" stroke="#ffdf9a" strokeWidth={4} transform={`rotate(${90 + t * 180} ${CX} ${CY + 54})`} /></g>
        <path d={rd(F('l'))} fill="url(#l)" /><path d={rd(F('r'))} fill="url(#r)" /><path d={rd(F('t'))} fill="url(#t)" />
        <g clipPath="url(#c)">{BUB.map(([x, y, q, p], i) => <circle key={i} cx={x} cy={y} r={q} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeWidth={1.5} opacity={0.5 + 0.3 * wave(t, 1, p)} />)}<g stroke="#fff" fill="none" strokeWidth={3} opacity={0.6}><path d={`M${CX - 170} ${CY - 20}l60 46 10 70 54 30M${CX - 110} ${CY + 26}l-44 60M${CX + 180} ${CY + 60}l-50 60 8 54-46 40M${CX + 130} ${CY + 120}l56 30M${CX - 60} ${CY - 130}l70 20 30 34 76-10`} /></g><path d={`M${CX - 190} ${CY + 10}l40-130 60 26-30 150Z`} fill="#fff" opacity={0.2} /></g>
        <path d={rd(OUT, 30)} fill="none" stroke="#e6f8ff" strokeWidth={7} opacity={0.85} /><path d={pl([I(-sc + 0.06, sc, sc), I(sc, sc, sc), I(sc, -sc + 0.06, sc)], 0) + pl([I(sc, sc, sc), I(sc, sc, -sc + 0.08)], 0)} stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.9} />
        {rg(4, (i) => { const k = fr(t * 2 + i * 0.25), x = [CX - 300 + 132, CX + 250 - 66, CX + 40, CX - 110][i], y0 = [CY + 20, CY + 50, CY + 150, CY + 110][i], y1 = [846, 850, 880, 880][i], run = ss(0, 0.8, k), y = k < 0.8 ? lp(y0, y1 - 90, run) : lp(y1 - 90, y1, ((k - 0.8) / 0.2) ** 2), z = 11 * Math.min(1, k * 6) * (k > 0.97 ? (1 - k) * 33 : 1); return <path key={i} d={`M${x} ${y - z * 2.4}Q${x + z * 1.2} ${y} ${x} ${y + z}Q${x - z * 1.2} ${y} ${x} ${y - z * 2.4}Z`} fill="url(#dp)" />; })}
      </svg>
    </AbsoluteFill>
  );
};
