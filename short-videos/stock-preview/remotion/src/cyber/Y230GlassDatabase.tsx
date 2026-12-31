import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tingkap kaca berwarna: silinder pangkalan data delima dengan rekahan bercahaya yang membocorkan sinar ambar. */
const R = mulberry32(230);
const CX = 1300, CY = 540;
type P = {d: string; c: string; k: number; p: number};
const PANES: P[] = [];
const pt = (a: number, r: number) => `${(CX + Math.cos(a) * r * 1.02).toFixed(0)} ${(CY + Math.sin(a) * r).toFixed(0)}`;
const NA = 24;
const jit = Array.from({length: 6}, () => Array.from({length: NA}, () => (R() - 0.5)));
[0, 1, 2, 3, 4].forEach((r) => Array.from({length: NA}, (_, i) => {
  const rad = [300, 420, 570, 780, 1100, 1700], A = (k: number, q: number) => pt(((k + (q % 2) * 0.5) / NA) * 6.2832 + jit[q][k % NA] * 0.09, rad[q] + jit[q][k % NA] * 46);
  const j = (i + 1) % NA, col = [['#0f4fb8', '#1a6fd4', '#0c3f96'], ['#1a6fd4', '#1f8fb8', '#0f4fb8'], ['#0c3f96', '#16337a', '#1f8fb8'], ['#123072', '#0d2558', '#17458c'], ['#0b1c47', '#102a63', '#0d2558']][r];
  PANES.push({d: `M${A(i, r)}L${A(j === 0 ? 0 : j, r)}L${A(i, r + 1)}Z`, c: col[Math.floor(R() * 3)], k: 1 + Math.floor(R() * 2), p: R()}, {d: `M${A(j, r)}L${A(i, r + 1)}L${A(j, r + 1)}Z`, c: col[Math.floor(R() * 3)], k: 1 + Math.floor(R() * 2), p: R()});
}));
const RUB = ['#c2183c', '#e0304a', '#9c0f30', '#d8485a', '#b01535'];
const band = (y: number, h: number, n: number, s: number) => Array.from({length: n}, (_, i) => { const x0 = -230 + (460 * i) / n, x1 = -230 + (460 * (i + 1)) / n, e = (x: number) => 62 * Math.sqrt(Math.max(0, 1 - (x / 230) ** 2)); return {d: `M${x0} ${y + e(x0)}Q${(x0 + x1) / 2} ${y + e((x0 + x1) / 2) + 2} ${x1} ${y + e(x1)}L${x1} ${y + h + e(x1)}Q${(x0 + x1) / 2} ${y + h + e((x0 + x1) / 2) + 2} ${x0} ${y + h + e(x0)}Z`, c: RUB[(i * 3 + s) % 5], p: i / n + s * 0.2}; });
const BODY = [...band(-240, 140, 5, 0), ...band(-80, 140, 6, 2), ...band(80, 140, 5, 4)];

export const Y230GlassDatabase: React.FC = () => {
  const t = useT(), g = 0.75 + 0.25 * wave(t, 2), LEAD = '#14110f';
  return (
    <AbsoluteFill style={{background: '#0b0a0d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sun" gradientUnits="userSpaceOnUse" cx={CX + 40} cy={CY + 30} r="760"><stop offset="0" stopColor="#ffd56a" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ff9a2e" stopOpacity="0.45" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
          <linearGradient id="lft" x1="0" x2="1"><stop offset="0" stopColor="#060812" stopOpacity="0.9" /><stop offset="0.42" stopColor="#060812" stopOpacity="0.35" /><stop offset="0.6" stopColor="#060812" stopOpacity="0" /></linearGradient>
          <linearGradient id="gls" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.45" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.28" /></linearGradient>
          <pattern id="tx" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M6 10q8 -6 14 2M34 26q8 5 16 -2M12 44q7 -5 13 3M44 52q6 -5 12 0" stroke="#fff" strokeWidth="2" fill="none" opacity="0.16" /></pattern>
        </defs>
        {PANES.map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={LEAD} strokeWidth={9} strokeLinejoin="round" />)}
        {PANES.map((p, i) => { const o = 0.3 * Math.max(0, wave(t, p.k, p.p)); return o < 0.02 ? null : <path key={i} d={p.d} fill="#bfe4ff" opacity={o} />; })}
        <rect width={W} height={H} fill="url(#sun)" opacity={g * 0.85} />
        {/* sinar ambar bocor melalui celah */}
        {[-34, -12, 10, 31, 55, 150, 172, 194].map((a, i) => <path key={a} transform={`translate(${CX + 30} ${CY + 40}) rotate(${a + 3 * wave(t, 1, i * 0.2)})`} d="M60 -6L1500 -60V60L60 6Z" fill="#ffc64a" opacity={0.17 + 0.1 * wave(t, 2, i * 0.17)} />)}
        <path d={PANES.slice(0, 96).map((p) => p.d).join('')} fill="none" stroke={LEAD} strokeWidth={8} strokeLinejoin="round" />
        <rect width={W} height={H} fill="url(#lft)" />
        <g transform={`translate(${CX} ${CY})`}>
          <path d="M-250 -240C-250 -340 250 -340 250 -240V220C250 320 -250 320 -250 220Z" fill={LEAD} />
          {BODY.map((b, i) => <g key={i}><path d={b.d} fill={b.c} stroke={LEAD} strokeWidth={9} strokeLinejoin="round" /><path d={b.d} fill="#ffb0a8" opacity={0.06 + 0.24 * Math.max(0, wave(t, 1, b.p))} /><path d={b.d} fill="url(#gls)" /></g>)}
          {[-80, 80].map((y) => <path key={y} d={`M-230 ${y}Q-230 ${y + 0} -200 ${y + 32}C-120 ${y + 70} 120 ${y + 70} 200 ${y + 32}L230 ${y}V${y - 20}L200 ${y + 10}C120 ${y + 48} -120 ${y + 48} -200 ${y + 10}L-230 ${y - 20}Z`} fill="#e8a52c" stroke={LEAD} strokeWidth={7} />)}
          {/* penutup elips berkelopak */}
          {Array.from({length: 10}, (_, i) => { const a = (i / 10) * 6.2832, b = ((i + 1) / 10) * 6.2832, q = (r: number, x: number) => `${(Math.cos(x) * 230 * r).toFixed(0)} ${(-240 + Math.sin(x) * 62 * r).toFixed(0)}`; return <g key={i}><path d={`M${q(0.4, a)}L${q(1, a)}Q${q(1.05, (a + b) / 2)} ${q(1, b)}L${q(0.4, b)}Z`} fill={i % 2 ? '#ff7a68' : '#f0465a'} stroke={LEAD} strokeWidth={7} strokeLinejoin="round" /><path d={`M${q(0.4, a)}L${q(1, a)}L${q(1, b)}L${q(0.4, b)}Z`} fill="#fff" opacity={0.08 + 0.22 * Math.max(0, wave(t, 2, i / 10))} /></g>; })}
          <ellipse cy={-240} rx={92} ry={25} fill="#ffc64a" stroke={LEAD} strokeWidth={7} />
          {/* rekahan */}
          <path d="M20 -180L-34 -90L28 -44L-24 40L46 92L-6 190L64 246L112 180L74 96L120 40L64 -40L98 -110Z" fill="#ffe9a4" stroke={LEAD} strokeWidth={9} strokeLinejoin="round" /><path d="M20 -180L-34 -90L28 -44L98 -110ZM-24 40L46 92L74 96L120 40Z" fill="#ffc64a" stroke={LEAD} strokeWidth={6} strokeLinejoin="round" /><path d="M20 -180L-34 -90L28 -44L-24 40L46 92L-6 190L64 246L112 180L74 96L120 40L64 -40L98 -110Z" fill="#fff" opacity={0.18 + 0.4 * g} />
        </g>
        {/* serpihan kaca melayang keluar */}
        {Array.from({length: 14}, (_, i) => { const u = (t * 2 + i / 14) % 1, a = -0.9 + (i % 7) * 0.33 + (i % 2) * 2.7, r = 120 + u * 620, s = (16 + (i % 4) * 8) * Math.sin(Math.PI * u); return <path key={i} transform={`translate(${CX + 40 + Math.cos(a) * r} ${CY + 30 + Math.sin(a) * r * 0.7}) rotate(${i * 60 + 180 * u}) scale(${s / 20})`} d="M-14 -16L16 -8L8 18L-16 10Z" fill={i % 3 ? '#ffd56a' : '#ff7a68'} stroke={LEAD} strokeWidth={3.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
