import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Karkade: kelopak kering berenang dalam balang kaca, warna merah merebak seperti dakwat. */
const CX = 610;
const FL = [[-150, 370, 1.05, 0], [10, 330, 1.2, 0.3], [160, 392, 1, 0.6], [-70, 470, 0.85, 0.8], [98, 510, 0.8, 0.15]];
const INK = (() => { const r = mulberry32(7); return Array.from({length: 150}, (_, i) => { const f = FL[i % 5]; return {x: f[0] + (r() - 0.5) * 60, y: f[1] + 30, ph: r(), k: 1, vx: (r() - 0.5) * 190, s: 0.6 + r() * 0.8, w: r(), c: Math.floor(r() * 3)}; }); })();
const DOT = (() => { const r = mulberry32(17); return Array.from({length: 40}, () => ({x: (r() - 0.5) * 470, ph: r(), s: 2.5 + r() * 5, k: 1 + Math.floor(r() * 2)})); })();
const JAR = `M${CX - 250} 210C${CX - 250} 260 ${CX - 290} 280 ${CX - 290} 350V860Q${CX - 290} 940 ${CX - 210} 940H${CX + 210}Q${CX + 290} 940 ${CX + 290} 860V350C${CX + 290} 280 ${CX + 250} 260 ${CX + 250} 210Z`;

const Calyx: React.FC<{s: number; a: number; o: number}> = ({s, a, o}) => (
  <g transform={`rotate(${a}) scale(${s})`}>
    {[-58, -30, 0, 30, 58].map((q, i) => <g key={i} transform={`rotate(${q * (1 + o * 0.18)})`}><path d="M-17 6C-30 -36 -12 -78 6 -104C14 -72 28 -36 17 6Z" fill={['#7d0b2c', '#a3123a', '#c21c48', '#96103a', '#6b0826'][i]} /><path d="M0 0C-4 -34 0 -64 5 -92" stroke="#f0668a" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
    <path d="M-34 -2C-40 36 -20 58 0 58C20 58 40 36 34 -2C14 10 -14 10 -34 -2Z" fill="#8a0d31" /><path d="M-22 12C-22 32 -12 44 0 46" stroke="#e24a76" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
    {[-28, -10, 10, 28].map((q, i) => <path key={i} transform={`translate(${q * 0.8} 50) rotate(${-q * 1.6})`} d="M-5 0L0 24L5 0Z" fill="#5e0722" />)}
  </g>
);

export const M073HibiscusSteep: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbf4f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#fbeeec" /><stop offset="1" stopColor="#f3d5d6" /></linearGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdfe2" /><stop offset="0.35" stopColor="#f78ba2" /><stop offset="1" stopColor="#b00d38" /></linearGradient>
          <linearGradient id="vol" x1="0" x2="1"><stop offset="0" stopColor="#5a001c" stopOpacity="0.5" /><stop offset="0.2" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a001c" stopOpacity="0.42" /></linearGradient>
          {['#c40f3f', '#e0245a', '#8e0a30'].map((c, i) => <radialGradient key={i} id={`k${i}`}><stop offset="0" stopColor={c} stopOpacity="0.5" /><stop offset="0.5" stopColor={c} stopOpacity="0.22" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="ca"><stop offset="0" stopColor="#e8315f" stopOpacity="0.55" /><stop offset="1" stopColor="#e8315f" stopOpacity="0" /></radialGradient>
          <clipPath id="in"><path d={`M${CX - 276} 330V856Q${CX - 276} 924 ${CX - 206} 924H${CX + 206}Q${CX + 276} 924 ${CX + 276} 856V330Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M0 860H1920V1080H0Z" fill="#fffafa" /><path d="M0 860H1920" stroke="#f0d0d2" strokeWidth={3} />
        <ellipse cx={CX + 120} cy={962} rx={520} ry={56} fill="url(#ca)" /><ellipse cx={CX + 10} cy={944} rx={310} ry={26} fill="#8a3048" opacity={0.3} />
        <path d={JAR} fill="#fff" opacity={0.4} />
        <g clipPath="url(#in)">
          <rect x={CX - 300} y={330} width={600} height={620} fill="url(#wa)" />
          {INK.map((q, i) => { const p = (t * q.k + q.ph) % 1, e = Math.sqrt(p); const x = CX + q.x + q.vx * e * p + Math.sin(p * 6 + q.w * 7 + TAU * t) * 34 * p + wave(t, 1, q.x / 500) * 14, y = q.y + p * 560; return <ellipse key={i} cx={x} cy={y} rx={(20 + 110 * p) * q.s} ry={(34 + 88 * e) * q.s} fill={`url(#k${q.c})`} opacity={Math.min(1, p * 9) * (1 - p * p)} />; })}
          {[0, 1, 2, 3, 4].map((i) => { const f = FL[i]; return [0, 1, 2].map((n) => { let d = ''; for (let k = 0; k <= 26; k++) { const v = k / 26; d += `${k ? 'L' : 'M'}${(CX + f[0] + (n - 1) * (14 + 62 * v) + Math.sin(v * 9 - TAU * 2 * t + n * 2 + i) * (4 + 34 * v)).toFixed(1)} ${(f[1] + 60 + v * (340 - f[1] * 0.2)).toFixed(1)}`; } return <path key={`${i}${n}`} d={d} stroke="#9c0b34" strokeWidth={9 - n * 2} fill="none" opacity={0.28} strokeLinecap="round" />; }); })}
          {FL.map((f, i) => <g key={i} transform={`translate(${CX + f[0] + wave(t, 1, f[3]) * 22} ${f[1] + wave(t, 1, f[3] + 0.25) * 18})`}><Calyx s={f[2]} a={(i * 67) % 90 - 40 + wave(t, 1, f[3] + 0.4) * 22} o={wave(t, 2, f[3])} /></g>)}
          {DOT.map((b, i) => { const p = (t * b.k + b.ph) % 1; return <circle key={i} cx={CX + b.x + Math.sin(p * 9 + i) * 8} cy={920 - p * 590} r={b.s * Math.min(1, (1 - p) * 12) * Math.min(1, p * 8)} fill="#fff" opacity={0.6} />; })}
          <rect x={CX - 300} y={330} width={600} height={620} fill="url(#vol)" />
        </g>
        <path d={`M${CX - 276} 334Q${CX} ${384 + wave(t, 2) * 3} ${CX + 276} 334Q${CX} ${290 - wave(t, 2) * 3} ${CX - 276} 334Z`} fill="#ffc4cd" opacity={0.75} /><path d={`M${CX - 276} 334Q${CX} ${384 + wave(t, 2) * 3} ${CX + 276} 334`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.9} />
        <path d={JAR} fill="none" stroke="#fff" strokeWidth={14} opacity={0.85} /><path d={JAR} fill="none" stroke="#d9a9b2" strokeWidth={3} />
        <ellipse cx={CX} cy={210} rx={250} ry={34} fill="none" stroke="#fff" strokeWidth={14} /><ellipse cx={CX} cy={210} rx={256} ry={38} fill="none" stroke="#d9a9b2" strokeWidth={3} />
        <path d={`M${CX - 246} 380V820`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.65} /><path d={`M${CX - 214} 380V560`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /><path d={`M${CX + 252} 620V850`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.5} />
        {[[1060, 948, 0.95, 104], [1250, 984, 0.75, -96], [1150, 1018, 0.6, 70]].map((c, i) => <g key={i} transform={`translate(${c[0]} ${c[1]})`}><ellipse cx={-6} cy={40 * c[2]} rx={92 * c[2]} ry={13} fill="#8a3048" opacity={0.25} /><Calyx s={c[2]} a={c[3]} o={0} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
