import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: ikan besar bersisik kertas bil mengejar ikan kecil bersisik syiling dalam laut kertas berlapis. */
const r = mulberry32(28);
const SC = ['#e5483c', '#fff1e2', '#f27a63', '#fbd3c2', '#c9342d'];
const SCALES = (() => { const a: {x: number; y: number; c: string; k: number}[] = []; for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) a.push({x: -500 + i * 62 + (j % 2) * 31, y: -218 + j * 54, c: SC[Math.floor(r() * 5)], k: r()}); return a.sort((m, n) => n.x - m.x); })();
const SMALL = [{x: 1560, y: 520, s: 1, p: 0}, {x: 1690, y: 400, s: 0.72, p: 0.3}, {x: 1720, y: 650, s: 0.78, p: 0.6}, {x: 1820, y: 530, s: 0.6, p: 0.8}, {x: 1600, y: 740, s: 0.55, p: 0.15}];
const seaW = (y: number, a: number, L: number, o: number, up: boolean) => { let d = `M${-L + o} ${y}`; for (let x = -L; x < W + L; x += L) d += `q${L / 4} ${-a} ${L / 2} 0t${L / 2} 0`; return d + (up ? `V-40H${-L}Z` : `V1120H${-L}Z`); };
const Coin: React.FC<{s: number; t: number; p: number}> = ({s, t, p}) => { const f = wave(t, 10, p) * 13; return <g transform={`scale(${s})`}><g opacity={0.25} transform="translate(8 12)" fill="#0c3a57"><circle r={66} /><path d="M-54 0L-120 -46V46Z" /></g><g transform={`translate(-54 0) rotate(${f})`}><path d="M6 0L-70 -48L-52 0L-70 48Z" fill="#e39a22" /></g><path d="M-10 -58L22 -100L40 -52ZM-10 58L16 92L36 54Z" fill="#e39a22" /><circle r={66} fill="#f8c545" /><circle r={48} fill="none" stroke="#d98c17" strokeWidth={7} strokeDasharray="150 400" transform="rotate(110)" /><path d="M-22 -26C-6 -10 -6 10 -22 26M-44 -20C-32 -8 -32 8 -44 20" stroke="#d98c17" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={30} cy={-16} r={13} fill="#fff" /><circle cx={34} cy={-15} r={7} fill="#1c2b45" /><path d="M46 20q-10 10 -20 6" stroke="#9c5f0c" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; };

export const W136BigFishBill: React.FC = () => {
  const t = useT(), jaw = 0.5 - 0.5 * Math.cos(TAU * t * 2), op = 9 + 17 * jaw, lunge = wave(t, 2, -0.1) * 30, tl = wave(t, 4) * 15;
  return (
    <AbsoluteFill style={{background: '#9fdbe8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9f3f3" /><stop offset="1" stopColor="#5db4d1" /></linearGradient><clipPath id="bd"><path d="M330 -20C290 -190 70 -250 -120 -238C-330 -222 -500 -110 -560 0C-500 120 -330 226 -120 240C80 250 280 190 330 30L190 0Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${100 + i * 350 + wave(t, 1, i * 0.2) * 50} -20h110l-190 1120h-170Z`} fill="#fff" opacity={0.16} />)}
        <path d={seaW(120, 34, 384, (t * 384) % 384, true)} fill="#0c3a57" opacity={0.16} transform="translate(0 14)" /><path d={seaW(120, 34, 384, (t * 384) % 384, true)} fill="#f6fbf8" /><path d={seaW(66, 28, 480, 480 - ((t * 480) % 480), true)} fill="#0c3a57" opacity={0.14} transform="translate(0 12)" /><path d={seaW(66, 28, 480, 480 - ((t * 480) % 480), true)} fill="#bfe6ee" />
        <path d={seaW(920, 50, 640, (t * 640) % 640, false)} fill="#0c3a57" opacity={0.2} transform="translate(0 -12)" /><path d={seaW(920, 50, 640, (t * 640) % 640, false)} fill="#3e98ba" />
        {[[90, 1], [230, 0.7], [1240, 0.85], [1420, 1.15], [1850, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1090) scale(${s})`}>{[-34, 0, 36].map((q, k) => { const w = wave(t, 1, i * 0.2 + k * 0.1) * 26, c = i % 2 ? '#e5483c' : '#2c7f95'; return <path key={k} d={`M${q - 14} 0C${q - 30} -90 ${q + w} -150 ${q + w * 1.4} ${-240 - k * 34}C${q + 26 + w} -150 ${q + 6} -90 ${q + 18} 0Z`} fill={k % 2 ? c : i % 2 ? '#c9342d' : '#1f6478'} />; })}</g>)}
        {/* ikan besar */}
        <g transform={`translate(${800 + lunge} ${560 + wave(t, 2, 0.15) * 14}) rotate(${wave(t, 2, 0.1) * 2})`}>
          <g opacity={0.22} transform="translate(18 26)" fill="#0c3a57"><path d="M330 -20C290 -190 70 -250 -120 -238C-330 -222 -500 -110 -560 0C-500 120 -330 226 -120 240C80 250 280 190 330 30L190 0Z" /></g>
          <g transform={`translate(-520 0) rotate(${tl})`}><path d="M30 0C-60 -60 -130 -170 -230 -220C-200 -120 -170 -50 -150 0C-170 50 -200 120 -230 220C-130 170 -60 60 30 0Z" fill="#c9342d" /><path d="M0 0C-60 -40 -110 -110 -180 -158M0 0C-60 40 -110 110 -180 158M-10 0H-130" stroke="#fbd3c2" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
          <path d={`M-260 -210C-220 -340 -60 -390 70 ${-340 + tl}C30 -290 40 -250 60 -220Z`} fill="#c9342d" /><path d={`M-190 -230L-120 -330M-110 -236L-40 -334M-30 -236L30 -316`} stroke="#fbd3c2" strokeWidth={8} strokeLinecap="round" /><path d="M-240 214C-220 300 -150 330 -90 326C-110 290 -110 260 -100 236Z" fill="#c9342d" />
          {/* mulut dalam */}
          <path d="M120 -60L360 -120L380 110L130 90Z" fill="#5e0f18" />
          <g clipPath="url(#bd)"><rect x={-600} y={-260} width={1000} height={540} fill="#e5483c" />
            {SCALES.map((s, i) => { const g = wave(t, 2, -s.x / 900) * 3; return <g key={i} transform={`translate(${s.x + g} ${s.y})`}><path d="M44 -31H-12A31 31 0 0 0 -12 31H44Z" fill="#6e1016" opacity={0.25} transform="translate(-6 5)" /><path d="M44 -31H-12A31 31 0 0 0 -12 31H44Z" fill={s.c} /><path d={s.k > 0.5 ? 'M-18 -8H12M-18 6H2' : 'M-20 0H8'} stroke={s.c === '#fff1e2' || s.c === '#fbd3c2' ? '#c9342d' : '#fff1e2'} strokeWidth={5} opacity={0.65} strokeLinecap="round" /></g>; })}</g>
          {/* rahang */}
          <g transform={`rotate(${-op * 0.5} 130 -20)`}><path d="M60 -226C240 -230 370 -150 420 -46C330 -20 230 -10 120 -6C60 -60 40 -150 60 -226Z" fill="#6e1016" opacity={0.25} transform="translate(-10 8)" /><path d="M60 -226C240 -230 370 -150 420 -46C330 -20 230 -10 120 -6C60 -60 40 -150 60 -226Z" fill="#e5483c" /><path d="M170 -8L188 26L206 -12L226 24L246 -16L266 20L286 -22L306 14L326 -30L346 4L366 -38L384 -8L404 -44Z" fill="#fff" /><circle cx={214} cy={-126} r={44} fill="#fff1e2" /><circle cx={224} cy={-122} r={22} fill="#1c2b45" /><circle cx={232} cy={-130} r={7} fill="#fff" /><path d="M160 -178L264 -152" stroke="#8c1a1c" strokeWidth={15} strokeLinecap="round" /></g>
          <g transform={`rotate(${op} 130 20)`}><path d="M100 4C200 20 300 30 390 34C350 130 220 210 60 222C40 150 50 60 100 4Z" fill="#c9342d" /><path d="M186 20L204 -14L224 24L244 -10L264 28L284 -6L304 31L324 -2L344 33L366 4L384 34Z" fill="#fff" /></g>
          <path d="M70 -190C10 -110 10 110 76 196" stroke="#8c1a1c" strokeWidth={9} fill="none" opacity={0.6} /><g transform={`translate(-40 60) rotate(${20 + wave(t, 4, 0.2) * 14})`}><path d="M0 0C-60 10 -150 60 -190 130C-110 130 -30 100 10 40Z" fill="#6e1016" opacity={0.25} transform="translate(8 10)" /><path d="M0 0C-60 10 -150 60 -190 130C-110 130 -30 100 10 40Z" fill="#f27a63" /><path d="M-20 16L-130 96M-4 34L-90 106" stroke="#fff1e2" strokeWidth={7} strokeLinecap="round" /></g>
        </g>
        {SMALL.map((q, i) => <g key={i} transform={`translate(${q.x + wave(t, 2, q.p) * 26} ${q.y + wave(t, 3, q.p) * 20}) rotate(${wave(t, 3, q.p + 0.25) * 7})`}><Coin s={q.s} t={t} p={q.p} /></g>)}
        {Array.from({length: 15}, (_, i) => { const u = (t * (1 + (i % 2)) + i / 15) % 1; return <circle key={i} cx={1130 + ((i * 83) % 700) + wave(t, 2, i * 0.13) * 16} cy={960 - u * 760} r={(7 + (i % 4) * 5) * Math.min(1, u * 6) * Math.min(1, (1 - u) * 6)} fill="none" stroke="#fff" strokeWidth={5} opacity={0.85} />; })}
        <path d={seaW(1010, 38, 480, 480 - ((t * 480) % 480), false)} fill="#0c3a57" opacity={0.25} transform="translate(0 -11)" /><path d={seaW(1010, 38, 480, 480 - ((t * 480) % 480), false)} fill="#1f6f94" />
      </svg>
    </AbsoluteFill>
  );
};
