import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaleidoskop hirisan lada benggala: satu baji dicermin 12 kali. */
const M = 12, A = 360 / M, RR = 1120;
const shape = (R: number, n: number, dent: number, ph: number, wob = 0.03) => 'M' + Array.from({length: 60}, (_, i) => { const a = (i / 60) * TAU, r = R * (1 - dent * Math.pow(Math.abs(Math.sin((n * a) / 2 + ph)), 6) + wob * Math.sin(2 * a + ph)); return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z';
const PAL = [{s: '#b80f1c', f: '#f0402f', l: '#ff8f6b', i: '#e2313a'}, {s: '#d98a00', f: '#ffc423', l: '#ffe27a', i: '#ffb21a'}, {s: '#1f7a2e', f: '#58b53c', l: '#a5dc72', i: '#3f9a3a'}, {s: '#cf4a08', f: '#fb7c1c', l: '#ffb36a', i: '#f2620f'}];
const seeds = (() => { const r = mulberry32(5); return Array.from({length: 34}, () => { const a = r() * TAU, d = 14 + r() * 44; return [Math.cos(a) * d, Math.sin(a) * d, r() * 180]; }); })();
const Slice: React.FC<{n: number; c: number}> = ({n, c}) => { const p = PAL[c]; return (
  <g>
    <path d={shape(200, n, 0.2, 0.3)} fill="#1a0508" opacity={0.35} transform="translate(8 12)" />
    <path d={shape(200, n, 0.2, 0.3)} fill={p.s} /><path d={shape(190, n, 0.2, 0.3)} fill={p.f} /><path d={shape(166, n, 0.22, 0.3)} fill={p.l} /><path d={shape(154, n, 0.24, 0.3)} fill={p.i} />
    {Array.from({length: n}, (_, i) => { const a = ((i + 0.5 - 0.3 / Math.PI) / n) * 360 + 180 / n * 0; return <g key={i} transform={`rotate(${a})`}><path d="M30 -9C80 -12 110 -22 158 -30V30C110 22 80 12 30 9Z" fill={p.l} /><path d="M20 -5C80 -7 120 -9 156 -12V12C120 9 80 7 20 5Z" fill={p.i} /></g>; })}
    <circle r={66} fill={p.l} /><circle r={54} fill="#fff3d2" />
    {seeds.map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y} rx={8} ry={5.4} transform={`rotate(${a} ${x} ${y})`} fill={i % 3 ? '#f7dc9a' : '#e9bf6b'} stroke="#c08e3a" strokeWidth={1} />)}
    <path d={shape(182, n, 0.2, 0.3)} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} strokeDasharray="150 1200" strokeLinecap="round" />
  </g>
); };

export const F168PepperKaleido: React.FC = () => {
  const t = useT();
  const items = [[930, 0.22, 1.2, 4, 0, 1], [1070, 0.04, 0.8, 3, 1, -1], [330, 0.1, 0.72, 3, 0, 1], [500, 0.36, 0.86, 4, 1, -1], [660, 0.04, 0.8, 3, 2, 1], [760, 0.42, 0.62, 4, 3, -1], [470, 0.05, 0.4, 3, 3, 1], [860, 0.02, 0.44, 4, 1, -1]];
  return (
    <AbsoluteFill style={{background: '#7d0f1d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="wd"><path d={`M0 0L${RR} 0L${RR * Math.cos((A * Math.PI) / 180)} ${RR * Math.sin((A * Math.PI) / 180) + 1}Z`} /></clipPath>
          <radialGradient id="wb" gradientUnits="userSpaceOnUse" cx="0" cy="0" r={RR}><stop offset="0.15" stopColor="#ffdf8a" /><stop offset="0.4" stopColor="#f2542f" /><stop offset="0.7" stopColor="#a5122a" /><stop offset="1" stopColor="#4a0719" /></radialGradient>
          <g id="wedge"><g clipPath="url(#wd)">
            <rect width={RR} height={RR} fill="url(#wb)" />
            {[0, 1, 2, 3, 4, 5].map((i) => { const q = (i + t * 2) % 6; return <path key={i} d={shape(170 + q * 170, 12, 0.12, 0, 0)} fill="none" stroke={i % 2 ? '#ffd34d' : '#3fa044'} strokeWidth={16} opacity={Math.min(1, q, 6 - q) * 0.8} />; })}
            {items.map(([r, a, s, n, c, d], i) => { const R = r + wave(t, 1, i * 0.23) * 90, th = a + wave(t, 1, i * 0.31 + 0.1) * 0.26; return <g key={i} transform={`translate(${R * Math.cos(th)} ${R * Math.sin(th)}) rotate(${d * t * 360 + i * 40}) scale(${s})`}><Slice n={n} c={c} /></g>; })}
          </g></g>
          <radialGradient id="ce"><stop offset="0" stopColor="#fffdf2" /><stop offset="0.8" stopColor="#fff2cf" /><stop offset="1" stopColor="#ffe0a0" /></radialGradient>
          <radialGradient id="vg" cx="0.5" cy="0.5" r="0.62"><stop offset="0.55" stopColor="#23020a" stopOpacity="0" /><stop offset="1" stopColor="#23020a" stopOpacity="0.45" /></radialGradient>
        </defs>
        <g transform={`translate(${W / 2} ${H / 2}) rotate(${t * 60})`}>{Array.from({length: M}, (_, i) => <use key={i} href="#wedge" transform={i % 2 ? `rotate(${(i + 1) * A}) scale(1 -1)` : `rotate(${i * A})`} />)}</g>
        <g transform={`translate(${W / 2} ${H / 2}) rotate(${-t * 60})`}><path d={shape(202 + wave(t, 2) * 8, 12, 0.1, 0, 0)} fill="#2a040c" opacity={0.45} transform="translate(4 8)" /><path d={shape(198 + wave(t, 2) * 8, 12, 0.1, 0, 0)} fill="#2f8a38" /><path d={shape(184 + wave(t, 2) * 8, 12, 0.1, 0, 0)} fill="url(#ce)" /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
