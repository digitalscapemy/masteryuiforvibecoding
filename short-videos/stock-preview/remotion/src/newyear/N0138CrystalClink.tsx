import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Svg, clamp, mix, mod, sm} from './kit0104';
/** Garis cahaya: dua gelas kristal berlaga, gelang bunyi dan percikan merebak dalam gelap. */
const GLS = 'M-92 -330C-104 -190 -78 -70 -12 -44L-9 190C-12 222 -60 232 -104 244H104C60 232 12 222 9 190L12 -44C78 -70 104 -190 92 -330';
export const N0138CrystalClink: React.FC = () => {
  const t = useT(), q = mod(t * 2 + 0.72), cl = q < 0.5 ? sm(0, 0.5, q) ** 2 : 1 - sm(0.52, 1, q), ring = q > 0.5 ? q - 0.5 : q + 0.5, vib = Math.exp(-ring * 9) * Math.sin(ring * 260) * 1.3;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 46%,#2b3350,#11152a 50%,#05060f)'}}>
      <Svg>
        <defs><linearGradient id="wn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe29a" stopOpacity="0.95" /><stop offset="1" stopColor="#c98a2c" stopOpacity="0.6" /></linearGradient><radialGradient id="fl"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ffe9b0" stopOpacity="0.7" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></radialGradient></defs>
        {Array.from({length: 7}, (_, i) => { const u = clamp(ring * 1.25 - i * 0.055); return u > 0 && u < 1 && <circle key={i} cx={960} cy={330} r={40 + u * 980} fill="none" stroke={i % 2 ? '#f2d28a' : '#dfe8ff'} strokeWidth={(i % 2 ? 3 : 6) * (1 - u) + 1} opacity={(1 - u) ** 1.4 * 0.85} />; })}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * (mix(240, 108, cl))} 600) scale(${s} 1) rotate(${mix(4, -11, cl) * -1 * -1 + vib})`}>
          <clipPath id={`gc${s}`}><path d="M-92 -330C-104 -190 -78 -70 0 -42C78 -70 104 -190 92 -330Z" /></clipPath>
          <g clipPath={`url(#gc${s})`}><g transform={`rotate(${-(mix(4, -11, cl))} 0 -200)`}><path d={`M-180 ${-232 + 14 * vib}${Array.from({length: 25}, (_, i) => `L${-180 + i * 15} ${(-232 + 7 * Math.sin(i * 0.7 + TAU * t * 3) * (0.4 + Math.exp(-ring * 5) * 1.6) + (i - 12) * vib).toFixed(1)}`).join('')}V20H-180Z`} fill="url(#wn)" /></g>{Array.from({length: 15}, (_, i) => { const u = mod(t * 3 + i * 0.171); return <circle key={i} cx={-54 + (i * 37) % 108} cy={-60 - u * 170} r={2.4 + (i % 3) * 1.4} fill="#fffbe6" opacity={Math.sin(u * Math.PI)} />; })}</g>
          {[[19, 0.07], [9, 0.16], [3.6, 1]].map(([w, o]) => <path key={w} d={GLS} stroke="#e6eeff" strokeWidth={w} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}<ellipse cy={-330} rx={92} ry={15} fill="none" stroke="#e6eeff" strokeWidth={3.6} />
          {[-60, -36, -12, 12, 36, 60].map((x) => <path key={x} d={`M${x * 1.24} -190L${x * 0.5} -58M${x * 1.24 + 15} -190L${x * 0.5} -58`} stroke="#fff" strokeWidth={2.2} opacity={0.5 + 0.35 * wave(t, 2, x / 90)} />)}<path d="M-76 -300C-82 -210 -70 -140 -54 -110" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M-4 -30V186" stroke="#fff" strokeWidth={3} opacity={0.6} />
        </g>)}
        <circle cx={960} cy={320} r={230} fill="url(#fl)" opacity={Math.exp(-ring * 7)} />
        {Array.from({length: 44}, (_, i) => { const a = i * 2.4, v = 130 + ((i * 53) % 420), u = clamp(ring * 1.5), x = 960 + Math.cos(a) * v * (1 - (1 - u) ** 2), y = 320 + Math.sin(a) * v * (1 - (1 - u) ** 2) * 0.8 + u * u * 190, k = (1 - u) * (6 + (i % 4) * 3); return <path key={i} d="M0 -1L0.24 -0.24L1 0L0.24 0.24L0 1L-0.24 0.24L-1 0L-0.24 -0.24Z" fill={i % 3 ? '#ffe3a0' : '#fff'} transform={`translate(${x} ${y}) scale(${k * 1.6})`} />; })}
        <ellipse cx={960} cy={872} rx={560} ry={22} fill="#8fa5e0" opacity={0.16} />
      </Svg>
    </AbsoluteFill>
  );
};
