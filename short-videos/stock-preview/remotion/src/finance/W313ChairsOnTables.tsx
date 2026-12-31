import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Restoran tutup pada malam hujan: kerusi terbalik di atas meja sebagai siluet, titisan menuruni kaca, lampu kereta lalu di luar. */
const r = mulberry32(313);
const BOK = Array.from({length: 38}, () => ({x: r() * W, y: 160 + r() * 520, s: 18 + r() * 60, c: ['#ffb45a', '#ff7a4a', '#7fc4ff', '#ffd98a', '#5a8fd8'][Math.floor(r() * 5)], p: r(), o: 0.12 + r() * 0.3}));
const DROP = Array.from({length: 90}, () => ({x: r() * W, y: r() * 800, s: 2 + r() * 5}));
const RUN = Array.from({length: 26}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), l: 60 + r() * 150, s: 4 + r() * 4, w: r()}));
const K = '#0a0d18';
const Chair: React.FC<{x: number; s?: number}> = ({x, s = 1}) => <g transform={`translate(${x} 0) scale(${s} 1)`}><path d="M-62 -4C-66 -22 66 -22 62 -4Z" fill={K} /><g stroke={K} fill="none" strokeLinecap="round"><path d="M-50 -14L-66 -190M46 -14L66 -196M-22 -16L-34 -176M20 -16L34 -180" strokeWidth={11} /><path d="M-58 -96C-20 -84 20 -84 58 -98" strokeWidth={7} /><path d="M54 0C70 40 74 110 66 150M30 0C44 40 48 110 42 150" strokeWidth={9} /><path d="M36 146C46 160 62 160 70 146" strokeWidth={10} /><path d="M43 60H68M46 100H70" strokeWidth={6} /></g></g>;
const Table: React.FC<{x: number; y: number; s: number; f: string}> = ({x, y, s, f}) => <g transform={`translate(${x} ${y}) scale(${s})`}><g><Chair x={-88} s={-1} /><Chair x={88} /></g><rect x={-190} y={-4} width={380} height={18} rx={8} fill={K} /><path d="M-190 -4H190" stroke={f} strokeWidth={3} opacity={0.7} /><path d="M-12 14H12L16 330H-16Z" fill={K} /><path d="M-90 344C-60 322 60 322 90 344Z" fill={K} /></g>;
export const W313ChairsOnTables: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#101a33'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b313" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2c55" /><stop offset=".55" stopColor="#365488" /><stop offset=".8" stopColor="#8a6a78" /></linearGradient><radialGradient id="c313"><stop offset="0" stopColor="#fff2c8" stopOpacity=".95" /><stop offset=".25" stopColor="#ffd07a" stopOpacity=".5" /><stop offset="1" stopColor="#ffb050" stopOpacity="0" /></radialGradient><linearGradient id="f313" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5475" /><stop offset=".35" stopColor="#1b2138" /><stop offset="1" stopColor="#090b14" /></linearGradient><linearGradient id="r313" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe4ff" stopOpacity="0" /><stop offset="1" stopColor="#cfe4ff" stopOpacity=".6" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b313)" />
      {[[60, 250], [330, 330], [560, 200], [860, 300], [1120, 230], [1400, 340], [1640, 210]].map(([x, y], i) => <rect key={i} x={x} y={y} width={210} height={520} fill="#14213f" opacity={0.6} />)}
      {BOK.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s} fill={b.c} opacity={b.o * (0.75 + 0.25 * wave(t, 2, b.p))} />)}
      {[0, 0.5].map((p, i) => { const q = (t + p) % 1, x = i ? W + 400 - q * (W + 800) : -400 + q * (W + 800); return <g key={i} opacity={0.9}>{[0, 90].map((d) => <circle key={d} cx={x + d} cy={690 + i * 14} r={i ? 90 : 150} fill={i ? '#ff4a3c' : 'url(#c313)'} opacity={i ? 0.35 : 1} />)}</g>; })}
      {DROP.map((d, i) => <g key={i}><circle cx={d.x} cy={d.y} r={d.s} fill="#dcebff" opacity={0.3} /><circle cx={d.x - d.s * 0.3} cy={d.y - d.s * 0.3} r={d.s * 0.35} fill="#fff" opacity={0.7} /></g>)}
      {RUN.map((d, i) => { const q = (t * d.k + d.p) % 1, y = -200 + q * 1140 + 40 * Math.sin(q * 12 + i) * 0.5; return <g key={i} transform={`translate(${d.x + 9 * Math.sin(q * 9 + i)} ${y})`}><rect x={-d.s * 0.45} y={-d.l} width={d.s * 0.9} height={d.l} fill="url(#r313)" /><ellipse rx={d.s} ry={d.s * 1.5} fill="#e7f2ff" opacity={0.85} /></g>; })}
      <rect y={800} width={W} height={280} fill="url(#f313)" />
      {/* pantulan cahaya di lantai */}
      {(() => { const x = -400 + t * (W + 800); return <ellipse cx={x} cy={880} rx={340} ry={70} fill="url(#c313)" opacity={0.6} />; })()}
      {/* bingkai tingkap */}
      <g fill={K}>{[0, 620, 1270, 1890].map((x) => <rect key={x} x={x} width={30} height={812} />)}<rect width={W} height={34} /><rect y={150} width={W} height={16} /><rect y={780} width={W} height={34} /></g><path d="M0 782H1920" stroke="#9fb6e6" strokeWidth={3} opacity={0.5} />
      <path d={`M0 34H1920V${70}${Array.from({length: 12}, (_, i) => `a80 ${44 + 3 * wave(t, 1, i * 0.1)} 0 0 1 -160 0`).join('')}Z`} fill="#070912" />
      <Table x={420} y={650} s={0.78} f="#ffce86" /><Table x={960} y={640} s={0.74} f="#ffce86" /><Table x={1500} y={650} s={0.78} f="#ffce86" /><Table x={150} y={700} s={1.12} f="#ffb765" /><Table x={1230} y={704} s={1.14} f="#ffb765" /><Table x={1830} y={712} s={1.12} f="#ffb765" />
    </svg></AbsoluteFill>
  );
};
