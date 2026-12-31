import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Studio warna: tujuh bebola terapi melantun berselang jadi gelombang, mampat bila cecah lantai. Ruang teks atas. */
const B = [[190, 118, '#ff9eb0', '#e4607c', '#ffe0e6'], [452, 88, '#ffd27a', '#ef9f2d', '#fff1cf'], [716, 134, '#8fd8f0', '#3a9cc7', '#dff6ff'], [1010, 98, '#b9a5f5', '#7a5fd6', '#ece5ff'], [1276, 124, '#8fe0b8', '#38ab7a', '#dcfbea'], [1536, 84, '#ffb58a', '#ee7440', '#ffe6d6'], [1772, 116, '#ff9eb0', '#e4607c', '#ffe0e6']] as const;
export const D424GymBalls: React.FC = () => {
  const t = useT(), FL = 850;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4ee" /><stop offset="0.74" stopColor="#ffdccf" /><stop offset="0.8" stopColor="#ffd0c2" /><stop offset="1" stopColor="#f6b6a8" /></linearGradient><radialGradient id="sp"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        {B.map((b, i) => <React.Fragment key={i}><radialGradient id={`b${i}`} cx="0.36" cy="0.28" r="0.8"><stop offset="0" stopColor={b[4]} /><stop offset="0.42" stopColor={b[2]} /><stop offset="0.86" stopColor={b[3]} /><stop offset="1" stopColor={b[2]} /></radialGradient><radialGradient id={`s${i}`}><stop offset="0" stopColor="#a8503f" stopOpacity="0.62" /><stop offset="0.5" stopColor={b[3]} stopOpacity="0.3" /><stop offset="1" stopColor={b[3]} stopOpacity="0" /></radialGradient></React.Fragment>)}</defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={240} rx={1000} ry={360} fill="url(#sp)" opacity={0.7} />
      {[0, 1, 2].map((i) => <path key={i} d={`M0 ${FL - 70 + i * 100}H${W}`} stroke="#fff" strokeWidth={3} opacity={0.25} />)}
      {B.map((b, i) => { const [x, r] = b, k = r > 110 ? 5 : 6, u = (((t * k - (i / 7) * (k - 4)) % 1) + 1) % 1, c = 0.16, air = u > c, v = air ? (u - c) / (1 - c) : 0, h = air ? 4 * v * (1 - v) * (r > 110 ? 330 : 420) : 0, sq = air ? 0 : Math.sin((u / c) * Math.PI) * 0.24, st = air ? 0.07 * Math.abs(1 - 2 * v) ** 2 : 0, sx = 1 + sq * 0.62 - st * 0.5, sy = 1 - sq + st, y = FL + (i % 2) * 50, ro = TAU * t * 0 + Math.sin(TAU * (t + i / 7)) * 16, m = 1 - h / 640;
        return <g key={i}><ellipse cx={x + 10} cy={y + 4} rx={r * (0.7 + 0.5 * m) * sx} ry={r * 0.2 * (0.6 + 0.4 * m)} fill={`url(#s${i})`} opacity={0.25 + 0.75 * m} /><g transform={`translate(${x} ${y - h}) scale(${sx} ${sy}) translate(0 ${-r})`}><circle r={r} fill={`url(#b${i})`} /><g transform={`rotate(${ro})`} fill="none" stroke="#fff" strokeWidth={r * 0.032} opacity={0.32}>{[-0.72, -0.45, -0.15, 0.15, 0.45, 0.72].map((q) => <path key={q} d={`M${-Math.sqrt(1 - q * q) * r} ${q * r}Q0 ${q * r + r * 0.3} ${Math.sqrt(1 - q * q) * r} ${q * r}`} />)}</g><g transform={`rotate(${ro})`}><circle cx={r * 0.1} cy={r * 0.12} r={r * 0.08} fill={b[3]} opacity={0.7} /><circle cx={r * 0.1} cy={r * 0.12} r={r * 0.045} fill={b[4]} /></g><ellipse cx={-r * 0.36} cy={-r * 0.5} rx={r * 0.26} ry={r * 0.14} fill="#fff" opacity={0.75} transform={`rotate(-34 ${-r * 0.36} ${-r * 0.5})`} /><path d={`M${r * 0.3} ${r * 0.86}A${r * 0.92} ${r * 0.92} 0 0 0 ${r * 0.88} ${r * 0.26}`} stroke="#fff" strokeWidth={r * 0.05} fill="none" opacity={0.4} strokeLinecap="round" /></g></g>; })}
    </svg></AbsoluteFill>
  );
};
