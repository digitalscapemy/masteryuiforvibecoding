import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Virus bola berpaku: titik fibonacci diputar pada paksi condong, diunjur sendiri dan disusun ikut kedalaman. */
const CX = 690, CY = 550, R = 335, r = mulberry32(301);
const fib = (n: number) => Array.from({length: n}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y); return [Math.cos(a) * q, y, Math.sin(a) * q]; });
const SP = fib(76), BUMP = fib(330).map((p) => ({p, s: 7 + r() * 9}));
const tilt = 0.42, ct = Math.cos(tilt), st = Math.sin(tilt);
const rot = (p: number[], a: number) => { const c = Math.cos(a), s = Math.sin(a), x = p[0] * c + p[2] * s, z = -p[0] * s + p[2] * c; const y2 = p[1] * ct - z * st, z2 = p[1] * st + z * ct; return [x * ct + y2 * st * 0.5, y2 * 0.97 - x * st * 0.4, z2]; };
const DUST = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 7, p: r(), k: 1 + Math.floor(r() * 2)}));
const FAR = [[1560, 230, 0.2, 0.3], [1770, 860, 0.3, 0.42], [1240, 950, 0.13, 0.25], [180, 130, 0.17, 0.25]];

const mixc = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
const Virus: React.FC<{t: number; lite?: boolean}> = ({t, lite}) => {
  const a = t * TAU;
  const spikes = (lite ? SP.filter((_, i) => i % 2 === 0) : SP).map((p, i) => ({q: rot(p, a), i})).sort((m, n) => m.q[2] - n.q[2]);
  const draw = ({q, i}: {q: number[]; i: number}) => {
    const [x, y, z] = q, pr = 1 + z * 0.16, len = 1.17 + 0.018 * wave(t, 3, i * 0.31), x0 = x * R * 0.97, y0 = y * R * 0.97, x1 = x * R * len * pr, y1 = y * R * len * pr;
    const lit = Math.max(0, Math.min(1, 0.42 + 0.34 * z - 0.3 * y - 0.26 * x)), s = 27 * pr, dir = (Math.atan2(y, x) * 180) / Math.PI;
    const c1 = mixc([92, 24, 34], [255, 138, 104], lit), c2 = mixc([60, 14, 28], [222, 84, 70], lit);
    const fore = Math.sqrt(x * x + y * y);
    return (
      <g key={i}>
        <path d={`M${x0} ${y0}L${x1} ${y1}`} stroke={c2} strokeWidth={17 * pr} strokeLinecap="round" />
        <g transform={`translate(${x1} ${y1}) rotate(${dir}) scale(${0.62 + 0.38 * fore} 1)`}>
          <circle cx={-2} cy={-s * 0.62} r={s * 0.66} fill={c2} /><circle cx={-2} cy={s * 0.62} r={s * 0.66} fill={c2} /><circle cx={6} r={s * 0.78} fill={c1} />
        </g>
        <circle cx={x1 - s * 0.24} cy={y1 - s * 0.32} r={s * 0.24} fill="#ffe3d2" opacity={0.75 * lit} />
      </g>
    );
  };
  return (
    <g>
      {spikes.filter((s) => s.q[2] < 0).map(draw)}
      <circle r={R} fill="url(#d301b)" />
      {!lite && BUMP.map(({p, s}, i) => { const q = rot(p, a); if (q[2] < 0.03) return null; return <ellipse key={i} cx={q[0] * R} cy={q[1] * R} rx={s * (0.35 + 0.65 * q[2])} ry={s * (0.55 + 0.45 * q[2])} fill={q[0] + q[1] < 0.1 ? '#7fd3c9' : '#0d4650'} opacity={0.36} />; })}
      <circle r={R} fill="url(#d301s)" />
      {spikes.filter((s) => s.q[2] >= 0).map(draw)}
    </g>
  );
};

export const D301SpikeSphere: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="d301g" cx="0.3" cy="0.42" r="0.95"><stop offset="0" stopColor="#1c6a72" /><stop offset="0.45" stopColor="#0b3640" /><stop offset="1" stopColor="#04141b" /></radialGradient>
        <radialGradient id="d301b" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor="#a6ece0" /><stop offset="0.35" stopColor="#3a9e9c" /><stop offset="0.75" stopColor="#13545f" /><stop offset="1" stopColor="#07272f" /></radialGradient>
        <radialGradient id="d301s" cx="0.36" cy="0.32" r="0.75"><stop offset="0.55" stopColor="#031319" stopOpacity="0" /><stop offset="1" stopColor="#031319" stopOpacity="0.62" /></radialGradient>
        <radialGradient id="d301h"><stop offset="0.45" stopColor="#4fd6cb" stopOpacity="0.32" /><stop offset="1" stopColor="#4fd6cb" stopOpacity="0" /></radialGradient>
        <radialGradient id="d301d"><stop offset="0" stopColor="#d5fff6" /><stop offset="0.4" stopColor="#7fe0d6" stopOpacity="0.6" /><stop offset="1" stopColor="#7fe0d6" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#d301g)" />
      {FAR.map(([x, y, s, o], i) => <g key={i} transform={`translate(${x + 14 * wave(t, 1, i * 0.3)} ${y + 18 * wave(t, 1, i * 0.21)}) scale(${s})`} opacity={o}><Virus t={(t + i * 0.23) % 1} lite /></g>)}
      <circle cx={CX} cy={CY} r={640} fill="url(#d301h)" />
      {DUST.map((d, i) => <circle key={i} cx={d.x + 26 * wave(t, d.k, d.p)} cy={d.y + 20 * wave(t, 1, d.p + 0.3)} r={d.s * 2} fill="url(#d301d)" opacity={0.3 + 0.25 * wave(t, d.k + 1, d.p)} />)}
      <g transform={`translate(${CX} ${CY + 10 * wave(t, 1)})`}><Virus t={t} /></g>
    </svg>
  );
};
