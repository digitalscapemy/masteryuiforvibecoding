import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: keratan perut mengaduk asid hijau lemon dengan makanan plastisin. Dinding mengecut bergilir. */
const r = mulberry32(41);
const BUB = Array.from({length: 26}, () => ({x: -210 + r() * 420, p: r(), s: 9 + r() * 22, k: 1 + Math.floor(r() * 2)}));
const FOOD = [{c: '#e4483f', k: 0}, {c: '#f2b233', k: 1}, {c: '#7ab648', k: 2}, {c: '#c98a55', k: 3}, {c: '#f2b233', k: 1}, {c: '#e4483f', k: 0}, {c: '#7ab648', k: 2}].map((f, i) => ({...f, p: i / 7, d: 0.55 + r() * 0.42}));
const DENT = Array.from({length: 26}, () => ({x: r() * W, y: r() * H, a: r() * 180}));
type Q = [number, number];
const BASE: Q[] = [[-70, -300], [-150, -318], [-236, -262], [-292, -150], [-300, -10], [-252, 130], [-150, 226], [-10, 262], [130, 236], [240, 168], [330, 146], [352, 92], [306, 48], [212, 70], [130, 108], [40, 92], [0, 10], [-10, -110], [-14, -230], [-20, -300]];
const smooth = (p: Q[]) => {let d = ''; const n = p.length; for (let i = 0; i < n; i++) {const a = p[i], b = p[(i + 1) % n], m: Q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`;} const a = p[0], b = p[1]; return d + `Q${a[0]} ${a[1]} ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}Z`;};

export const D210StomachClay: React.FC = () => {
  const t = useT();
  const wall = (e: number) => smooth(BASE.map(([x, y], i) => {
    const q = Math.max(0, Math.sin(TAU * (3 * t - i / 9))) ** 2 * (i > 2 && i < 17 ? 26 : 3), cx = -70, cy = 40, d = Math.hypot(x - cx, y - cy);
    const k = (d - q - e) / d; return [cx + (x - cx) * k, cy + (y - cy) * k] as Q;
  }));
  const out = wall(-46), inn = wall(0), lvl = -40;
  return (
    <AbsoluteFill style={{background: '#ffd9c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6d3" /><stop offset="1" stopColor="#fdb9a4" /></linearGradient>
          <radialGradient id="w" cx="0.3" cy="0.22" r="0.95"><stop offset="0" stopColor="#ffa89f" /><stop offset="0.5" stopColor="#ef7376" /><stop offset="1" stopColor="#b63f56" /></radialGradient>
          <radialGradient id="i" cx="0.5" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd0bd" /><stop offset="1" stopColor="#e98d85" /></radialGradient>
          <linearGradient id="ac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9ef5e" /><stop offset="1" stopColor="#7fb52c" /></linearGradient>
          <radialGradient id="bu" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#ecfa9c" /><stop offset="1" stopColor="#a5cf3f" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8c3a3e" stopOpacity="0.5" /><stop offset="1" stopColor="#8c3a3e" stopOpacity="0" /></radialGradient>
          <clipPath id="c"><path d={inn} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 860C500 826 1300 830 1920 856V1080H0Z" fill="#f7a48f" /><path d="M0 860C500 826 1300 830 1920 856" stroke="#ffd4bf" strokeWidth={8} fill="none" />
        {DENT.map((d, i) => <path key={i} d="M-26 0Q0 -9 26 0" transform={`translate(${d.x} ${d.y}) rotate(${d.a})`} stroke="#c96a5c" strokeWidth={5} opacity={0.13} fill="none" strokeLinecap="round" />)}
        <ellipse cx={740} cy={940} rx={560} ry={50} fill="url(#sh)" />
        <g transform="translate(720 520) scale(1.36)">
          <path d="" fill="#c9505f" /><path d="M-104 -420C-98 -370 -98 -330 -112 -262H-6C-2 -330 4 -380 6 -420Z" fill="url(#w)" /><path d="M-72 -420C-70 -360 -68 -330 -62 -262H-20C-22 -330 -26 -370 -30 -420Z" fill="#8f2f48" />
          <path d="M300 96C380 84 420 130 424 200C426 250 410 290 420 340" stroke="#b63f56" strokeWidth={104} fill="none" strokeLinecap="round" /><path d="M300 90C380 78 420 124 424 196C426 246 410 286 420 336" stroke="#f0787a" strokeWidth={84} fill="none" strokeLinecap="round" /><path d="M310 64C396 60 444 110 446 190" stroke="#ffc0b4" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75} />
          <path d={out} fill="url(#w)" /><path d={inn} fill="#8f2f48" transform="translate(4 6)" /><path d={inn} fill="url(#i)" />
          <g clipPath="url(#c)">
            {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-300 + i * 70} -330C${-330 + i * 76 + wave(t, 3, i * 0.1) * 8} -150 ${-250 + i * 60} 0 ${-190 + i * 66} 240`} stroke="#d97572" strokeWidth={18} opacity={0.45} fill="none" strokeLinecap="round" />)}
            <path d={'M-360 300V' + (lvl) + Array.from({length: 25}, (_, i) => {const x = -360 + i * 31; return `L${x} ${(lvl + wave(t, 3, x / 330) * 17 + wave(t, 5, -x / 190) * 7).toFixed(1)}`;}).join('') + 'V300Z'} fill="url(#ac)" />
            <path d={'M' + Array.from({length: 25}, (_, i) => {const x = -360 + i * 31; return `${x} ${(lvl + wave(t, 3, x / 330) * 17 + wave(t, 5, -x / 190) * 7).toFixed(1)}`;}).join('L')} stroke="#f7ffc4" strokeWidth={9} fill="none" />
            {FOOD.map((f, i) => {
              const a = TAU * (t * 2 + f.p), x = -96 + Math.cos(a) * 128 * f.d, y = 82 + Math.sin(a) * 92 * f.d;
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${360 * (t * (i % 2 ? 2 : -2)) + i * 40}) scale(0.9)`}>
                  <g transform="translate(4 6)" opacity={0.25} fill="#33520c"><circle r={32} /></g>
                  {f.k === 0 && <><circle r={33} fill={f.c} /><circle r={24} fill="#f58a72" />{[0, 1, 2, 3].map((q) => <ellipse key={q} rx={6} ry={9} cy={-13} transform={`rotate(${q * 90 + 45})`} fill="#ffe3a8" />)}</>}
                  {f.k === 1 && <><path d="M0 -38L36 26H-36Z" fill={f.c} strokeLinejoin="round" stroke="#d18f1c" strokeWidth={8} /><circle cx={-6} cy={8} r={7} fill="#c97f14" /><circle cx={12} cy={-6} r={5} fill="#c97f14" /></>}
                  {f.k === 2 && <><path d="M-6 40V6h12V40Z" fill="#a5d36a" stroke="#a5d36a" strokeWidth={8} strokeLinejoin="round" />{[[-20, 0], [0, -18], [20, 0]].map(([x2, y2], q) => <circle key={q} cx={x2} cy={y2} r={19} fill={f.c} />)}<circle cx={-6} cy={-22} r={6} fill="#b8e07f" /></>}
                  {f.k === 3 && <><rect x={-32} y={-26} width={64} height={54} rx={15} fill={f.c} /><rect x={-24} y={-18} width={48} height={38} rx={10} fill="#f6dba8" /></>}
                  <ellipse cx={-10} cy={-18} rx={10} ry={5} fill="#fff" opacity={0.45} transform="rotate(-30)" />
                </g>
              );
            })}
            {BUB.map((b, i) => {const u = (t * b.k * 2 + b.p) % 1; return <circle key={i} cx={b.x + wave(t, 3, b.p) * 9} cy={246 - u * 290} r={b.s * Math.min(1, u * 4) * (u > 0.94 ? (1 - u) / 0.06 : 1)} fill="url(#bu)" opacity={0.9} />;})}
          </g>
          <path d="M-306 -196C-346 -110 -354 20 -318 110" stroke="#ffd0c6" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.75} transform={`translate(${Math.max(0, wave(t, 3, -0.4)) ** 2 * 22} 0)`} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
