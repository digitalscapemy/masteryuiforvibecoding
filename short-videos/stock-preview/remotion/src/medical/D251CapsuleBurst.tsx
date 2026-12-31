import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 3D lembut: kapsul merah putih terbuka, butiran berwarna mengalir keluar dalam pusaran dan masuk semula, kemudian tertutup. */
const r = mulberry32(251);
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const COL = ['a', 'b', 'c', 'd'];
const BEAD = Array.from({length: 120}, (_, i) => ({u: (r() - 0.5) * 2, a: r() * TAU, d: 0.35 + r() * 0.65, s: 13 + r() * 15, c: COL[i % 4], k: 1 + Math.floor(r() * 2), p: r()}));
export const D251CapsuleBurst: React.FC = () => {
  const t = useT(), c = (t + 0.42) % 1, e = sm(0.06, 0.36, c) * (1 - sm(0.68, 0.94, c)), gap = e * 250, R = 128;
  const beads = BEAD.map((b) => {
    const a = b.a + TAU * t * b.k, spread = 70 + e * 250 * b.d, x = b.u * (150 + gap * 0.9), z = Math.sin(a) * spread, y = Math.cos(a) * (62 * b.d * (1 - e) + spread * e * 0.86);
    return {...b, x, y, z, f: 1 + z / 1100};
  }).sort((p, q) => p.z - q.z);
  const half = (s: number, g: string, d: string) => (
    <g transform={`translate(${s * gap} 0) rotate(${s * e * 10})`}>
      <path d={`M0 ${-R}H${s * 210}A${R} ${R} 0 0 ${s > 0 ? 1 : 0} ${s * 210} ${R}H0Z`} fill={`url(#${g})`} />
      <path d={`M${s * 14} ${-R * 0.62}H${s * 210}A${R * 0.72} ${R * 0.72} 0 0 ${s > 0 ? 1 : 0} ${s * 286} ${-R * 0.18}`} stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.62} />
      <path d={`M${s * 20} ${R * 0.84}H${s * 200}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.22} />
      <ellipse rx={R * 0.3 * Math.min(1, e * 3)} ry={R} fill={d} /><ellipse cx={s * 5} rx={R * 0.24 * Math.min(1, e * 3)} ry={R * 0.88} fill="#3a0d1c" opacity={0.35} />
      <path d={`M${s * 6} ${-R}V${R}`} stroke="#fff" strokeWidth={7} opacity={0.35 * (1 - e)} />
    </g>
  );
  const dot = (b: (typeof beads)[0], i: number) => <circle key={i} cx={b.x} cy={b.y} r={b.s * b.f * (0.55 + e * 0.45)} fill={`url(#${b.c})`} />;
  return (
    <AbsoluteFill style={{background: '#0f7f86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.42" r="0.85"><stop offset="0" stopColor="#6fdcd3" /><stop offset="0.5" stopColor="#25a3a6" /><stop offset="1" stopColor="#0a5a68" /></radialGradient>
          <linearGradient id="re" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8d85" /><stop offset="0.35" stopColor="#ef3f50" /><stop offset="0.8" stopColor="#a81838" /><stop offset="1" stopColor="#d6405a" /></linearGradient>
          <linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#f0f5f7" /><stop offset="0.85" stopColor="#a9c2cc" /><stop offset="1" stopColor="#dce9ee" /></linearGradient>
          {[['a', '#fff3b0', '#ffc02e', '#c77d00'], ['b', '#ffd0dc', '#ff6f91', '#b3264f'], ['c', '#ffffff', '#e8f4f6', '#9dbcc6'], ['d', '#c9f7ff', '#4cc9f0', '#1479a8']].map(([k, x, y, z]) => <radialGradient key={k} id={k} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor={x} /><stop offset="0.45" stopColor={y} /><stop offset="1" stopColor={z} /></radialGradient>)}
          <radialGradient id="sh"><stop offset="0" stopColor="#053b46" stopOpacity="0.55" /><stop offset="1" stopColor="#053b46" stopOpacity="0" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff7cf" stopOpacity="0.9" /><stop offset="1" stopColor="#fff7cf" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={(i * 211) % W} cy={((i * 157) % H) + wave(t, 1, i * 0.13) * 26} r={24 + ((i * 37) % 80)} fill="#fff" opacity={0.07} />)}
        <ellipse cx={1190} cy={960} rx={360 + e * 180} ry={36} fill="url(#sh)" />
        <g transform={`translate(1190 ${530 + wave(t, 2) * 12}) rotate(${-24 + wave(t, 1) * 5}) scale(1.1)`}>
          <circle r={180 + e * 210} fill="url(#gl)" opacity={e * 0.8} />
          {beads.filter((b) => b.z < 0).map(dot)}
          {half(-1, 're', '#7d1230')}{half(1, 'wh', '#8fb0bd')}
          {e > 0.02 && beads.filter((b) => b.z >= 0).map((b, i) => <g key={i} opacity={Math.min(1, e * 6)}>{dot(b, i)}</g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
