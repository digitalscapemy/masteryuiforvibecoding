import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro abstrak: susunan sisik ikan bertindih, dua gelombang kilau pelangi menyapu dan mengangkat setiap sisik. */
const SX = 118, SY = 68, R = 70, r = mulberry32(73);
const S = Array.from({length: 20}, (_, j) => Array.from({length: 19}, (_, i) => ({x: i * SX + (j % 2) * SX / 2 - 60, y: (19 - j) * SY - 60, n: r(), m: r()}))).flat();
export const F334ScaleShimmer: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1a2836'}}>
      <defs>
        <linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#060d18" stopOpacity="0.55" /></linearGradient>
        <path id="sc" d={`M${-R} -6C${-R} 40 ${-R * 0.55} 76 0 92C${R * 0.55} 76 ${R} 40 ${R} -6C${R * 0.6} -30 ${-R * 0.6} -30 ${-R} -6Z`} />
        <path id="hi" d={`M${-R * 0.8} 14C${-R * 0.68} 46 ${-R * 0.34} 68 0 80C${R * 0.34} 68 ${R * 0.68} 46 ${R * 0.8} 14`} />
      </defs>
      <rect width={W} height={H} fill="#1a2836" />
      {S.map((s, i) => {
        const d = (s.x * 0.86 + s.y * 0.5) / 1500, w1 = Math.max(0, Math.sin(TAU * (t - d + 0.06 * Math.sin(s.y / 260)))) ** 5, w2 = Math.max(0, Math.sin(TAU * (2 * t - (s.x * 0.3 - s.y) / 1300 + 0.4))) ** 8 * 0.45, w = Math.min(1, w1 + w2);
        const hue = 165 + 75 * (1 - Math.cos(TAU * d * 0.8)) + 95 * w1 + s.n * 22, lum = 28 + 11 * s.n + 38 * w - (s.y / H) * 7, sat = 26 + 48 * w;
        const lift = 1 + 0.09 * w, dark = `hsl(${hue + 24} ${sat + 6}% ${lum * 0.52}%)`;
        return (
          <g key={i} transform={`translate(${s.x} ${s.y - 7 * w}) scale(${lift.toFixed(3)})`}>
            <use href="#sc" fill="#050b14" opacity={0.42 + 0.2 * w} transform={`translate(${5 + 5 * w} ${10 + 9 * w})`} />
            <use href="#sc" fill={dark} /><use href="#sc" fill={`hsl(${hue} ${sat}% ${lum}%)`} transform="translate(0 -7) scale(0.93)" />
            {[0.72, 0.5, 0.29].map((k, z) => <use key={k} href="#sc" fill="none" stroke={`hsl(${hue + 40 + z * 26} ${sat + 20}% ${Math.min(94, lum + 15 + z * 5)}%)`} strokeWidth={2.6 / k} opacity={0.5} transform={`translate(0 ${-11 - z * 3}) scale(${k})`} />)}
            {[-0.5, -0.17, 0.17, 0.5].map((k) => <path key={k} d={`M${k * 40} -14L${k * 92} ${70 - Math.abs(k) * 56}`} stroke={`hsl(${hue} ${sat}% ${lum * 0.7}%)`} strokeWidth={2} opacity={0.45} />)}
            <use href="#hi" fill="none" stroke={`hsl(${hue - 30} 90% 92%)`} strokeWidth={3 + 4 * w} strokeLinecap="round" opacity={0.22 + 0.7 * w} />
            <ellipse cx={-22} cy={14} rx={19} ry={9} fill="#fff" opacity={0.1 + 0.62 * w} transform="rotate(-24 -22 14)" />
          </g>
        );
      })}
      {S.filter((s) => s.m > 0.86).map((s, i) => { const k = Math.max(0, Math.sin(TAU * (3 * t + s.n))) ** 10; return <path key={i} transform={`translate(${s.x - 24} ${s.y + 12}) scale(${k})`} d="M0 -34Q3 -3 34 0Q3 3 0 34Q-3 3 -34 0Q-3 -3 0 -34Z" fill="#fff" />; })}
      <rect width={W} height={H} fill="url(#v)" />
    </svg>
  );
};
