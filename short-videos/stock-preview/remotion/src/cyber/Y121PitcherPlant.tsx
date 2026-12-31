import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air botani: periuk kera menelan surat yang terbang ke mulutnya. */
const r0 = mulberry32(121);
const wash = (cx: number, cy: number, rx: number, ry: number, sd: number) => { const r = mulberry32(sd), n = 18, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 0.72 + r() * 0.42; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }); return 'M' + p.map((q, i) => { const b = p[(i + 1) % n]; return `${i ? 'Q' + q.join(' ') + ' ' : ''}${(q[0] + b[0]) / 2} ${(q[1] + b[1]) / 2}`; }).join('') + `Q${p[0].join(' ')} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`; };
const WASH = Array.from({length: 22}, (_, i) => ({d: wash(r0() * W, r0() * H, 220 + r0() * 320, 130 + r0() * 220, i + 3), c: ['#a9d3a6', '#cfe6b8', '#9ac9b8', '#e6edc0', '#bfe0d2'][i % 5], o: 0.12 + r0() * 0.14}));
const SPL = Array.from({length: 90}, () => ({x: r0() * W, y: r0() * H, r: 1 + r0() ** 3 * 9, c: ['#5e9b66', '#b8433f', '#7fb58a'][Math.floor(r0() * 3)]}));
const LET = Array.from({length: 7}, (_, i) => ({p: i / 7, w: r0(), x0: 420 + r0() * 380, y0: -120 - r0() * 60}));

const Pitcher: React.FC<{t: number; p: number; id: string}> = ({t, p, id}) => (
  <g>
    <path d="M-104 -120C-150 60 -190 200 -150 330C-120 420 60 440 120 330C170 220 120 60 112 -120Z" fill={`url(#${id})`} />
    <path d="M-104 -120C-150 60 -190 200 -150 330C-130 390 -90 400 -60 396C-130 260 -80 40 -50 -110Z" fill="#5f8f3e" opacity={0.35} /><path d="M40 -110C70 60 100 220 40 380C100 370 124 330 132 290C160 200 120 60 112 -120Z" fill="#fff8d8" opacity={0.28} />
    {Array.from({length: 17}, (_, i) => { const a = -86 + (i * 53) % 180, y = -60 + (i * 71) % 380; return <path key={i} d={`M${a} ${y}q${8 + (i % 3) * 5} ${16} ${-4} ${40 + (i % 4) * 9}q-16 -18 4 -${40 + (i % 4) * 9}Z`} fill="#a62f33" opacity={0.36} />; })}
    {[-60, -10, 44].map((x, i) => <path key={i} d={`M${x} -104C${x * 1.5} 60 ${x * 1.7 - 20} 220 ${x * 0.8 - 14} 396`} stroke="#8c2a2c" strokeWidth={3} fill="none" opacity={0.4} />)}
    <path d="M-104 -120C-150 60 -190 200 -150 330C-120 420 60 440 120 330C170 220 120 60 112 -120" fill="none" stroke="#5c3a22" strokeWidth={3} opacity={0.5} />
    <g transform={`translate(-88 -132) rotate(${-28 + wave(t, 1, p) * 5})`}><path d="M0 0C-50 -110 40 -230 170 -220C260 -210 280 -140 230 -90C170 -30 70 10 0 0Z" fill="url(#lid)" /><path d="M6 -4C60 -90 130 -150 226 -164M60 -76C90 -70 120 -60 160 -46M100 -118C110 -150 110 -180 104 -204" stroke="#8c2a2c" strokeWidth={3} fill="none" opacity={0.45} /></g>
  </g>
);
const Rim: React.FC = () => <g><path d="M-116 -124C-120 -176 128 -180 124 -122C120 -74 -108 -70 -116 -124ZM-84 -124C-80 -100 86 -100 92 -124C88 -148 -80 -146 -84 -124Z" fillRule="evenodd" fill="#c23c3a" />{Array.from({length: 26}, (_, i) => { const a = (i / 26) * TAU; return <path key={i} d={`M${4 + Math.cos(a) * 90} ${-124 + Math.sin(a) * 24}L${4 + Math.cos(a) * 118} ${-124 + Math.sin(a) * 46}`} stroke="#ffb9a0" strokeWidth={4} opacity={0.55} />; })}</g>;

export const Y121PitcherPlant: React.FC = () => {
  const t = useT();
  const M: [number, number] = [1310, 476];
  const sway = wave(t, 1) * 1.6;
  return (
    <AbsoluteFill style={{background: '#fbfaf0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5564b" /><stop offset=".4" stopColor="#c7a854" /><stop offset="1" stopColor="#7faa4a" /></linearGradient>
          <linearGradient id="pb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cf8a63" /><stop offset=".5" stopColor="#a9b965" /><stop offset="1" stopColor="#6d9f5a" /></linearGradient>
          <linearGradient id="lid" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#8fb556" /><stop offset="1" stopColor="#d0644f" /></linearGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3f7f4a" /><stop offset="1" stopColor="#9cc56b" /></linearGradient>
          <clipPath id="mouth"><path d={`M0 -400H${W}V${M[1] + 6}H${M[0] + 104}C${M[0] + 90} ${M[1] + 32} ${M[0] - 80} ${M[1] + 32} ${M[0] - 92} ${M[1] + 6}H0Z`} /></clipPath>
        </defs>
        {WASH.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={w.o} transform={`translate(${wave(t, 1, i * 0.17) * 12} 0)`} />)}
        {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.c} opacity={0.22} />)}
        {/* daun */}
        {[[1700, 1120, -72, 780, 0.1], [1500, 1140, -128, 700, 0.4], [1880, 900, -150, 640, 0.7], [1150, 1130, -160, 620, 0.2], [1780, 1130, -100, 900, 0.9]].map(([x, y, a, L, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 2.4})`} opacity={0.82}><path d={`M0 0C${L * 0.3} ${-L * 0.16} ${L * 0.7} ${-L * 0.13} ${L} 0C${L * 0.7} ${L * 0.13} ${L * 0.3} ${L * 0.14} 0 0Z`} fill="url(#lf)" /><path d={`M0 0C${L * 0.3} ${L * 0.05} ${L * 0.7} ${L * 0.03} ${L} 0C${L * 0.7} ${L * 0.13} ${L * 0.3} ${L * 0.14} 0 0Z`} fill="#2f6a44" opacity={0.35} /><path d={`M0 0H${L}`} stroke="#e4f0bd" strokeWidth={4} opacity={0.6} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${(k + 1) * L * 0.09} 0q${L * 0.05} ${-L * 0.05} ${L * 0.11} ${-L * 0.07}M${(k + 1) * L * 0.09} 0q${L * 0.05} ${L * 0.05} ${L * 0.11} ${L * 0.07}`} stroke="#e4f0bd" strokeWidth={2} fill="none" opacity={0.4} />)}</g>)}
        <path d={`M1880 420C1820 700 1780 900 1660 960C1600 990 1560 940 1600 880`} stroke="#6d8f4a" strokeWidth={9} fill="none" opacity={0.7} /><path d="M1290 900C1300 1010 1440 1040 1540 980C1640 900 1700 760 1800 700" stroke="#6d8f4a" strokeWidth={11} fill="none" opacity={0.75} />
        <g transform={`rotate(${sway * 1.4} 1760 560) translate(1680 700) scale(.62)`} opacity={0.85}><Pitcher t={t} p={0.4} id="pb" /><Rim /></g>
        <g transform={`rotate(${sway} ${M[0]} 1000)`}>
          <g transform={`translate(${M[0]} 600)`}><Pitcher t={t} p={0} id="pa" /><ellipse cx={4} cy={-124} rx={92} ry={25} fill="#3f1618" opacity={0.92} /></g>
          <g clipPath="url(#mouth)">
            {LET.map((l, i) => { const u = (t + l.p) % 1, k = u ** 1.5, x = l.x0 + (M[0] - l.x0) * Math.min(1, k * 1.25) + Math.sin(TAU * (u * 2 + l.w)) * 70 * (1 - k), y = l.y0 + (M[1] - 60 - l.y0) * Math.min(1, k * 1.2) + Math.max(0, k - 0.8) * 700; const s = 1 - k * 0.4; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(TAU * (u * 2 + l.w)) * 34 + k * 30}) scale(${s})`} opacity={0.95}><path d="M-78 -48Q0 -54 78 -47Q81 0 77 49Q0 53 -79 48Q-82 0 -78 -48Z" fill="#fffdf4" stroke="#8a7a5e" strokeWidth={3} /><path d="M-78 -48Q-30 0 0 12Q34 -4 78 -47" fill="#f3e3c3" stroke="#8a7a5e" strokeWidth={3} /><circle cy={10} r={13} fill="#c23c3a" opacity={0.85} /><path d="M-70 40Q-40 20 -24 6M70 40Q40 20 24 6" stroke="#c9b893" strokeWidth={3} fill="none" /></g>; })}
          </g>
          <g transform={`translate(${M[0]} 600)`}><path d="M-116 -124C-108 -70 120 -74 124 -122C120 -108 104 -100 92 -118C80 -98 -76 -98 -84 -120C-96 -104 -112 -108 -116 -124Z" fill="#c23c3a" /><Rim /></g>
          {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} transform={`translate(${M[0] - 70 + i * 74} ${540 + u * u * 300}) scale(${Math.min(1, u * 5) * (1 - u * 0.3)})`} d="M0 -20C12 -2 14 8 0 14C-14 8 -12 -2 0 -20Z" fill="#fff0b8" opacity={(1 - u) * 0.9} />; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
