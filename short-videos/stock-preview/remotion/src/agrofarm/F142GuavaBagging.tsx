import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kebun jambu batu: buah dibungkus beg kertas pada dahan rendah; angin mengembangkan beg bergilir. Ruang teks kiri atas. */
const gust = (t: number, x: number, p = 0) => 0.5 + 0.5 * wave(t, 2, -x / 1500 + p);
const Bag: React.FC<{x: number; y: number; s: number; t: number; p: number; k: number}> = ({x, y, s, t, p, k}) => {
  const g = gust(t, x, p * 0.12), w = 62 + 30 * g, a = 4 + g * 13, b = 10 * Math.sin(g * 3), fl = wave(t, 5, p) * 5 * g;
  const d = `M-15 0C${-w * 0.8} 26 ${-w} 70 ${-w - b * 0.3} 120C${-w} 172 ${-w * 0.86} 206 ${-w * 0.8 + fl} 232L${-w * 0.36} ${224 + fl}L0 ${236 - fl}L${w * 0.4} ${225 + fl}L${w * 0.82 + fl} 234C${w * 0.96} 200 ${w + 4} 168 ${w + b} 118C${w} 66 ${w * 0.8} 26 15 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 -46C5 -26 -3 -14 0 4" stroke="#6f8a3c" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={d} fill="#5a4a2a" opacity={0.2} transform="translate(10 12)" /><path d={d} fill={k ? 'url(#pb)' : 'url(#pa)'} />
      {/* buah samar di dalam */}
      <ellipse cx={0} cy={132 + g * 5} rx={47} ry={58} fill="#8fae4a" opacity={0.5} /><ellipse cx={-10} cy={116 + g * 5} rx={22} ry={27} fill="#d3e08a" opacity={0.45} />
      {/* lipatan kertas */}
      <path d={`M15 0C${w * 0.8} 26 ${w} 66 ${w + b} 118C${w + 4} 168 ${w * 0.96} 200 ${w * 0.82 + fl} 234L${w * 0.4} ${225 + fl}C${w * 0.62} 150 ${w * 0.5} 60 15 0Z`} fill="#8a6a3a" opacity={0.24} />
      <path d={`M-9 4C${-w * 0.42} 60 ${-w * 0.44} 150 ${-w * 0.36} ${224 + fl}M2 4C${w * 0.05} 70 ${-w * 0.06} 160 0 ${236 - fl}M9 4C${w * 0.44} 60 ${w * 0.5} 150 ${w * 0.4} ${225 + fl}`} stroke="#a88a56" strokeWidth={2.6} fill="none" opacity={0.65} /><path d={`M-14 8C${-w * 0.56} 50 ${-w * 0.74} 100 ${-w * 0.74} 150`} stroke="#fffdf0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
      <path d={`M${-w * 0.8 + fl} 232L${-w * 0.36} ${224 + fl}L0 ${236 - fl}L${w * 0.4} ${225 + fl}L${w * 0.82 + fl} 234`} stroke="#fffbe8" strokeWidth={5} fill="none" strokeLinejoin="round" />
      {/* ikatan */}
      <path d="M-20 -2C-10 6 10 6 20 -2L17 12C8 18 -8 18 -17 12Z" fill="#c8503a" /><path d={`M16 6q22 ${6 + fl} 30 ${26 + fl}M16 6q26 -4 40 ${8 + fl}`} stroke="#c8503a" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Guava: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => <g transform={`translate(${x} ${y}) rotate(${3 + gust(t, x, p * 0.1) * 9}) scale(${s})`}><path d="M0 -40C5 -24 -3 -12 0 4" stroke="#6f8a3c" strokeWidth={9} fill="none" /><path d="M0 0C34 -4 62 34 62 80C62 126 34 150 0 150C-34 150 -62 126 -62 80C-62 34 -34 -4 0 0Z" fill="url(#gu)" />{[[-20, 60], [16, 40], [28, 90], [-34, 96], [2, 112], [-6, 30], [40, 66]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.4} fill="#6d8a2e" opacity={0.45} />)}<path d="M-38 50C-44 72 -42 92 -34 108" stroke="#f9ffd4" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M-13 146L-18 162L-5 154L0 166L6 154L18 161L13 146Z" fill="#6b5a2e" /></g>;
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; c: string; d: string}> = ({x, y, a, s, t, c, d}) => <g transform={`translate(${x} ${y}) rotate(${a + (gust(t, x) - 0.5) * 22 + wave(t, 5, x / 300) * 2}) scale(${s})`}><path d="M0 0C28 -34 104 -44 156 -4C106 34 30 34 0 0Z" fill={c} /><path d="M0 0C30 34 106 34 156 -4C104 2 50 4 0 0Z" fill={d} /><path d="M2 0H148M24 0l18 -20M50 0l20 -24M78 -1l20 -22M106 -2l16 -16M26 1l18 17M54 1l18 19M82 0l18 17" stroke="#dcedA0" strokeWidth={2.4} fill="none" opacity={0.7} /></g>;
const LV = (() => { const r = mulberry32(4), o: number[][] = []; for (let i = 0; i < 66; i++) { const u = r(), x = 660 + u * 1320, y = 300 - Math.sin(u * 2.6) * 120 + (r() - 0.6) * 150; o.push([x, y, r() * 360, 0.75 + r() * 0.5, r()]); } return o; })();

export const F142GuavaBagging: React.FC = () => {
  const t = useT(), r = mulberry32(8);
  return (
    <AbsoluteFill style={{background: '#dfeecb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f8e2" /><stop offset="0.6" stopColor="#dcecc0" /><stop offset="1" stopColor="#b8d48c" /></linearGradient>
          <linearGradient id="pa" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#fff7dc" /><stop offset="0.6" stopColor="#f0dcae" /><stop offset="1" stopColor="#d3b67e" /></linearGradient><linearGradient id="pb" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f6eeda" /><stop offset="1" stopColor="#d8c8a4" /></linearGradient>
          <radialGradient id="gu" cx="0.34" cy="0.3" r="0.8"><stop offset="0" stopColor="#e6f09a" /><stop offset="0.6" stopColor="#b2cc54" /><stop offset="1" stopColor="#6f9130" /></radialGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9a27a" /><stop offset="1" stopColor="#7a5638" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[200, 1], [440, 0.86], [660, 0.76], [1080, 0.7], [1420, 0.8], [1760, 0.94]].map(([x, s], i) => <g key={i} transform={`translate(${x} 830) scale(${s})`} opacity={0.62}><path d="M-8 60C-6 0 -20 -30 -50 -60M4 60C6 0 14 -40 44 -70" stroke="#a88d68" strokeWidth={13} fill="none" /><ellipse cx={wave(t, 2, -(x as number) / 1500) * 5} cy={-104} rx={150} ry={84} fill="#a8c878" /><ellipse cx={-34 + wave(t, 2, -(x as number) / 1500) * 7} cy={-128} rx={90} ry={46} fill="#c4dc94" />{[-90, -40, 14, 66, 110].map((q, k) => <path key={k} d="M0 0C-16 10 -20 30 -16 48H16C20 30 16 10 0 0Z" transform={`translate(${q} ${-74 + (k % 2) * 22}) rotate(${gust(t, (x as number) + q) * 14})`} fill="#fff6dc" />)}</g>)}
        <path d={`M0 890C500 856 1300 880 ${W} 866V${H}H0Z`} fill="#9cc468" /><path d={`M0 960C600 926 1300 960 ${W} 936V${H}H0Z`} fill="#7aa84c" />
        {Array.from({length: 130}, (_, i) => { const x = r() * W, y = 960 + r() * 110, h = 24 + r() * 46, s = (gust(t, x) - 0.3) * 24; return <path key={i} d={`M${x - 3} ${y}Q${x + s * 0.3} ${y - h * 0.5} ${x + s} ${y - h}Q${x + 4 + s * 0.3} ${y - h * 0.5} ${x + 4} ${y}Z`} fill={['#5f8f3a', '#8fbc58', '#4f7d34'][i % 3]} />; })}
        {/* dahan depan */}
        <g transform={`rotate(${wave(t, 2, -0.9) * 0.5} 1960 200)`}>
          {LV.filter((l) => l[4] < 0.45).map((l, i) => <Leaf key={i} x={l[0]} y={l[1]} a={l[2]} s={l[3]} t={t} c="#6f9a44" d="#527c36" />)}
          <Bag x={1010} y={330} s={0.92} t={t} p={0.7} k={0} /><Bag x={1500} y={330} s={0.95} t={t} p={0.4} k={1} />
          <path d="M1980 120C1800 170 1640 190 1480 214C1260 246 1040 230 740 316L734 300C1020 200 1250 206 1470 170C1650 142 1800 110 1960 40Z" fill="url(#br)" /><path d="M1500 200C1560 260 1650 290 1760 300L1764 288C1680 270 1600 240 1550 186ZM1180 222C1150 260 1120 280 1080 296L1086 306C1140 290 1190 262 1220 220Z" fill="#7a5638" /><path d="M1940 90C1760 140 1560 170 1400 196C1220 220 1020 222 800 288" stroke="#ecd0a4" strokeWidth={5} fill="none" opacity={0.7} strokeDasharray="110 24 60 40" />
          <Guava x={1750} y={330} s={0.95} t={t} p={0.2} /><Bag x={1240} y={286} s={1.25} t={t} p={0.1} k={1} /><Bag x={1660} y={256} s={1.18} t={t} p={0.9} k={0} /><Bag x={820} y={326} s={1.02} t={t} p={0.3} k={1} /><Guava x={1096} y={330} s={0.72} t={t} p={0.6} />
          {LV.filter((l) => l[4] >= 0.45).map((l, i) => <Leaf key={i} x={l[0]} y={l[1] - 40} a={l[2]} s={l[3]} t={t} c={i % 3 ? '#8fbc58' : '#a8cc6a'} d={i % 3 ? '#66963e' : '#82ac4a'} />)}
        </g>
        {Array.from({length: 9}, (_, i) => { const k = 1, u = (i / 9 + t * k) % 1, x = -100 + u * 2120, y = 420 + (i * 83) % 420 + Math.sin(u * 14 + i) * 40; return <path key={i} d="M0 0C10 -12 34 -14 46 -2C32 10 10 10 0 0Z" transform={`translate(${x} ${y}) rotate(${u * 900 + i * 40}) scale(${0.8 + (i % 3) * 0.2} ${0.5 + 0.5 * Math.sin(u * 30 + i)})`} fill={i % 2 ? '#a8cc6a' : '#7aa84c'} opacity={Math.min(1, Math.min(u, 1 - u) * 20)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
