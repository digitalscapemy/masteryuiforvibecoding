// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const CX = 640, CY = 560, r = mulberry32(26), DOT = rg(260, (i) => { const q = Math.sqrt(r()), arm = i % 2; return [q, arm * Math.PI + q * 5 + (r() - 0.5) * 1.1, 1.5 + r() * 4.5, i % 5]; }), SM = rg(40, () => [r(), r(), 3 + r() * 8, 1 + Math.floor(r() * 2)]);
/** cawan kopi dengan kosmos berpusar: pusaran krim bintang, wap. */
export const Z0844CosmicCoffee: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#5b3524'], [1, '#2c1710']]} /><RG id="sc" u={[CX - 90, CY - 110, 520]} s={[[0, '#fffaf0'], [0.7, '#ece0cf'], [1, '#c8b49c']]} /><RG id="co" u={[CX, CY, 262]} s={[[0, '#ffe0f4'], [0.14, '#b98af0'], [0.45, '#3a2a86'], [0.8, '#1b1146'], [1, '#2b1420']]} /><RG id="core" s={[[0, '#fff'], [0.3, '#ffe7c4', 0.8], [1, '#ffb0e0', 0]]} /><filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={12} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(7, (i) => <g key={i}><path d={`M0 ${i * 160 + 10}H${W}`} stroke="#1c0e09" strokeWidth={6} opacity={0.6} />{rg(4, (j) => <path key={j} d={`M0 ${i * 160 + 40 + j * 32}q480 ${hs(i, j) * 40 - 20} 960 0t960 0`} stroke="#7d4c33" strokeWidth={3} fill="none" opacity={0.35} />)}</g>)}
        <ellipse cx={CX + 40} cy={CY + 54} rx={452} ry={446} fill="#100604" opacity={0.55} filter="url(#bl)" />
        <circle cx={CX} cy={CY} r={430} fill="url(#sc)" /><circle cx={CX} cy={CY} r={396} fill="none" stroke="#b79d80" strokeWidth={5} opacity={0.6} /><circle cx={CX} cy={CY} r={340} fill="#c9b59c" opacity={0.55} />
        {/* sudu */}<g transform={`translate(${CX} ${CY}) rotate(28)`}><path d="M-60 376H300" stroke="#6e5b46" strokeWidth={20} strokeLinecap="round" opacity={0.35} transform="translate(8 14)" /><path d="M-60 376H300" stroke="#d9a64c" strokeWidth={17} strokeLinecap="round" /><ellipse cx={-104} cy={376} rx={64} ry={38} fill="#d9a64c" /><ellipse cx={-106} cy={373} rx={48} ry={26} fill="#9a6b22" /><path d="M-50 371H290" stroke="#ffe7a8" strokeWidth={4} strokeLinecap="round" /></g>
        {/* pemegang dan cawan */}<path d={`M${CX + 250} ${CY - 100}q150-76 176 34q12 96-150 104`} fill="none" stroke="#a8937b" strokeWidth={48} strokeLinecap="round" transform="translate(6 10)" /><path d={`M${CX + 250} ${CY - 100}q150-76 176 34q12 96-150 104`} fill="none" stroke="#fffaf0" strokeWidth={44} strokeLinecap="round" />
        <circle cx={CX + 12} cy={CY + 20} r={306} fill="#7d6650" opacity={0.5} /><circle cx={CX} cy={CY} r={300} fill="#fffaf0" /><circle cx={CX} cy={CY} r={276} fill="#d9c7b0" /><circle cx={CX} cy={CY} r={262} fill="url(#co)" />
        <g transform={`translate(${CX} ${CY}) rotate(${-t * 360})`}>{rg(2, (k) => <g key={k} transform={`rotate(${k * 180})`}>{[[46, '#8f6be0', 0.35], [26, '#f5a6dc', 0.45], [10, '#fff0dc', 0.7]].map(([w, f, a], j) => <path key={j} d={sm(rg(16, (i) => pol(0, 0, 12 + i * 15.5, i * 0.335)))} fill="none" stroke={f} strokeWidth={w} strokeLinecap="round" opacity={a} />)}</g>)}{DOT.map(([q, a, z, k], i) => <circle key={i} cx={q * 246 * Math.cos(a)} cy={q * 246 * Math.sin(a)} r={z * (1.2 - q * 0.5)} fill={['#fff', '#ffd9a0', '#bcd4ff', '#ffb8e6', '#fff'][k]} />)}</g>
        <circle cx={CX} cy={CY} r={90} fill="url(#core)" opacity={0.9 + 0.1 * wave(t, 3)} /><path d={`M${CX - 232} ${CY - 90}A248 248 0 0 1 ${CX - 40} ${CY - 246}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.35} /><circle cx={CX} cy={CY} r={262} fill="none" stroke="#1a0b10" strokeWidth={9} opacity={0.45} />
        {SM.map(([p, q, z, k], i) => { const u = fr(t * k + p), a = q * TAU, x = CX + 170 * Math.cos(a) + 130 * u + 46 * Math.sin(TAU * (u * 1.5 + q)), y = CY + 130 * Math.sin(a) - 620 * u, R = z * Math.sin(Math.PI * u) * 1.5; return <path key={i} d={`M${x} ${y - R * 1.6}L${x + R * 0.4} ${y - R * 0.4}L${x + R * 1.6} ${y}L${x + R * 0.4} ${y + R * 0.4}L${x} ${y + R * 1.6}L${x - R * 0.4} ${y + R * 0.4}L${x - R * 1.6} ${y}L${x - R * 0.4} ${y - R * 0.4}Z`} fill={['#fff4cf', '#ffc9ea', '#cfe0ff'][i % 3]} opacity={0.95} />; })}
        {[[1330, 830, 20], [1410, 880, -40], [1290, 920, 80], [1480, 810, 130]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cx={5} cy={9} rx={36} ry={25} fill="#100604" opacity={0.5} /><ellipse rx={36} ry={25} fill="#7a4322" /><ellipse cx={-6} cy={-7} rx={22} ry={11} fill="#a8673b" /><path d="M-34 0Q-12-10 0 0T34 0" stroke="#34180b" strokeWidth={6} fill="none" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
