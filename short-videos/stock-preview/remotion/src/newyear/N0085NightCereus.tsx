import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Svg, hold, sm} from './kit0104';
/** Art nouveau: bunga kaktus malam membuka kelopak di bawah bulan bercincin. */
export const N0085NightCereus: React.FC = () => {
  const t = useT(), o = 1 - hold(t, 0.3, 0.52, 0.56, 0.92), G1 = '#e3c27a', cx = 1290, cy = 560;
  const pet = (L: number, w: number) => `M0 0C${-w} ${-L * 0.3} ${-w * 0.9} ${-L * 0.78} 0 ${-L}C${w * 0.9} ${-L * 0.78} ${w} ${-L * 0.3} 0 0Z`;
  return (
    <AbsoluteFill style={{background: '#0d1f33'}}>
      <Svg>
        <defs><radialGradient id="mn" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fdfbef" /><stop offset="1" stopColor="#c9d3dc" /></radialGradient></defs>
        {Array.from({length: 48}, (_, i) => <path key={i} d={`M${cx} 420L${cx + 1900 * Math.cos((i / 48) * TAU + t * TAU / 24)} ${420 + 1900 * Math.sin((i / 48) * TAU + t * TAU / 24)}L${cx + 1900 * Math.cos(((i + 0.5) / 48) * TAU + t * TAU / 24)} ${420 + 1900 * Math.sin(((i + 0.5) / 48) * TAU + t * TAU / 24)}Z`} fill="#16304c" opacity={0.65} />)}
        <circle cx={cx} cy={420} r={392} fill="#1d3f5e" stroke={G1} strokeWidth={6} /><circle cx={cx} cy={420} r={350} fill="none" stroke={G1} strokeWidth={2.5} />{Array.from({length: 36}, (_, i) => <g key={i} transform={`translate(${cx} 420) rotate(${i * 10 + t * 30})`}><circle cy={-371} r={i % 3 ? 5 : 11} fill={i % 3 ? G1 : '#f5e6bd'} /></g>)}<circle cx={cx} cy={420} r={262} fill="url(#mn)" />{[[-90, -80, 44], [70, -130, 26], [110, 20, 50], [-50, 90, 32]].map(([x, y, r], i) => <circle key={i} cx={cx + x} cy={420 + y} r={r} fill="#aebccb" opacity={0.45} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M0 ${900 + i * 56}C${300} ${800 + i * 60} ${620} ${960 + i * 40} ${1000} ${880 + i * 62}S1600 ${820 + i * 66} 1930 ${900 + i * 50}V1090H0Z`} fill={['#24506a', '#183b52', '#0f2a3e'][i]} stroke={G1} strokeWidth={4} />)}
        <path d={`M${cx - 500} 1100C${cx - 420} 940 ${cx - 330} 980 ${cx - 300} 820C${cx - 282} 720 ${cx - 130} 760 ${cx - 40} ${cy + 130}`} stroke="#0a1a26" strokeWidth={70} fill="none" strokeLinecap="round" /><path d={`M${cx - 500} 1100C${cx - 420} 940 ${cx - 330} 980 ${cx - 300} 820C${cx - 282} 720 ${cx - 130} 760 ${cx - 40} ${cy + 130}`} stroke="#3f8068" strokeWidth={56} fill="none" strokeLinecap="round" /><path d={`M${cx - 500} 1100C${cx - 420} 940 ${cx - 330} 980 ${cx - 300} 820C${cx - 282} 720 ${cx - 130} 760 ${cx - 40} ${cy + 130}`} stroke="#8fc4a0" strokeWidth={6} fill="none" strokeDasharray="2 26" strokeLinecap="round" />
        <g transform={`translate(${cx} ${cy + 70}) rotate(${-8 + 2.4 * wave(t, 1)})`}>
          <path d="M-26 0L-34 110Q0 140 34 110L26 0Z" fill="#6f9a72" stroke="#0a1a26" strokeWidth={6} />
          {Array.from({length: 15}, (_, i) => (i - 7) * 13.5).map((a, i) => <g key={`a${i}`} transform={`rotate(${a * (0.14 + 1.06 * o)})`}><path d={pet(330, 15)} fill="#e0b070" stroke="#7a4f22" strokeWidth={4} /></g>)}
          {Array.from({length: 11}, (_, i) => (i - 5) * 15).sort((a, b) => Math.abs(b) - Math.abs(a)).map((a, i) => <g key={`b${i}`} transform={`rotate(${a * (0.12 + 0.98 * o)}) scale(1 ${0.9 + 0.1 * o})`}><path d={pet(312, 44)} fill={i % 2 ? '#fffdf4' : '#eef1ea'} stroke="#6f7f86" strokeWidth={4} /><path d="M0 -30V-240" stroke="#c9d2d0" strokeWidth={4} /></g>)}
          {Array.from({length: 7}, (_, i) => (i - 3) * 14).sort((a, b) => Math.abs(b) - Math.abs(a)).map((a, i) => <g key={`c${i}`} transform={`rotate(${a * (0.1 + 1.0 * o)})`}><path d={pet(232, 38)} fill="#fffef8" stroke="#6f7f86" strokeWidth={4} /></g>)}
          <g opacity={sm(0.35, 0.9, o)}>{Array.from({length: 17}, (_, i) => (i - 8) * 6).map((a, i) => <g key={i} transform={`rotate(${a + 2 * wave(t, 2, i * 0.1)})`}><path d={`M0 -10V${-92 - (i % 3) * 17}`} stroke="#f2dc8c" strokeWidth={4} /><circle cy={-96 - (i % 3) * 17} r={7} fill="#f0b83c" /></g>)}</g>
        </g>
        {[[0, 0], [0.5, 0.35], [0.22, 0.6]].map(([p, q], i) => { const a = TAU * (t + p), x = cx - 190 + Math.cos(a) * (360 + i * 70), y = 380 + Math.sin(a * 2 + q) * 130, f = 0.3 + 0.7 * Math.abs(wave(t, 16, q)); return <g key={i} transform={`translate(${x} ${y}) rotate(${20 * Math.sin(a)})`}>{[-1, 1].map((s) => <path key={s} d="M0 -4C18 -38 54 -36 52 -10C50 8 22 8 0 4C18 10 34 22 24 32C12 38 2 18 0 6Z" fill="#f5e6bd" stroke="#8a6a34" strokeWidth={3} transform={`scale(${s * f} 1)`} />)}<ellipse rx={5} ry={16} fill="#8a6a34" /></g>; })}
        <path d="M46 46H1874V1034H46Z" fill="none" stroke={G1} strokeWidth={7} /><path d="M64 64H1856V1016H64Z" fill="none" stroke={G1} strokeWidth={2.5} />{[[46, 46, 1, 1], [1874, 46, -1, 1], [46, 1034, 1, -1], [1874, 1034, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} fill="none" stroke={G1} strokeWidth={6}><path d="M0 170C60 170 110 130 110 76C110 40 66 40 66 74C66 96 92 96 92 80M170 0C170 60 130 110 76 110" /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
