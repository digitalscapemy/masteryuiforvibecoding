import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Minimal: jambul dandelion makro; biji tercabut ditiup angin, terbang ke kanan, kemudian tumbuh semula. */
const CX = 560, CY = 560, R = 250;
const r = mulberry32(407);
const N = 170;
const seeds = Array.from({length: N}, (_, i) => {
  const z = 1 - (2 * (i + 0.5)) / N, a = i * 2.39996, q = Math.sqrt(1 - z * z);
  return {x: q * Math.cos(a), y: q * Math.sin(a), z, ph: r(), fly: false, u: r(), v: r(), n: 11 + Math.floor(r() * 4), d: r()};
}).sort((a, b) => a.z - b.z);
{ let c = 0; seeds.forEach((s) => { if (s.x > 0.15 && s.y < 0.65 && s.z > -0.5 && r() > 0.28 && c < 30) { s.fly = true; c++; } }); const f = seeds.filter((s) => s.fly); f.forEach((s, i) => (s.ph = ((i * 7) % f.length) / f.length)); }

const Seed: React.FC<{len: number; s: number; n: number; o: number; dark: number; open?: number}> = ({len, s, n, o, dark, open = 1}) => {
  const c = dark > 0.5 ? '#8fa9b8' : '#ffffff', hairs: string[] = [];
  for (let i = 0; i < n; i++) { const a = (-80 + (160 * i) / (n - 1)) * (Math.PI / 180) * open, l = (48 + 7 * Math.sin(i * 2.7)) * s; hairs.push(`M0 ${-len}Q${Math.sin(a) * l * 0.55} ${-len - Math.cos(a) * l * 0.35} ${Math.sin(a) * l} ${-len - Math.cos(a) * l * 0.62 - 8 * s}`); }
  return <g opacity={o}><path d={`M0 0L0 ${-len}`} stroke={dark > 0.5 ? '#8a9a94' : '#e9f0ea'} strokeWidth={2.2 * s} /><path d={hairs.join('')} stroke={c} strokeWidth={1.5 * s} fill="none" strokeLinecap="round" /><path d={hairs.map((h) => h.replace(/M0.*Q\S+ \S+ /, 'M') + 'l0.1 0').join('')} stroke={c} strokeWidth={4.6 * s} strokeLinecap="round" opacity={0.85} /><path d={`M0 ${14 * s}C${-6 * s} ${4 * s} ${-4 * s} ${-14 * s} 0 ${-22 * s}C${4 * s} ${-14 * s} ${6 * s} ${4 * s} 0 ${14 * s}Z`} fill="#8a5b38" /><circle cy={-len} r={2.6 * s} fill="#cfd9d6" /></g>;
};

export const F407DandelionDrift: React.FC = () => {
  const t = useT(), sway = wave(t, 2) * 5 + wave(t, 3, 0.2) * 2, hx = CX + sway * 2.4, hy = CY;
  const smooth = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5fa3c9" /><stop offset="0.5" stopColor="#a5d0df" /><stop offset="1" stopColor="#e9f0e4" /></linearGradient>
          <radialGradient id="gl" cx="0.2" cy="0.1" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c7dba0" /><stop offset="0.45" stopColor="#8fae6a" /><stop offset="1" stopColor="#4f7548" /></linearGradient>
          <radialGradient id="cr" cx="0.35" cy="0.3"><stop offset="0" stopColor="#f3efda" /><stop offset="0.6" stopColor="#c6c49b" /><stop offset="1" stopColor="#7d8560" /></radialGradient>
          <radialGradient id="hz"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fbfc4" /><stop offset="1" stopColor="#6fa58f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#gl)" />
        <path d="M0 980C400 900 800 1000 1200 950C1500 915 1750 940 1920 910V1080H0Z" fill="url(#hl)" opacity={0.35} /><path d="M0 1030C500 960 900 1060 1400 1010C1600 990 1800 1000 1920 985V1080H0Z" fill="url(#hl)" opacity={0.6} />
        <path d={`M${CX - 40} 1100C${CX - 36} 900 ${hx - 14} 760 ${hx - 9} ${hy}L${hx + 9} ${hy}C${hx + 10} 760 ${CX - 10} 900 ${CX - 12} 1100Z`} fill="url(#st)" />
        <circle cx={hx} cy={hy} r={R + 70} fill="url(#hz)" />
        {[0, 1].map((layer) => <g key={layer}>
          {seeds.map((s, i) => {
            if ((s.z > -0.1 ? 1 : 0) !== layer) return null;
            const p = s.fly ? (((t - s.ph) % 1) + 1) % 1 : 1, g = s.fly ? smooth((p - 0.62) / 0.25) : 1;
            if (g < 0.01) return null;
            const a = (Math.atan2(s.x, -s.y) * 180) / Math.PI, fl = Math.hypot(s.x, s.y), fx = wave(t, 3, s.d) * 2.2, len = (R * fl + 26 * (1 - fl)) * g;
            return <g key={i} transform={`translate(${hx + s.x * 24} ${hy + s.y * 24}) rotate(${a + fx})`}><Seed len={Math.max(20, len - 20)} s={(0.62 + 0.26 * (s.z + 1)) * g} n={s.n} o={0.5 + 0.25 * (s.z + 1)} dark={s.z < -0.25 ? 1 : 0} open={0.55 + 0.45 * fl} /></g>;
          })}
          {layer === 0 && <circle cx={hx} cy={hy} r={32} fill="url(#cr)" />}
        </g>)}
        {seeds.map((s, i) => {
          if (!s.fly) return null;
          const p = (((t - s.ph) % 1) + 1) % 1, a0 = (Math.atan2(s.x, -s.y) * 180) / Math.PI; if (p > 0.985) return null;
          const e = p * p * (0.55 + 0.45 * p), x = hx * (1 - smooth(p * 6)) + CX * smooth(p * 6) + s.x * 46 + e * (1750 + s.u * 420), y = hy + s.y * 46 - e * (240 + s.v * 620) - Math.sin(p * TAU * 1.5 + s.d * 6) * 60 * p + p * p * 160 * s.d;
          const rot = a0 * (1 - smooth(p * 4)) + (24 + 22 * Math.sin(p * TAU * 2 + s.d * 9)) * smooth(p * 4), sc = (0.88 + 0.26 * s.z) * (1 + p * (s.u - 0.35) * 1.3) * (1 - smooth((p - 0.9) / 0.08));
          return <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}><Seed len={(R * Math.hypot(s.x, s.y) - 20) * (1 - smooth(p * 5)) * sc + 104 * smooth(p * 5) * sc} s={sc} n={s.n} o={0.95} dark={0} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
