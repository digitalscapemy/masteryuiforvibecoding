import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sungai wadi dari udara, cat air: arus mengalir antara batu, pokok kurma bergoyang. */
const cx = (y: number) => 1230 + 230 * Math.sin(y / 260 + 0.4) + 60 * Math.sin(y / 110);
const wd = (y: number) => 118 + 34 * Math.sin(y / 150 + 1) + 14 * Math.sin(y / 60);
const bank = (g: number, sd: number) => { const r = mulberry32(sd), l: string[] = [], q: string[] = []; for (let y = -40; y <= H + 40; y += 24) { l.push(`${(cx(y) - wd(y) - g + (r() - 0.5) * 16).toFixed(1)} ${y}`); q.unshift(`${(cx(y) + wd(y) + g + (r() - 0.5) * 16).toFixed(1)} ${y}`); } return `M${[...l, ...q].join('L')}Z`; };
const blob = (R: number, sd: number, j = 0.16) => { const r = mulberry32(sd), a = [r() * TAU, r() * TAU, r() * TAU]; return 'M' + Array.from({length: 48}, (_, i) => { const q = (i / 48) * TAU, k = R * (1 + j * (Math.sin(2 * q + a[0]) + 0.6 * Math.sin(3 * q + a[1]) + 0.35 * Math.sin(7 * q + a[2]))); return `${(k * Math.cos(q)).toFixed(1)} ${(k * 0.86 * Math.sin(q)).toFixed(1)}`; }).join('L') + 'Z'; };
/** Basuhan cat air: tepi gelap, pusat pudar. */
const Wash: React.FC<{d: string; c: string; o?: number; tr?: string}> = ({d, c, o = 0.5, tr}) => <g transform={tr}><path d={d} fill={c} opacity={o * 0.6} /><path d={d} fill={c} opacity={o * 0.45} transform="translate(5 -4) scale(0.965)" /><path d={d} fill="none" stroke={c} strokeWidth={5} opacity={o * 0.8} /></g>;
const LANES = Array.from({length: 17}, (_, i) => { const u = (i / 16) * 1.7 - 0.85; let d = ''; for (let y = -60; y <= H + 60; y += 16) d += `${d ? 'L' : 'M'}${(cx(y) + u * wd(y) + 5 * Math.sin(y / 34 + i * 2)).toFixed(1)} ${y}`; return d; });
const Palm: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string}> = ({x, y, s, t, ph, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform="translate(34 44)" opacity={0.22}><circle r={92} fill="#4a3a63" /></g>
    {Array.from({length: 13}, (_, i) => <g key={i} transform={`rotate(${i * 27.7 + wave(t, 2, ph + i * 0.11) * 5})`}><path d="M6 0C40 -26 92 -22 132 8C92 14 44 18 6 4Z" fill={i % 3 ? c : '#2f6b52'} opacity={0.62} /><path d="M6 0C50 -8 92 -6 132 8" stroke="#20503f" strokeWidth={3} fill="none" opacity={0.6} />{[34, 54, 74, 94].map((q) => <path key={q} d={`M${q} -5l12 -16M${q} 0l14 14`} stroke="#20503f" strokeWidth={2.6} opacity={0.4} />)}</g>)}
    <circle r={13} fill="#b8743d" opacity={0.85} />
  </g>
);
export const M315WadiWatercolor: React.FC = () => {
  const t = useT(), r = mulberry32(77);
  const rocks: [number, number, number, number][] = [[1390, 455, 40, 2], [1262, 640, 42, 3], [1130, 742, 26, 4], [1165, 1000, 46, 5], [1420, 170, 30, 6]];
  const palms: [number, number, number, string][] = [[780, 210, 1.05, '#5a9a63'], [930, 420, 0.8, '#7bb069'], [1650, 160, 1.15, '#5a9a63'], [1790, 380, 0.9, '#7bb069'], [1640, 560, 0.76, '#5a9a63'], [1500, 830, 1.05, '#5a9a63'], [1740, 900, 1.2, '#7bb069'], [740, 640, 0.72, '#7bb069'], [830, 940, 1.1, '#5a9a63'], [640, 1010, 0.7, '#5a9a63']];
  return (
    <AbsoluteFill style={{background: '#fbf4e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="8" /><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.22  0 0 0 0 0.12  0.9 0.5 0 0 -0.55" /></filter>
          <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fbf4e4" /><stop offset="0.2" stopColor="#fbf4e4" stopOpacity="0.75" /><stop offset="0.42" stopColor="#fbf4e4" stopOpacity="0" /></linearGradient>
          <clipPath id="rv"><path d={bank(0, 3)} /></clipPath>
        </defs>
        {Array.from({length: 26}, (_, i) => <Wash key={i} d={blob(170 + r() * 190, i + 20)} c={['#eac08a', '#e0a470', '#f0d29c', '#d98f63', '#e8c9a0'][i % 5]} o={0.42} tr={`translate(${360 + r() * 1560} ${r() * H})`} />)}
        {Array.from({length: 12}, (_, i) => { const y = i * 98, s = i % 2 ? 1 : -1; return <Wash key={i} d={blob(105 + r() * 60, i + 60)} c={i % 3 ? '#9fbf73' : '#7fae7a'} o={0.55} tr={`translate(${cx(y) + s * (wd(y) + 95)} ${y})`} />; })}
        <Wash d={bank(26, 9)} c="#e9d29a" o={0.7} />
        <path d={bank(0, 3)} fill="#dff3ee" /><Wash d={bank(0, 3)} c="#2f9fb0" o={0.72} />
        <g clipPath="url(#rv)">
          {Array.from({length: 12}, (_, i) => <path key={i} d={blob(90, i + 90)} transform={`translate(${cx(i * 98) + (i % 2 ? 40 : -50)} ${i * 98})`} fill={i % 2 ? '#1b7a96' : '#7fd3cf'} opacity={0.34} />)}
          {LANES.map((d, i) => { const p = [180, 220, 270][i % 3], l = [70, 46, 104][i % 3]; return <path key={i} d={d} fill="none" stroke={i % 4 === 1 ? '#156c88' : '#fffdf5'} strokeWidth={i % 4 === 1 ? 5 : 3 + (i % 3) * 1.5} strokeLinecap="round" strokeDasharray={`${l} ${p - l}`} strokeDashoffset={-p * (3 + (i % 2)) * t + i * 61} opacity={i % 4 === 1 ? 0.4 : 0.72} />; })}
        </g>
        {rocks.map(([x, y, s, sd]) => <g key={sd}><path d={blob(s * 1.22, sd + 5, 0.1)} transform={`translate(${x} ${y + 3}) scale(${1 + 0.05 * wave(t, 3, sd * 0.2)})`} fill="none" stroke="#fffdf5" strokeWidth={8} opacity={0.85} />
          {[0, 1, 2].map((k) => { const u = (3 * t + k / 3) % 1; return <path key={k} d={`M${x - s * (0.5 + u * 0.4)} ${y + s * (0.6 + u * 1.7)}q${s * (0.5 + u * 0.4)} ${s * 0.4} ${s * (1 + u * 0.8)} 0`} stroke="#fffdf5" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9 * Math.sin(u * Math.PI)} />; })}
          <path d={blob(s, sd)} transform={`translate(${x + 7} ${y + 9})`} fill="#3c3a5c" opacity={0.35} /><path d={blob(s, sd)} transform={`translate(${x} ${y})`} fill="#d9b08c" /><Wash d={blob(s, sd)} c="#8a5a52" o={0.65} tr={`translate(${x} ${y})`} /><path d={blob(s * 0.5, sd + 2)} transform={`translate(${x - s * 0.24} ${y - s * 0.26})`} fill="#fff4e0" opacity={0.55} /></g>)}
        {palms.map(([x, y, s, c], i) => <Palm key={i} x={x} y={y} s={s} c={c} t={t} ph={i * 0.13} />)}
        {Array.from({length: 70}, (_, i) => { const x = 420 + r() * 1480, y = r() * H; return Math.abs(x - cx(y)) < wd(y) + 20 ? null : <circle key={i} cx={x} cy={y} r={2 + r() * 7} fill={['#b8623f', '#4f8a6a', '#8a5a7a'][i % 3]} opacity={0.32} />; })}
        <rect width={W} height={H} fill="url(#fade)" />
        {/* burung melintas */}
        {[0, 1, 2].map((i) => { const u = (t + i * 0.035) % 1, x = -120 + u * 2160, y = 860 - u * 700 + i * 46, f = wave(t, 14, i * 0.2) * 9; return <g key={i} opacity={Math.min(1, Math.sin(u * Math.PI) * 6)}><path d={`M${x + 40} ${y + 60}l-30 ${10 - f}l30 -2l22 22Z`} fill="#3c3a5c" opacity={0.18} /><path d={`M${x} ${y}q-6 -34 ${-34} ${-30 - f}q14 22 18 38q12 12 22 38q6 -20 0 -30q12 -2 28 -20q-22 2 -34 4Z`} fill="#fffdf5" stroke="#7a6a7a" strokeWidth={2.5} /></g>; })}
        <rect width={W} height={H} filter="url(#pp)" opacity={0.26} />
      </svg>
    </AbsoluteFill>
  );
};
