import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kompas kapal dalam kotak gimbal, makro dari atas: dua gelang bergoyang ikut ombak, jarum mencari arah lalu tenang. */
const CX = 1270, CY = 540;
const GR = (() => { const r = mulberry32(44); return Array.from({length: 90}, () => ({y: r() * H, x: r() * W, l: 200 + r() * 700, b: (r() - 0.5) * 16, w: 1 + r() * 2.5, o: 0.1 + r() * 0.25})); })();
const ROPE = Array.from({length: 260}, (_, i) => { const a = i * 0.12, r = 30 + a * 7.2; return `${i ? 'L' : 'M'}${(190 + r * Math.cos(a)).toFixed(1)} ${(890 + r * Math.sin(a)).toFixed(1)}`; }).join('');

export const M258GimbalCompass: React.FC = () => {
  const t = useT();
  const rl = wave(t, 1), pt = wave(t, 1, 0.27), g1 = 1 - 0.05 * (1 + rl), g2 = 1 - 0.045 * (1 + pt);
  const ndl = 24 * Math.sin(TAU * 3 * t) * Math.exp(-4.2 * t) * (1 - t) + 7 * wave(t, 1) + 3 * wave(t, 2, 0.2) + 58;
  const card = 9 * wave(t, 1, 0.1) + 3 * wave(t, 2, 0.4), lx = rl * 60, ly = pt * 34;
  const Star: React.FC<{r: number; k: number; a: number; c1: string; c2: string; n?: number}> = ({r, k, a, c1, c2, n = 4}) => <g transform={`rotate(${a})`}>{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n})`}><path d={`M0 0L${k} ${-k}L0 ${-r}Z`} fill={c1} /><path d={`M0 0L${-k} ${-k}L0 ${-r}Z`} fill={c2} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#6b3c1f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c98950" /><stop offset="0.5" stopColor="#a5652f" /><stop offset="1" stopColor="#5e3115" /></linearGradient>
          <linearGradient id="bx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7d3b22" /><stop offset="1" stopColor="#351307" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c2" /><stop offset="0.3" stopColor="#dca650" /><stop offset="0.62" stopColor="#8a5719" /><stop offset="1" stopColor="#e4b968" /></linearGradient>
          <linearGradient id="br2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.5" stopColor="#a8701f" /><stop offset="1" stopColor="#4d2c08" /></linearGradient>
          <radialGradient id="fc" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.7" stopColor="#f0e2c2" /><stop offset="1" stopColor="#b79a68" /></radialGradient>
          <radialGradient id="well" cx="0.5" cy="0.5" r="0.5"><stop offset="0.6" stopColor="#120502" /><stop offset="1" stopColor="#2b0f06" /></radialGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12" /></filter>
          <radialGradient id="vg" cx="0.55" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#2a0f03" stopOpacity="0" /><stop offset="1" stopColor="#2a0f03" stopOpacity="0.6" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#dk)" />
        {GR.map((g, i) => <path key={i} d={`M${g.x - g.l / 2} ${g.y}q${g.l / 2} ${g.b} ${g.l} 0`} stroke="#4f270e" strokeWidth={g.w} opacity={g.o} fill="none" />)}
        {[180, 360, 540, 720, 900].map((y) => <g key={y}><rect y={y - 5} width={W} height={10} fill="#1f0d04" /><rect y={y + 5} width={W} height={2.4} fill="#eab074" opacity={0.6} />{[120, 700, 1500].map((x) => <g key={x}><circle cx={x + (y % 400)} cy={y + 24} r={8} fill="#5b3013" /><circle cx={x + (y % 400)} cy={y + 156} r={8} fill="#5b3013" /></g>)}</g>)}
        {/* bayang tali layar bergerak */}
        <g opacity={0.2} stroke="#1c0a02" strokeWidth={14}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + i * 150 + rl * 34} -20L${620 + i * 150 + rl * 34} 1100`} />)}<path d={`M${100 + rl * 34} 330H${680 + rl * 34}M${330 + rl * 34} 690H${920 + rl * 34}`} /></g>
        {/* gegelung tali */}
        <circle cx={196} cy={912} r={300} fill="#1c0a02" opacity={0.4} filter="url(#b)" />
        <path d={ROPE} fill="none" stroke="#5e411c" strokeWidth={44} strokeLinecap="round" /><path d={ROPE} fill="none" stroke="#c9a76c" strokeWidth={38} strokeLinecap="round" /><path d={ROPE} fill="none" stroke="#8d6a36" strokeWidth={38} strokeDasharray="4 15" /><path d={ROPE} fill="none" stroke="#f0d9a6" strokeWidth={12} strokeDasharray="13 6" opacity={0.7} />
        {/* kotak */}
        <rect x={CX - 455} y={CY - 425} width={930} height={890} rx={36} fill="#160702" opacity={0.55} filter="url(#b)" />
        <rect x={CX - 460} y={CY - 450} width={920} height={900} rx={30} fill="url(#bx)" /><rect x={CX - 432} y={CY - 422} width={864} height={844} rx={18} fill="none" stroke="#c98d4a" strokeWidth={4} opacity={0.6} />
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <g key={i} transform={`translate(${CX + a * 460} ${CY + b * 450}) scale(${-a} ${-b})`}><path d="M0 0H130C110 40 70 40 60 60C40 70 40 110 0 130Z" fill="url(#br)" /><circle cx={34} cy={34} r={10} fill="#5b390e" /></g>)}
        <circle cx={CX} cy={CY} r={408} fill="url(#well)" />
        {/* gelang luar: pangsi kiri kanan */}
        <rect x={CX - 414} y={CY - 13} width={60} height={26} fill="url(#br)" /><rect x={CX + 354} y={CY - 13} width={60} height={26} fill="url(#br)" />
        <g transform={`translate(${CX} ${CY}) scale(1 ${g1})`}><circle r={372} fill="none" stroke="#3a1f06" strokeWidth={34} transform="translate(0 7)" /><circle r={372} fill="none" stroke="url(#br)" strokeWidth={30} /><circle r={360} fill="none" stroke="#fff2c4" strokeWidth={2.4} opacity={0.7} /><rect x={-13} y={-372} width={26} height={50} fill="url(#br2)" /><rect x={-13} y={322} width={26} height={50} fill="url(#br2)" />
          <g transform={`scale(${g2} 1)`}>
            <circle r={334} fill="#1d0c03" transform={`translate(${-lx * 0.12} ${10 - ly * 0.1})`} /><circle r={326} fill="url(#br2)" /><circle r={300} fill="url(#br)" /><circle r={286} fill="#2b1405" /><circle r={280} fill="url(#fc)" />
            <g transform={`rotate(${card})`}>
              {Array.from({length: 72}, (_, i) => <path key={i} transform={`rotate(${i * 5})`} d={`M0 -270V${i % 9 ? (i % 3 ? -256 : -248) : -238}`} stroke="#2b2f45" strokeWidth={i % 9 ? 2.6 : 6} />)}
              <circle r={232} fill="none" stroke="#2b2f45" strokeWidth={3} /><circle r={222} fill="none" stroke="#b58a3f" strokeWidth={7} />
              <Star r={150} k={20} a={22.5} n={8} c1="#c9a35a" c2="#ecd6a0" /><Star r={184} k={28} a={45} c1="#1f6d72" c2="#8cc9c2" /><Star r={214} k={36} a={0} c1="#8d2b20" c2="#d6694d" />
              <path d="M12 -262A20 20 0 1 0 12 -230A15.500 15.500 0 1 1 12 -262Z" fill="#8d2b20" transform="translate(-2 6)" />
              <circle r={44} fill="#f6ecd2" stroke="#2b2f45" strokeWidth={4} />
            </g>
            {/* bayang jarum + jarum */}
            <g transform={`translate(${10 + lx * 0.1} ${16 + ly * 0.1}) rotate(${ndl})`} opacity={0.3}><path d="M0 -206L22 0L0 206L-22 0Z" fill="#1a0c04" /></g>
            <g transform={`rotate(${ndl})`}><path d="M0 -210L22 0H0Z" fill="#3c6fb0" /><path d="M0 -210L-22 0H0Z" fill="#1c3c74" /><path d="M0 210L22 0H0Z" fill="#e9e4d8" /><path d="M0 210L-22 0H0Z" fill="#a9a294" /><circle r={25} fill="url(#br)" stroke="#5b390e" strokeWidth={3} /><circle cx={-6} cy={-7} r={7} fill="#fffbe0" /></g>
            {/* kaca */}
            <path d={`M${-230 + lx} ${-150 + ly}A280 280 0 0 1 ${60 + lx} ${-262 + ly * 0.4}C${-20 + lx} ${-190 + ly} ${-150 + lx} ${-90 + ly} ${-196 + lx} ${10 + ly}A260 260 0 0 1 ${-230 + lx} ${-150 + ly}Z`} fill="url(#gs)" clipPath="circle(280px)" /><path d={`M${150 + lx * 0.6} ${190 + ly * 0.5}A250 250 0 0 0 ${226 + lx * 0.3} ${90 + ly * 0.5}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.35} />
          </g></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
