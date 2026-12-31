import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Spirometer insentif: tiga bebola naik bergilir ikut kekuatan nafas, kemudian turun. Kaca lutsinar atas meja klinik. */
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const COL = [['#ffd36b', '#f59b1f', '#a85a06'], ['#7fe3c0', '#19a77f', '#075c49'], ['#ff9c9c', '#e5405a', '#861931']];
const r = mulberry32(3);
const AIR = Array.from({length: 42}, () => ({k: Math.floor(r() * 3), x: (r() - 0.5) * 100, p: r(), s: 2 + r() * 4}));
const BOKEH = Array.from({length: 18}, () => ({x: r() * W, y: r() * 620, r: 40 + r() * 110, p: r()}));

export const D205SpirometerBalls: React.FC = () => {
  const t = useT(), c = (t * 2 + 0.33) % 1;
  const lift = (i: number) => sm(0.06 + i * 0.13, 0.22 + i * 0.13, c) * (1 - sm(0.62 + (2 - i) * 0.05, 0.8 + (2 - i) * 0.05, c));
  const unit = (ref: boolean) => (
    <g>
      {[0, 1, 2].map((i) => {
        const x = 300 + i * 176, h = lift(i), y = 690 - h * (430 - i * 10) + (h > 0.9 ? wave(t, 20, i * 0.3) * 4 : 0);
        return (
          <g key={i}>
            <rect x={x - 76} y={150} width={152} height={626} rx={66} fill="url(#tube)" />
            {Array.from({length: 6}, (_, k) => <path key={k} d={`M${x + 32} ${270 + k * 80}h30`} stroke="#5f8ea8" strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}
            <circle cx={x} cy={y} r={63} fill={`url(#b${i})`} /><ellipse cx={x - 22} cy={y - 28} rx={18} ry={11} fill="#fff" opacity={0.85} transform={`rotate(-30 ${x - 22} ${y - 28})`} />
            <path d={`M${x - 40} ${y + 38}A56 56 0 0 0 ${x + 40} ${y + 38}`} stroke="#fff" strokeWidth={5} opacity={0.35} fill="none" />
            {!ref && AIR.filter((a) => a.k === i).map((a, k) => {const u = (t * 6 + a.p) % 1; return <circle key={k} cx={x + a.x} cy={760 - u * 560} r={a.s} fill="#fff" opacity={h * Math.sin(u * Math.PI) * 0.8} />;})}
            <rect x={x - 62} y={172} width={16} height={560} rx={8} fill="#fff" opacity={0.7} /><rect x={x + 52} y={200} width={7} height={500} rx={3} fill="#fff" opacity={0.5} />
            <rect x={x - 76} y={150} width={152} height={626} rx={66} fill="none" stroke="#7db4cc" strokeWidth={4} opacity={0.8} />
          </g>
        );
      })}
      <path d="M190 740H764C792 740 806 760 806 786V820C806 842 790 854 770 854H184C164 854 148 842 148 820V786C148 760 162 740 190 740Z" fill="url(#base)" /><path d="M176 762H780" stroke="#fff" strokeWidth={7} opacity={0.8} strokeLinecap="round" />
      <path d="M196 168C200 122 236 112 280 112H672C718 112 754 122 758 168C700 186 254 186 196 168Z" fill="url(#base)" /><path d="M236 132H700" stroke="#fff" strokeWidth={6} opacity={0.8} strokeLinecap="round" />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#dff1f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfe1ee" /><stop offset="0.6" stopColor="#e6f5f8" /><stop offset="1" stopColor="#f8fdfd" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7fcfd" /><stop offset="1" stopColor="#a9cfdd" /></linearGradient>
          <linearGradient id="tube" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#8fc4da" stopOpacity="0.6" /><stop offset="0.2" stopColor="#e9f8fc" stopOpacity="0.35" /><stop offset="0.75" stopColor="#d6eff7" stopOpacity="0.28" /><stop offset="1" stopColor="#6fabc6" stopOpacity="0.65" /></linearGradient>
          <linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3fafc" /><stop offset="1" stopColor="#6fb0cc" /></linearGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.35" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5eaf1" stopOpacity="0.55" /><stop offset="0.6" stopColor="#c0dde8" stopOpacity="1" /></linearGradient>
          <linearGradient id="hs" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="60"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8dbdd1" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#27566b" stopOpacity="0.55" /><stop offset="1" stopColor="#27566b" stopOpacity="0" /></radialGradient>
          {COL.map((c2, i) => <radialGradient key={i} id={`b${i}`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={c2[0]} /><stop offset="0.5" stopColor={c2[1]} /><stop offset="1" stopColor={c2[2]} /></radialGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOKEH.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 18} cy={b.y} r={b.r} fill="url(#bk)" opacity={0.5 + 0.2 * wave(t, 1, b.p * 3)} />)}
        <rect y={806} width={W} height={280} fill="url(#tb)" />
        <g transform="translate(60 26)">
          <g transform="translate(0 1712) scale(1 -1)">{unit(true)}</g>
          <rect x={-60} y={846} width={W} height={240} fill="url(#fd)" />
          <ellipse cx={478} cy={858} rx={420} ry={26} fill="url(#sh)" />
          {/* hos beralun */}
          {Array.from({length: 46}, (_, i) => {
            const u = i / 45, q = (a: number, b: number, c2: number, d: number) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c2 + u ** 3 * d;
            const x = q(790, 980, 1030, 890), y = q(800, 860, 560, 420) + 0 * TAU, dx = q(790, 980, 1030, 890) - ((v) => (1 - v) ** 3 * 790 + 3 * (1 - v) ** 2 * v * 980 + 3 * (1 - v) * v * v * 1030 + v ** 3 * 890)(u + 0.01), dy = q(800, 860, 560, 420) - ((v) => (1 - v) ** 3 * 800 + 3 * (1 - v) ** 2 * v * 860 + 3 * (1 - v) * v * v * 560 + v ** 3 * 420)(u + 0.01);
            return <rect key={i} x={-8} y={-29} width={15} height={58} rx={7} fill={i % 2 ? '#e9f6fa' : '#9cc8d9'} transform={`translate(${x} ${y}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})`} stroke="#7fb1c6" strokeWidth={1.5} />;
          })}
          <g transform="translate(886 408) rotate(-24)"><rect x={-30} y={-126} width={60} height={136} rx={16} fill="url(#base)" stroke="#6da6bf" strokeWidth={3} /><rect x={-40} y={-26} width={80} height={24} rx={10} fill="#3d92b8" /><ellipse cy={-122} rx={28} ry={9} fill="#4d7f95" /></g>
          {unit(false)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
