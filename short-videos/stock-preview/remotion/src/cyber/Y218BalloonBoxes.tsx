import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Krayon: kotak fail terapung pergi diikat pada belon, terlepas dari padang ke langit. */
const R = mulberry32(218);
const scr = (seed: number, x: number, y: number, w: number, h: number, g: number, sl = 20) => { const r = mulberry32(seed); let d = '', s = 1; const n = Math.ceil(h / g); for (let i = 0; i <= n; i++) { const yy = y + i * g; d += `${i ? 'L' : 'M'}${(s > 0 ? x : x + w) + (r() - 0.5) * 18} ${(yy + (r() - 0.5) * 6).toFixed(0)}L${((s > 0 ? x + w : x) + (r() - 0.5) * 18).toFixed(0)} ${(yy - sl + (r() - 0.5) * 6).toFixed(0)}`; s *= -1; } return d; };
const SKY = scr(1, -40, 20, 2000, 860, 15, 60), SKY2 = scr(2, -40, 60, 2000, 560, 24, 90), GR = scr(3, -40, 820, 2000, 300, 13, 40), GR2 = scr(4, -40, 900, 2000, 220, 20, 60);
const UNITS = [
  {x: 1230, y: 330, s: 1.3, k: 1, p: 0, c: ['#ef6f6c', '#f7b538', '#5aa9c9']}, {x: 1630, y: 560, s: 0.85, k: 1, p: 0.35, c: ['#9b7ede', '#ef6f6c', '#7cc6a4']},
  {x: 820, y: 620, s: 0.72, k: 1, p: 0.6, c: ['#f7b538', '#7cc6a4', '#ef6f6c']}, {x: 1690, y: 190, s: 0.5, k: 1, p: 0.8, c: ['#5aa9c9', '#f7b538', '#9b7ede']}, {x: 960, y: 210, s: 0.44, k: 1, p: 0.2, c: ['#7cc6a4', '#9b7ede', '#f7b538']},
];
const FLW = Array.from({length: 40}, () => ({x: R() * W, y: 890 + R() * 170, s: 0.6 + R() * 0.8, c: Math.floor(R() * 4), p: R()}));
const FC = ['#ffffff', '#f7b538', '#ef6f6c', '#e6a7d8'];
const TXB = scr(8, -72, -44, 144, 90, 9, 12), TXO = Array.from({length: 11}, (_, i) => `M${-46 + i * 9} ${-52 + Math.abs(i - 5) * 6}Q${-52 + i * 10} 0 ${-34 + i * 7} ${50 - Math.abs(i - 5) * 4}`).join('');

const Unit: React.FC<{c: string[]; t: number; ph: number}> = ({c, t, ph}) => {
  const b = [[-62, -250, -14], [58, -268, 12], [0, -330, 0]].map(([x, y, a], i) => [x + 9 * wave(t, 2, ph + i * 0.21), y + 6 * wave(t, 3, ph + i * 0.3), a + 4 * wave(t, 2, ph + i * 0.2)]);
  return (
    <g>
      {b.map(([x, y, a], i) => <path key={i} d={`M${x - 79 * Math.sin(a / 57.3)} ${y + 79 * Math.cos(a / 57.3)}Q${x * 0.3 + 14 * wave(t, 2, ph + 0.3 + i * 0.2)} -110 0 -46`} stroke="#5b4636" strokeWidth={4} fill="none" strokeLinecap="round" data-a={a} />)}
      {b.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 -74C46 -74 62 -34 56 0C50 34 22 60 0 68C-22 60 -50 34 -56 0C-62 -34 -46 -74 0 -74Z" fill={c[i]} /><path d={TXO} stroke="#fff" strokeWidth={5} opacity={0.26} fill="none" /><path d="M0 -74C46 -74 62 -34 56 0C50 34 22 60 0 68C-22 60 -50 34 -56 0C-62 -34 -46 -74 0 -74Z" fill="none" stroke="#4a3528" strokeWidth={4.5} opacity={0.65} /><path d="M-8 67L0 80L9 67" fill={c[i]} stroke="#4a3528" strokeWidth={4} /><path d="M-32 -30C-30 -48 -20 -56 -8 -58" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} /></g>)}
      <g transform={`rotate(${5 * wave(t, 2, ph + 0.1)} 0 -46)`}>
        <path d="M-66 -44l8 -34h50l10 16h58l6 18z" fill="#fff8e6" stroke="#4a3528" strokeWidth={4} /><path d="M-34 -48l4 -40h54l8 40" fill="#cfe6ef" stroke="#4a3528" strokeWidth={4} /><path d="M-16 -74h30M-18 -62h36" stroke="#5aa9c9" strokeWidth={4} />
        <path d="M-74 -46H74V52H-74Z" fill="#d79a57" /><path d={TXB} stroke="#f2c48a" strokeWidth={5} fill="none" opacity={0.75} /><path d="M-74 -46H74V52H-74Z" fill="none" stroke="#4a3528" strokeWidth={6} strokeLinejoin="round" /><path d="M-82 -46H82V-24H-82Z" fill="#c07f3d" stroke="#4a3528" strokeWidth={5} /><rect x={-22} y={-4} width={44} height={16} rx={8} fill="#4a3528" />
      </g>
    </g>
  );
};

export const Y218BalloonBoxes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#a9d9ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#b9e2f0" /><path d={SKY} stroke="#8fcbe4" strokeWidth={12} fill="none" opacity={0.7} strokeLinejoin="round" /><path d={SKY2} stroke="#fff" strokeWidth={8} fill="none" opacity={0.3} />
        {[[360, 220, 1.2, 0], [1380, 130, 0.8, 0.4], [240, 560, 0.7, 0.7], [1800, 420, 0.9, 0.2]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, p)} ${y}) scale(${s})`}><path d="M-150 30C-180 -10 -120 -44 -88 -24C-66 -80 24 -80 40 -28C86 -50 140 -20 124 20C130 40 -140 42 -150 30Z" fill="#fff" opacity={0.92} /><path d="M-130 14Q-40 -6 110 12M-110 26Q0 8 100 26M-70 -10Q-20 -40 30 -20" stroke="#bcdcea" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        {UNITS.slice(1).map((u, i) => <g key={i} transform={`translate(${u.x + 30 * wave(t, 1, u.p + 0.2)} ${u.y + 34 * wave(t, 1, u.p) + 120 * u.s}) scale(${u.s})`}><Unit c={u.c} t={t} ph={u.p} /></g>)}
        <path d="M-20 860C300 770 620 800 900 850C1240 900 1560 800 1940 850V1100H-20Z" fill="#8fc270" /><path d="M-20 940C400 880 800 960 1200 930C1500 906 1700 930 1940 916V1100H-20Z" fill="#6aa552" />
        <g opacity={0.65}><path d={GR} stroke="#b7db8c" strokeWidth={8} fill="none" clipPath="url(#gc)" /><path d={GR2} stroke="#4f8a41" strokeWidth={8} fill="none" clipPath="url(#gc)" /></g>
        <defs><clipPath id="gc"><path d="M-20 872C300 782 620 812 900 862C1240 912 1560 812 1940 862V1100H-20Z" /></clipPath></defs>
        {/* bangunan arkib kecil */}
        <g transform="translate(330 842)"><path d="M-120 0V-130H120V0Z" fill="#f3dcb6" stroke="#4a3528" strokeWidth={6} /><path d="M-146 -126L0 -206L146 -126Z" fill="#ef6f6c" stroke="#4a3528" strokeWidth={6} strokeLinejoin="round" /><path d="M-110 -138L0 -194M-60 -138L30 -186M0 -138L70 -168" stroke="#ffb3a6" strokeWidth={6} opacity={0.8} /><path d="M-34 0V-88H34V0Z" fill="#5b4636" stroke="#4a3528" strokeWidth={5} /><path d="M34 -88L76 -74V10L34 0Z" fill="#7cc6a4" stroke="#4a3528" strokeWidth={5} /><path d="M-96 -100h40v36h-40z" fill="#5aa9c9" stroke="#4a3528" strokeWidth={5} /></g>
        {FLW.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s}) rotate(${8 * wave(t, 2, f.p)})`}><path d="M0 0Q3 -18 0 -36" stroke="#3f7436" strokeWidth={5} fill="none" /><circle cy={-42} r={10} fill={FC[f.c]} /><circle cy={-42} r={4} fill="#5b4636" /></g>)}
        <g transform={`translate(${UNITS[0].x + 36 * wave(t, 1, 0.2)} ${600 + 44 * wave(t, 1)}) scale(1.5)`}><Unit c={UNITS[0].c} t={t} ph={0} /></g>
      </svg>
    </AbsoluteFill>
  );
};
