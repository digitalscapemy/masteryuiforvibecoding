import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tiga kuda menjenguk dari pintu kandang dua belah, mengangguk bergilir. Poster retro rata dengan bakul bunga berayun. */
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const sym = (p: number[][]) => sp([...p, ...p.slice().reverse().filter((q) => q[0] !== 0).map(([x, y]) => [-x, y])]);
const HEAD = sym([[0, -168], [58, -160], [92, -112], [98, -56], [82, 0], [64, 66], [56, 130], [66, 178], [52, 220], [0, 234]]);
const MUZ = sym([[0, 118], [44, 124], [66, 172], [54, 218], [0, 234]]);
type Horse = {c: string; d: string; l: string; mane: string; muz: string; blaze: string; ph: number};
const HORSES: Horse[] = [
  {c: '#a5552d', d: '#7a3a20', l: '#c9753f', mane: '#2b1a16', muz: '#4a2a22', blaze: '#f5ead2', ph: 0},
  {c: '#e0b36a', d: '#bb8a43', l: '#f0cd8e', mane: '#fbf1d9', muz: '#d9a98a', blaze: '#fff6e0', ph: 0.34},
  {c: '#4a4650', d: '#2f2c36', l: '#6b6672', mane: '#1c1a22', muz: '#2a2730', blaze: '#f5ead2', ph: 0.67},
];
const r = mulberry32(64);
const GRAIN = Array.from({length: 900}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.2, w: r() > 0.5}));
const BR = Array.from({length: 24}, (_, y) => Array.from({length: 17}, () => r()));

const Head: React.FC<{h: Horse; t: number; i: number}> = ({h, t, i}) => {
  const nod = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (t + h.ph)), n = nod ** 2, y = n * 46, k = 1 - n * 0.07, ear = wave(t, 5, h.ph) * Math.max(0, wave(t, 1, h.ph + 0.2)) * 14, sway = wave(t, 1, h.ph + 0.3) * 4;
  const blink = 1 - Math.pow(Math.max(0, wave(t, 2, h.ph)), 40) * 0.95, chew = i === 1 ? wave(t, 9) * 5 : 0;
  return (
    <g transform={`translate(0 ${y}) rotate(${sway})`}>
      <path d={`M-104 ${-90 - y * 0.3}C-140 40 -150 180 -152 330H152C150 180 140 40 104 ${-90 - y * 0.3}Z`} fill={h.d} />
      <path d={`M-40 ${-140}C-120 -60 -150 60 -138 200C-110 120 -96 20 -70 -60Z`} fill={h.mane} />
      {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) rotate(${8 + ear * (s > 0 ? 1 : 0.4)} 60 -140)`}><path d="M34 -146C36 -200 58 -246 84 -262C104 -224 104 -170 88 -128Z" fill={h.c} /><path d="M50 -150C54 -194 68 -224 82 -238C92 -208 90 -170 80 -140Z" fill={h.d} /></g>)}
      <g transform={`scale(1 ${k})`}>
        <path d={HEAD} fill={h.c} /><path d={sp([[30, -166], [92, -112], [98, -56], [82, 0], [64, 66], [56, 130], [66, 178], [52, 220], [10, 234], [26, 120], [40, 0]])} fill={h.d} opacity={0.55} /><path d={sp([[-60, -150], [-90, -108], [-94, -56], [-80, 0], [-64, 60], [-52, 60], [-60, -20], [-64, -100]])} fill={h.l} opacity={0.7} />
        <path d={i === 2 ? 'M0 -34L26 2L0 44L-26 2Z' : sym([[0, -130], [24, -110], [18, -20], [22, 80], [34, 132], [0, 150]])} fill={h.blaze} />
        <g transform={`translate(${chew} 0)`}><path d={MUZ} fill={h.muz} /><ellipse cx={-33} cy={168} rx={10} ry={15} fill="#1a100e" transform="rotate(18 -33 168)" /><ellipse cx={33} cy={168} rx={10} ry={15} fill="#1a100e" transform="rotate(-18 33 168)" /><path d="M-32 212Q0 224 32 212" stroke="#1a100e" strokeWidth={5} fill="none" strokeLinecap="round" />
          {i === 1 && [[-120, 24], [-100, 50], [104, 40], [128, 14]].map(([x, q], j) => <path key={j} d={`M${x * 0.1} 214Q${x * 0.6} ${220 + q * 0.2} ${x} ${214 + q + wave(t, 9, j * 0.2) * 7}`} stroke={j % 2 ? '#e2b13f' : '#f4d57c'} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 78} -50) scale(${s} ${blink})`}><ellipse rx={15} ry={20} fill="#170e0c" /><circle cx={-4} cy={-8} r={5} fill="#fff" /></g>)}
        {[-1, 1].map((s) => <path key={s} d={`M${s * 58} -74Q${s * 80} -92 ${s * 98} -66`} stroke={h.d} strokeWidth={8} fill="none" strokeLinecap="round" />)}
        <path d={`M-36 -176C-50 -130 ${-44 + sway * 2} -90 ${-22 + sway * 3} -62C-14 -90 -8 -76 ${2 + sway * 3} -44C8 -80 14 -84 ${24 + sway * 3} -70C40 -110 44 -150 34 -176Z`} fill={h.mane} />
        <path d="M-92 -96C-70 -110 70 -110 92 -96M-70 60C-40 74 40 74 70 60M-90 -90L-72 58M90 -90L72 58" stroke="#c8452f" strokeWidth={11} fill="none" /><circle cx={-72} cy={60} r={12} fill="#e8b64a" /><circle cx={72} cy={60} r={12} fill="#e8b64a" />
      </g>
    </g>
  );
};

export const F064StableDoors: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#efe0c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1510" stopOpacity="0.55" /><stop offset="1" stopColor="#2a1510" stopOpacity="0" /></linearGradient>
          {[0, 1, 2].map((i) => <clipPath key={i} id={`dc${i}`}><path d="M-196 -330H196V152H-196Z" /></clipPath>)}</defs>
        <rect width={W} height={H} fill="#efe0c2" />
        {/* dinding atas dicat, bata di bawah */}
        {BR.map((row, y) => y > 6 && row.map((v, x) => <rect key={`${x}${y}`} x={x * 122 - (y % 2) * 61 - 20} y={y * 44 + 4} width={116} height={38} rx={3} fill={['#c0603f', '#b4553a', '#cb6d49', '#a94d35'][Math.floor(v * 4)]} />))}
        <rect y={286} width={W} height={26} fill="#1f4f45" /><rect y={312} width={W} height={70} fill="url(#sh)" />
        {/* tompokan cahaya pokok di dinding atas */}
        {Array.from({length: 18}, (_, i) => <ellipse key={i} cx={(i * 397) % 1960 + wave(t, 1, i * 0.17) * 26} cy={30 + ((i * 83) % 230) + wave(t, 2, i * 0.13) * 8} rx={70 + (i % 4) * 26} ry={26 + (i % 3) * 8} fill="#dcc79f" opacity={0.45} transform={`rotate(-14 ${(i * 397) % 1960} 120)`} />)}
        {HORSES.map((h, i) => (
          <g key={i} transform={`translate(${340 + i * 620} 690)`}>
            <rect x={-236} y={-350} width={472} height={760} fill="#f4e7cb" /><rect x={-236} y={-350} width={472} height={760} fill="none" stroke="#7a3826" strokeWidth={5} />
            <rect x={-200} y={-318} width={400} height={740} fill="#1d1512" /><path d="M-200 -318H200V-230L-200 -120Z" fill="#33241d" />
            <g clipPath={`url(#dc${i})`}><g transform="translate(0 -90) scale(0.88)"><Head h={h} t={t} i={i} /></g></g>
            {/* daun pintu atas terbuka */}
            {[-1].map((s) => <g key={s} transform={`translate(-236 0) scale(${0.32 + wave(t, 1, h.ph) * 0.02} 1)`}><path d="M0 -318L-170 -340V180L0 152Z" fill="#17614f" /><path d="M-30 -322V157M-76 -328V165M-122 -334V172" stroke="#0f4438" strokeWidth={9} /><path d="M0 -270L-170 -290M0 110L-170 134" stroke="#0f4438" strokeWidth={22} /></g>)}
            {/* pintu bawah */}
            <rect x={-200} y={134} width={400} height={290} fill="#1f7a62" />{Array.from({length: 7}, (_, k) => <rect key={k} x={-197 + k * 57.4} y={134} width={3.5} height={290} fill="#125140" />)}
            <rect x={-206} y={126} width={412} height={34} fill="#2b9276" /><path d="M-200 180L200 410M200 180L-200 410" stroke="#f4e7cb" strokeWidth={26} /><path d="M-200 180H200" stroke="#f4e7cb" strokeWidth={26} /><rect x={-206} y={160} width={412} height={12} fill="#0d3d31" opacity={0.5} />
            <rect x={-12} y={168} width={24} height={22} rx={4} fill="#e8b64a" /><path d="M-40 179H40" stroke="#e8b64a" strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        {/* bakul bunga bergantung */}
        {[650, 1270].map((x, i) => <g key={x} transform={`translate(${x} 300) rotate(${wave(t, 2, i * 0.3) * 5})`}><path d="M0 0L-52 120M0 0L52 120M0 0V120" stroke="#2b1a16" strokeWidth={4} /><path d="M-66 118H66C60 176 30 196 0 196C-30 196 -60 176 -66 118Z" fill="#8a5a30" />{Array.from({length: 23}, (_, k) => { const a = (k / 23) * Math.PI, R = 46 + (k % 4) * 13; return <circle key={k} cx={-Math.cos(a) * R * 1.3} cy={112 - Math.sin(a) * R * 0.72 + (k % 3) * 8} r={15 + (k % 3) * 3} fill={k % 3 === 0 ? '#2b9276' : k % 3 === 1 ? '#e7573f' : '#f6c65c'} />; })}<path d={`M-50 150q-22 40 ${-12 + wave(t, 2, 0.3) * 8} 84M44 150q26 36 ${12 + wave(t, 2, 0.4) * 8} 96M0 160q8 30 ${wave(t, 2, 0.5) * 9} 66`} stroke="#2b9276" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
        <rect y={1046} width={W} height={40} fill="#d9b981" /><rect y={1040} width={W} height={10} fill="#8c5a38" />
        {Array.from({length: 60}, (_, i) => <path key={i} d={`M${(i * 71) % 1930} ${1052 + (i % 4) * 7}l${18 + (i % 5) * 7} ${(i % 3) * 5 - 5}`} stroke={i % 2 ? '#f4d57c' : '#b98440'} strokeWidth={5} strokeLinecap="round" />)}
        {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.w ? '#fff3d8' : '#3a1c12'} opacity={0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
