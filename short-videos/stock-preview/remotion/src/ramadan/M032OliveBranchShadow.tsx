import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Minimal: hanya bayang ranting zaitun menyapu kertas, tiga biji zaitun bergolek perlahan. */
type L = {u: number; s: number; l: number; a: number; p: number; f: boolean};
const mk = (seed: number, n: number): L[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => ({u: 0.12 + (i / n) * 0.86, s: i % 2 ? 1 : -1, l: 92 + r() * 56, a: 34 + r() * 26, p: r(), f: r() > 0.76})); };
const BRS = [{x: 2010, y: -60, a: 152, len: 1080, b: -190, l: mk(3, 34), p: 0}, {x: 2020, y: 420, a: 171, len: 760, b: -120, l: mk(5, 24), p: 0.3}, {x: 1400, y: -110, a: 118, len: 640, b: 110, l: mk(8, 20), p: 0.6}];
const FIB = (() => { const r = mulberry32(12); return Array.from({length: 360}, () => ({x: r() * W, y: r() * H, l: 8 + r() * 34, a: r() * TAU, o: 0.1 + r() * 0.3, k: r()})); })();

const Branch: React.FC<{b: typeof BRS[0]; t: number}> = ({b, t}) => {
  const sw = 3.6 * wave(t, 1, b.p) + 1.2 * wave(t, 2, b.p + 0.2);
  const pt = (u: number) => [b.len * u, b.b * u * u + 26 * u * u * wave(t, 1, b.p + 0.12)];
  let d = ''; for (let i = 0; i <= 20; i++) { const p = pt(i / 20); d += `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }
  return (
    <g transform={`translate(${b.x} ${b.y}) rotate(${b.a + sw})`}>
      <path d={d} stroke="#4a5a48" strokeWidth={11} fill="none" strokeLinecap="round" />
      {b.l.map((l, i) => {
        const p = pt(l.u), q = pt(l.u + 0.01), base = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI, fl = 9 * wave(t, 2, l.p) + 5 * wave(t, 3, l.p * 2), ln = l.l * (1.05 - l.u * 0.3);
        return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${base + l.s * (l.a + fl)})`}><path d={`M0 0C${ln * 0.25} ${-ln * 0.15} ${ln * 0.75} ${-ln * 0.13} ${ln} 0C${ln * 0.75} ${ln * 0.13} ${ln * 0.25} ${ln * 0.15} 0 0Z`} fill="#4a5a48" />{l.f && <g transform={`rotate(${l.s * 50})`}><path d="M0 0H34" stroke="#4a5a48" strokeWidth={4} /><ellipse cx={56} rx={27} ry={20} fill="#4a5a48" /></g>}</g>;
      })}
    </g>
  );
};

export const M032OliveBranchShadow: React.FC = () => {
  const t = useT();
  // zaitun bergolek: x ikut sin, putaran = jarak / jejari
  const OL = [{x: 400, y: 830, r: 58, am: 120, p: 0, c: 0}, {x: 610, y: 930, r: 50, am: 90, p: 0.08, c: 1}, {x: 270, y: 960, r: 46, am: 70, p: 0.16, c: 0}];
  return (
    <AbsoluteFill style={{background: '#efe5d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf5e8" /><stop offset="0.6" stopColor="#efe4cf" /><stop offset="1" stopColor="#dccdb2" /></linearGradient>
          <radialGradient id="o0" cx="0.62" cy="0.28" r="0.85"><stop offset="0" stopColor="#d4d98a" /><stop offset="0.45" stopColor="#8d9b45" /><stop offset="1" stopColor="#46541f" /></radialGradient>
          <radialGradient id="o1" cx="0.62" cy="0.28" r="0.85"><stop offset="0" stopColor="#a5839a" /><stop offset="0.45" stopColor="#5b3a55" /><stop offset="1" stopColor="#2a1829" /></radialGradient>
          <filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9" /></filter><filter id="c" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${Math.cos(f.a) * f.l * 0.5 + 4} ${Math.sin(f.a) * f.l * 0.5 - 4} ${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke={f.k > 0.5 ? '#fffdf6' : '#b8a582'} strokeWidth={1.7} fill="none" opacity={f.o} />)}
        {/* tingkap cahaya lembut bergerak */}
        <path d={`M${760 + 30 * wave(t, 1)} -20H${2000}V${1100}H${240 + 30 * wave(t, 1)}Z`} fill="#fffaf0" opacity={0.42} />
        <g filter="url(#b)" opacity={0.44} style={{mixBlendMode: 'multiply'}}>{BRS.map((b, i) => <Branch key={i} b={b} t={t} />)}</g>
        {/* kertas bertindih di kiri bawah sebagai kedalaman */}
        <g transform="rotate(-4 200 900)"><rect x={-60} y={752} width={860} height={420} fill="#7d6b4b" opacity={0.28} filter="url(#c)" transform="translate(-10 14)" /><rect x={-60} y={746} width={860} height={420} fill="#f7efdf" /><path d="M-60 747H800V1166" stroke="#fff" strokeWidth={3} fill="none" /></g>
        {OL.map((o, i) => { const x = o.x + o.am * wave(t, 1, o.p), th = ((o.am * wave(t, 1, o.p)) / o.r) * 57.3; return <g key={i} transform={`translate(${x} ${o.y})`}>
          <ellipse cx={-o.r * 0.55} cy={o.r * 0.6} rx={o.r * 1.25} ry={o.r * 0.7} fill="#4d4a2c" opacity={0.48} filter="url(#c)" transform="rotate(-24)" />
          <circle r={o.r} fill={`url(#o${o.c})`} />
          {/* tanda permukaan bergolek: titik tangkai bergerak melintang bola */}
          {[0, 90, 200, 290].map((a, k) => { const q = ((th + a) * Math.PI) / 180, z = Math.cos(q), sx = Math.sin(q) * o.r * 0.9; return z > 0 && <ellipse key={a} cx={sx} cy={[0, -20, 16, 26][k] * (o.r / 58)} rx={(k ? 4 : 11) * z} ry={k ? 4 : 11} fill={k ? '#fff6cf' : o.c ? '#1b0e1a' : '#33401a'} opacity={k ? 0.35 : 0.8} />; })}
          <ellipse cx={o.r * 0.32} cy={-o.r * 0.42} rx={o.r * 0.24} ry={o.r * 0.13} fill="#fff" opacity={0.75} transform={`rotate(36 ${o.r * 0.32} ${-o.r * 0.42})`} />
        </g>; })}
        {/* sehelai daun sebenar */}
        <g transform={`translate(700 830) rotate(${-24 + 7 * wave(t, 1, 0.3)})`}><path d="M4 12C40 -14 110 -14 150 12C110 30 40 30 4 12Z" fill="#4d4a2c" opacity={0.36} filter="url(#c)" transform="translate(-10 14)" /><path d="M0 0C36 -26 110 -26 150 0C110 22 36 22 0 0Z" fill="#8fa06a" /><path d="M0 0C36 -26 110 -26 150 0Z" fill="#b9c795" /><path d="M-26 6L0 0H144" stroke="#66784a" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
