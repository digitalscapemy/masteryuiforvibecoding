import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: palang memancar seperti matahari; sapuan radar meruntuhkannya, warna biru bertukar magenta. */
const N = 96, R0 = 210;
const B = (() => { const r = mulberry32(12); return Array.from({length: N}, (_, i) => ({h: 110 + 90 * Math.sin((i / N) * TAU * 3 + 0.6) + 60 * Math.sin((i / N) * TAU * 7) + r() * 90, p: r(), k: 3 + Math.floor(r() * 4)})); })();
export const W472RadialCrash: React.FC = () => {
  const t = useT(), sw = t; // sapuan satu pusingan
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b"><stop offset="0" stopColor="#20124a" /><stop offset="0.55" stopColor="#0c0726" /><stop offset="1" stopColor="#04020f" /></radialGradient><radialGradient id="c"><stop offset="0.55" stopColor="#ff2e9a" stopOpacity="0" /><stop offset="0.8" stopColor="#7a3cff" stopOpacity="0.3" /><stop offset="1" stopColor="#7a3cff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#04020f" /><circle cx={960} cy={540} r={1100} fill="url(#b)" /><circle cx={960} cy={540} r={330} fill="url(#c)" />
      <g transform="translate(960 540)">
        {[300, 400, 500].map((r, i) => <circle key={r} r={r} fill="none" stroke="#6a5cff" strokeWidth={2} strokeDasharray={`${10 + i * 6} ${14 + i * 6}`} strokeDashoffset={(i % 2 ? 1 : -1) * t * (24 + i * 12) * 6} opacity={0.3} />)}
        {B.map((b, i) => { const a = i / N, d = ((sw - a) % 1 + 1) % 1, cr = d < 0.06 ? d / 0.06 : d < 0.3 ? 1 : Math.max(0, 1 - (d - 0.3) / 0.45), e = cr * cr * (3 - 2 * cr), h = Math.max(12, b.h * (1 - 0.86 * e) * (1 + 0.1 * wave(t, b.k, b.p))), col = `rgb(${Math.round(48 + 207 * e)},${Math.round(196 - 150 * e)},${Math.round(255 - 80 * e)})`, y1 = -R0 - h; return <g key={i} transform={`rotate(${a * 360})`} strokeLinecap="round"><path d={`M0 ${-R0}V${y1}`} stroke={col} strokeWidth={19} opacity={0.13} /><path d={`M0 ${-R0}V${y1}`} stroke={col} strokeWidth={8} opacity={0.92} /><path d={`M0 ${-R0 - 2}V${y1}`} stroke="#fff" strokeWidth={2.4} opacity={0.75} />{d < 0.34 && <circle cy={-R0 - b.h - 20 + 330 * (d / 0.34) ** 2 * (b.h / 300)} r={5 * (1 - d / 0.34)} fill="#ff7ac8" />}</g>; })}
        {/* sapuan */}
        <g transform={`rotate(${sw * 360})`}>{Array.from({length: 26}, (_, i) => <path key={i} transform={`rotate(${-i * 1.7})`} d={`M0 -196L-9 -560H9Z`} fill="#ff2e9a" opacity={0.16 * (1 - i / 26)} />)}<path d="M0 -196V-560" stroke="#ff5bb5" strokeWidth={5} strokeLinecap="round" /><path d="M0 -196V-560" stroke="#fff" strokeWidth={2} /></g>
        {[[196, 9, '#ff2e9a'], [178, 4, '#36c8ff']].map(([r, w, c], i) => <g key={i} fill="none"><circle r={r as number} stroke={c as string} strokeWidth={(w as number) * 3.4} opacity={0.15} /><circle r={r as number} stroke={c as string} strokeWidth={w as number} /><circle r={r as number} stroke="#fff" strokeWidth={(w as number) * 0.3} opacity={0.8} /></g>)}<circle r={162 + 3 * wave(t, 4)} fill="#0a0620" />
      </g>
    </svg></AbsoluteFill>
  );
};
