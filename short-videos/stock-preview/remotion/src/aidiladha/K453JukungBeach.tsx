import React from 'react';
import {f1, H, mulberry32, Svg, times, useT, W, wave} from './K401CounterchangeCamels';

/** Risograf dua dakwat (biru + oren neon): jukung bercadik dilihat dari haluan, terangguk di gigi air; ombak bergaris menjilat pasir. */
const B = '#1f3fae', O = '#ff6a3d', P = '#f7f0e0';
const Boat: React.FC<{x: number; y: number; s: number; t: number; ph: number; k: number}> = ({x, y, s, t, ph, k}) => {
  const rl = 4 * wave(t, 1, ph), dy = 14 * wave(t, 1, ph + 0.2);
  return (
    <g transform={`translate(${x} ${f1(y + dy)}) scale(${s})`}>
      <g transform={`rotate(${f1(rl)})`}>
        {/* cadik */}
        <path d="M-300 26C-250 -60 -120 -92 0 -92S250 -60 300 26" fill="none" stroke={B} strokeWidth={13} strokeLinecap="round" /><path d="M-250 40C-206 -36 -110 -60 0 -60S206 -36 250 40" fill="none" stroke={B} strokeWidth={8} strokeLinecap="round" />
        {[-1, 1].map((z) => <path key={z} d={`M${z * 330} 26L${z * 226} 44`} stroke={O} strokeWidth={24} strokeLinecap="round" />)}
        {/* badan */}
        <path d="M0 -190C34 -120 62 -40 58 40Q0 92 -58 40C-62 -40 -34 -120 0 -190Z" fill={P} /><path d="M0 -190C34 -120 62 -40 58 40Q0 92 -58 40C-62 -40 -34 -120 0 -190Z" fill={k % 2 ? O : 'url(#hB)'} stroke={B} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-50 -22Q0 14 50 -22L56 8Q0 46 -56 8Z" fill={k % 2 ? B : O} /><path d="M0 -190V60" stroke={B} strokeWidth={7} />{[-26, 26].map((z) => <path key={z} d={`M${z} -66l13 20l-13 20l-13 -20z`} fill={k % 2 ? P : O} stroke={B} strokeWidth={5} />)}
        <path d="M0 -190V-300" stroke={B} strokeWidth={10} strokeLinecap="round" /><path d={`M4 -298Q50 ${f1(-306 + 14 * wave(t, 3, ph))} 108 ${f1(-276 + 14 * wave(t, 3, ph + 0.2))}L4 -238Z`} fill={O} stroke={B} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};
export const K453JukungBeach: React.FC = () => {
  const t = useT(), r = mulberry32(8);
  const wl = (y: number, a: number, k: number, ph: number) => times(33, (i) => { const x = i * 60; return `${x} ${f1(y + a * Math.sin(x / 150 + ph * 6.28) * 0.6 + a * wave(t, k, x / 900 + ph))}`; }).join('L');
  const sh = 812 + 34 * wave(t, 1, 0.1);
  return (
    <Svg bg={P}>
      <defs>
        <pattern id="hB" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={6} cy={6} r={4} fill={B} /></pattern><pattern id="hb" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={6} cy={6} r={2.3} fill={B} /></pattern>
        <pattern id="hO" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><circle cx={6.5} cy={6.5} r={3.4} fill={O} /></pattern><pattern id="ho" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><circle cx={6.5} cy={6.5} r={1.7} fill={O} /></pattern>
      </defs>
      <rect width={W} height={470} fill="url(#ho)" opacity={0.8} />
      <circle cx={1450} cy={350} r={170} fill={O} />
      <path d="M0 470L190 380L330 430L560 300L640 330L760 250L900 400L1040 360L1210 470Z" fill="url(#hB)" /><path d="M0 470L190 380L330 430L560 300L640 330L760 250L900 400L1040 360L1210 470" fill="none" stroke={B} strokeWidth={6} strokeLinejoin="round" />
      <rect y={468} width={W} height={400} fill={P} /><rect y={468} width={W} height={400} fill="url(#hb)" />
      {times(11, (i) => <path key={i} d={`M${wl(496 + i * 27 + i * i * 0.9, 5 + i, 1 + (i % 2), i * 0.13)}`} stroke={B} strokeWidth={3 + i * 0.55} fill="none" strokeDasharray={`${90 + i * 26} ${36 + i * 6}`} strokeDashoffset={(i % 2 ? 1 : -1) * t * (126 + i * 32)} strokeLinecap="round" />)}
      {times(9, (i) => <path key={i} d={`M${1450 - 70 + ((i * 47) % 60) - i * 6} ${488 + i * 22}h${110 + i * 9}`} stroke={O} strokeWidth={8} strokeLinecap="round" opacity={0.55 + 0.4 * wave(t, 2, i * 0.17)} />)}
      <Boat x={430} y={606} s={0.5} t={t} ph={0.1} k={1} /><Boat x={1690} y={640} s={0.56} t={t} ph={0.5} k={0} /><Boat x={1010} y={722} s={0.98} t={t} ph={0.3} k={1} />
      {/* buih & pasir */}
      <path d={`M0 ${H}L${wl(sh, 13, 2, 0.4)}V${H}Z`} fill={P} /><path d={`M0 ${H}L${wl(sh + 24, 13, 2, 0.4)}V${H}Z`} fill="url(#hO)" /><path d={`M${wl(sh, 13, 2, 0.4)}`} stroke={B} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${wl(sh + 16, 13, 2, 0.4)}`} stroke={P} strokeWidth={10} fill="none" />
      {times(12, (i) => { const x = 80 + r() * 1760, y = 930 + r() * 120; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r() * 60 - 30)})`}><path d="M-22 8C-22 -14 22 -14 22 8Z" fill={i % 3 ? B : P} stroke={B} strokeWidth={4} /><path d="M-12 6L0 -8L12 6M0 6V-9" stroke={i % 3 ? P : B} strokeWidth={3} fill="none" /></g>; })}
      <path d={times(700, () => `M${f1(r() * W)} ${f1(r() * H)}h.1`).join('')} stroke={P} strokeWidth={3.4} strokeLinecap="round" opacity={0.7} />
    </Svg>
  );
};
