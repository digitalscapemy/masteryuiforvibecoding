import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bauhaus: tiga enzim bulat menggigit rantai manik karbohidrat yang bergerak; potongan jatuh ke bawah. */
const RED = '#e2402f', BLU = '#1f4e9e', YEL = '#f6b91a', INK = '#1b1b1f', PAP = '#f3ead7';
const GAP = 120;
const EN = [{x: 560, c: RED}, {x: 1040, c: BLU}, {x: 1520, c: '#2c8c6a'}];
const bead = (k: number, s: number) => (((k % 3) + 3) % 3 === 0 ? <circle r={38 * s} fill={YEL} /> : ((k % 3) + 3) % 3 === 1 ? <rect x={-34 * s} y={-34 * s} width={68 * s} height={68 * s} fill={BLU} /> : <polygon points={Array.from({length: 6}, (_, i) => `${Math.cos((i / 6) * TAU) * 41 * s},${Math.sin((i / 6) * TAU) * 41 * s}`).join(' ')} fill={RED} />);

export const D221EnzymeSnip: React.FC = () => {
  const t = useT(), sh = t * 6; // enam manik setiap loop (kelipatan 3)
  const y0 = 560, f = sh % 1, bite = Math.max(0, Math.cos(TAU * (f - 0.25))) ** 2; // menggigit setiap manik lalu
  const base = Math.floor(sh + 1e-9);
  return (
    <AbsoluteFill style={{background: PAP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r="0.9" fill={INK} opacity="0.16" /><circle cx="5" cy="6" r="0.7" fill="#fff" opacity="0.5" /></pattern></defs>
        <rect width={W} height={H} fill={PAP} />
        {/* bentuk latar */}
        <rect x={0} y={y0 - 14} width={W} height={H} fill="#e6d8ba" /><path d="M0 1080V850A230 230 0 0 1 230 1080Z" fill={INK} /><path d="M1920 1080H1560A360 360 0 0 1 1920 720Z" fill="#cdbd98" />
        <g transform={`translate(230 210) rotate(${t * 360})`}><circle r={124} fill="none" stroke={INK} strokeWidth={9} /><path d="M0 -124A124 124 0 0 1 0 124Z" fill={RED} /></g>
        <g transform={`translate(1720 190) rotate(${-t * 90})`}>{[0, 1, 2, 3].map((k) => <path key={k} transform={`rotate(${k * 90})`} d="M8 8H100A92 92 0 0 1 8 100Z" fill={[BLU, YEL, RED, INK][0]} />)}</g>
        {Array.from({length: 7}, (_, i) => <rect key={i} x={430} y={90 + i * 26} width={260 * (0.55 + 0.45 * wave(t, 2, i * 0.11))} height={11} fill={i % 3 ? INK : BLU} />)}
        {/* rantai masuk (atas) */}
        <path d={`M-40 ${y0}H1960`} stroke={INK} strokeWidth={15} />
        {Array.from({length: 19}, (_, i) => {const k = i - 1 - 0, x = -GAP + (k + f) * GAP + GAP * 0; const id = k - base; return <g key={i} transform={`translate(${x} ${y0 + wave(t, 6, i * 0.0) * 3})`}><circle r={50} fill={PAP} /><circle r={50} fill="none" stroke={INK} strokeWidth={0} />{bead(id, 1)}</g>;})}
        {/* serpihan jatuh */}
        {EN.map((e, j) => Array.from({length: 5}, (_, i) => {const u = (f + i) / 5, id = i - base + j, x = e.x + 40 + u * 90 * (j - 1 || 0.6) + (i % 1); return <g key={`${j}${i}`} transform={`translate(${x} ${y0 + 90 + u * u * 520}) rotate(${u * 300}) scale(${Math.min(1, u * 8)})`}>{bead(id, 0.8)}<path d="M44 0h26" stroke={INK} strokeWidth={12} /></g>;}))}
        {/* enzim */}
        {EN.map((e, i) => {
          const m = 4 + (1 - bite) * 32;
          const R = 170, p = (a: number) => `${Math.cos((a * TAU) / 360) * R} ${Math.sin((a * TAU) / 360) * R}`;
          return (
            <g key={i} transform={`translate(${e.x} ${y0}) rotate(180)`}>
              <circle r={184} fill={i === 2 ? '#e6d8ba' : PAP} opacity={0} />
              <g>
                <path d={`M0 0L${p(m)}A${R} ${R} 0 0 1 ${p(180)}Z`} fill={e.c} /><path d={`M0 0L${p(-m)}A${R} ${R} 0 0 0 ${p(180)}Z`} fill={e.c} />
                {[95, 128, 161, 196, 231, 264].map((q) => <circle key={q} cx={Math.cos((q * TAU) / 360) * 150} cy={Math.sin((q * TAU) / 360) * 150} r={56} fill={e.c} />)}
                <path d={`M0 0L${p(-m - 24)}A${R} ${R} 0 0 0 ${p(-120)}Z`} fill={INK} opacity={0.18} />
                {[1, -1].map((s) => [0.45, 0.68, 0.9].map((q, k) => {const a = (s * m * TAU) / 360, x = Math.cos(a) * R * q, y = Math.sin(a) * R * q; return <polygon key={`${s}${k}`} points="-15,0 15,0 0,-24" transform={`translate(${x} ${y}) rotate(${s * m + (s > 0 ? 0 : 180)})`} fill={PAP} />;}))}
              </g>
              <circle cx={-86} cy={74} r={15} fill={PAP} opacity={0.5} /><circle cx={-50} cy={120} r={9} fill={PAP} opacity={0.5} />
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
