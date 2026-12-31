import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Soft 3D pastel: bekas fon telinga atas podium; gelombang bunyi biru dari fon dipintas gelombang coral dari luar. */
export const Y328EarbudIntercept: React.FC = () => {
  const t = useT(), lift = 14 * wave(t, 1), lid = 4 * wave(t, 1, 0.2);
  const Bud: React.FC<{x: number; y: number; f: number; r: number}> = ({x, y, f, r}) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${f} 1)`}>
      <path d="M-20 10C-24 80 -18 170 -10 202Q6 220 22 202C32 150 34 70 30 10Z" fill="url(#st)" /><path d="M-10 198Q6 214 22 198L21 184Q6 196 -10 184Z" fill="#9aa6bd" />
      <ellipse cx={-8} cy={-14} rx={76} ry={66} fill="url(#wh)" /><ellipse cx={-66} cy={-8} rx={34} ry={42} fill="url(#ti)" transform="rotate(-12 -66 -8)" /><ellipse cx={-80} cy={-4} rx={15} ry={25} fill="#4b5876" transform="rotate(-12 -80 -4)" />{[-10, 0, 10].map((k) => <circle key={k} cx={-81} cy={-4 + k} r={2.6} fill="#1f2942" />)}
      <ellipse cx={22} cy={-26} rx={17} ry={8} fill="#5f6c88" transform="rotate(38 22 -26)" /><ellipse cx={-24} cy={-50} rx={32} ry={11} fill="#fff" opacity={0.95} transform="rotate(-16 -24 -50)" />
    </g>
  );
  const rings = (cx: number, cy: number, a0: number, a1: number, c: string, n: number, ph: number, zig: number) => Array.from({length: n}, (_, i) => { const k = (t * 2 + i / n + ph) % 1, r = 110 + k * 520, m = 44; return <path key={i} d={Array.from({length: m + 1}, (_, j) => { const a = a0 + ((a1 - a0) * j) / m, q = r + zig * Math.sin(j * 1.5) * (0.4 + k); return `${j ? 'L' : 'M'}${(cx + Math.cos(a) * q).toFixed(1)} ${(cy + Math.sin(a) * q).toFixed(1)}`; }).join('')} fill="none" stroke={c} strokeWidth={15 - 9 * k} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(Math.PI * k) * 0.85} />; });
  return (
    <AbsoluteFill style={{background: '#cfe6f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0f7" /><stop offset="0.7" stopColor="#e4f1fa" /><stop offset="1" stopColor="#f7e6e1" /></linearGradient>
          <radialGradient id="wh" cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#eef2f8" /><stop offset="1" stopColor="#a9b6cf" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c2ccdf" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#a3b0ca" /></linearGradient>
          <radialGradient id="ti" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffc9bb" /><stop offset="1" stopColor="#ee7f6c" /></radialGradient>
          <linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#edf1f8" /><stop offset="1" stopColor="#aebad2" /></linearGradient>
          <linearGradient id="ins" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8c9bb8" /><stop offset="1" stopColor="#d5ddeb" /></linearGradient>
          <linearGradient id="pd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6a998" /><stop offset="0.4" stopColor="#ffd0c4" /><stop offset="1" stopColor="#df8573" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#6b4a5c" stopOpacity="0.5" /><stop offset="1" stopColor="#6b4a5c" stopOpacity="0" /></radialGradient><radialGradient id="sph" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff9d8d" /><stop offset="1" stopColor="#d9405a" /></radialGradient><radialGradient id="sp2" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8fc2e8" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={620} cy={500} r={430} fill="#fff" opacity={0.4} /><circle cx={620} cy={500} r={330} fill="#fff" opacity={0.35} />
        <path d="M0 850Q960 800 1920 850V1080H0Z" fill="#f7ddd5" />
        {/* gelombang */}
        {rings(620, 430, -0.85, 0.75, '#4ba3e3', 5, 0, 0)}{rings(620, 430, Math.PI - 0.7, Math.PI + 0.8, '#4ba3e3', 5, 0, 0)}
        {rings(1650, 340, Math.PI - 0.95, Math.PI + 0.62, '#ee5b62', 5, 0.1, 13)}
        {/* sfera pengintip */}
        <g transform={`translate(1650 ${340 - lift})`}><ellipse cy={560 + lift} rx={150} ry={26} fill="url(#sh)" /><circle r={84} fill="url(#sph)" /><ellipse cx={-26} cy={-36} rx={24} ry={15} fill="#fff" opacity={0.7} transform="rotate(-30 -26 -36)" />{[0, 1, 2].map((i) => <g key={i} transform={`rotate(${i * 120 + t * 360})`}><path d="M0 -80V-128" stroke="#b52f4a" strokeWidth={11} strokeLinecap="round" /><circle cy={-136} r={16} fill="url(#sph)" /></g>)}<ellipse rx={36} ry={36} fill="#7d1a35" /><circle r={18 + 4 * wave(t, 6)} fill="#ffd9d2" /></g>
        {/* podium */}
        <ellipse cx={640} cy={1010} rx={520} ry={54} fill="url(#sh)" /><path d="M230 836V950A390 74 0 0 0 1010 950V836Z" fill="url(#pd)" /><ellipse cx={620} cy={836} rx={390} ry={74} fill="#ffdcd2" /><ellipse cx={620} cy={832} rx={352} ry={62} fill="#ffe9e2" />
        <ellipse cx={620} cy={842} rx={280} ry={40} fill="url(#sh)" />
        {/* bekas: penutup, dalam, badan */}
        <g transform={`rotate(${-lid * 0.4} 620 610)`}><path d="M400 604C392 430 440 380 620 380S848 430 840 604Z" fill="url(#cs)" /><path d="M428 604C424 460 470 414 620 414S816 460 812 604Z" fill="url(#ins)" /></g>
        <ellipse cx={620} cy={622} rx={220} ry={32} fill="#8c9bb8" /><ellipse cx={530} cy={624} rx={50} ry={15} fill="#4b5876" /><ellipse cx={710} cy={624} rx={50} ry={15} fill="#4b5876" />
        <Bud x={530} y={450 - lift * 1.6} f={1} r={-5} /><Bud x={710} y={450 + lift * 1.6} f={-1} r={5} />
        <path d="M400 622A220 32 0 0 0 840 622C848 790 810 850 620 850S392 790 400 622Z" fill="url(#cs)" /><path d="M400 622A220 32 0 0 0 840 622" stroke="#fff" strokeWidth={5} fill="none" /><path d="M432 690C436 780 480 820 560 832" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.75} />
        <circle cx={620} cy={742} r={12} fill={wave(t, 3) > 0 ? '#ee5b62' : '#f8b6b0'} />
        {/* bebola kecil */}
        {[[180, 240, 36, 0], [1010, 180, 26, 0.3], [1250, 700, 30, 0.6], [1820, 720, 22, 0.8], [90, 690, 24, 0.5]].map(([x, y, r, p], i) => <g key={i} transform={`translate(${x} ${y + 24 * wave(t, 1, p)})`}><circle r={r} fill={i % 2 ? 'url(#ti)' : 'url(#sp2)'} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
