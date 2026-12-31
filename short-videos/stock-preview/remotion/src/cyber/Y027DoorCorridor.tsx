import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const CX = 960, CY = 520, N = 9;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const COL = ['#ff8f4a', '#ff5f7d', '#8f6bff'];
/** Koridor pintu berkunci: kamera bergerak ke hadapan, setiap pintu berdaun dua terbuka tepat sebelum dilalui. */
export const Y027DoorCorridor: React.FC = () => {
  const t = useT(), F = 620;
  const mv = t * 3, base = Math.floor(mv), fr = mv - base;
  const P = (x: number, y: number, z: number) => `${(CX + (x * F) / z).toFixed(1)} ${(CY + (y * F) / z).toFixed(1)}`;
  const quad = (a: number[], b: number[], c: number[], d: number[]) => `M${P(a[0], a[1], a[2])}L${P(b[0], b[1], b[2])}L${P(c[0], c[1], c[2])}L${P(d[0], d[1], d[2])}Z`;
  const SEG = 1000, X = 620, T = -430, B = 420, near = 60;
  const els: React.ReactNode[] = [];
  for (let i = N; i >= 0; i--) {
    const z0 = Math.max(near, (i - fr) * SEG + 150), z1 = (i + 1 - fr) * SEG + 150; if (z1 <= near) continue;
    const c = COL[(((base + i) % 3) + 3) % 3], fog = Math.min(1, z0 / 6200), dz = z1;
    const mix = (v: number[]) => `rgb(${v.map((q, k) => Math.round(q + ([44, 20, 66][k] - q) * fog)).join(',')})`;
    const op = ss(2500, 900, dz), hw = 330, dT = -300;
    els.push(
      <g key={i}>
        <path d={quad([-X, T, z0], [X, T, z0], [X, T, z1], [-X, T, z1])} fill={mix([30, 18, 60])} /><path d={quad([-X, B, z0], [X, B, z0], [X, B, z1], [-X, B, z1])} fill={mix([72, 36, 92])} />
        <path d={quad([-X, T, z0], [-X, B, z0], [-X, B, z1], [-X, T, z1])} fill={mix([62, 34, 104])} /><path d={quad([X, T, z0], [X, B, z0], [X, B, z1], [X, T, z1])} fill={mix([50, 26, 88])} />
        {[-1, 1].map((s) => <g key={s}><path d={quad([s * X, B - 34, z0], [s * X, B, z0], [s * X, B, z1], [s * X, B - 34, z1])} fill={c} opacity={0.9 - fog * 0.6} /><path d={quad([s * X, T, z0], [s * X, T + 22, z0], [s * X, T + 22, z1], [s * X, T, z1])} fill={c} opacity={0.6 - fog * 0.45} />{[0.25, 0.5, 0.75].map((k) => { const zz = (i + k - fr) * SEG + 150; return zz > near + 40 && <path key={k} d={quad([s * (X - 2), T + 60, zz - 26], [s * (X - 2), B - 70, zz - 26], [s * (X - 2), B - 70, zz + 26], [s * (X - 2), T + 60, zz + 26])} fill={mix([98, 60, 150])} />; })}</g>)}
        <path d={quad([-120, B - 1, z0], [120, B - 1, z0], [120, B - 1, z1], [-120, B - 1, z1])} fill={c} opacity={0.22 - fog * 0.16} />
      </g>);
    // dinding pintu di z1
    const lx = (e: number) => -hw + e * 0, leaf = (s: number) => { const a = op * 1.45, w = hw * Math.cos(a), dd = -hw * Math.sin(a); const p = (u: number, y: number) => P(s * (hw - w * u), y, Math.max(near, dz + dd * u)); void lx; return <g key={s}><path d={`M${p(0, dT)}L${p(1, dT)}L${p(1, B)}L${p(0, B)}Z`} fill={mix([124, 78, 178])} stroke={mix([40, 22, 70])} strokeWidth={300 / dz + 1} strokeLinejoin="round" /><path d={`M${p(0.14, dT + 60)}L${p(0.86, dT + 60)}L${p(0.86, -40)}L${p(0.14, -40)}ZM${p(0.14, 90)}L${p(0.86, 90)}L${p(0.86, B - 60)}L${p(0.14, B - 60)}Z`} fill={mix([92, 54, 142])} /><path d={`M${p(0.86, -10)}L${p(0.97, -10)}L${p(0.97, 70)}L${p(0.86, 70)}Z`} fill="#ffcf7a" opacity={1 - fog * 0.5} /></g>; };
    els.push(
      <g key={`d${i}`}>
        <path d={`M${P(-X, T, dz)}L${P(X, T, dz)}L${P(X, B, dz)}L${P(-X, B, dz)}ZM${P(-hw, dT, dz)}L${P(-hw, B, dz)}L${P(hw, B, dz)}L${P(hw, dT, dz)}Z`} fillRule="evenodd" fill={mix([84, 48, 134])} /><path d={`M${P(-hw - 26, B, dz)}L${P(-hw - 26, dT - 26, dz)}L${P(hw + 26, dT - 26, dz)}L${P(hw + 26, B, dz)}`} fill="none" stroke={c} strokeWidth={(24 * F) / dz} opacity={1 - fog * 0.55} />
        <circle cx={CX} cy={CY + ((dT - 74) * F) / dz} r={(24 * F) / dz} fill={op > 0.1 ? '#7dffb8' : '#ff4a5c'} />
        {leaf(-1)}{leaf(1)}
        {op < 0.35 && <g transform={`translate(${CX} ${CY + (30 * F) / dz}) scale(${F / dz})`} opacity={1 - op / 0.35}><circle r={84} fill={mix([50, 26, 88])} /><circle r={84} fill="none" stroke="#ffcf7a" strokeWidth={12} /><circle cy={-16} r={24} fill="#ffcf7a" /><path d="M-11 -10L-20 48H20L11 -10Z" fill="#ffcf7a" /></g>}
      </g>);
  }
  return (
    <AbsoluteFill style={{background: '#2c1442'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="c"><stop offset="0" stopColor="#ffe0a8" stopOpacity="0.9" /><stop offset="0.3" stopColor="#ff9d5c" stopOpacity="0.4" /><stop offset="1" stopColor="#ff7a5c" stopOpacity="0" /></radialGradient><radialGradient id="v" cx="0.5" cy="0.48" r="0.75"><stop offset="0.4" stopColor="#0c0418" stopOpacity="0" /><stop offset="1" stopColor="#0c0418" stopOpacity="0.75" /></radialGradient></defs>
        <rect width={W} height={H} fill="#2c1442" />{els}
        <circle cx={CX} cy={CY} r={300 + 14 * wave(t, 3)} fill="url(#c)" opacity={0.55} /><rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
