import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hutan papercut berlapis yang makin gelap; berpasang-pasang mata kuning berkelip di antara pokok, jalan kecil menuju cahaya di tengah. */
const r = mulberry32(368), LC = ['#9fb8c9', '#6c8ba6', '#466585', '#2a4565', '#172c47', '#0a1628'];
const tree = (x: number, w: number, sd: number) => { const q = mulberry32(sd), k = (a: number) => (q() - 0.5) * a, tl = k(60); let d = `M${x - w} 1090C${x - w * 0.6} 960 ${x - w * 0.55} 700 ${x - w * 0.42 + tl * 0.4} -20H${x + w * 0.42 + tl * 0.4}C${x + w * 0.5} 700 ${x + w * 0.65} 960 ${x + w} 1090Z`; for (let i = 0; i < 4; i++) { const y = 120 + i * 130 + k(70), s = i % 2 ? 1 : -1, L = w * (2 + q() * 2.4), th = w * 0.18; d += `M${x + s * w * 0.3} ${y + th}C${x + s * L * 0.4} ${y - 20} ${x + s * L * 0.7} ${y - 40} ${x + s * L} ${y - 90 - q() * 50}C${x + s * L * 0.72} ${y - 62} ${x + s * L * 0.42} ${y - 54} ${x + s * w * 0.3} ${y - th}ZM${x + s * L * 0.55} ${y - 34}C${x + s * L * 0.7} ${y - 10} ${x + s * L * 0.84} ${y} ${x + s * L * 0.98} ${y + 14}C${x + s * L * 0.8} ${y - 12} ${x + s * L * 0.7} ${y - 26} ${x + s * L * 0.62} ${y - 46}Z`; } return d; };
const LAY = LC.map((_, i) => { const n = 9 - i, side = i > 1; return Array.from({length: n}, (_, k) => { let x = ((k + 0.5) / n) * W + (r() - 0.5) * 90; const gap = 150 + i * 88; if (side && Math.abs(x - 960) < gap) x = 960 + Math.sign(x - 960 || 1) * (gap + r() * 120); return tree(x, 17 + i * 13 + r() * 14, i * 50 + k); }).join(''); });
const EYES = [[290, 640, 1.3, 3], [520, 520, 0.9, 2], [660, 700, 0.7, 1], [1320, 560, 0.95, 2], [1560, 690, 1.35, 3], [1730, 470, 1, 2], [1180, 720, 0.65, 1], [120, 420, 1, 3], [430, 850, 1.1, 4], [1450, 860, 1.15, 4], [1840, 780, 0.9, 3]].map(([x, y, s, l], i) => ({x, y, s, l, p: (i * 0.618) % 1, k: i % 3}));
const Fog: React.FC<{y: number; t: number; p: number; o: number; k: number}> = ({y, t, p, o, k}) => { const x = -(((t * k + p) % 1) * W); return <g transform={`translate(${x} 0)`} opacity={o}>{[0, 1].map((j) => [[260, 540], [960, 640], [1600, 560]].map(([cx, rx], i) => <ellipse key={`${j}${i}`} cx={cx + j * W} cy={y + (i % 2) * 26} rx={rx} ry={70} fill="url(#f368)" />))}</g>; };
export const W368DarkForestEyes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#d5e2e8'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b368" cx=".5" cy=".52" r=".62"><stop offset="0" stopColor="#fdfbe6" /><stop offset=".35" stopColor="#d3e2e4" /><stop offset="1" stopColor="#8aa5b8" /></radialGradient><radialGradient id="f368"><stop offset="0" stopColor="#e4eef2" stopOpacity=".55" /><stop offset="1" stopColor="#e4eef2" stopOpacity="0" /></radialGradient><radialGradient id="y368"><stop offset="0" stopColor="#ffd23a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd23a" stopOpacity="0" /></radialGradient><linearGradient id="r368" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf6cf" /><stop offset="1" stopColor="#6f8296" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b368)" /><circle cx={960} cy={540} r={190 + 8 * wave(t, 1)} fill="#fffdf0" opacity={0.75} />
      {LAY.map((d, i) => { const g = 800 + i * 44, sx = 5 * (i + 1) * wave(t, 1, i * 0.05); return <g key={i}>
        <g transform={`translate(${sx} 0)`}><path d={d} fill="#04101f" opacity={0.26} transform="translate(9 9)" /><path d={d} fill={LC[i]} /></g>
        <path d={`M-20 ${g + 26}C400 ${g - 14} 760 ${g + 14} ${960 - 40 - i * 34} ${g + 6}L${960 + 40 + i * 34} ${g + 6}C1200 ${g + 18} 1500 ${g - 16} 1940 ${g + 22}V1100H-20Z`} fill={LC[i]} />
        <Fog y={g - 10} t={t} p={i * 0.27} o={0.85 - i * 0.11} k={i % 2 ? 1 : 1} />
        {EYES.filter((e) => e.l === i).map((e, n) => { const bl = [0.2, 0.53, 0.86].reduce((a, c) => a * (1 - Math.exp(-((((t - c - e.p + 2) % 1 > 0.5 ? ((t - c - e.p + 2) % 1) - 1 : (t - c - e.p + 2) % 1) / 0.012) ** 2))), 1), lk = 7 * Math.sin(TAU * (t + e.p)); return <g key={n} transform={`translate(${e.x} ${e.y}) scale(${e.s})`}><ellipse rx={130} ry={80} fill="url(#y368)" opacity={0.5 + 0.35 * bl} />{[-34, 34].map((x) => <g key={x} transform={`translate(${x} 0) scale(1 ${Math.max(0.05, bl)})`}><path d={e.k === 0 ? 'M-24 0C-12 -22 12 -22 24 0C12 22 -12 22 -24 0Z' : e.k === 1 ? `M-22 ${x < 0 ? -14 : 4}L22 ${x < 0 ? 4 : -14}C20 20 -20 20 -22 ${x < 0 ? -14 : 4}Z` : 'M-20 0A20 20 0 1 1 20 0A20 20 0 1 1 -20 0Z'} fill="#ffd23a" /><ellipse cx={lk} rx={5} ry={13} fill="#0a1628" /></g>)}</g>; })}</g>; })}
      {/* rumput dan cendawan depan */}
      {Array.from({length: 54}, (_, i) => { const x = i * 36 + ((i * 17) % 20), h = 40 + ((i * 53) % 74), b = 9 * wave(t, 2, i * 0.07); return <path key={i} d={`M${x - 11} 1090Q${x + b * 0.3} ${1070 - h * 0.5} ${x + b} ${1066 - h}Q${x + b * 0.5 + 8} ${1070 - h * 0.4} ${x + 11} 1090Z`} fill="#050c18" />; })}
      {Array.from({length: 24}, (_, i) => { const q = (t + i * 0.381) % 1; return <circle key={i} cx={(i * 283) % W + 30 * Math.sin(TAU * q + i)} cy={900 - q * 620} r={2 + (i % 3)} fill="#ffe78a" opacity={Math.sin(q * Math.PI) * 0.75} />; })}
    </svg></AbsoluteFill>
  );
};
