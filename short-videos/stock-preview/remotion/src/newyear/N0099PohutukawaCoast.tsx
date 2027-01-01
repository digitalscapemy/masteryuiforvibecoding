import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, W, wave} from '../lib';
import {Svg, mod} from './kit0104';
/** Poster perjalanan: pokok berbunga merah di tebing pantai selatan, ombak musim panas. */
const r0 = mulberry32(99), CL = Array.from({length: 92}, () => { const a = r0() * TAU, d = Math.sqrt(r0()); return {x: 560 + Math.cos(a) * d * 500, y: 285 + Math.sin(a) * d * 175 + Math.abs(Math.cos(a) * d) * 60, r: 34 + r0() * 30, ph: r0(), c: Math.floor(r0() * 3)}; });
export const N0099PohutukawaCoast: React.FC = () => {
  const t = useT(), wv = (y: number, a: number, p: number, k: number) => `M-20 1100${Array.from({length: 50}, (_, i) => `L${i * 40 - 20} ${(y + a * Math.sin(i * 0.38 + p + TAU * t * k) + a * 0.5 * Math.sin(i * 0.8 - p)).toFixed(1)}`).join('')}L1960 1100Z`;
  return (
    <AbsoluteFill style={{background: '#f8dfa8'}}>
      <Svg>
        <rect width={W} height={170} fill="#5cc0cf" /><rect y={170} width={W} height={130} fill="#8fd6d6" /><rect y={300} width={W} height={120} fill="#c9e9d6" /><circle cx={1420} cy={250} r={96} fill="#fff3c4" />
        {[[1150, 150, 1], [1700, 110, 1.3], [820, 90, 0.8]].map(([x, y, s], i) => <path key={i} d="M-150 20Q-120 -26 -60 -14Q-20 -64 40 -30Q100 -50 120 -8Q170 -6 160 20Z" fill="#fff8e6" transform={`translate(${x + 44 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} />)}
        <path d="M700 480L900 380L1060 430L1240 350L1420 430L1600 390L1920 470V560H700Z" fill="#4f9fb0" /><path d="M1180 500L1400 420L1580 470L1760 430L1920 470V600H1180Z" fill="#2f7f8f" />
        <path d={wv(490, 3, 0, 1)} fill="#1fa3b3" /><path d={wv(560, 5, 1, -1)} fill="#2fb8bf" /><path d={wv(640, 8, 2, 1)} fill="#5cd0cb" /><path d={wv(732, 11, 3.4, -1)} fill="#fff8e6" /><path d={wv(750, 11, 3.4, -1)} fill="#8fe0d4" />
        {[0, 1].map((i) => { const o = 26 * wave(t, 1, i * 0.35); return <g key={i}><path d={`M560 ${1100}C760 ${980 + o} 1000 ${900 + i * 46 + o} 1320 ${860 + i * 60 + o}S1760 ${800 + i * 74 + o} 1960 ${770 + i * 84 + o}V1100Z`} fill={i ? '#f6d592' : '#fff8e6'} />{!i && <path d={`M590 ${1100}C780 ${996 + o} 1010 ${914 + o} 1320 ${876 + o}S1760 ${818 + o} 1960 ${790 + o}V1100Z`} fill="#eccb85" />}</g>; })}
        <path d="M0 620Q160 590 330 640C480 690 560 760 620 850C690 950 760 1020 860 1100H0Z" fill="#3f6b3c" /><path d="M0 700Q180 680 320 740C440 800 520 900 560 1100H0Z" fill="#2c4f35" /><path d="M330 640C480 690 560 760 620 850C690 950 760 1020 860 1100H700C640 990 560 880 480 790C430 730 380 690 330 640Z" fill="#8a5a3c" />
        <g transform={`rotate(${0.9 * wave(t, 1)} 300 760)`}>
          <path d="M210 800C260 690 300 620 330 540C300 480 220 420 150 380L176 360C260 400 330 440 366 490C400 420 440 380 520 340L540 360C470 410 430 470 420 530C520 470 640 440 760 420L766 444C640 470 520 520 430 590C380 680 360 740 372 820Z" fill="#3a2530" />
          {CL.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx={l.r * 1.3} ry={l.r * 0.82} fill={['#24523c', '#2f6a48', '#1b3f33'][l.c]} />)}
          {CL.map((l, i) => i % 4 !== 3 && <g key={i} transform={`translate(${l.x + 3 * wave(t, 2, l.ph)} ${l.y - 8}) scale(${0.9 + 0.1 * wave(t, 2, l.ph)})`}>{Array.from({length: 11}, (_, k) => <path key={k} d={`M0 6L0 ${-26 - (k % 3) * 6}`} stroke={k % 2 ? '#e5263c' : '#ff5a4c'} strokeWidth={5.5} strokeLinecap="round" transform={`rotate(${-82 + k * 16.4})`} />)}{Array.from({length: 11}, (_, k) => <circle key={k} cy={-28 - (k % 3) * 6} r={2.6} fill="#ffd25a" transform={`rotate(${-82 + k * 16.4})`} />)}</g>)}
        </g>
        {Array.from({length: 16}, (_, i) => { const q = mod(t * (1 + (i % 2)) + i * 0.161); return <path key={i} d="M0 -13V13" stroke="#e5263c" strokeWidth={5} strokeLinecap="round" transform={`translate(${200 + ((i * 137) % 760) + q * 190 + 20 * Math.sin(q * 9)} ${420 + q * 620}) rotate(${q * 500 + i * 40})`} opacity={Math.sin(q * Math.PI)} />; })}
        <g transform={`translate(${1330 + 40 * wave(t, 1)} ${566 + 5 * wave(t, 2)}) rotate(${2.5 * wave(t, 2, 0.2)})`}><path d="M-70 0H74L48 26H-46Z" fill="#fff8e6" /><path d="M-4 -8V-142L72 -8Z" fill="#e5263c" /><path d="M-12 -8V-120L-62 -8Z" fill="#fff8e6" /></g>
      </Svg>
    </AbsoluteFill>
  );
};
