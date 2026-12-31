import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sulaman benang: ikan berenang antara batang padi di bawah permukaan sawah, jahitan satin mengikut bentuk. */
const r = mulberry32(51);
const WL = 330;
type St = {x: number; b: number; lean: number; ph: number};
const HILL: St[] = Array.from({length: 11}, (_, i) => ({x: 60 + i * 182 + (r() - 0.5) * 40, b: 940 + (r() - 0.5) * 40, lean: (r() - 0.5) * 60, ph: r()}));
const WS = Array.from({length: 150}, () => ({x: r() * 2000 - 40, y: WL + 40 + r() * 560, l: 40 + r() * 90, c: Math.floor(r() * 4)}));
/** Ikan berjahit satin: jaluran benang tegak merentas badan. */
const Fish: React.FC<{x: number; y: number; s: number; dir: number; t: number; ph: number; c: string[]}> = ({x, y, s, dir, t, ph, c}) => {
  const n = 46, half = (u: number) => 74 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + u * 0.9)), 0.8) * (u > 0.72 ? 1 - (u - 0.72) * 1.4 : 1);
  const bend = (u: number) => Math.sin(TAU * (6 * t - u * 0.9 + ph)) * 26 * u * u;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      {Array.from({length: n}, (_, i) => { const u = i / (n - 1), X = 170 - u * 330, h = half(u), b = bend(u), j = (i % 3) * 3; return <g key={i} strokeLinecap="round"><path d={`M${X} ${b - h - j * 0.6}L${X - 6} ${b + 2}`} stroke={i < 9 ? c[2] : i % 2 ? c[0] : c[1]} strokeWidth={8.6} /><path d={`M${X - 6} ${b + 2}L${X} ${b + h + j * 0.6}`} stroke={i < 9 ? c[1] : i % 2 ? c[3] : '#fff3d6'} strokeWidth={8.6} /></g>; })}
      {Array.from({length: 9}, (_, i) => { const v = i / 8 - 0.5, b = bend(1.02), b2 = bend(1.3); return <path key={i} d={`M-158 ${b + v * 26}L${-256 + Math.abs(v) * -30} ${b2 + v * 190}`} stroke={i % 2 ? c[2] : c[0]} strokeWidth={9} strokeLinecap="round" />; })}
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M${60 - i * 15} ${bend(0.4) - 66}L${20 - i * 17} ${bend(0.5) - 116 + i * 5 + wave(t, 6, ph) * 6}`} stroke={i % 2 ? c[2] : c[1]} strokeWidth={8} strokeLinecap="round" />)}
      {Array.from({length: 5}, (_, i) => <path key={i} d={`M${70 - i * 6} ${18 + i * 5}L${10 - i * 6} ${54 + i * 8 + wave(t, 6, ph + 0.2) * 14}`} stroke={c[2]} strokeWidth={8} strokeLinecap="round" />)}
      <circle cx={126} cy={-16} r={16} fill="#fff8e6" stroke="#1d2a4a" strokeWidth={5} /><circle cx={129} cy={-16} r={7} fill="#1d2a4a" /><path d="M94 -46C84 -14 86 20 98 46" stroke="#1d2a4a" strokeWidth={4} fill="none" strokeDasharray="10 7" strokeLinecap="round" />
    </g>
  );
};
export const F329RiceFish: React.FC = () => {
  const t = useT();
  const swim = (ph: number, dir: number, k = 1) => { const u = (t * k + ph) % 1; return dir > 0 ? -380 + u * 2680 : 2300 - u * 2680; };
  const stem = (h: St, i: number) => (
    <g key={i} strokeLinecap="round" fill="none">
      {[-34, -16, 2, 20, 38].map((d, k) => { const sw = wave(t, 1, h.ph + k * 0.05) * 16 + h.lean, top = 40 + ((k * 61 + i * 37) % 90), x0 = h.x + d * 0.6, x1 = h.x + d * 1.6 + sw; const p = `M${x0} ${h.b}C${x0 + d * 0.3} ${h.b - 260} ${x1 - sw * 0.5} ${WL + 60} ${x1} ${top + 90}`; return <g key={k}><path d={p} stroke={['#3f7d3c', '#6aa84a', '#8cc25a', '#4f9144', '#a9d06a'][k]} strokeWidth={13} /><path d={p} stroke="#e6f3b0" strokeWidth={3} strokeDasharray="16 12" opacity={0.75} />
        <path d={`M${x1} ${top + 90}Q${x1 + (d < 0 ? -30 : 30)} ${top - 10} ${x1 + (d < 0 ? -110 : 110) + sw} ${top + 60}`} stroke={k % 2 ? '#8cc25a' : '#4f9144'} strokeWidth={11} />
        {k % 2 === 0 && Array.from({length: 8}, (_, g) => { const v = g / 7, X = x1 + (d < 0 ? -1 : 1) * v * 66, Y = top + 80 - Math.sin(v * 2.6) * 60 + v * 30; return <path key={g} d={`M${X} ${Y}l${(d < 0 ? -1 : 1) * 5} 13`} stroke={g % 2 ? '#f2c14e' : '#dd9a2c'} strokeWidth={11} />; })}</g>; })}
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1f3f6b'}}>
      <defs>
        <pattern id="ln" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 2.5h5M5 7.5h5" stroke="#fff" strokeWidth="1.8" opacity="0.14" /><path d="M2.5 5v5M7.5 0v5" stroke="#0a1530" strokeWidth="1.8" opacity="0.2" /></pattern>
        <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f7fa0" /><stop offset="1" stopColor="#16325c" /></linearGradient>
      </defs>
      <rect width={W} height={WL + 30} fill="#f3e4c2" /><rect y={WL} width={W} height={H} fill="url(#wt)" />
      {/* jahitan air mendatar */}
      {WS.map((s, i) => <path key={i} d={`M${s.x + wave(t, 1, s.y / 500) * 22} ${s.y}h${s.l}`} stroke={['#4fa3bd', '#2a6690', '#7cc6cf', '#23527f'][s.c]} strokeWidth={4.5} strokeLinecap="round" opacity={0.6} />)}
      {HILL.filter((_, i) => i % 2 === 0).map(stem)}
      <Fish x={swim(0.62, -1)} y={600 + wave(t, 2, 0.2) * 22} s={0.72} dir={-1} t={t} ph={0.3} c={['#6f8fb0', '#a9c2d6', '#3f5f88', '#dfe9ee']} />
      <Fish x={swim(0.9, -1)} y={760 + wave(t, 2, 0.6) * 18} s={0.6} dir={-1} t={t} ph={0.8} c={['#6f8fb0', '#a9c2d6', '#3f5f88', '#dfe9ee']} />
      <Fish x={swim(0.42, 1)} y={690 + wave(t, 2) * 26} s={1.35} dir={1} t={t} ph={0} c={['#e8622c', '#f7913d', '#b83c22', '#ffc27a']} />
      {HILL.filter((_, i) => i % 2 === 1).map(stem)}
      <Fish x={swim(0.05, 1)} y={840 + wave(t, 2, 0.4) * 16} s={0.85} dir={1} t={t} ph={0.5} c={['#e9b23c', '#ffd566', '#c27f1f', '#fff0b8']} />
      {/* permukaan air: tali kordel beralun */}
      {[0, 1, 2].map((j) => <path key={j} d={`M-20 ${WL + j * 15}` + Array.from({length: 49}, (_, i) => `L${-20 + i * 41} ${(WL + j * 15 + 7 * Math.sin(TAU * (i / 12 - 2 * t + j * 0.18))).toFixed(1)}`).join('')} stroke={['#fff8e6', '#7cc6cf', '#4fa3bd'][j]} strokeWidth={9 - j} strokeDasharray={j ? '26 9' : '14 6'} strokeLinecap="round" fill="none" />)}
      {/* lumpur berjahit rantai */}
      <path d="M-20 940C300 900 620 960 960 930C1300 900 1640 960 1940 920V1100H-20Z" fill="#5d3d2c" />{[0, 1, 2, 3].map((j) => <path key={j} d={`M-20 ${962 + j * 34}C300 ${922 + j * 34} 620 ${982 + j * 34} 960 ${952 + j * 34}C1300 ${922 + j * 34} 1640 ${982 + j * 34} 1940 ${942 + j * 34}`} stroke={j % 2 ? '#a9744e' : '#8a5a3c'} strokeWidth={9} strokeDasharray="22 10" strokeLinecap="round" fill="none" />)}
      {Array.from({length: 16}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={120 + (i * 137) % 1700 + wave(t, 2, i * 0.2) * 8} cy={930 - u * 590} r={(6 + (i % 4) * 4) * Math.min(1, u * 7, (1 - u) * 9)} fill="none" stroke="#e8fbf5" strokeWidth={4} strokeDasharray="8 5" />; })}
      <rect width={W} height={H} fill="url(#ln)" />
    </svg>
  );
};
