// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const r = mulberry32(21), CX = 1290, CY = 560, R = 300, SN = rg(24, (i) => ({a: i * TAU / 24, s: 0.92 + r() * 0.3, q: r()})), FF = rg(44, () => [r() * W, 300 + r() * 720, r(), 1 + Math.floor(r() * 2), r()]), TR = rg(3, (k) => rg(9, (i) => [i * 250 + r() * 150 - 60, 34 + r() * 46 + k * 18, r()]));
const LEAF = rg(16, (i) => [i < 8 ? -20 + i * 62 : 1500 + (i - 8) * 60, 1090, (i < 8 ? 1 : -1) * (8 + r() * 46), 210 + r() * 190, r()]);
/** gerbang batu berlumut bulat di hutan dengan langit lain: permukaan berpusar, kunang-kunang. */
export const Z0816MossPortal: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#0f3b39'], [0.5, '#2d7a63'], [1, '#123c33']]} /><RG id="po" u={[CX, CY, R]} s={[[0, '#fff0fb'], [0.25, '#ff9ae0'], [0.6, '#b53bb5'], [1, '#3a1464']]} /><RG id="gl" u={[CX, CY, 760]} s={[[0.3, '#ff7bd8', 0.55], [0.6, '#ff7bd8', 0.16], [1, '#ff7bd8', 0]]} /><RG id="ff" s={[[0, '#f6ffb0'], [0.3, '#d8ff7a', 0.5], [1, '#d8ff7a', 0]]} /><clipPath id="c"><circle cx={CX} cy={CY} r={R - 6} /></clipPath><LG id="ls" s={[[0, '#d9ffcf', 0.28], [1, '#d9ffcf', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {TR.map((L, k) => <g key={k}>{L.map(([x, w, q], i) => <g key={i}><path d={`M${x - w * 0.5} -10Q${x - w * 0.3} 600 ${x - w * 1.1} 1090H${x + w * 1.1}Q${x + w * 0.3} 600 ${x + w * 0.5} -10Z`} fill={['#2a6b59', '#1c5146', '#103a33'][k]} /><path d={`M${x + w * 0.1} -10Q${x + w * 0.1} 600 ${x + w * 0.5} 1090H${x + w * 1.1}Q${x + w * 0.3} 600 ${x + w * 0.5} -10Z`} fill={x < CX ? '#e07bc8' : '#000'} opacity={x < CX ? 0.1 + k * 0.03 : 0.12} />{q > 0.35 && <path d={`M${x + w * 0.4} 0Q${x + 40 + 18 * wave(t, 1, q)} ${220 + q * 200} ${x + 110} 0`} fill="none" stroke={['#2a6b59', '#174a3f', '#0c302a'][k]} strokeWidth={9} />}</g>)}<rect width={W} height={H} fill="#4fa889" opacity={0.1} /></g>)}
        {[300, 620, 900].map((x, i) => <path key={x} d={`M${x} -20h110l-260 1100h-240Z`} fill="url(#ls)" opacity={0.6 + 0.4 * wave(t, 1, i * 0.33)} />)}
        <path d="M0 860Q500 800 900 868T1920 850V1080H0Z" fill="#1c5a44" /><rect width={W} height={H} fill="url(#gl)" opacity={0.85 + 0.15 * wave(t, 3)} />
        <circle cx={CX} cy={CY} r={R} fill="url(#po)" />
        <g clipPath="url(#c)">{rg(3, (L) => <g key={L} transform={`translate(${CX} ${CY}) rotate(${-t * 360 * (L ? 1 : 1)})`}>{rg(5, (i) => <path key={i} d={sm(rg(12, (j) => pol(0, 0, 14 + j * 28, i * TAU / 5 + j * 0.34 + L * 0.35)))} fill="none" stroke={['#ffd9f4', '#7a2aa0', '#ff8ad8'][L]} strokeWidth={[9, 30, 15][L]} opacity={[0.75, 0.35, 0.45][L]} strokeLinecap="round" />)}</g>)}<circle cx={CX + 120} cy={CY - 130} r={42} fill="#ffe9c9" opacity={0.95} /><circle cx={CX + 108} cy={CY - 138} r={12} fill="#e6b9a8" /><circle cx={CX - 130} cy={CY - 80} r={22} fill="#bff3ff" />{rg(14, (i) => { const k = fr(t * 2 + i / 14), p = pol(CX, CY, R * (1 - k), i * 2.4 + k * 3); return <circle key={i} cx={p[0]} cy={p[1]} r={6 * (1 - k) + 1} fill="#fff" opacity={Math.sin(Math.PI * k)} />; })}</g>
        {SN.map((s, i) => { const p = pol(CX, CY, R + 40, s.a), d = s.a * 180 / Math.PI; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${d}) scale(${s.s})`}><path d="M-44-44Q0-54 46-40Q56 0 44 42Q0 52-46 42Q-52 0-44-44Z" fill={s.q > 0.5 ? '#6f7f78' : '#5d6f6a'} /><path d="M-46-30Q-52 0-46 42Q-20 50-22 0T-36-40Z" fill="#ff9ae0" opacity={0.42} /><path d="M20-40Q50-42 46-10T44 42Q26 30 30 0Z" fill="#26423c" opacity={0.55} />{Math.sin(s.a) < 0.35 && <path d="M14-47Q48-44 52-8Q56 24 46 42Q34 30 38 14Q26 6 32-8Q18-20 14-47Z" fill="#7cc258" />}</g>; })}
        <path d={`M${CX - 420} 930Q${CX - 200} 850 ${CX} 890T${CX + 430} 930L${CX + 500} 1080H${CX - 520}Z`} fill="#154736" /><path d={`M${CX - 250} 905h500l60 50h-620Z`} fill="#728279" /><path d={`M${CX - 310} 955h620l70 64h-760Z`} fill="#56675f" /><path d={`M${CX - 250} 905h500l8 7h-516Z`} fill="#ffb5e6" opacity={0.6} />
        {LEAF.map(([x, y, a, l, q], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 1, q)})`}><path d={`M0 0Q${-46 - q * 20} ${-l * 0.6} 0 ${-l}Q${46 + q * 20} ${-l * 0.6} 0 0`} fill={['#0e3a30', '#14503c', '#0a2c26'][i % 3]} /><path d={`M0 0V${-l}`} stroke="#2f8060" strokeWidth={3} opacity={0.5} /></g>)}
        {FF.map(([x, y, p, k, q], i) => <circle key={i} cx={x + 60 * wave(t, k, p)} cy={y + 40 * wave(t, 1, q)} r={18} fill="url(#ff)" opacity={0.5 + 0.5 * wave(t, 2 + (i % 3), p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
