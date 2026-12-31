import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: keratan buah pinggang dengan piramid, arteri, vena dan ureter. Garis imbasan berputar, aliran bertitik. */
const OUT = 'M-60 -330C70 -370 220 -300 262 -140C300 10 280 190 180 290C100 366 -40 370 -110 300C-160 244 -130 170 -84 120C-44 76 -44 -20 -84 -74C-140 -140 -170 -290 -60 -330Z';
const PYR = [[-100, 78], [-66, 108], [-34, 122], [0, 126], [34, 122], [66, 108], [98, 78]];
export const D222KidneyBlueprint: React.FC = () => {
  const t = useT(), sw = t * TAU, c = '#dff1ff';
  const dash = (d: string, w: number, a: number, g: number, n: number, col = c, dir = 1) => <path d={d} stroke={col} strokeWidth={w} fill="none" strokeDasharray={`${a} ${g}`} strokeDashoffset={-dir * t * (a + g) * n} strokeLinecap="round" />;
  return (
    <AbsoluteFill style={{background: '#0d3f7c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.5" r="0.8"><stop offset="0" stopColor="#1c62ad" /><stop offset="1" stopColor="#0a3163" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" stroke="#8cc3f2" strokeWidth={0.9} fill="none" opacity={0.3} /></pattern>
          <pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" stroke="#a9d6fb" strokeWidth={2} fill="none" opacity={0.4} /></pattern>
          <pattern id="h" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 5H11" stroke={c} strokeWidth={1.6} opacity={0.55} /></pattern>
          <clipPath id="k"><path d={OUT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <g transform="translate(720 530) scale(1.18)">
          {/* bulatan ukuran */}
          <g fill="none" stroke={c}><circle r={416} strokeWidth={1.6} strokeDasharray="14 10" opacity={0.7} transform={`rotate(${t * 90})`} />{Array.from({length: 72}, (_, i) => <path key={i} d={`M0 ${-430}v${i % 6 ? -10 : -24}`} transform={`rotate(${i * 5})`} strokeWidth={i % 6 ? 1.4 : 2.8} opacity={0.8} />)}<path d="M-480 0H-430M430 0H500M0 -480V-455M0 455V480" strokeWidth={2} /></g>
          <path d={OUT} fill="#0d3f7c" opacity={0.75} /><path d={OUT} fill="url(#h)" />
          <g transform="translate(20 -10)">
            <path d="M-34 -260C60 -286 168 -230 200 -110C226 10 210 150 134 226C80 276 -10 280 -58 240C-86 200 -54 150 -20 116C16 70 14 -30 -22 -76C-66 -120 -96 -230 -34 -260Z" fill="#0f4888" stroke={c} strokeWidth={3} strokeDasharray="9 7" />
            {PYR.map(([a, l], i) => {
              const pu = Math.max(0, wave(t, 3, -i / 7)), an = a * 1.0;
              return (
                <g key={i} transform={`translate(-2 -4) rotate(${an}) translate(${78} 0)`}>
                  <path d={`M0 0L${l} ${-34}Q${l + 16} 0 ${l} 34Z`} fill="#2f84cf" opacity={0.35 + pu * 0.5} /><path d={`M0 0L${l} ${-34}Q${l + 16} 0 ${l} 34Z`} fill="none" stroke={c} strokeWidth={3.4} strokeLinejoin="round" />
                  {[-0.5, -0.17, 0.17, 0.5].map((q) => <path key={q} d={`M8 ${q * 3}L${l - 4} ${q * 52}`} stroke={c} strokeWidth={1.5} opacity={0.8} />)}
                  {[0, 1, 2].map((q) => {const u = (t * 3 + q / 3 + i * 0.13) % 1; return <circle key={q} cx={l * (1 - u)} cy={(q - 1) * 14 * (1 - u)} r={4.4} fill="#ffe27a" opacity={Math.sin(u * Math.PI)} />;})}
                  <path d="M-4 -13Q-22 0 -4 13" stroke="#ffe27a" strokeWidth={4} fill="none" />
                </g>
              );
            })}
          </g>
          {/* pelvis + ureter */}
          <path d="M78 -132C40 -100 60 -60 70 -14C78 40 50 80 92 120C40 124 10 70 -40 60C-120 60 -150 110 -156 190C-160 280 -150 350 -164 430H-214C-204 350 -214 270 -206 180C-196 60 -130 -4 -44 -20C6 -34 20 -110 78 -132Z" fill="#17589f" stroke={c} strokeWidth={4.5} strokeLinejoin="round" />
          {dash('M60 -100C44 -60 60 -20 20 6C-60 20 -160 40 -180 180C-192 280 -178 350 -190 424', 7, 2, 24, 14, '#ffe27a')}
          {dash('M80 104C50 70 30 30 -20 24', 7, 2, 24, 6, '#ffe27a')}
          {/* arteri & vena */}
          <path d="M-440 -86H-150C-90 -86 -70 -120 -40 -170M-190 -86C-120 -86 -70 -70 -30 -60" stroke={c} strokeWidth={40} fill="none" /><path d="M-440 -86H-150C-90 -86 -70 -120 -40 -170M-190 -86C-120 -86 -70 -70 -30 -60" stroke="#17589f" strokeWidth={33} fill="none" />
          <path d="M-440 -20H-190C-130 -20 -100 -30 -60 -36" stroke={c} strokeWidth={48} fill="none" /><path d="M-440 -20H-190C-130 -20 -100 -30 -60 -36" stroke="#11498a" strokeWidth={41} fill="none" />
          {dash('M-440 -86H-150C-90 -86 -70 -120 -40 -170', 9, 2, 30, 14, '#ff9a86')}{dash('M-440 -20H-190C-130 -20 -100 -30 -60 -36', 9, 2, 30, 12, '#8fd3ff', -1)}
          <path d={OUT} fill="none" stroke={c} strokeWidth={7} /><path d={OUT} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="120 1880" strokeDashoffset={-t * 2000} pathLength={2000} strokeLinecap="round" />
          {/* garis imbas */}
          <g clipPath="url(#k)"><path d={`M0 0L${Math.cos(sw) * 560} ${Math.sin(sw) * 560}`} stroke="#fff" strokeWidth={3} opacity={0.8} /><path d={`M0 0L${Math.cos(sw) * 560} ${Math.sin(sw) * 560}L${Math.cos(sw - 0.4) * 560} ${Math.sin(sw - 0.4) * 560}Z`} fill="#bfe4ff" opacity={0.2} /></g>
          {/* garis dimensi */}
          <g stroke={c} strokeWidth={2.4} fill="none"><path d="M330 -346V356M312 -346H348M312 356H348M324 -330L330 -346L336 -330M324 340L330 356L336 340" /><path d={`M320 ${wave(t, 1) * 290}h20`} stroke="#ffe27a" strokeWidth={6} /></g>
        </g>
        {/* petunjuk kosong di kanan */}
        {[[1010, 250, 1370, 210], [1000, 520, 1370, 430], [980, 800, 1370, 860]].map(([a, b, x, y], i) => <g key={i} fill="none" stroke={c} strokeWidth={2.4}><circle cx={a} cy={b} r={8 + 3 * wave(t, 3, i / 3)} fill="#ffe27a" stroke="none" /><path d={`M${a} ${b}L${x - 60} ${y}H${x}`} /><circle cx={x + 12} cy={y} r={12} /></g>)}
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={c} strokeWidth={4} opacity={0.85} />
      </svg>
    </AbsoluteFill>
  );
};
