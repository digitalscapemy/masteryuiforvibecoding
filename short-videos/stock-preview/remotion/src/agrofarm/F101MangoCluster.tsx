import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gugusan mangga pada tangkai panjang berayun di kebun petang, gaya gouache. Ruang teks di kiri. */
const MANGO = 'M0 0C64 -16 122 44 124 128C126 214 74 284 4 290C-26 292 -52 280 -72 258C-112 220 -122 160 -110 104C-98 44 -54 8 0 0Z';
const LEAF = 'M0 0C34 26 46 92 34 168C28 214 14 250 0 282C-12 246 -28 212 -34 166C-44 92 -30 28 0 0Z';

const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; ph: number; c: string; d: string; l: string}> = ({x, y, a, s, t, ph, c, d, l}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, ph) * 5 + wave(t, 1, ph * 2) * 3}) scale(${s * (1 + 0.05 * wave(t, 1, ph))} ${s})`}>
    <path d={LEAF} fill={c} />
    <path d="M0 0C34 26 46 92 34 168C28 214 14 250 0 282C4 190 6 90 0 0Z" fill={d} />
    <path d="M0 4C3 90 3 190 0 272" stroke={l} strokeWidth={3.4} fill="none" />
    <path d={[40, 72, 104, 136, 168, 200].map((k) => `M1 ${k}Q-16 ${k + 8} -${30 - Math.abs(k - 110) * 0.1} ${k + 26}M1 ${k}Q16 ${k + 8} ${30 - Math.abs(k - 110) * 0.1} ${k + 26}`).join('')} stroke={l} strokeWidth={1.5} fill="none" opacity={0.6} />
  </g>
);

const strokes = (seed: number, n: number) => {
  const r = mulberry32(seed);
  return Array.from({length: n}, () => ({x: -120 + r() * 240, y: r() * 290, l: 24 + r() * 60, w: 3 + r() * 9, o: 0.05 + r() * 0.13, k: r()}));
};
const Mango: React.FC<{x: number; len: number; s: number; t: number; ph: number; id: number; amp: number; flip?: boolean}> = ({x, len, s, t, ph, id, amp, flip}) => {
  const sw = wave(t, 1, ph) * amp + wave(t, 2, ph + 0.2) * amp * 0.22, tw = wave(t, 1, ph - 0.12) * amp * 0.7;
  const r = mulberry32(id * 7 + 1);
  return (
    <g transform={`translate(${x} 0) rotate(${sw})`}>
      <path d={`M0 0C${10} ${len * 0.3} ${-12} ${len * 0.7} 0 ${len + 6}`} stroke="#5d6b28" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M-2 0C${8} ${len * 0.3} ${-14} ${len * 0.7} -2 ${len}`} stroke="#a9b04c" strokeWidth={3} fill="none" />
      {[0.3, 0.55, 0.78].map((k, i) => <path key={i} d={`M0 ${len * k}q${i % 2 ? 22 : -22} 8 ${i % 2 ? 34 : -34} ${26}`} stroke="#74793a" strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <g transform={`translate(0 ${len}) rotate(${tw}) scale(${flip ? -s : s} ${s})`}>
        <path d={MANGO} fill="url(#mg)" />
        <g clipPath="url(#mc)">
          <path d={MANGO} fill="url(#mb)" /><path d={MANGO} fill="url(#ms)" />
          {strokes(id, 46).map((q, i) => <path key={i} d={`M${q.x} ${q.y}q${q.l * 0.25} ${q.l * 0.4} ${q.l * 0.05} ${q.l}`} stroke={q.k > 0.6 ? '#fff0a8' : q.k > 0.3 ? '#e2672c' : '#8d9a35'} strokeWidth={q.w} strokeLinecap="round" fill="none" opacity={q.o} />)}
          {Array.from({length: 44}, (_, i) => <circle key={i} cx={-100 + r() * 210} cy={20 + r() * 250} r={1.2 + r() * 1.7} fill="#fff4bd" opacity={0.55} />)}
          <path d="M-84 96C-92 150 -80 206 -50 240" stroke="#fff6cf" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.5} />
          <path d="M-66 62q-8 10 -10 18" stroke="#fffbe6" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.8} />
          <path d="M122 100C128 200 80 280 10 288" stroke="#ffd98b" strokeWidth={7} fill="none" opacity={0.65} />
        </g>
        <path d="M-15 5C-8 -9 10 -10 16 3C8 10 -6 12 -15 5Z" fill="#5a5a24" />
      </g>
    </g>
  );
};

const BOKEH = (() => { const r = mulberry32(9); return Array.from({length: 46}, () => ({x: r() * W, y: r() * 900, r: 26 + r() * 90, c: ['#f8dc79', '#c9bf55', '#f3b75c', '#8f9d3f', '#fbeab0'][Math.floor(r() * 5)], o: 0.1 + r() * 0.2, p: r()})); })();
const FAR = (() => { const r = mulberry32(17); return Array.from({length: 9}, (_, i) => ({x: i * 240 + r() * 80 - 40, y: 800 + r() * 70, s: 0.8 + r() * 0.5})); })();

export const F101MangoCluster: React.FC = () => {
  const t = useT(), b = wave(t, 1, 0.05) * 5;
  const pr = mulberry32(3);
  return (
    <AbsoluteFill style={{background: '#e9c15f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#f9e7a8" /><stop offset="0.5" stopColor="#efc565" /><stop offset="0.8" stopColor="#c79a3d" /><stop offset="1" stopColor="#6d6a2a" /></linearGradient>
          <radialGradient id="su" cx="0.12" cy="0.1" r="0.9"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.95" /><stop offset="0.4" stopColor="#fff0b4" stopOpacity="0.35" /><stop offset="1" stopColor="#fff0b4" stopOpacity="0" /></radialGradient>
          <linearGradient id="mg" x1="0.2" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor="#b9b23c" /><stop offset="0.25" stopColor="#f2bd32" /><stop offset="0.7" stopColor="#f9a826" /><stop offset="1" stopColor="#ef8a24" /></linearGradient>
          <radialGradient id="mb" cx="0.84" cy="0.2" r="0.6"><stop offset="0" stopColor="#d8432b" stopOpacity="0.92" /><stop offset="0.55" stopColor="#e2612b" stopOpacity="0.5" /><stop offset="1" stopColor="#f0932b" stopOpacity="0" /></radialGradient>
          <radialGradient id="ms" cx="0.3" cy="0.35" r="0.85"><stop offset="0.55" stopColor="#7a2d12" stopOpacity="0" /><stop offset="1" stopColor="#7a2d12" stopOpacity="0.55" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5814f" /><stop offset="0.5" stopColor="#6d4b2b" /><stop offset="1" stopColor="#3b2818" /></linearGradient>
          <clipPath id="mc"><path d={MANGO} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOKEH.map((q, i) => <circle key={i} cx={q.x + wave(t, 1, q.p) * 14} cy={q.y} r={q.r} fill={q.c} opacity={q.o * (1 + 0.4 * wave(t, 2, q.p))} />)}
        <path d={`M0 830C300 770 620 850 980 800C1340 760 1640 830 ${W} 780V${H}H0Z`} fill="#a98d36" opacity={0.7} />
        {FAR.map((f, i) => (
          <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s})`} opacity={0.75}>
            <path d="M-8 90L-5 -40H7L10 90Z" fill="#6a5626" />
            <path d="M-120 -10C-140 -60 -90 -100 -60 -96C-40 -140 50 -140 66 -96C110 -100 140 -50 116 -10C60 14 -70 14 -120 -10Z" fill="#83853a" />
            <path d="M-96 -36C-90 -76 -50 -90 -36 -84C-10 -122 40 -116 48 -86C20 -66 -40 -50 -96 -36Z" fill="#b5ab4b" />
          </g>
        ))}
        <path d={`M0 930C400 880 900 960 ${W} 900V${H}H0Z`} fill="#5c6427" />
        {Array.from({length: 150}, (_, i) => { const x = i * 13 + pr() * 10, h = 30 + pr() * 70, y = 960 + pr() * 90, s = wave(t, 2, -x / 1400) * 9; return <path key={i} d={`M${x - 4} ${y + 60}Q${x + s * 0.3} ${y - h * 0.4} ${x + s} ${y - h}Q${x + 5 + s * 0.3} ${y - h * 0.4} ${x + 6} ${y + 60}Z`} fill={['#49531f', '#76803a', '#3a451b', '#8f9443'][i % 4]} />; })}
        <rect width={W} height={H} fill="url(#su)" />
        <g transform={`translate(0 ${b})`}>
          {[[900, 120, 58, 0.86, 0.1], [1010, 96, 28, 1, 0.3], [1160, 70, 40, 0.9, 0.5], [1810, 60, -30, 1.05, 0.2], [1700, 50, -14, 0.9, 0.62]].map((l, i) => <Leaf key={i} x={l[0]} y={l[1]} a={l[2]} s={l[3]} t={t} ph={l[4]} c="#5f7429" d="#45591f" l="#94a352" />)}
          <g transform="translate(1330 92)">
            <Mango x={-150} len={180} s={0.9} t={t} ph={0.1} id={1} amp={4} />
            <Mango x={215} len={150} s={0.92} t={t} ph={0.28} id={2} amp={4.4} flip />
          </g>
          <path d="M2000 -30C1800 40 1600 66 1400 84C1240 98 1060 92 900 128C884 132 880 118 896 112C1060 66 1240 66 1390 46C1590 20 1760 -20 1900 -90Z" fill="url(#br)" />
          <path d="M1900 -20C1740 34 1560 56 1400 66C1240 76 1080 78 930 112" stroke="#d6b27a" strokeWidth={5} fill="none" opacity={0.7} strokeDasharray="90 22 40 30" />
          <g transform="translate(1330 84)">
            <Mango x={20} len={330} s={1.12} t={t} ph={0.18} id={3} amp={3.4} />
            <Mango x={-30} len={90} s={0.84} t={t} ph={0.4} id={4} amp={3} flip />
          </g>
          {[[1240, 78, 74, 1.06, 0.05], [1300, 74, 34, 1.12, 0.35], [1380, 70, -22, 1.1, 0.7], [1450, 62, -58, 1.14, 0.15], [1560, 50, -36, 1.02, 0.45], [1620, 44, -76, 1.1, 0.85], [1090, 92, 66, 0.98, 0.55], [1900, 10, 8, 1.2, 0.95]].map((l, i) => <Leaf key={i} x={l[0]} y={l[1]} a={l[2]} s={l[3]} t={t} ph={l[4]} c={i % 3 ? '#7f9433' : '#93a83f'} d={i % 3 ? '#5b7126' : '#6f8430'} l="#c9d07d" />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
