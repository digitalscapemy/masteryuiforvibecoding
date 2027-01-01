// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const CX = 1230, CY = 540, HH = 420, RR = 370, K = 0.27;
const WL = rg(5, (i) => { const r = mulberry32(i + 4), a = r() * TAU, m = 0.25 + 0.5 * r(), p = r() * TAU; return (u) => { const q = Math.abs(u) * RR * m, b = a + 1.6 * u + 0.5 * Math.sin(u * 5 + p) * Math.abs(u); return [CX + q * Math.cos(b), CY - u * HH + q * Math.sin(b) * K]; }; });
/** dua kon cahaya ruang-masa dengan garis dunia: zarah menaiki garis dunia. */
export const Z0823LightCones: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[1100, 480, 1300]} s={[[0, '#2460b8'], [1, '#0c2f70']]} /><LG id="co" s={[[0, '#9fd0ff', 0.34], [1, '#9fd0ff', 0.04]]} /><LG id="co2" s={[[0, '#9fd0ff', 0.04], [1, '#9fd0ff', 0.3]]} /><RG id="g" s={[[0, '#fff'], [0.25, '#ffe9a6', 0.8], [1, '#ffd36b', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={rg(49, (i) => `M${i * 40} 0V${H}`).join('') + rg(28, (i) => `M0 ${i * 40}H${W}`).join('')} stroke="#fff" strokeWidth={1} opacity={0.09} /><path d={rg(10, (i) => `M${i * 200} 0V${H}`).join('') + rg(6, (i) => `M0 ${i * 200}H${W}`).join('')} stroke="#fff" strokeWidth={2} opacity={0.14} />
        <path d={`M${CX - 620} ${CY}L${CX} ${CY - 190}L${CX + 620} ${CY}L${CX} ${CY + 190}Z`} fill="#bfe0ff" fillOpacity={0.1} stroke="#cfe6ff" strokeWidth={3} />{rg(9, (i) => { const u = (i + 1) / 10; return <path key={i} d={`M${CX - 620 + 620 * u} ${CY - 190 * u}l620 190M${CX - 620 + 620 * u} ${CY + 190 * u}l620-190`} stroke="#cfe6ff" strokeWidth={1.5} opacity={0.35} />; })}
        {[1, -1].map((s) => <g key={s}><path d={`M${CX} ${CY}L${CX - RR} ${CY - s * HH}A${RR} ${RR * K} 0 0 ${s > 0 ? 0 : 1} ${CX + RR} ${CY - s * HH}Z`} fill={s > 0 ? 'url(#co)' : 'url(#co2)'} stroke="#eaf5ff" strokeWidth={4} />
          <ellipse cx={CX} cy={CY - s * HH} rx={RR} ry={RR * K} fill="#9fd0ff" fillOpacity={0.14} stroke="#eaf5ff" strokeWidth={4} />
          {[0.25, 0.5, 0.75].map((u) => <ellipse key={u} cx={CX} cy={CY - s * HH * u} rx={RR * u} ry={RR * u * K} fill="none" stroke="#eaf5ff" strokeWidth={2} strokeDasharray="9 8" strokeDashoffset={-s * t * 102} opacity={0.75} />)}
          {rg(20, (i) => { const a = i * TAU / 20 + s * t * TAU / 20; return <path key={i} d={`M${CX} ${CY}L${CX + RR * Math.cos(a)} ${CY - s * HH + RR * K * Math.sin(a)}`} stroke="#eaf5ff" strokeWidth={1.6} opacity={Math.sin(a) > 0 ? 0.55 : 0.2} />; })}
          {rg(3, (i) => { const u = fr(t + i / 3), v = s > 0 ? u : 1 - u; return <ellipse key={i} cx={CX} cy={CY - s * HH * v} rx={RR * v} ry={RR * v * K} fill="none" stroke="#ffe08a" strokeWidth={6} opacity={Math.sin(Math.PI * u)} />; })}</g>)}
        {WL.map((f, i) => <g key={i}><path d={sm(rg(33, (j) => f(j / 16 - 1)))} fill="none" stroke={i ? '#cfe6ff' : '#ffe08a'} strokeWidth={i ? 2.5 : 5} strokeDasharray={i ? '3 9' : undefined} strokeLinecap="round" />{rg(2, (j) => { const u = fr(t + i * 0.23 + j / 2) * 2 - 1, p = f(u); return <circle key={j} cx={p[0]} cy={p[1]} r={i ? 22 : 34} fill="url(#g)" opacity={Math.min(1, (1 - Math.abs(u)) * 8)} />; })}</g>)}
        <circle cx={CX} cy={CY} r={70 + 8 * wave(t, 3)} fill="url(#g)" /><path d={`M${CX} ${CY - HH - 92}V${CY - HH - 20}M${CX} ${CY + HH + 20}V${CY + HH + 80}`} stroke="#fff" strokeWidth={4} /><path d={`M${CX - 12} ${CY - HH - 76}L${CX} ${CY - HH - 98}L${CX + 12} ${CY - HH - 76}`} stroke="#fff" strokeWidth={4} fill="none" />
        {/* dimensi */}<g stroke="#cfe6ff" strokeWidth={2.5} fill="none"><path d={`M${CX + 470} ${CY - HH}V${CY}M${CX + 455} ${CY - HH}h30M${CX + 455} ${CY}h30M${CX + 470} ${CY}V${CY + HH}M${CX + 455} ${CY + HH}h30`} /><path d={`M${CX + 463} ${CY - HH + 16}l7-16 7 16M${CX + 463} ${CY - 16}l7 16 7-16M${CX + 463} ${CY + HH - 16}l7 16 7-16`} />{rg(7, (i) => <path key={i} d={`M${CX + 500} ${CY - HH + 60 + i * 120}h${i % 2 ? 40 : 70}`} opacity={0.6} />)}</g>
        <g stroke="#cfe6ff" strokeWidth={2.5} fill="none" opacity={0.8} transform="translate(300 830)"><circle r={90} /><circle r={60} strokeDasharray="6 7" /><path d="M-110 0H110M0-110V110" strokeWidth={1.5} /><path d="M0 0L90 0" stroke="#ffe08a" strokeWidth={5} transform={`rotate(${-t * 360})`} /></g>
      </svg>
    </AbsoluteFill>
  );
};
