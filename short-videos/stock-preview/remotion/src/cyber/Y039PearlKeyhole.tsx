import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const r = mulberry32(39), G = '#d9a94a', CX = 1230, CY = 690;
const BUB = Array.from({length: 34}, () => ({x: 80 + r() * 1760, p: r(), s: 5 + r() * 17, k: 1 + Math.floor(r() * 2), w: r()}));
const N = 11, fan = (R: number, k: number, i: number) => { const a = Math.PI * (1 - i / N); return [Math.cos(a) * R, -Math.sin(a) * R * k]; };
/** Tiram gaya art deco membuka cangkerang menayangkan mutiara berlubang kunci, sinar emas berputar di belakang. */
export const Y039PearlKeyhole: React.FC = () => {
  const t = useT(), op = 0.62 + 0.38 * wave(t, 1, 0.25), k = 0.3 + op * 0.72, gl = 0.5 + 0.5 * wave(t, 2, 0.1), R = 400;
  const lobe = (kk: number) => { let d = 'M-400 0'; for (let i = 0; i < N; i++) { const [x1, y1] = fan(R, kk, i), [x2, y2] = fan(R, kk, i + 1), [mx, my] = fan(R * 1.13, kk, i + 0.5); d += `L${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`; } return d + 'Z'; };
  return (
    <AbsoluteFill style={{background: '#101014'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b" gradientUnits="userSpaceOnUse" cx={CX} cy={CY - 100} r={1200}><stop offset="0" stopColor="#3b2a3a" /><stop offset="0.5" stopColor="#1a1620" /><stop offset="1" stopColor="#0b0b10" /></radialGradient>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c9c2" /><stop offset="1" stopColor="#b5616e" /></linearGradient>
          <linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8a3a3" /><stop offset="1" stopColor="#713548" /></linearGradient>
          <radialGradient id="p" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#f7e6e0" /><stop offset="0.8" stopColor="#d3a9b4" /><stop offset="1" stopColor="#8f6a86" /></radialGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#ffe3a8" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b)" />
        <g transform={`translate(${CX} ${CY})`}>
          {Array.from({length: 36}, (_, i) => <path key={i} d="M0 0L-26 -1700H26Z" fill={G} opacity={(i % 2 ? 0.05 : 0.11) + 0.03 * wave(t, 2, (i % 2) / 2)} transform={`rotate(${i * 10 + t * 20})`} />)}
          {[500, 540, 700].map((q, i) => <circle key={q} r={q + 8 * wave(t, 1, i * 0.2)} fill="none" stroke={G} strokeWidth={i === 1 ? 10 : 3} opacity={0.55} />)}
        </g>
        {/* ombak deco */}
        {[0, 1, 2].map((j) => <g key={j} transform={`translate(${((j % 2 ? -1 : 1) * t * 240) % 240} ${845 + j * 78})`}>{Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${(i - 1) * 240 + j * 120} 0)`}>{[126, 96, 66, 36].map((q, n) => <circle key={q} cy={70} r={q} fill={n % 2 ? '#1a1620' : '#3b2434'} stroke={G} strokeWidth={4} />)}</g>)}</g>)}
        <rect y={1040} width={W} height={40} fill="#101014" /><path d={`M0 1040H${W}`} stroke={G} strokeWidth={5} />
        <g transform={`translate(${CX} ${CY})`}>
          {/* cangkerang atas (dalam) */}
          <path d={lobe(k)} fill="url(#s)" stroke={G} strokeWidth={9} strokeLinejoin="round" />{Array.from({length: N - 1}, (_, i) => { const [x, y] = fan(R * 0.97, k, i + 1); return <path key={i} d={`M0 0L${x} ${y}`} stroke="#fff1e4" strokeWidth={5} opacity={0.6} />; })}{[0.42, 0.66, 0.86].map((q) => <path key={q} d={`M${-R * q} 0A${R * q} ${R * q * k} 0 0 1 ${R * q} 0`} stroke={G} strokeWidth={3.5} fill="none" opacity={0.7} />)}
          <circle cy={-70} r={330} fill="url(#g)" opacity={(0.35 + 0.4 * gl) * op} />
          {/* mutiara */}
          <g transform={`translate(0 ${-46 + 6 * wave(t, 2)})`}><circle r={112} fill="url(#p)" stroke={G} strokeWidth={5} /><ellipse cx={-38} cy={-52} rx={26} ry={16} fill="#fff" opacity={0.9} transform="rotate(-32 -38 -52)" /><circle cy={-10} r={24} fill="#1a1620" /><path d="M-11 0L-20 54H20L11 0Z" fill="#1a1620" /><circle r={128} fill="none" stroke="#fff1c8" strokeWidth={4} strokeDasharray="60 744" strokeDashoffset={-t * 804} strokeLinecap="round" /></g>
          {/* cangkerang bawah */}
          <g transform="scale(1 -1)"><path d={lobe(0.42)} fill="url(#s2)" stroke={G} strokeWidth={9} strokeLinejoin="round" />{Array.from({length: N - 1}, (_, i) => { const [x, y] = fan(R * 0.97, 0.42, i + 1); return <path key={i} d={`M0 0L${x} ${y}`} stroke={G} strokeWidth={5} opacity={0.75} />; })}<path d={`M${-R * 0.6} 0A${R * 0.6} ${R * 0.25} 0 0 1 ${R * 0.6} 0`} stroke={G} strokeWidth={4} fill="none" /></g>
          <path d="M-410 0C-300 -26 -240 18 -150 2S-40 26 0 14S70 -8 150 6S300 -26 410 0C300 36 -300 36 -410 0Z" fill="#f7c9c2" stroke={G} strokeWidth={7} />
          {[[-250, -300], [270, -330], [330, -140], [-340, -150], [60, -400]].map(([x, y], i) => { const g = Math.max(0, wave(t, 3, i * 0.21)); return <path key={i} d="M0 -34L6 -6L34 0L6 6L0 34L-6 6L-34 0L-6 -6Z" fill="#fff1c8" transform={`translate(${x} ${y}) scale(${g})`} />; })}
        </g>
        {BUB.map((b, i) => { const v = (t * b.k + b.p) % 1; return <g key={i} transform={`translate(${b.x + 18 * wave(t, 2, b.w)} ${1000 - v * 1060})`} opacity={Math.min(1, v * 8)}><circle r={b.s} fill="#f7c9c2" fillOpacity={0.09} stroke="#e8b98a" strokeWidth={2.6} opacity={0.75} /><circle cx={-b.s * 0.35} cy={-b.s * 0.35} r={b.s * 0.2} fill="#fff" opacity={0.8} /></g>; })}
        {[34, 50].map((q, i) => <path key={q} d={`M${q + 60} ${q}H${W - q - 60}V${q + 60}H${W - q}V${H - q - 60}H${W - q - 60}V${H - q}H${q + 60}V${H - q - 60}H${q}V${q + 60}H${q + 60}Z`} fill="none" stroke={G} strokeWidth={i ? 2.5 : 6} />)}
      </svg>
    </AbsoluteFill>
  );
};
