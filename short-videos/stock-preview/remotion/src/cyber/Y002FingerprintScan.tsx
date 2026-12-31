import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const CX = 660, CY = 540;
const RIDGES = (() => {
  const r = mulberry32(8), p = [r(), r(), r()];
  return Array.from({length: 25}, (_, j) => {
    const R = 12 + j * 14.5;
    const d = 'M' + Array.from({length: 121}, (_, i) => {
      const a = (i / 120) * TAU, low = Math.max(0, Math.sin(a));
      const rr = R * (1 + 0.05 * Math.sin(2 * a + p[0] * 6) + 0.035 * Math.sin(3 * a + j * 0.16)) + low * low * R * 0.42;
      const tw = 0.32 * Math.exp(-R / 90);
      return `${(CX + Math.cos(a + tw) * rr * 0.86).toFixed(1)} ${(CY - 40 + Math.sin(a + tw) * rr * 1.02 + (j > 9 ? Math.cos(a) * 6 : 0)).toFixed(1)}`;
    }).join('L');
    const L = TAU * R, g = 9 + r() * 8;
    return {d, dash: j < 2 ? '0' : `${(L * (0.16 + r() * 0.2)).toFixed(0)} ${g.toFixed(0)} ${(L * (0.22 + r() * 0.2)).toFixed(0)} ${g.toFixed(0)}`, o: r() * L};
  });
})();
const PTS = [[560, 330], [742, 384], [610, 470], [806, 560], [520, 610], [690, 668], [596, 780], [764, 762]];

/** Cap jari: garis imbas turun naik, alur menyala di sekitar garis, titik padan muncul. */
export const Y002FingerprintScan: React.FC = () => {
  const t = useT();
  const y = CY - 390 * Math.cos(TAU * t);
  const dir = Math.sin(TAU * t) >= 0, v = Math.abs(Math.sin(TAU * t)), up = 0.625 + (dir ? 0.375 : -0.375) * v, dn = 1.25 - up;
  return (
    <AbsoluteFill style={{background: '#020b1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.34" cy="0.5" r="0.75"><stop offset="0" stopColor="#0c3a63" /><stop offset="0.5" stopColor="#061c3b" /><stop offset="1" stopColor="#020916" /></radialGradient>
          <linearGradient id="hot" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={y - 260} y2={y + 260}>
            <stop offset="0" stopColor="#2ff3ff" stopOpacity={(dir ? 0.25 : 0) * v} /><stop offset="0.47" stopColor="#5ff8ff" stopOpacity={up} /><stop offset="0.5" stopColor="#fff" /><stop offset="0.53" stopColor="#5ff8ff" stopOpacity={dn} /><stop offset="1" stopColor="#2ff3ff" stopOpacity={(dir ? 0 : 0.25) * v} />
          </linearGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35e9ff" stopOpacity="0" /><stop offset="1" stopColor="#35e9ff" stopOpacity="0.32" /></linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7df9ff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#7df9ff" stopOpacity="0" /></linearGradient>
          <clipPath id="tip"><path d={`M${CX - 318} ${CY - 60}C${CX - 318} ${CY - 460} ${CX + 318} ${CY - 460} ${CX + 318} ${CY - 60}C${CX + 318} ${CY + 230} ${CX + 220} ${CY + 390} ${CX} ${CY + 390}C${CX - 220} ${CY + 390} ${CX - 318} ${CY + 230} ${CX - 318} ${CY - 60}Z`} /></clipPath>
          <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.7" fill="#4aa8e0" opacity="0.4" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#dots)" opacity={0.6} />
        <g fill="none" stroke="#2f8fd0">
          {[455, 492, 520].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r} strokeWidth={i === 1 ? 10 : 2} strokeDasharray={i === 1 ? `${(TAU * r) / 72 - 6} 6` : i ? `${(TAU * r) / 12 - 90} 90` : undefined} opacity={[0.5, 0.22, 0.6][i]} transform={`rotate(${(i === 1 ? -1 : 1) * t * (i === 1 ? 30 : 60)} ${CX} ${CY})`} />)}
        </g>
        <g clipPath="url(#tip)" fill="none" strokeWidth={7.4} strokeLinecap="round">
          <rect x={CX - 330} y={CY - 420} width={660} height={830} fill="#0a3258" opacity={0.55} />
          {RIDGES.map((r, i) => <path key={i} d={r.d} stroke="#2b7fb4" strokeDasharray={r.dash} strokeDashoffset={r.o} />)}
          {RIDGES.map((r, i) => <path key={i} d={r.d} stroke="url(#hot)" strokeDasharray={r.dash} strokeDashoffset={r.o} />)}
          <rect x={CX - 330} y={dir ? y - 190 : y} width={660} height={190} fill="url(#beam)" opacity={v} transform={dir ? undefined : `rotate(180 ${CX} ${y + 95})`} />
        </g>
        {PTS.map(([x, py], i) => {
          const on = Math.exp(-(((y - py) / 150) ** 2)), lx = 1060 + (i % 2) * 34, ly = 236 + i * 87;
          return (
            <g key={i}>
              <path d={`M${x} ${py}L${lx - 90} ${ly}H${lx}`} fill="none" stroke="#7cf7ff" strokeWidth={2} opacity={0.14 + 0.7 * on} />
              <circle cx={x} cy={py} r={17 + 12 * (1 - on)} fill="none" stroke="#ffe27a" strokeWidth={3} opacity={on} /><circle cx={x} cy={py} r={7} fill={on > 0.4 ? '#ffe27a' : '#58c7e8'} />
              <rect x={lx} y={ly - 9} width={150} height={18} rx={9} fill="#123f66" /><rect x={lx} y={ly - 9} width={18 + 132 * on} height={18} rx={9} fill="#54e9d0" />
            </g>
          );
        })}
        <rect x={CX - 520} y={y - 26} width={1040} height={52} fill="url(#edge)" opacity={0.16} /><rect x={CX - 480} y={y - 3} width={960} height={6} fill="url(#edge)" />
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} d={`M${CX + a * 400} ${CY + b * (360 + 60)}h${-a * -0} M${CX + a * 400} ${CY + b * 350}V${CY + b * 440}H${CX + a * 310}`} fill="none" stroke="#c9fbff" strokeWidth={7} strokeLinecap="round" opacity={0.75 + 0.2 * wave(t, 2)} />)}
      </svg>
    </AbsoluteFill>
  );
};
