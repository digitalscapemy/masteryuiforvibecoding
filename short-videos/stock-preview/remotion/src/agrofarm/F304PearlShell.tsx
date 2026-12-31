import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Art deco: cangkerang membuka di hadapan pancaran emas, mutiara berkilau. */
const CX = 960, CY = 690, G = '#e9bf6a';
const fan = (R: number, n: number, bulge: number) => { // kipas kulit: engsel (0,0) mengarah ke atas
  const p: string[] = ['M0 0'];
  for (let i = 0; i <= n; i++) { const a = Math.PI * (1.02 - (i / n) * 1.04), x = Math.cos(a) * R, y = -Math.sin(a) * R; if (!i) p.push(`L${x} ${y}`); else { const m = Math.PI * (1.02 - ((i - 0.5) / n) * 1.04); p.push(`Q${Math.cos(m) * R * bulge} ${-Math.sin(m) * R * bulge} ${x} ${y}`); } }
  return p.join('') + 'Z';
};
const Shell: React.FC<{inner?: boolean}> = ({inner}) => (
  <g>
    <path d={fan(400, 11, 1.1)} fill={inner ? 'url(#nac)' : 'url(#out)'} stroke={G} strokeWidth={7} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    {[0.86, 0.68, 0.5].map((k) => <path key={k} d={fan(400 * k, 11, 1.08)} fill="none" stroke={inner ? '#fff' : G} strokeOpacity={inner ? 0.45 : 0.55} strokeWidth={3} vectorEffect="non-scaling-stroke" />)}
    {Array.from({length: 12}, (_, i) => { const a = Math.PI * (1.02 - (i / 11) * 1.04); return <path key={i} d={`M0 0L${Math.cos(a) * 398} ${-Math.sin(a) * 398}`} stroke={inner ? '#b58bb0' : G} strokeWidth={inner ? 3 : 5} strokeOpacity={inner ? 0.5 : 1} vectorEffect="non-scaling-stroke" />; })}
  </g>
);
const star = (s: number) => `M0 ${-s}Q${s * 0.08} ${-s * 0.08} ${s} 0Q${s * 0.08} ${s * 0.08} 0 ${s}Q${-s * 0.08} ${s * 0.08} ${-s} 0Q${-s * 0.08} ${-s * 0.08} 0 ${-s}Z`;
export const F304PearlShell: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), op = o * o * (3 - 2 * o); // 0 tutup, 1 buka (frame 300)
  const top = 0.34 + 0.74 * op, lift = 40 * op;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0d1230'}}>
      <defs>
        <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY - 100} r="1150"><stop offset="0" stopColor="#2b3a86" /><stop offset="0.5" stopColor="#151c4c" /><stop offset="1" stopColor="#070a1e" /></radialGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0bf" /><stop offset="0.45" stopColor="#d9a441" /><stop offset="1" stopColor="#8a5c1d" /></linearGradient>
        <radialGradient id="out" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="420"><stop offset="0" stopColor="#0e4b57" /><stop offset="0.6" stopColor="#147a80" /><stop offset="1" stopColor="#7fd2c1" /></radialGradient>
        <radialGradient id="nac" gradientUnits="userSpaceOnUse" cx="0" cy="-90" r="400"><stop offset="0" stopColor="#fff7f2" /><stop offset="0.35" stopColor="#f7d5df" /><stop offset="0.65" stopColor="#cfc6ee" /><stop offset="0.85" stopColor="#a9dfdc" /><stop offset="1" stopColor="#f6e6c0" /></radialGradient>
        <radialGradient id="prl" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#fdeff0" /><stop offset="0.7" stopColor="#d6c3dd" /><stop offset="0.9" stopColor="#8d83b5" /><stop offset="1" stopColor="#d9c4cf" /></radialGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#fff2cc" stopOpacity="0.85" /><stop offset="0.4" stopColor="#ffd98a" stopOpacity="0.28" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        <linearGradient id="ray" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-1100"><stop offset="0.3" stopColor="#e9bf6a" stopOpacity="0.5" /><stop offset="1" stopColor="#e9bf6a" stopOpacity="0.02" /></linearGradient>
        <linearGradient id="step" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#25306f" /><stop offset="1" stopColor="#0c1132" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g transform={`translate(${CX} ${CY})`}>
        {Array.from({length: 25}, (_, i) => { const a = -96 + i * 8, l = 0.45 + 0.4 * op + 0.18 * wave(t, 2, i / 8); return <path key={i} transform={`rotate(${a})`} d="M0 0L-24 -1300H24Z" fill="url(#ray)" opacity={i % 2 ? l * 0.35 : l} />; })}
        {[470, 500, 640].map((R, i) => <path key={R} d={`M${-R} 0A${R} ${R} 0 0 1 ${R} 0`} fill="none" stroke={G} strokeWidth={i === 1 ? 2.5 : 5} opacity={0.75} />)}
        {Array.from({length: 13}, (_, i) => { const a = Math.PI * (i / 12), s = 0.75 + 0.35 * wave(t, 2, i / 12); return <g key={i} transform={`translate(${Math.cos(a) * 570} ${-Math.sin(a) * 570}) rotate(${90 - (a * 180) / Math.PI}) scale(${s})`}><path d="M0 -34L15 0L0 34L-15 0Z" fill="url(#gold)" /><path d="M0 -18L7 0L0 18L-7 0Z" fill="#0d1230" /></g>; })}
      </g>
      {/* tiang sisi deco */}
      {[1, -1].map((s) => <g key={s} transform={`translate(${s > 0 ? 0 : W} 0) scale(${s} 1)`} fill="none" stroke={G}>
        <path d="M46 0V1080M62 0V1080" strokeWidth={4} /><path d="M92 0V640L140 690V1080" strokeWidth={2.5} opacity={0.7} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M62 ${120 + i * 46}H${210 - i * 34}`} strokeWidth={5} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${62 + i * 26} 0A${200 - i * 40} ${200 - i * 40} 0 0 0 ${62 + i * 26} 0`} strokeWidth={3} />)}
      </g>)}
      {/* pentas bertingkat */}
      {[[720, 862, 50], [560, 812, 50], [420, 768, 46]].map(([w, y, h], i) => <g key={i}><rect x={CX - w} y={y} width={w * 2} height={h + 4} fill="url(#step)" /><path d={`M${CX - w} ${y}H${CX + w}`} stroke="url(#gold)" strokeWidth={7} />{Array.from({length: Math.floor(w / 40)}, (_, k) => <path key={k} d={`M${CX - w + 40 + k * 80} ${y + 16}V${y + h}`} stroke={G} strokeWidth={2.5} opacity={0.45} />)}</g>)}
      <rect x={0} y={914} width={W} height={170} fill="#080b22" /><path d={`M0 914H${W}`} stroke="url(#gold)" strokeWidth={6} />
      <g opacity={0.3} transform={`translate(${CX} 914)`}><ellipse rx={760} ry={60} cy={50} fill="url(#gl)" /></g>
      {/* kulit atas */}
      <g transform={`translate(${CX} ${CY - lift + 6}) scale(1 ${top})`}><Shell inner /></g>
      <circle cx={CX} cy={CY - 40} r={430} fill="url(#gl)" opacity={0.15 + 0.85 * op} />
      {/* mutiara */}
      <g transform={`translate(${CX} ${CY - 20 - 34 * op})`} opacity={Math.min(1, op * 5 + 0.0)}><circle r={86} fill="url(#prl)" /><ellipse cx={-28} cy={-38} rx={24} ry={15} fill="#fff" transform="rotate(-32 -28 -38)" /><path d="M-52 48A72 72 0 0 0 62 30" stroke="#ffe9c4" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" /></g>
      {/* kulit bawah (menonjol ke depan) + kulit atas luar ketika tutup */}
      <g transform={`translate(${CX} ${CY - lift + 6}) scale(1 ${0.34 + 0.2 * op})`} opacity={Math.max(0, 1 - op * 4)}><Shell /></g>
      <g transform={`translate(${CX} ${CY - 8}) scale(1.02 -0.24)`}><Shell /></g>
      <path d={`M${CX - 408} ${CY - 8}Q${CX} ${CY + 24} ${CX + 408} ${CY - 8}`} fill="none" stroke="url(#gold)" strokeWidth={10} strokeLinecap="round" />
      {[[-92, -120, 58, 0], [150, -200, 40, 0.3], [-230, -260, 34, 0.55], [60, -330, 30, 0.75]].map(([x, y, s, ph], i) => { const k = Math.max(0, wave(t, 2, ph)) * op; return <path key={i} transform={`translate(${CX + x} ${CY + y}) rotate(${k * 20}) scale(${k})`} d={star(s)} fill="#fffbe8" />; })}
    </svg>
  );
};
