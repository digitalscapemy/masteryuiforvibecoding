import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kincir air kolam tilapia waktu senja, pandang rendah: dua roda berputar melempar air, riak dan pantulan. */
const WL = 650, WHEEL = [{x: 1010, y: 600, s: 1}, {x: 1480, y: 590, s: 0.96}];
const SPRAY = (() => { const r = mulberry32(77); return Array.from({length: 330}, (_, i) => ({w: i % 2, a: r(), v: 0.55 + r() * 0.75, sp: r() - 0.5, k: 3 + Math.floor(r() * 3), p: r(), s: 3 + r() * 8, d: r() > 0.2 ? 1 : -1})); })();
const DASH = (() => { const r = mulberry32(31); return Array.from({length: 190}, () => { const q = r() ** 1.6; return {y: WL + 12 + q * 420, x: r() * W, l: 40 + q * 260 * (0.4 + r()), p: r(), k: 1 + Math.floor(r() * 2), h: 2 + q * 9}; }); })();
const PALMS = [[90, 610, 1.1, 20], [205, 616, 0.8, -16], [1790, 612, 1, -24], [640, 620, 0.5, 12], [1660, 618, 0.62, 10]];

export const F014FishPondAerator: React.FC = () => {
  const t = useT();
  const Wheel: React.FC<{x: number; y: number; s: number; p: number}> = ({x, y, s, p}) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`rotate(${360 * 5 * t + p})`}>
      {Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M-6 -20L-9 -96H9L6 -20Z" fill="#1c6f86" /><path d="M-40 -96L-32 -176H32L40 -96Z" fill="#e9f3f1" /><path d="M8 -96L12 -176H32L40 -96Z" fill="#a9cdd0" />{[-22, -7, 8, 23].map((k) => [0, 1].map((q) => <circle key={k + '-' + q} cx={k} cy={-118 - q * 28} r={5} fill="#2b7a90" />))}</g>)}
      <circle r={98} fill="none" stroke="#1c6f86" strokeWidth={13} /><circle r={34} fill="#134f63" /><circle r={15} fill="#f7b84b" />
    </g></g>);
  return (
    <AbsoluteFill style={{background: '#f3a878'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f14s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f4d72" /><stop offset="0.45" stopColor="#6d8ea6" /><stop offset="0.78" stopColor="#f3b98a" /><stop offset="1" stopColor="#ffdf9e" /></linearGradient>
          <linearGradient id="f14w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c78c" /><stop offset="0.16" stopColor="#8ea9a9" /><stop offset="0.5" stopColor="#2d7084" /><stop offset="1" stopColor="#0e3548" /></linearGradient>
          <linearGradient id="f14f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="1" stopColor="#d8f0f0" stopOpacity="0" /></linearGradient>
          <linearGradient id="f14m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9f3f" /><stop offset="1" stopColor="#b9501d" /></linearGradient>
          <clipPath id="f14c"><rect width={W} height={WL + 14} /></clipPath><radialGradient id="f14h"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={WL + 4} fill="url(#f14s)" />
        {[[300, 150, 1.2, 0], [1000, 90, 0.9, 0.3], [1500, 210, 1.3, 0.6], [760, 270, 0.8, 0.8]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + 40 * wave(t, 1, p)} ${y}) scale(${s})`} d="M-260 8C-160 -14 -90 -22 0 -16C80 -34 190 -12 280 6C180 18 -160 22 -260 8Z" fill={i % 2 ? '#ffd2a6' : '#f0a68a'} opacity={0.5} />)}
        <path d="M0 580C200 500 330 540 520 500C700 460 820 540 1020 520C1240 490 1380 430 1580 490C1720 530 1820 510 1920 540V660H0Z" fill="#8a94a4" opacity={0.75} /><path d="M0 610C240 570 500 600 760 584C1080 566 1400 590 1920 580V660H0Z" fill="#47685f" />
        {PALMS.map(([x, y, s, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#20413f"><path d={`M-8 40C-4 -60 ${b * 0.4} -150 ${b - 4} -230H${b + 6}C${b * 0.5 + 10} -150 8 -60 10 40Z`} />{[-170, -145, -115, -85, -55, -28, 0, 22].map((a, k) => <path key={k} transform={`translate(${b} -230) rotate(${a + 4 * wave(t, 2, i * 0.2 + k * 0.07)})`} d="M0 0C40 -26 90 -20 128 22C120 18 112 24 104 12C96 20 88 14 80 6C70 16 62 8 54 2C40 12 20 8 0 8Z" />)}</g>)}
        {/* pondok pam di tebing */}
        <g transform="translate(400 606)"><path d="M-70 20V-62H80V20Z" fill="#6b4a3d" /><path d="M-100 -56L5 -118L112 -56Z" fill="#3d2a2b" /><rect x={-20} y={-40} width={44} height={34} fill="#ffd37a" opacity={0.85 + 0.12 * wave(t, 3)} /></g>
        <path d={`M0 632C400 618 900 640 1300 626C1600 618 1800 634 ${W} 628V${WL + 8}H0Z`} fill="#2c4a38" />
        <rect y={WL} width={W} height={H - WL} fill="url(#f14w)" />
        {DASH.map((d, i) => { const o = 0.5 + 0.5 * wave(t, d.k, d.p); return <path key={i} d={`M${d.x - d.l} ${d.y}Q${d.x} ${d.y - d.h} ${d.x + d.l} ${d.y}Q${d.x} ${d.y + d.h * 0.6} ${d.x - d.l} ${d.y}Z`} transform={`translate(${30 * wave(t, 1, d.p + 0.2)} 0)`} fill={i % 3 ? '#ffd9a4' : '#0f3a4c'} opacity={o * (i % 3 ? 0.42 : 0.5)} />; })}
        {/* riak dari roda */}
        {WHEEL.map((w, q) => Array.from({length: 6}, (_, i) => { const u = (4 * t + i / 6 + q * 0.08) % 1; return <ellipse key={q + '-' + i} cx={w.x} cy={WL + 40 + 60 * u} rx={150 + 620 * u} ry={18 + 120 * u} fill="none" stroke="#fff4de" strokeWidth={9 * (1 - u) + 1} opacity={0.5 * Math.sin(Math.PI * u)} />; }))}
        {/* ikan tilapia di permukaan */}
        {[[330, 850, 0.1, 1], [620, 960, 0.45, -1], [820, 850, 0.7, 1]].map(([x, y, p, d], i) => { const u = (t + p) % 1, a = Math.sin(Math.PI * Math.min(1, u * 2.5)) * (u < 0.4 ? 1 : 0), xx = x + d * (u * 200 - 40); return a > 0.01 ? <g key={i}><g transform={`translate(${xx} ${y + 26 * (1 - a)}) scale(${d} 1)`} opacity={Math.min(1, a * 3)}><path d="M-90 10C-60 -30 20 -40 70 4C78 10 74 16 66 18C10 24 -50 22 -90 10Z" fill="#4e6f77" /><path d="M-60 -6C-40 -40 10 -46 34 -18C0 -28 -30 -24 -60 -6Z" fill="#2c4a55" /><path d="M-84 8C-116 -14 -124 -10 -118 14C-108 14 -96 16 -84 10Z" fill="#2c4a55" /><circle cx={50} cy={0} r={5} fill="#fff" /><circle cx={51} cy={0} r={3} fill="#111" /></g>{[0, 1].map((k) => <ellipse key={k} cx={xx} cy={y + 26} rx={(70 + k * 60) * (0.6 + u)} ry={(12 + k * 9) * (0.6 + u)} fill="none" stroke="#fff1d6" strokeWidth={4} opacity={a * 0.7} />)}</g> : null; })}
        {/* pantulan */}
        <g opacity={0.22}><g transform={`translate(0 ${2 * WL + 66}) scale(1 -1)`}>{WHEEL.map((w, i) => <Wheel key={i} {...w} p={i * 22} />)}</g></g>
        {/* rangka + pelampung + motor */}
        <path d="M1010 598H1480" stroke="#33444c" strokeWidth={18} /><path d="M1010 593H1480" stroke="#b5c6c8" strokeWidth={5} />
        <g clipPath="url(#f14c)">{WHEEL.map((w, i) => <Wheel key={i} {...w} p={i * 22} />)}</g>
        <g><path d="M1120 666L1190 560M1370 666L1300 560M1100 640H1390" stroke="#33444c" strokeWidth={13} strokeLinecap="round" />
          <rect x={1172} y={520} width={146} height={104} rx={22} fill="url(#f14m)" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1192 + i * 26} 530V612`} stroke="#8e3a14" strokeWidth={6} opacity={0.6} />)}<rect x={1206} y={496} width={78} height={30} rx={8} fill="#33444c" /><path d="M1180 536Q1190 528 1220 528" stroke="#ffe0ad" strokeWidth={6} fill="none" strokeLinecap="round" />
          {[[1140, 1], [1350, 1]].map(([x], i) => <g key={i} transform={`translate(${x} ${660 + 4 * wave(t, 3, i * 0.3)})`}><path d="M-92 -20H76C100 -20 106 0 92 16C80 32 -70 32 -90 20C-108 6 -108 -20 -92 -20Z" fill="#2c78a0" /><path d="M-86 -16H70C82 -16 88 -8 86 0H-96C-98 -8 -94 -16 -86 -16Z" fill="#7fc2da" /></g>)}</g>
        {/* tirai air */}
        {WHEEL.map((w, i) => <g key={i} transform={`translate(${w.x} ${WL - 12})`}><ellipse cy={6} rx={250} ry={52} fill="url(#f14h)" />{[-1, 1].map((d) => <path key={d} d={`M${d * 60} 26C${d * 120} ${-150 - 20 * wave(t, 10, i * 0.3)} ${d * 210} ${-150 + 18 * wave(t, 10, 0.4)} ${d * (d > 0 ? 290 : 230)} 34C${d * 210} ${10 + 10 * wave(t, 15)} ${d * 120} 20 ${d * 60} 26Z`} fill="url(#f14f)" opacity={d > 0 ? 0.62 : 0.4} />)}
          {Array.from({length: 11}, (_, k) => <circle key={k} cx={-220 + k * 44} cy={20 + 10 * wave(t, 6, k * 0.37)} r={12 + 6 * wave(t, 7, k * 0.23)} fill="#fff" opacity={0.6} />)}</g>)}
        {SPRAY.map((d, i) => { const w = WHEEL[d.w], u = (d.k * t + d.p) % 1, vx = d.d * (120 + 260 * d.v), x = w.x + d.d * 60 + vx * u + d.sp * 60, y = WL - 20 - d.a * 90 - 700 * d.v * u * (1 - u) + 50 * u; return <circle key={i} cx={x} cy={y} r={d.s * Math.sin(Math.PI * u) ** 0.6} fill={i % 4 ? '#fff' : '#ffe2b4'} opacity={0.88} />; })}
      </svg>
    </AbsoluteFill>
  );
};
