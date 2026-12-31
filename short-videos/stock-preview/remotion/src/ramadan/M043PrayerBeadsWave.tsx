import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tasbih jed sebagai gelombang bunyi: untaian manik 3D beralun merentas ruang hitam, lapisan depan dan belakang. */
type S = {n: number; y: number; r: number; amp: number; z: number; ph: number; c: string; sl: number};
const ST: S[] = [{n: 64, y: 480, r: 14, amp: 0.7, z: 0.42, ph: 0.55, c: 'd', sl: 7}, {n: 44, y: 520, r: 23, amp: 0.86, z: 0.68, ph: 0.28, c: 'g', sl: 7}, {n: 28, y: 560, r: 39, amp: 1, z: 1, ph: 0, c: 'j', sl: 7}];
// sampul amplitud seperti isyarat suara
const env = (u: number, t: number) => 0.16 + 0.84 * Math.exp(-(((u - 0.5 - 0.09 * Math.sin(TAU * t)) / 0.25) ** 2));
const yy = (s: S, u: number, t: number) => s.y + 250 * s.amp * env(u, t) * (0.72 * Math.sin(TAU * (u * 2.6 - t * 2 + s.ph)) + 0.28 * Math.sin(TAU * (u * 5.4 - t * 3 + s.ph * 2)));
const zz = (s: S, u: number, t: number) => Math.cos(TAU * (u * 2.6 - t * 2 + s.ph + 0.12));
const PT = (() => { const r = mulberry32(7); return Array.from({length: 120}, () => ({x: r() * W, y: 540 + (r() - 0.5) * 760, s: 0.8 + r() * 2.4, p: r(), k: 1 + Math.floor(r() * 2)})); })();

const Bead: React.FC<{x: number; y: number; r: number; c: string; a: number; rot: number; l: number}> = ({x, y, r, c, a, rot, l}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(r / 40).toFixed(3)})`} opacity={a}>
    <circle r={40} fill={`url(#${c})`} />
    {/* urat jed berputar */}
    <g opacity={0.42}>{[0, 1, 2].map((k) => { const q = TAU * (rot + k / 3), v = Math.cos(q), w = Math.sin(q); return v > 0 && <path key={k} d={`M${w * 12 - 6} -34C${w * 34 + 8 * v} -14 ${w * 40 - 10 * v} 12 ${w * 14 + 5} 34`} stroke={c === 'g' ? '#fff3c4' : '#d9ffe6'} strokeWidth={5 * v} fill="none" />; })}</g>
    <circle r={40} fill="url(#rim)" /><ellipse cx={-13} cy={-17} rx={13} ry={8} fill="#fff" opacity={0.55 + 0.4 * l} transform="rotate(-36 -13 -17)" /><circle cx={16} cy={20} r={5} fill="#fff" opacity={0.28} />
  </g>
);

export const M043PrayerBeadsWave: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#030807'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#0f3a30" /><stop offset="0.5" stopColor="#07201b" /><stop offset="1" stopColor="#020605" /></radialGradient>
          <radialGradient id="j" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#c9ffe0" /><stop offset="0.25" stopColor="#5fd6a0" /><stop offset="0.65" stopColor="#1d8a62" /><stop offset="1" stopColor="#06352a" /></radialGradient>
          <radialGradient id="g" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff1c4" /><stop offset="0.3" stopColor="#dba94f" /><stop offset="0.7" stopColor="#8a5a1c" /><stop offset="1" stopColor="#2e1a06" /></radialGradient>
          <radialGradient id="d" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#7fc9b8" /><stop offset="0.4" stopColor="#23705f" /><stop offset="1" stopColor="#04211c" /></radialGradient>
          <radialGradient id="rim" cx="0.5" cy="0.5" r="0.5"><stop offset="0.82" stopColor="#d6fff0" stopOpacity="0" /><stop offset="1" stopColor="#d6fff0" stopOpacity="0.3" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#020605" /><stop offset="0.12" stopColor="#020605" stopOpacity="0" /><stop offset="0.88" stopColor="#020605" stopOpacity="0" /><stop offset="1" stopColor="#020605" /></linearGradient>
          <radialGradient id="hl"><stop offset="0" stopColor="#6dffc0" stopOpacity="0.3" /><stop offset="1" stopColor="#6dffc0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <ellipse cx={960 + 170 * wave(t, 1)} cy={540} rx={780} ry={330} fill="url(#hl)" opacity={0.8 + 0.2 * wave(t, 2)} />
        {/* bar gelombang bunyi samar di belakang */}
        {Array.from({length: 97}, (_, i) => { const u = i / 96, h = env(u, t) * (60 + 220 * Math.abs(Math.sin(TAU * (u * 2.6 - t * 2)) * Math.cos(TAU * (u * 7 + t)))); return <rect key={i} x={u * W - 3} y={540 - h} width={6} height={h * 2} rx={3} fill="#2fae84" opacity={0.13} />; })}
        {PT.map((p, i) => <circle key={i} cx={p.x + 20 * wave(t, 1, p.p)} cy={p.y + 24 * wave(t, p.k, p.p + 0.3)} r={p.s} fill="#b9ffe0" opacity={0.3 + 0.3 * wave(t, 2, p.p * 3)} />)}
        {ST.map((s, si) => {
          const L: {u: number; k: number}[] = []; for (let k = -9; k < s.n + 2; k++) L.push({u: (k + t * s.sl) / s.n, k});
          let d = ''; for (let i = 0; i <= 120; i++) { const u = i / 120; d += `${i ? 'L' : 'M'}${(u * W).toFixed(1)} ${yy(s, u, t).toFixed(1)}`; }
          const beads = L.filter((b) => b.u > -0.04 && b.u < 1.04).map((b) => ({...b, x: b.u * W, y: yy(s, b.u, t), z: zz(s, b.u, t)})).sort((a, b) => a.z - b.z);
          return <g key={si}>
            {/* pantulan samar */}
            <path d={d} stroke={si === 1 ? '#e9c878' : '#9fe8c8'} strokeWidth={3 * s.z + 1} fill="none" opacity={0.7} />
            {beads.map((b) => { const sep = si === 2 && ((b.k % 7) + 7) % 7 === 3; return <g key={b.k}><Bead x={b.x} y={b.y} r={s.r * (1 + 0.17 * b.z) * (sep ? 0.66 : 1)} c={sep ? 'g' : s.c} a={0.5 + 0.5 * s.z} rot={b.u * s.n * 0.19 + t * 2} l={0.5 + 0.5 * wave(t, 2, -b.u * 2)} /></g>; })}
          </g>;
        })}
        {/* cincin denyut dari pusat */}
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <ellipse key={i} cx={960} cy={540} rx={120 + u * 900} ry={50 + u * 380} fill="none" stroke="#7fffc8" strokeWidth={3} opacity={0.2 * Math.sin(Math.PI * u)} />; })}
        <rect width={W} height={H} fill="url(#fd)" />
      </svg>
    </AbsoluteFill>
  );
};
