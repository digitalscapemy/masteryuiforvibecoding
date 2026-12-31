import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cakera keluli hitam: dawai emas menyusup masuk ke alur arabesque, cakera berputar 1/8 pusingan setiap loop. */
const CX = 660, CY = 540;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const spiral = (x: number, y: number, r: number, a0: number, dir: number, n = 1.6) => Array.from({length: 34}, (_, i) => { const p = i / 33, a = a0 + dir * p * n * TAU, q = r * (1 - p * 0.86); return `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join('');
const LINES: {d: string; s: number; w: number}[] = [
  {d: 'M0 -92C-34 -140 34 -196 0 -252', s: 0, w: 6}, {d: spiral(-44, -196, 42, 0.2, 1), s: 0.12, w: 5}, {d: spiral(44, -196, 42, Math.PI - 0.2, -1), s: 0.12, w: 5},
  {d: 'M0 -252C-60 -270 -96 -310 -86 -356C-60 -346 -20 -330 0 -286C20 -330 60 -346 86 -356C96 -310 60 -270 0 -252Z', s: 0.26, w: 5}, {d: spiral(-66, -300, 22, 1.2, -1, 1.2), s: 0.36, w: 4}, {d: spiral(66, -300, 22, Math.PI - 1.2, 1, 1.2), s: 0.36, w: 4},
];
const LEAFS = [[-88, -214, -50], [88, -214, 50], [0, -330, 0], [-30, -128, -30], [30, -128, 30]];
const HAIR = (() => { const r = mulberry32(12); return Array.from({length: 90}, () => ({a: r() * 360, r: 40 + r() * 400, l: 10 + r() * 60, o: 0.04 + r() * 0.08})); })();

export const M160GoldDamascene: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.55) % 1;
  const g = (s: number, l = 0.16) => sm((t - 0.04 - s * 0.9) / l) * (1 - sm((t - 0.86) / 0.12));
  const op = 1 - sm((t - 0.86) / 0.12), lg = TAU * t0;
  return (
    <AbsoluteFill style={{background: '#121314'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.3" cy="0.4" r="1"><stop offset="0" stopColor="#3a3431" /><stop offset="0.5" stopColor="#1b1918" /><stop offset="1" stopColor="#090909" /></radialGradient>
          <radialGradient id="st" cx="0.4" cy="0.34" r="0.75"><stop offset="0" stopColor="#4b5157" /><stop offset="0.5" stopColor="#25292d" /><stop offset="1" stopColor="#101214" /></radialGradient>
          <linearGradient id="au" gradientUnits="userSpaceOnUse" x1={Math.cos(lg) * 420} y1={Math.sin(lg) * 420} x2={-Math.cos(lg) * 420} y2={-Math.sin(lg) * 420}><stop offset="0" stopColor="#fff6cf" /><stop offset="0.25" stopColor="#f1c556" /><stop offset="0.6" stopColor="#b57d1c" /><stop offset="0.8" stopColor="#e9b94a" /><stop offset="1" stopColor="#8a5a10" /></linearGradient>
          <radialGradient id="tip"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.3" stopColor="#ffd66b" stopOpacity="0.7" /><stop offset="1" stopColor="#ffb52b" stopOpacity="0" /></radialGradient>
          <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff3cf" stopOpacity="0.16" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="c"><circle r={452} /></clipPath>
          <radialGradient id="dsh"><stop offset="0.8" stopColor="#000" stopOpacity="0.8" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 30}, (_, i) => <path key={i} d={`M-50 ${i * 40}L1980 ${i * 40 - 160}`} stroke="#fff" strokeOpacity={0.018 + (i % 3) * 0.008} strokeWidth={14} />)}
        <circle cx={CX + 26} cy={CY + 34} r={540} fill="url(#dsh)" />
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={470} fill="#0a0b0c" /><circle r={466} fill="url(#st)" stroke="#6c747b" strokeWidth={3} />
          <g transform={`rotate(${t0 * 45})`}>
            {HAIR.map((h, i) => <path key={i} transform={`rotate(${Math.round(i / 90 * 8) * 45 + (h.a % 45)}) translate(0 ${-h.r})`} d={`M${-h.l / 2} 0Q0 -3 ${h.l / 2} 0`} stroke="#cfd6db" strokeOpacity={0} fill="none" />)}
            {/* alur kosong */}
            <g stroke="#050606" fill="none" strokeLinecap="round">{Array.from({length: 8}, (_, k) => <g key={k} transform={`rotate(${k * 45})`}>{LINES.map((l, i) => <path key={i} d={l.d} strokeWidth={l.w + 5} />)}{LINES.map((l, i) => <path key={`h${i}`} d={l.d} stroke="#59616a" strokeWidth={1.5} transform="translate(2 4)" opacity={0.7} />)}</g>)}</g>
            {/* emas */}
            <g stroke="url(#au)" fill="none" strokeLinecap="round" opacity={op}>
              {Array.from({length: 8}, (_, k) => <g key={k} transform={`rotate(${k * 45})`} >{LINES.map((l, i) => { const q = g(l.s, 0.22); return q > 0.002 ? <path key={i} d={l.d} strokeWidth={l.w} pathLength={1} strokeDasharray={`${q} 2`} /> : null; })}</g>)}
            </g>
            {Array.from({length: 8}, (_, k) => <g key={k} transform={`rotate(${k * 45})`}>{LEAFS.map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${g(0.3 + i * 0.05, 0.12)})`} d="M0 16C-16 4 -14 -16 0 -32C14 -16 16 4 0 16Z" fill="#e8b645" stroke="#fff0b8" strokeWidth={1.5} />)}</g>)}
            {[96, 84].map((r) => <circle key={r} r={r} fill="none" stroke="#d9a63a" strokeWidth={r === 96 ? 5 : 2} />)}
            {Array.from({length: 8}, (_, k) => <path key={k} transform={`rotate(${k * 45})`} d="M0 -14C-18 -36 -16 -58 0 -76C16 -58 18 -36 0 -14Z" fill="none" stroke="#e8b645" strokeWidth={4} />)}<circle r={13} fill="#e8b645" />
            {[384, 392, 440].map((r, i) => <circle key={r} r={r} fill="none" stroke="#d9a63a" strokeWidth={i === 1 ? 2 : 5} />)}
            {Array.from({length: 48}, (_, k) => <g key={k} transform={`rotate(${k * 7.5}) translate(0 -416)`}><path d="M-20 12C-14 -14 14 -14 20 12" fill="none" stroke="#e8b645" strokeWidth={3.5} /><circle cy={3} r={4.5} fill="#ffe08a" /></g>)}
          </g>
          <g clipPath="url(#c)"><g transform={`rotate(-28) translate(${-900 + ((t0 * 2) % 1) * 1800} 0)`}><rect x={-150} y={-700} width={300} height={1400} fill="url(#sw)" /></g></g>
          <circle r={461} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="500 2400" transform={`rotate(${-160 + wave(t0, 1) * 20})`} />
        </g>
        {/* gelendong dawai emas */}
        <g transform="translate(1530 890)"><ellipse cx={14} cy={66} rx={190} ry={34} fill="#000" opacity={0.6} /><ellipse cy={56} rx={150} ry={34} fill="#57301a" /><rect x={-96} y={-40} width={192} height={96} fill="#b57d1c" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M-96 ${-34 + i * 7}A96 20 0 0 0 96 ${-34 + i * 7}`} stroke={i % 2 ? '#ffe08a' : '#d09a30'} strokeWidth={5} fill="none" />)}<ellipse cy={-48} rx={150} ry={34} fill="#7d4a28" /><ellipse cy={-54} rx={150} ry={34} fill="#a3673a" /><ellipse cy={-54} rx={30} ry={8} fill="#2b150a" /><path d={`M-90 20C-220 60 -260 ${10 + wave(t0, 1) * 16} -330 60S-420 110 -470 78`} stroke="#f1c556" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
