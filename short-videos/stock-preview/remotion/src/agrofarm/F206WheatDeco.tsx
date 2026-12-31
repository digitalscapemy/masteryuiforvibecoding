import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Panel art deco: tangkai gandum emas simetri, kipas sinar berputar satu petak simetri, kilauan naik butir demi butir. */
const CX = 960, BASE = 1010;
const fan = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => { const p = (a: number, r: number) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`; return `M${p(a0, r0)}L${p(a0, r1)}A${r1} ${r1} 0 0 1 ${p(a1, r1)}L${p(a1, r0)}A${r0} ${r0} 0 0 0 ${p(a0, r0)}Z`; };
const Kernel: React.FC<{x: number; y: number; r: number; s: number; g: number; flip?: boolean}> = ({x, y, r, s, g, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    <path d="M0 0C-34 -26 -36 -84 0 -128C36 -84 34 -26 0 0Z" fill="#120f0c" stroke="url(#gold)" strokeWidth={5} />
    <path d="M0 -8C-26 -30 -28 -80 0 -114Z" fill="url(#gold)" /><path d="M0 -8C26 -30 28 -80 0 -114Z" fill="url(#gold2)" />
    <path d="M0 -8C-26 -30 -28 -80 0 -114C28 -80 26 -30 0 -8Z" fill="#fffbe0" opacity={g} />
    <path d="M0 -10V-112M-9 -22C-17 -46 -16 -74 -5 -98M9 -22C17 -46 16 -74 5 -98" stroke="#120f0c" strokeWidth={2.4} fill="none" />
    <path d="M0 -128L0 -262" stroke="url(#gold)" strokeWidth={3} />
  </g>
);
const Scale: React.FC<{x: number; y: number; r: number; o: number}> = ({x, y, r, o}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>{[1, 0.78, 0.56, 0.34].map((k, i) => <path key={i} d={`M${-r * k} 0A${r * k} ${r * k} 0 0 1 ${r * k} 0`} fill={i % 2 ? '#0d3b33' : '#0a1513'} stroke="url(#gold)" strokeWidth={3} />)}</g>
);

export const F206WheatDeco: React.FC = () => {
  const t = useT(), N = 48, step = TAU / N, rot = t * step * 4;
  const shine = (k: number) => pulse(t, k * 0.5, 0.05) + pulse(t, k * 0.5 + 0.5, 0.05);
  const Side = (
    <g>
      {/* birai bertingkat */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${46 + i * 18} ${H - 46 - i * 18}V${46 + i * 18 + 90 - i * 22}L${46 + i * 18 + 90 - i * 22} ${46 + i * 18}H${CX}M${46 + i * 18} ${H - 46 - i * 18}H${CX}`} fill="none" stroke="url(#gold)" strokeWidth={i === 0 ? 8 : i === 2 ? 5 : 2} />)}
      {/* tiang kipas kiri bawah */}
      {[0, 1, 2].map((r) => Array.from({length: 6 - r * 2}, (_, i) => <Scale key={r + '-' + i} x={166 + i * 110 + r * 110 - (r % 2 ? 0 : 0)} y={974 - r * 46} r={62} o={0.9 - r * 0.16 + 0.1 * wave(t, 2, i * 0.13 + r * 0.2)} />).reverse())}
      {/* daun panjang bergaya */}
      {[[-92, 700, 36], [-58, 560, 30], [-128, 430, 26]].map(([a, l, w], i) => { const k = 1 + 0.025 * wave(t, 1, i * 0.2), e = [CX + a * 5.4 * k, BASE - l * (i === 2 ? 0.55 : 0.8)]; return <g key={i}><path d={`M${CX - 8} ${BASE}C${CX - 40 - i * 20} ${BASE - l * 0.5} ${CX + a * 2} ${BASE - l * 0.95} ${e[0]} ${e[1]}C${CX + a * 2.4 + w} ${BASE - l * 0.75} ${CX - 60 + w} ${BASE - l * 0.34} ${CX - 2} ${BASE}Z`} fill={i % 2 ? '#0f5a4b' : '#0b3f37'} stroke="url(#gold)" strokeWidth={4} /><path d={`M${CX - 5} ${BASE}C${CX - 38 - i * 12} ${BASE - l * 0.44} ${CX + a * 2.2} ${BASE - l * 0.85} ${e[0]} ${e[1]}`} stroke="url(#gold)" strokeWidth={2} fill="none" /></g>; })}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#0b0a09'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1={-300} y1={-300} x2={300} y2={300} spreadMethod="reflect" gradientTransform={`translate(${t * 2400} 0)`}><stop offset="0" stopColor="#8a5a1c" /><stop offset="0.35" stopColor="#d9a441" /><stop offset="0.5" stopColor="#fff0b4" /><stop offset="0.65" stopColor="#d59b38" /><stop offset="1" stopColor="#7a4d16" /></linearGradient>
          <linearGradient id="gold2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c98d2e" /><stop offset="1" stopColor="#6e430f" /></linearGradient>
          <radialGradient id="core" gradientUnits="userSpaceOnUse" cx={CX} cy={560} r={900}><stop offset="0" stopColor="#12594b" /><stop offset="0.45" stopColor="#0c302a" /><stop offset="1" stopColor="#0a0c0b" /></radialGradient>
          <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx={CX} cy={560} r={820}><stop offset="0" stopColor="#e2ad4b" /><stop offset="0.55" stopColor="#e2ad4b" stopOpacity="0.75" /><stop offset="1" stopColor="#e2ad4b" stopOpacity="0" /></radialGradient>
          <radialGradient id="fade2" gradientUnits="userSpaceOnUse" cx={CX} cy={560} r={820}><stop offset="0" stopColor="#a06a22" /><stop offset="0.55" stopColor="#a06a22" stopOpacity="0.75" /><stop offset="1" stopColor="#a06a22" stopOpacity="0" /></radialGradient>
          <radialGradient id="halo"><stop offset="0" stopColor="#ffe39a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe39a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#core)" />
        <g>
          {Array.from({length: N}, (_, i) => { const a = i * step + rot; return <path key={i} d={fan(CX, 560, 300, 1200, a, a + step * (i % 2 ? 0.16 : 0.5))} fill={i % 2 ? 'url(#fade)' : 'url(#fade2)'} opacity={i % 2 ? 0.75 : 0.34} />; })}
        </g>
        <circle cx={CX} cy={560} r={420} fill="url(#halo)" />
        {[318, 300, 290].map((r, i) => <circle key={r} cx={CX} cy={560} r={r} fill={i === 2 ? '#0a1f1b' : 'none'} stroke="url(#gold)" strokeWidth={[10, 3, 3][i]} />)}
        {Array.from({length: 48}, (_, i) => { const a = i / 48 * TAU - rot * 1; return <circle key={i} cx={CX + Math.cos(a) * 309} cy={560 + Math.sin(a) * 309} r={3.4} fill="#0b0a09" />; })}
        {Side}<g transform={`translate(${W} 0) scale(-1 1)`}>{Side}</g>
        {/* batang + butir */}
        <path d={`M${CX - 9} ${BASE + 6}L${CX - 5} 300H${CX + 5}L${CX + 9} ${BASE + 6}Z`} fill="url(#gold)" stroke="#0b0a09" strokeWidth={3} />
        {Array.from({length: 8}, (_, i) => { const y = 806 - i * 62, s = 0.98 - i * 0.05, g = shine(i / 9) * 0.75, sp = 1 + 0.05 * wave(t, 1, -i * 0.06); return <g key={i}><Kernel x={CX - 7} y={y} r={-34 * sp + i * 1.6} s={s} g={g} /><Kernel x={CX + 7} y={y} r={34 * sp - i * 1.6} s={s} g={g} flip /></g>; }).reverse()}
        <Kernel x={CX} y={372} r={0} s={0.72} g={shine(1) * 0.75} />
        {Array.from({length: 7}, (_, i) => <Kernel key={i} x={CX} y={812 - i * 62} r={0} s={0.6 - i * 0.015} g={shine(i / 9 + 0.04) * 0.75} />).reverse()}
        {/* tapak bertingkat */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${CX - 210 + i * 40} ${1034 - i * 20}H${CX + 210 - i * 40}V${1016 - i * 20}H${CX - 210 + i * 40}Z`} fill={i % 2 ? '#0f5a4b' : '#0b0a09'} stroke="url(#gold)" strokeWidth={4} />)}
        {[[-340, 250], [340, 250], [-420, 700], [420, 700], [0, 130]].map(([x, y], i) => { const k = pulse(t, i * 0.2 + 0.1, 0.06); return <path key={i} transform={`translate(${CX + x} ${y}) scale(${k})`} d="M0 -44L6 -6L44 0L6 6L0 44L-6 6L-44 0L-6 -6Z" fill="#fff3c2" />; })}
      </svg>
    </AbsoluteFill>
  );
};
