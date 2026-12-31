import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Filem X-ray: dahan soya dengan lenggai telus; biji menyala ikut garis imbas yang turun naik. */
const POD = 'M0 0C16 -6 26 -30 58 -40C96 -52 120 -46 150 -52C186 -60 214 -54 246 -56C290 -58 330 -40 372 -8C380 -2 392 4 410 4C392 14 380 16 366 22C324 50 286 56 246 54C214 58 186 52 150 54C116 56 90 50 58 40C28 32 16 10 0 0Z';
const HAIR = (() => { const r = mulberry32(6); return Array.from({length: 90}, () => { const u = r(), s = r() > 0.5 ? 1 : -1; return {x: 24 + u * 350, s, y: s * (18 + 34 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.1)) ** 0.5), l: 8 + r() * 14, d: (r() - 0.5) * 10}; }); })();
const Pod: React.FC<{x: number; y: number; r: number; s: number; lit: (sx: number, sy: number) => number}> = ({x, y, r, s, lit}) => {
  const a = r * Math.PI / 180, W2 = (px: number, py: number) => [x + (px * Math.cos(a) - py * Math.sin(a)) * s, y + (px * Math.sin(a) + py * Math.cos(a)) * s];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-46 -10C-28 -6 -12 -4 4 -3L4 4C-14 4 -30 4 -48 2Z" fill="url(#shell)" /><path d="M-10 -14C4 -22 20 -20 30 -14C22 -4 22 4 30 14C18 20 2 20 -10 12Z" fill="#dff4ff" opacity={0.35} />
      {HAIR.map((h, i) => <path key={i} d={`M${h.x} ${h.y}l${h.d} ${h.s * h.l}`} stroke="#cfeaff" strokeWidth={1.2} opacity={0.5} />)}
      <path d={POD} fill="url(#shell)" stroke="#d6efff" strokeWidth={2.6} strokeOpacity={0.75} />
      <path d="M12 -2C60 -52 100 -36 150 -44C200 -54 270 -48 372 -4" stroke="#eaf8ff" strokeWidth={5} fill="none" opacity={0.38} />
      {[90, 196, 300].map((bx, i) => { const p = W2(bx, 0), g = lit(p[0], p[1]), q = i === 2 ? 0.9 : 1; return (
        <g key={i} transform={`translate(${bx} 0) scale(${q})`}>
          <circle r={74} fill="url(#glow)" opacity={g} />
          <ellipse rx={43} ry={37} fill="url(#bean)" /><ellipse rx={43} ry={37} fill="#fff" opacity={g * 0.55} />
          <path d="M-30 -14C-12 -4 12 -4 30 -14" stroke="#17324a" strokeWidth={2.4} fill="none" opacity={0.6} />
          <path d="M-7 -37C-6 -30 6 -30 7 -37" stroke="#17324a" strokeWidth={4} fill="none" opacity={0.7} /><path d="M-22 16C-8 26 12 26 24 14" stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />
        </g>); })}
    </g>
  );
};
const Leaf: React.FC<{x: number; y: number; r: number; s: number; t: number; p: number}> = ({x, y, r, s, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 2.5}) scale(${s})`}>
    <path d="M0 0C40 -92 150 -130 300 -20C314 -8 326 0 340 4C322 10 310 16 296 26C160 118 50 88 0 0Z" fill="url(#leafg)" stroke="#a9d8f5" strokeWidth={2} strokeOpacity={0.55} />
    <path d="M0 0C100 -4 220 -4 336 4" stroke="#dff3ff" strokeWidth={4} fill="none" opacity={0.65} />
    {Array.from({length: 8}, (_, i) => { const u = 26 + i * 34, l = 74 * Math.sin(Math.PI * (u + 20) / 350); return <path key={i} d={`M${u} -2Q${u + 26} ${-l * 0.5} ${u + 46} ${-l}M${u} -1Q${u + 26} ${l * 0.45} ${u + 46} ${l * 0.86}`} stroke="#cfeaff" strokeWidth={2} fill="none" opacity={0.5} />; })}
    {Array.from({length: 26}, (_, i) => { const r2 = mulberry32(i + 40), u = 40 + r2() * 240, v = (r2() - 0.5) * 90; return <path key={i} d={`M${u} ${v}l${10 + r2() * 12} ${(r2() - 0.5) * 16}l${6} ${8}`} stroke="#bfe2fa" strokeWidth={1.2} fill="none" opacity={0.35} />; })}
  </g>
);

export const F208SoyXray: React.FC = () => {
  const t = useT(), sy = 540 - Math.cos(TAU * t) * 620;
  const lit = (_x: number, y: number) => 0.18 + 0.82 * Math.exp(-(((y - sy) / 130) ** 2));
  const b = wave(t, 1, 0.2) * 1.6;
  return (
    <AbsoluteFill style={{background: '#04101c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.45" r="0.8"><stop offset="0" stopColor="#1d4a6b" /><stop offset="0.45" stopColor="#0c2a42" /><stop offset="1" stopColor="#030a13" /></radialGradient>
          <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9f1ff" stopOpacity="0.62" /><stop offset="0.3" stopColor="#8fc6ea" stopOpacity="0.2" /><stop offset="0.7" stopColor="#8fc6ea" stopOpacity="0.2" /><stop offset="1" stopColor="#d9f1ff" stopOpacity="0.62" /></linearGradient>
          <radialGradient id="bean"><stop offset="0" stopColor="#f4fbff" stopOpacity="0.92" /><stop offset="0.6" stopColor="#bfe3f8" stopOpacity="0.8" /><stop offset="1" stopColor="#6fb0da" stopOpacity="0.62" /></radialGradient>
          <radialGradient id="glow"><stop offset="0" stopColor="#c8f1ff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#5fc6ff" stopOpacity="0.35" /><stop offset="1" stopColor="#5fc6ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="leafg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a8d8f4" stopOpacity="0.42" /><stop offset="1" stopColor="#6fb0da" stopOpacity="0.12" /></linearGradient>
          <linearGradient id="scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fe2ff" stopOpacity="0" /><stop offset="0.5" stopColor="#8fe2ff" stopOpacity="0.3" /><stop offset="1" stopColor="#8fe2ff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kotak cahaya: penjepit dan tepi filem */}
        <rect x={34} y={34} width={W - 68} height={H - 68} rx={26} fill="none" stroke="#7fc4ec" strokeWidth={3} opacity={0.4} />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M${W - 66} ${90 + i * 39}h${i % 4 ? -16 : -34}`} stroke="#9fd8f7" strokeWidth={2.4} opacity={0.5} />)}
        <g transform={`rotate(${b} 560 1140)`}>
          <Leaf x={500} y={330} r={-152} s={1.15} t={t} p={0.1} /><Leaf x={560} y={250} r={-62} s={1.05} t={t} p={0.5} /><Leaf x={520} y={300} r={-104} s={0.95} t={t} p={0.3} />
          <Leaf x={610} y={720} r={24} s={1.1} t={t} p={0.7} />
          <path d="M580 1140C560 900 600 760 566 560C548 440 530 380 512 250L526 248C548 380 572 440 590 556C626 760 590 900 614 1140Z" fill="url(#shell)" stroke="#d6efff" strokeWidth={2.4} strokeOpacity={0.6} />
          {[420, 620, 800, 960].map((y) => <ellipse key={y} cx={y === 420 ? 556 : 594} cy={y} rx={22} ry={12} fill="#d9f1ff" opacity={0.4} />)}
          <Pod x={606} y={410} r={18 + wave(t, 1, 0.3) * 2.4} s={1.32} lit={lit} />
          <Pod x={548} y={560} r={157 + wave(t, 1, 0.55) * 2.4} s={1.12} lit={lit} />
          <Pod x={636} y={630} r={33 + wave(t, 1, 0.8) * 2.4} s={1.2} lit={lit} />
          <Pod x={560} y={800} r={148 + wave(t, 1, 0.1) * 2.4} s={1.05} lit={lit} />
        </g>
        <rect x={36} y={sy - 90} width={W - 72} height={180} fill="url(#scan)" /><rect x={36} y={sy - 1.5} width={W - 72} height={3} fill="#c8f4ff" opacity={0.8} />
        {Array.from({length: 150}, (_, i) => { const r = mulberry32(i + 500), k = 1 + Math.floor(r() * 3); return <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 1.8} fill="#d8f1ff" opacity={0.18 + 0.16 * wave(t, k, r())} />; })}
        {Array.from({length: 5}, (_, i) => { const p = pulse(t, i / 5, 0.12); return <circle key={i} cx={1500 + i * 60} cy={980} r={7} fill="#9fe6ff" opacity={0.25 + p * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
