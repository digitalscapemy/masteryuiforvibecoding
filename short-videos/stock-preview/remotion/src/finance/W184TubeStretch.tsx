import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gradient licin pastel: tiub ubat gigi digulung semakin pendek dengan kunci loyang; berus lalu di bawah, setiap satu dapat pes yang semakin sedikit. */
const r = mulberry32(84), X = 1290, NY = 800, K = 5, GAP = 620;
const BB = Array.from({length: 16}, () => ({x: r() * W, y: r() * H, s: 22 + r() * 90, p: r()}));
const ez = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * v * (v * (v * 6 - 15) + 10); };
const HUE = [['#ff9db8', '#e0527c'], ['#8fd3ff', '#3a92d8'], ['#ffd28a', '#ee9a2c'], ['#a9e6c0', '#45b07c'], ['#c9b2ff', '#8460d6']];
const SIZE = [1, 0.8, 0.6, 0.42, 0.26];

const Dab: React.FC<{s: number; g: number}> = ({s, g}) => {
  if (g <= 0.01) return null;
  const w = 150 * (0.35 + 0.65 * s) * (0.3 + 0.7 * g), h = 62 * (0.45 + 0.55 * s) * g;
  const d = `M${-w / 2} 0C${-w / 2 - 14} ${-h * 0.62} ${-w * 0.34} ${-h * 0.95} ${-w * 0.2} ${-h * 0.72}C${-w * 0.12} ${-h * 1.14} ${w * 0.08} ${-h * 1.14} ${w * 0.14} ${-h * 0.76}C${w * 0.2} ${-h * 1.3} ${w * 0.4} ${-h * 1.36} ${w * 0.42} ${-h * 0.9}C${w / 2 + 10} ${-h * 0.62} ${w / 2 + 10} ${-h * 0.2} ${w / 2} 0Z`;
  return <g><path d={d} fill="url(#ps)" /><path d={`M${-w * 0.45} ${-h * 0.3}C${-w * 0.25} ${-h * 0.72} ${-w * 0.05} ${-h * 0.2} ${w * 0.12} ${-h * 0.5}S${w * 0.38} ${-h * 0.4} ${w * 0.45} ${-h * 0.6}`} stroke="#33c3bd" strokeWidth={h * 0.17} strokeLinecap="round" fill="none" /><ellipse cx={-w * 0.24} cy={-h * 0.62} rx={w * 0.09} ry={h * 0.09} fill="#fff" /></g>;
};

export const W184TubeStretch: React.FC = () => {
  const t = useT(), s = t * K, n = Math.min(K - 1, Math.floor(s)), u = s - n;
  // u: 0–0.45 picit, 0.5–1 berus bergerak ke kiri
  const press = ez(u / 0.45), move = ez((u - 0.5) / 0.5);
  // isi tiub: 1 -> 0 sepanjang 5 picitan, kembali penuh semasa gerakan terakhir
  const roll = n < K - 1 ? (n + press) / K : ((K - 1 + press) / K) * (1 - ez((u - 0.5) / 0.48));
  const top = 150 + roll * 400, hw = 150 - roll * 26 + Math.sin(Math.PI * Math.min(1, u / 0.45)) * 7;
  const turns = roll * 720, rr = 26 + roll * 34;
  const shoulder = 690;
  const tube = `M${X - 168} ${top}L${X - hw} ${shoulder - 60}C${X - hw} ${shoulder - 14} ${X - 74} ${shoulder} ${X - 58} ${shoulder + 26}H${X + 58}C${X + 74} ${shoulder} ${X + hw} ${shoulder - 14} ${X + hw} ${shoulder - 60}L${X + 168} ${top}Z`;
  const brushY = 872;
  return (
    <AbsoluteFill style={{background: '#dff1f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0e4" /><stop offset=".5" stopColor="#dff3f1" /><stop offset="1" stopColor="#c4dcf6" /></linearGradient>
          <radialGradient id="bb" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" stopOpacity=".65" /><stop offset=".6" stopColor="#fff" stopOpacity=".08" /><stop offset=".9" stopColor="#ffc9b0" stopOpacity=".3" /><stop offset="1" stopColor="#8fd8e8" stopOpacity=".8" /></radialGradient>
          <linearGradient id="tb" gradientUnits="userSpaceOnUse" x1={X - 168} y1="0" x2={X + 168} y2="0"><stop offset="0" stopColor="#ff8a5c" /><stop offset=".24" stopColor="#ffd9c2" /><stop offset=".42" stopColor="#ff9c70" /><stop offset=".8" stopColor="#f26a3d" /><stop offset="1" stopColor="#c94a22" /></linearGradient>
          <linearGradient id="bn" gradientUnits="userSpaceOnUse" x1={X - 168} y1="0" x2={X + 168} y2="0"><stop offset="0" stopColor="#dff6f4" /><stop offset=".24" stopColor="#ffffff" /><stop offset=".8" stopColor="#bfe6e6" /><stop offset="1" stopColor="#8cc4c8" /></linearGradient>
          <linearGradient id="rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9592e" /><stop offset=".35" stopColor="#ffcdb2" /><stop offset=".6" stopColor="#f47a4c" /><stop offset="1" stopColor="#b43f1b" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b98524" /><stop offset=".35" stopColor="#fff0b8" /><stop offset="1" stopColor="#a87418" /></linearGradient>
          <linearGradient id="nz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a9a98" /><stop offset=".3" stopColor="#bdf3ee" /><stop offset="1" stopColor="#1f7f80" /></linearGradient>
          <linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#a6dbe6" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3b6c86" stopOpacity=".4" /><stop offset="1" stopColor="#3b6c86" stopOpacity="0" /></radialGradient>
          {HUE.map((c, i) => <linearGradient key={i} id={`h${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}
          <clipPath id="tc"><path d={tube} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BB.map((b, i) => { const y = (((b.y / H - t + b.p) % 1) + 1) % 1; return <circle key={i} cx={b.x + wave(t, 2, b.p) * 18} cy={y * (H + 240) - 120} r={b.s} fill="url(#bb)" opacity={0.75} />; })}
        {/* barisan berus: kepala di bawah muncung */}
        {Array.from({length: 7}, (_, j) => j - 3).map((j) => {
          const x = X + (j - move) * GAP, id = (((n + j) % K) + K) % K;
          if (x < -GAP || x > W + 200) return null;
          const g = j < 0 ? 1 : j === 0 ? press : 0;
          return <g key={j} transform={`translate(${x} ${brushY})`}>
            <ellipse cx={200} cy={112} rx={320} ry={24} fill="url(#sh)" />
            <path d="M-88 46C-104 46 -108 84 -88 84H96C150 84 170 72 220 72H440C486 72 500 92 452 98H-60C-118 98 -118 46 -88 46Z" fill={`url(#h${id})`} />
            {Array.from({length: 11}, (_, i) => <rect key={i} x={-88 + i * 16.4} y={2 + (i % 2) * 3} width={14.5} height={50} rx={5} fill={i % 3 === 1 ? HUE[id][0] : '#fff'} stroke={HUE[id][1]} strokeOpacity={0.35} strokeWidth={1.5} />)}
            <path d="M-84 58H92" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
            <g transform="translate(-2 6)"><Dab s={SIZE[id]} g={g} /></g>
          </g>;
        })}
        {/* pes keluar dari muncung */}
        {u < 0.5 && <rect x={X - 17} y={NY - 6} width={34} height={(brushY - NY + 4) * Math.min(1, u / 0.06) * (u > 0.44 ? 1 - (u - 0.44) / 0.06 : 1)} rx={15} fill="url(#ps)" />}
        {/* tiub */}
        <path d={tube} fill="url(#tb)" />
        <g clipPath="url(#tc)">
          <path d={`M${X - 200} 560Q${X} 610 ${X + 200} 560V640Q${X} 690 ${X - 200} 640Z`} fill="url(#bn)" />
          <path d={`M${X - 200} 536Q${X} 586 ${X + 200} 536`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.85} />
          <path d={`M${X - 104} ${top}L${X - 96} 668`} stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.5} />
          {[-1, 0, 1].map((k) => <path key={k} d={`M${X + k * 74 - 30} ${top + 24}Q${X + k * 60} ${top + 70 + roll * 20} ${X + k * 52 + 18} ${top + 128}`} stroke="#b9421b" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.15 + roll * 0.4} />)}
          <rect x={X - 200} y={top} width={400} height={46} fill="#8f2f10" opacity={0.28} />
        </g>
        {/* gulungan + kunci loyang */}
        <rect x={X - 232} y={top - 9} width={464} height={18} rx={9} fill="url(#br)" />
        <rect x={X - 178} y={top - rr} width={356} height={rr * 2} rx={Math.min(rr, 24)} fill="url(#rl)" />
        <path d={`M${X - 158} ${top + rr * 0.55}H${X + 158}`} stroke="#8f2f10" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
        <g transform={`translate(${X + 250} ${top}) scale(1 ${0.25 + 0.75 * Math.abs(Math.cos((turns * Math.PI) / 180))})`}><ellipse rx={40} ry={62} fill="none" stroke="url(#br)" strokeWidth={20} /><ellipse rx={40} ry={62} fill="none" stroke="#fff6d0" strokeWidth={4} opacity={0.7} /></g>
        {/* muncung */}
        <rect x={X - 62} y={shoulder + 18} width={124} height={26} rx={10} fill="url(#nz)" /><path d={`M${X - 46} ${shoulder + 42}H${X + 46}L${X + 28} ${NY}H${X - 28}Z`} fill="url(#nz)" />{[0, 1, 2].map((k) => <path key={k} d={`M${X - 40 + k * 5} ${shoulder + 58 + k * 16}H${X + 40 - k * 5}`} stroke="#14686a" strokeWidth={4} opacity={0.45} />)}
      </svg>
    </AbsoluteFill>
  );
};
