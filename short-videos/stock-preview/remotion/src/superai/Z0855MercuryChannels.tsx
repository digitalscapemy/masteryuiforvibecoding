// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const CX = 1270, CY = 540; const mk = () => { let d = `M${1960} ${CY - 420}H${CX}`; const R = [420, 330, 240, 150]; R.forEach((r, i) => { const s = i % 2, y = s ? 1 : -1; d += `A${r} ${r} 0 0 ${s ? 1 : 0} ${CX} ${CY - y * r * -1 * -1 * -1}`; if (i < 3) d += `V${CY + (s ? -1 : 1) * R[i + 1] * 1}`; }); return d; };
const arc = (r, a0, a1) => rg(61, (i) => pol(CX, CY, r, a0 + (a1 - a0) * i / 60));
const PTS = (() => { const P = [[2000, CY - 430], ...rg(8, (i) => [1960 - i * 86, CY - 430])], R = [430, 340, 250, 160], g = 0.3; let a = -Math.PI / 2, dir = -1; R.forEach((r, i) => { const e = a + dir * (TAU - g * 430 / r); P.push(...arc(r, a, e)); a = e; dir = -dir; }); const l = P[P.length - 1]; P.push([lp(l[0], CX, 0.5), lp(l[1], CY, 0.5)], [CX, CY]); return P; })();
const LN = PTS.reduce((s, p, i) => i ? s + Math.hypot(p[0] - PTS[i - 1][0], p[1] - PTS[i - 1][1]) : 0, 0), D = pl(PTS, 0), PER = LN / 9, DASH = [0.34, 0.05, 0.12, 0.49].map((k) => k * PER);
/** logam cecair mengalir dalam alur: titisan perak menyusur alur lingkaran. */
export const Z0855MercuryChannels: React.FC = () => {
  const t = useT();
  const off = -t * PER * 4, da = `${DASH[0]} ${DASH[1] + 60} ${DASH[2]} ${DASH[3] - 60}`;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[900, 380, 1400]} s={[[0, '#3a3d44'], [0.5, '#1f2126'], [1, '#0c0d10']]} /><RG id="pool" c={[0.38, 0.32, 0.75]} s={[[0, '#fff'], [0.3, '#cfd6e0'], [0.6, '#6d7684'], [0.8, '#dfe5ee'], [1, '#3b424e']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(90, (i) => <path key={i} d={`M0 ${i * 12}H${W}`} stroke="#fff" strokeWidth={1} opacity={0.025 + 0.03 * hs(i, 3)} />)}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={D} stroke="#5a5f6a" strokeWidth={66} transform="translate(2 3)" opacity={0.6} /><path d={D} stroke="#08090b" strokeWidth={62} /><path d={D} stroke="#15171b" strokeWidth={48} transform="translate(3 5)" />
          <g strokeDasharray={da} strokeDashoffset={off}><path d={D} stroke="#000" strokeWidth={50} opacity={0.6} transform="translate(4 7)" /><path d={D} stroke="#4b5260" strokeWidth={48} /><path d={D} stroke="#8f98a8" strokeWidth={40} /><path d={D} stroke="#3d4350" strokeWidth={25} transform="translate(2 4)" /><path d={D} stroke="#c3cbd8" strokeWidth={20} transform="translate(-2 -4)" /><path d={D} stroke="#fff" strokeWidth={9} transform="translate(-5 -9)" /><path d={D} stroke="#9fb4d8" strokeWidth={5} transform="translate(7 13)" opacity={0.8} /></g></g>
        <circle cx={CX} cy={CY} r={104} fill="#08090b" /><circle cx={CX} cy={CY} r={84 + 4 * wave(t, 4)} fill="url(#pool)" />{rg(3, (i) => { const k = fr(t * 4 + i / 3); return <circle key={i} cx={CX} cy={CY} r={80 * (1 - k)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6 * Math.sin(Math.PI * k)} />; })}<ellipse cx={CX - 26} cy={CY - 32} rx={28} ry={15} fill="#fff" opacity={0.9} transform={`rotate(-35 ${CX - 26} ${CY - 32})`} />
        {[[110, 110], [1810, 970], [110, 970]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={27} fill="#0a0b0d" /><circle cx={x} cy={y} r={22} fill="#7b828e" /><circle cx={x - 4} cy={y - 5} r={13} fill="#c3cbd8" opacity={0.6} /><path d={`M${x - 14} ${y - 8}L${x + 14} ${y + 8}`} stroke="#22252b" strokeWidth={5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
