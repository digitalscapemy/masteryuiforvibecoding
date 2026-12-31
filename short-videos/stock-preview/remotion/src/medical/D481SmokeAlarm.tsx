import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Minimal: pengesan asap di siling dilihat dari bawah, jalinan asap bergulung naik ke arahnya, gelang amaran merah mengembang. Ruang teks kiri. */
export const D481SmokeAlarm: React.FC = () => {
  const t = useT(), CX = 1290, CY = 400, on = Math.min(1, pulse((t * 4) % 1, 0.3, 0.13)), N = 60;
  const strand = (k: number) => { const v = k / (N - 1); let d = ''; for (let i = 0; i <= 44; i++) { const u = i / 44, y = 1140 - u * 680, sp = 26 + 190 * u ** 1.1 * (1 - 0.35 * u), x = 1130 + u * 160 + 60 * Math.sin(TAU * (u * 0.8 - t)) * (0.25 + u) + sp * Math.sin(TAU * (u * 0.75 - t + v * 0.62)) + 30 * u * Math.sin(TAU * (u * 1.9 - t * 2 + v * 1.4)); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return d; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><filter id="sf" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="16" /></filter><radialGradient id="bg" cx="0.66" cy="0.36" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#edf0f2" /><stop offset="1" stopColor="#c2c9cf" /></radialGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff3a30" stopOpacity="0.55" /><stop offset="1" stopColor="#ff3a30" stopOpacity="0" /></radialGradient><radialGradient id="b1" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#e9edf0" /><stop offset="1" stopColor="#b9c2c9" /></radialGradient><radialGradient id="b2" cx="0.4" cy="0.34" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d3dadf" /></radialGradient><radialGradient id="sh"><stop offset="0.6" stopColor="#6d7a84" stopOpacity="0.5" /><stop offset="1" stopColor="#6d7a84" stopOpacity="0" /></radialGradient><linearGradient id="fd" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.25" stopColor="#fff" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id="mk"><rect y={480} width={W} height={650} fill="url(#fd)" /></mask></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* sudut siling: garis pertemuan dinding */}
      <path d="M0 860L700 640L1920 900V1080H0Z" fill="#d9dee2" /><path d="M0 860L700 640V1080H0Z" fill="#cbd2d7" /><path d="M0 860L700 640L1920 900" stroke="#fff" strokeWidth={11} fill="none" /><path d="M700 646V1080" stroke="#b4bdc4" strokeWidth={3} />
      <ellipse cx={CX} cy={CY} rx={760} ry={600} fill="url(#rd)" opacity={0.2 + 0.55 * on} />
      {[0, 1, 2, 3].map((i) => { const u = (t * 4 + i) / 4 % 1, r = 210 + u * 520; return <circle key={i} cx={CX} cy={CY} r={r} fill="none" stroke="#ff3a30" strokeWidth={13 * (1 - u) + 1.5} opacity={Math.min(1, u * 8) * (1 - u) ** 1.4 * 0.85} />; })}
      {/* asap */}
      <g mask="url(#mk)"><g filter="url(#sf)">{Array.from({length: 9}, (_, k) => <path key={k} d={strand(k * 7)} stroke="#6f7b84" strokeWidth={44} fill="none" opacity={0.13} strokeLinejoin="round" />)}</g>{Array.from({length: N}, (_, k) => <path key={k} d={strand(k)} stroke="#5d6871" strokeWidth={3.2} fill="none" opacity={0.1 + 0.16 * Math.sin((k / N) * Math.PI)} strokeLinejoin="round" />)}</g>
      {/* pengesan */}
      <circle cx={CX + 26} cy={CY + 38} r={262} fill="url(#sh)" />
      <circle cx={CX} cy={CY} r={214} fill="#aab4bc" /><circle cx={CX} cy={CY - 4} r={210} fill="url(#b1)" />
      {Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, w = i % 10 === 0 ? 0 : 1; return w ? <path key={i} d={`M${CX + Math.cos(a) * 160} ${CY - 4 + Math.sin(a) * 160}L${CX + Math.cos(a) * 192} ${CY - 4 + Math.sin(a) * 192}`} stroke="#5d6972" strokeWidth={9} strokeLinecap="round" /> : null; })}
      <circle cx={CX} cy={CY + 2} r={142} fill="#98a4ad" /><circle cx={CX} cy={CY - 6} r={138} fill="url(#b2)" /><path d={`M${CX - 104} ${CY - 60}A122 122 0 0 1 ${CX - 20} ${CY - 124}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
      <circle cx={CX} cy={CY + 2} r={56} fill="#b7c1c8" /><circle cx={CX} cy={CY - 4} r={52} fill="#f7f9fa" />{[0, 1, 2].map((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={CX - 20 + i * 20} cy={CY - 24 + j * 20} r={5} fill="#77838c" />))}
      <circle cx={CX + 88} cy={CY + 56} r={60 + on * 46} fill="url(#rd)" opacity={0.3 + on} /><circle cx={CX + 88} cy={CY + 56} r={14} fill={on > 0.4 ? '#ff2a20' : '#c23a34'} /><circle cx={CX + 84} cy={CY + 51} r={5} fill="#fff" opacity={0.5 + 0.5 * on} />
      <path d={`M0 ${wave(t, 1) * 0}`} />
    </svg></AbsoluteFill>
  );
};
