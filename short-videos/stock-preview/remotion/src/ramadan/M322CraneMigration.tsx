import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Burung jenjang berformasi V di atas gunung berkabus, dakwat sumi di atas kertas. */
const Crane: React.FC<{x: number; y: number; s: number; t: number; ph: number; o?: number}> = ({x, y, s, t, ph, o = 1}) => {
  const f = wave(t, 5, ph), g = wave(t, 5, ph - 0.09), bob = -g * 9;
  // sayap: dua sendi
  const w = (d: number, col: string, tip: string) => { const ex = -20 * d + 34, ey = -96 * f * 0.9 - 26, tx = -90 * d - 10, ty = ey - 118 * g - 8; return (
    <g><path d={`M46 -8C${ex + 34} ${ey * 0.7} ${ex + 16} ${ey - 6} ${ex} ${ey}C${ex - 40} ${ey - 20} ${tx + 40} ${ty + 6} ${tx} ${ty}C${tx + 20} ${ty + 30} ${ex - 40} ${ey + 46} ${ex - 34} ${ey + 52}C${ex - 40} 12 -50 10 -60 12Z`} fill={col} />
      {Array.from({length: 7}, (_, i) => { const u = i / 6, bx = tx + (ex - tx) * u, by = ty + (ey - ty) * u; return <path key={i} d={`M${bx} ${by}Q${bx - 16} ${by + 22} ${bx - 34 + u * 10} ${by + 42 + u * 14}Q${bx + 6} ${by + 34} ${bx + 14} ${by + 12}Z`} fill={tip} />; })}</g>); };
  return (
    <g transform={`translate(${x} ${y + bob * s}) scale(${s})`} opacity={o}>
      {w(0.5, '#6f7378', '#3c4046')}
      <path d="M-66 4C-130 10 -190 20 -236 22L-236 27C-180 30 -120 24 -66 16Z" fill="#33363b" />
      <path d="M-70 6C-40 -20 40 -26 74 -6C40 26 -40 26 -70 6Z" fill="#f4f0e6" stroke="#2a2c31" strokeWidth={4} /><path d="M-70 6C-40 26 40 26 74 -6C40 10 -30 14 -70 6Z" fill="#9b9d9f" opacity={0.7} />
      <path d="M66 -10C110 -20 150 -8 206 -24" stroke="#24262b" strokeWidth={13} fill="none" strokeLinecap="round" /><ellipse cx={208} cy={-25} rx={14} ry={9} fill="#24262b" /><path d="M218 -29L262 -28L218 -20Z" fill="#4a4d52" /><path d="M200 -33q8 -6 15 1l-6 5Z" fill="#c23a2c" />
      <path d="M-68 4L-104 -4L-96 14Z" fill="#24262b" />
      {w(1, '#f7f4ec', '#24262b')}<path d={`M46 -8C${50} ${-60 * f - 18} ${36} ${-86 * f - 22} ${14} ${-86 * f - 26}`} stroke="#2a2c31" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};
const ridge = (sd: number, y: number, a: number) => { const r = mulberry32(sd), p = Array.from({length: 6}, () => r()); let d = ''; for (let x = -20; x <= W + 20; x += 10) d += `${d ? 'L' : 'M'}${x} ${(y - a * (0.5 + 0.5 * Math.sin(x / (190 + 60 * p[0]) + p[1] * 6)) * (0.6 + 0.4 * Math.sin(x / 420 + p[2] * 6)) - a * 0.22 * Math.abs(Math.sin(x / 74 + p[3] * 6)) - 7 * Math.sin(x / 23 + p[4] * 6)).toFixed(1)}`; return d; };
export const M322CraneMigration: React.FC = () => {
  const t = useT(), r = mulberry32(9);
  const V: [number, number, number, number][] = [[1500, 330, 1.05, 0], [1262, 232, 0.72, 0.12], [1222, 470, 0.84, 0.2], [1060, 166, 0.52, 0.3], [968, 592, 0.62, 0.36], [890, 118, 0.4, 0.44], [742, 676, 0.48, 0.52], [744, 86, 0.3, 0.6], [560, 730, 0.36, 0.7], [622, 62, 0.23, 0.76]];
  return (
    <AbsoluteFill style={{background: '#efe8d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[1, 2, 3, 4].map((i) => <linearGradient key={i} id={`i${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={[0, 480, 600, 730, 850][i]} x2="0" y2={[0, 820, 900, 1010, 1090][i]}><stop offset="0" stopColor={['', '#8d9294', '#62676b', '#3a3e43', '#1c1e22'][i]} stopOpacity={0.9} /><stop offset="0.55" stopColor={['', '#a9acab', '#84888a', '#5a5e63', '#33363b'][i]} stopOpacity="0.42" /><stop offset="1" stopColor="#efe8d8" stopOpacity="0" /></linearGradient>)}
          <radialGradient id="mo"><stop offset="0.72" stopColor="#efe8d8" /><stop offset="0.78" stopColor="#c9c5b8" stopOpacity="0.9" /><stop offset="1" stopColor="#c9c5b8" stopOpacity="0" /></radialGradient>
          <linearGradient id="mi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe8d8" stopOpacity="0" /><stop offset="0.5" stopColor="#efe8d8" stopOpacity="0.95" /><stop offset="1" stopColor="#efe8d8" stopOpacity="0" /></linearGradient>
          <radialGradient id="ds"><stop offset="0" stopColor="#6f7478" stopOpacity="0.34" /><stop offset="0.75" stopColor="#6f7478" stopOpacity="0.16" /><stop offset="1" stopColor="#6f7478" stopOpacity="0" /></radialGradient>
          <filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.6" numOctaves="2" seed="3" /><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.9 -0.42" /></filter>
        </defs>
        <rect width={W} height={H} fill="#efe8d8" />
        {Array.from({length: 16}, (_, i) => <ellipse key={i} cx={r() * W + wave(t, 1, i * 0.07) * 46} cy={r() * 520} rx={260 + r() * 260} ry={50 + r() * 70} fill="url(#ds)" opacity={0.5} />)}
        <circle cx={420} cy={340} r={230} fill="url(#mo)" />
        {[1, 2, 3, 4].map((i) => <g key={i}>
          <path d={`${ridge(i * 7 + 1, [0, 700, 800, 910, 1030][i], [0, 270, 230, 200, 150][i])}V${H + 20}H-20Z`} fill={`url(#i${i})`} transform={`translate(${wave(t, 1, i * 0.1) * i * 4} 0)`} />
          <path d={ridge(i * 7 + 1, [0, 700, 800, 910, 1030][i], [0, 270, 230, 200, 150][i])} fill="none" stroke={['', '#6f7478', '#4a4e53', '#2a2d31', '#111317'][i]} strokeWidth={i * 1.6 + 1} strokeDasharray="150 9 60 18 230 7" opacity={0.6} transform={`translate(${wave(t, 1, i * 0.1) * i * 4} 0)`} />
          {i < 4 && [0, 1].map((q) => { const x = (((t + q * 0.5 + i * 0.17) % 1) * 2900) - 900; return <ellipse key={q} cx={x} cy={[0, 740, 850, 960][i]} rx={760} ry={70} fill="url(#mi)" opacity={Math.sin((((t + q * 0.5 + i * 0.17) % 1)) * Math.PI)} />; })}
          <rect x={-20} y={[0, 700, 810, 920, 1040][i]} width={W + 40} height={110} fill="url(#mi)" opacity={i < 4 ? 0.75 : 0} /></g>)}
        {/* pain */}
        <g transform="translate(1730 1090)"><path d="M-10 0C-30 -110 30 -170 0 -260C-20 -320 -70 -340 -110 -390L-96 -396C-50 -350 10 -340 22 -270C50 -170 6 -110 30 0Z" fill="#17181c" />{[[-120, -400, 1.1], [-20, -350, 1.3], [60, -260, 1.15], [-70, -250, 0.9], [90, -160, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.15) * 7} ${y}) scale(${s})`}>{Array.from({length: 26}, (_, k) => { const a = -180 + k * 7.2; return <path key={k} transform={`rotate(${a + wave(t, 2, i * 0.2 + k * 0.03) * 3})`} d="M14 0L98 -3" stroke={k % 3 ? '#1c1e22' : '#54595d'} strokeWidth={4.5} strokeLinecap="round" />; })}</g>)}</g>
        {V.map(([x, y, s, p], i) => <Crane key={i} x={x + wave(t, 1, p) * 26} y={y + wave(t, 1, p + 0.3) * 12} s={s} t={t} ph={-p} o={0.55 + 0.45 * Math.min(1, s)} />)}
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={120 + r() * 420} cy={560 + r() * 260} r={1.5 + r() * 5} fill="#33363b" opacity={0.25} />)}
        <rect width={W} height={H} filter="url(#pp)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
