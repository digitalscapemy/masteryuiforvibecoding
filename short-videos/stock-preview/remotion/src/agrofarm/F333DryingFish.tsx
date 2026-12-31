import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Flat pertengahan abad: ikan masin tergantung pada ampaian buluh, berayun mengikut angin pantai. */
const PAL = [['#e0653a', '#f4a259', '#8f3a24'], ['#2f7f86', '#8cc7b5', '#1c4d57'], ['#f0b23f', '#ffe2a0', '#a86b1c'], ['#e9dcc0', '#fffaf0', '#a8936a']];
const r = mulberry32(17);
type D = {x: number; row: number; c: number; s: number; k: number};
const FISH: D[] = [0, 1].flatMap((row) => Array.from({length: row ? 11 : 12}, (_, i) => ({x: 110 + i * 158 + row * 70, row, c: (i * 2 + row + Math.floor(i / 3)) % 4, s: (row ? 1.06 : 0.86) * (0.94 + r() * 0.14), k: (i + row) % 3})));
const gust = (t: number, x: number) => 0.62 * Math.sin(TAU * (2 * t - x / 1700)) + 0.38 * Math.sin(TAU * (3 * t - x / 900 + 0.2));
const Hang: React.FC<{d: D; t: number; y: number}> = ({d, t, y}) => {
  const c = PAL[d.c], g = gust(t, d.x), a = 5 + g * 15, a2 = a * 0.6 + gust(t - 0.03, d.x) * 9, l = d.k === 0 ? 250 : d.k === 1 ? 210 : 230, w = d.k === 0 ? 44 : d.k === 1 ? 62 : 52;
  return (
    <g transform={`translate(${d.x} ${y}) rotate(${-a}) scale(${d.s})`}>
      <path d="M-10 -8C-14 20 14 20 10 -8" stroke="#5a3a26" strokeWidth={6} fill="none" /><path d="M0 12V34" stroke="#5a3a26" strokeWidth={6} />
      {/* ekor di atas, kepala di bawah */}
      <path d="M-34 26C-20 40 -10 54 -9 74H9C10 54 20 40 34 26C16 34 -16 34 -34 26Z" fill={c[2]} />
      <g transform={`rotate(${-(a2 - a) * 0.5} 0 70)`}>
        <path d={`M-9 70C${-w} ${70 + l * 0.32} ${-w * 1.05} ${70 + l * 0.66} -14 ${70 + l}Q0 ${84 + l} 14 ${70 + l}C${w * 1.05} ${70 + l * 0.66} ${w} ${70 + l * 0.32} 9 70Z`} fill={c[0]} />
        <path d={`M0 70C${w} ${70 + l * 0.32} ${w * 1.05} ${70 + l * 0.66} 14 ${70 + l}Q6 ${79 + l} 0 ${79 + l}Z`} fill={c[2]} opacity={0.4} />
        {d.k === 0 && [0.2, 0.32, 0.44, 0.56, 0.68].map((v) => <path key={v} d={`M${-w * 0.62} ${70 + l * v}Q0 ${84 + l * v} ${w * 0.62} ${70 + l * v}`} stroke={c[1]} strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {d.k === 1 && <><path d={`M0 96V${50 + l * 0.8}`} stroke={c[1]} strokeWidth={8} strokeLinecap="round" />{[0.2, 0.32, 0.44, 0.56].map((v) => <path key={v} d={`M${-w * 0.5} ${58 + l * v}L0 ${84 + l * v}L${w * 0.5} ${58 + l * v}`} stroke={c[1]} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</>}
        {d.k === 2 && [0.22, 0.36, 0.5, 0.64].flatMap((v, i) => (i % 2 ? [-14, 14] : [-22, 0, 22]).map((x) => <circle key={`${v}${x}`} cx={x} cy={74 + l * v} r={7} fill={c[1]} />))}
        <path d={`M${-w * 0.66} ${70 + l * 0.76}Q0 ${50 + l * 0.76} ${w * 0.66} ${70 + l * 0.76}`} stroke={c[2]} strokeWidth={6} fill="none" /><circle cx={-13} cy={70 + l * 0.86} r={9} fill="#fffaf0" /><circle cx={-13} cy={70 + l * 0.86} r={4.5} fill="#2a1c14" />
        <path d={`M${-w * 0.9} ${70 + l * 0.42}l-24 26l28 12ZM${w * 0.9} ${70 + l * 0.42}l24 26l-28 12Z`} fill={c[2]} />
      </g>
    </g>
  );
};
export const F333DryingFish: React.FC = () => {
  const t = useT();
  const pole = (y: number, h: number) => <g><path d={`M-20 ${y}H1940`} stroke="#8a5a34" strokeWidth={h} /><path d={`M-20 ${y - h * 0.24}H1940`} stroke="#d29a5c" strokeWidth={h * 0.32} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${100 + i * 220} ${y - h / 2}V${y + h / 2}`} stroke="#5a3a26" strokeWidth={6} />)}</g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f7e3bd'}}>
      <rect width={W} height={H} fill="#f7e3bd" />
      {/* langit bentuk boomerang */}
      <circle cx={1530} cy={330} r={150} fill="#f0b23f" /><circle cx={1530} cy={330} r={112} fill="#f7c765" />
      {[[300, 260, 1.2], [860, 400, 0.8], [1240, 170, 0.9]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 44} ${y}) scale(${s})`} d="M-170 20C-120 -30 -50 -40 0 -16C50 -50 130 -36 180 20C120 6 70 8 20 26C-40 6 -110 4 -170 20Z" fill="#fffaf0" />)}
      {/* laut + pasir */}
      <path d="M0 690H1920V900H0Z" fill="#5aa9a4" />{[0, 1, 2].map((j) => <path key={j} d={`M-20 ${716 + j * 40}` + Array.from({length: 49}, (_, i) => `L${-20 + i * 41} ${(716 + j * 40 + 8 * Math.sin(TAU * (i / 8 - (2 + j) * t + j * 0.3))).toFixed(1)}`).join('') + 'V900H-20Z'} fill={['#469a99', '#2f7f86', '#20646d'][j]} />)}
      <path d={`M-20 ${842 + wave(t, 2) * 8}C300 ${810 + wave(t, 2, 0.1) * 10} 640 ${870 + wave(t, 2, 0.2) * 10} 1000 ${840 + wave(t, 2, 0.3) * 10}C1400 ${806 + wave(t, 2, 0.4) * 10} 1640 ${860 + wave(t, 2, 0.5) * 10} 1940 ${832 + wave(t, 2, 0.6) * 8}V1100H-20Z`} fill="#fffaf0" /><path d="M-20 866C300 836 640 894 1000 864C1400 832 1640 886 1940 858V1100H-20Z" fill="#e6c48c" /><path d="M-20 980C400 940 800 1010 1200 976C1500 952 1720 990 1940 966V1100H-20Z" fill="#d6ab6c" />
      {/* perahu */}
      <g transform={`translate(480 ${724 + wave(t, 2) * 6}) rotate(${wave(t, 2, 0.2) * 2.4})`}><path d="M-120 -10C-60 14 70 14 140 -24C120 30 60 44 -20 44C-80 44 -110 24 -120 -10Z" fill="#8f3a24" /><path d="M-104 6C-40 24 70 20 126 -4" stroke="#f4a259" strokeWidth={8} fill="none" /><path d="M-6 6V-150" stroke="#5a3a26" strokeWidth={8} /><path d={`M4 -146C${70 + gust(t, 480) * 14} -110 ${84 + gust(t, 480) * 16} -60 90 -24H4Z`} fill="#fffaf0" /><path d="M-14 -130C-50 -90 -60 -50 -66 -20H-14Z" fill="#e0653a" /></g>
      {/* pokok kelapa kanan */}
      <g transform="translate(1810 900)"><path d="M-22 40C-10 -120 -30 -260 -80 -380L-54 -390C0 -270 20 -120 22 40Z" fill="#8a5a34" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${-20 - i * 6} ${-30 - i * 42}l34 -8`} stroke="#5a3a26" strokeWidth={6} />)}{[-170, -205, -140, -110, -60, -20, 14].map((a, i) => <g key={i} transform={`translate(-66 -388) rotate(${a + gust(t - i * 0.02, 1800) * 7})`}><path d="M0 0C60 -46 160 -50 230 20C150 -6 70 4 0 16Z" fill={i % 2 ? '#2f7f86' : '#1c4d57'} /></g>)}</g>
      {/* rangka ampaian */}
      {[60, 980, 1880].map((x) => <g key={x}><path d={`M${x - 90} 1050L${x} 390L${x + 90} 1050`} stroke="#5a3a26" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d={`M${x - 94} 1050L${x - 4} 390`} stroke="#b07a46" strokeWidth={8} /></g>)}
      {pole(480, 28)}{FISH.filter((d) => d.row).map((d, i) => <Hang key={i} d={d} t={t} y={486} />)}
      {/* bayang di pasir */}
      {FISH.filter((d) => d.row).map((d, i) => <ellipse key={i} cx={d.x + 40 - gust(t, d.x) * 34} cy={1016} rx={54} ry={11} fill="#8a5a34" opacity={0.35} />)}
      {[[250, 1000], [700, 1030], [1350, 1020], [1650, 1046]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[-50, -25, 0, 25, 50].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0V-26" stroke="#fffaf0" strokeWidth={9} strokeLinecap="round" />)}</g>)}
    </svg>
  );
};
void H;
