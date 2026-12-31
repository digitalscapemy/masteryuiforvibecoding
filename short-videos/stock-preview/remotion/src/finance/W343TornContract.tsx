import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kertas timbul: kontrak putih koyak dari atas ke bawah, dua bahagian berpisah memperlihatkan merah, kemudian bercantum semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(343), N = 46, T0 = -430, BH = 860;
const JG = Array.from({length: N + 1}, (_, i) => ({y: T0 + (BH * i) / N, x: 26 * Math.sin(i * 0.37) + 16 * Math.sin(i * 1.3 + 1) + (r() - 0.5) * 22, f: 7 + r() * 13}));
const FIB = Array.from({length: 180}, () => ({x: r() * W, y: r() * H, l: 10 + r() * 34, a: r() * 180}));
const Ink: React.FC = () => <g>
  <rect x={-60} y={-370} width={120} height={120} rx={60} fill="#f3efe9" /><circle cy={-310} r={60} fill="none" stroke="#c9c1b6" strokeWidth={5} /><path d="M-26 -310l18 20 36 -42" fill="none" stroke="#c9c1b6" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  {[-200, -166, -132, -76, -42, -8, 26, 82, 116].map((y, i) => <g key={y}><rect x={-250} y={y} width={[500, 460, 330, 500, 480, 500, 260, 500, 390][i]} height={13} rx={6.5} fill="#d3cbc0" /><rect x={-250} y={y + 9} width={[500, 460, 330, 500, 480, 500, 260, 500, 390][i]} height={5} rx={2.5} fill="#fff" /></g>)}
  <g fill="none" strokeLinecap="round"><path d="M-250 300H-50M50 300H250" stroke="#b9b0a4" strokeWidth={5} /><path d="M-236 286C-210 210 -190 220 -196 270S-160 250 -150 236S-146 290 -120 266S-90 240 -64 262" stroke="#d63b35" strokeWidth={8} /><path d="M66 282C96 262 90 226 106 236S104 290 130 270S150 230 166 246S176 286 236 250" stroke="#d63b35" strokeWidth={8} /></g></g>;
export const W343TornContract: React.FC = () => {
  const t = useT(), rip = ss((t - 0.08) / 0.24), mend = ss((t - 0.7) / 0.24), open = ss((t - 0.12) / 0.34) * (1 - mend), bre = 6 * wave(t, 1) * open, tip = mend > 0 ? 1 - mend : rip;
  const L = (s: number) => { const e = (y: number) => s; const pts = JG.map((q) => { const y = (q.y - T0) / BH, torn = y < tip * 1.02 ? 1 : 0; void e; return {x: q.x, y: q.y, f: torn * q.f}; }); return pts; };
  const half = (s: number) => { const p = L(s); return `M${s * 330} ${T0}L${p.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('L')}L${s * 330} ${T0 + BH}Z`; };
  const edge = (s: number) => { const p = L(s); return `M${p.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('L')}L${[...p].reverse().map((q) => `${(q.x - s * (q.f + 3) * 1).toFixed(1)} ${q.y.toFixed(1)}`).join('L')}Z`; };
  return (
    <AbsoluteFill style={{background: '#d63b35'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b343" cx=".45" cy=".4" r=".8"><stop offset="0" stopColor="#ec5a4e" /><stop offset=".6" stopColor="#cf3530" /><stop offset="1" stopColor="#8d1b20" /></radialGradient><linearGradient id="p343" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ece6dc" /></linearGradient>{[-1, 1].map((s) => <clipPath key={s} id={`h343${s + 1}`}><path d={half(s)} /></clipPath>)}</defs>
      <rect width={W} height={H} fill="url(#b343)" />
      {/* lapisan kertas merah timbul berbentuk retak sepusat */}
      {[0, 1, 2, 3, 4].map((i) => { const g = 760 - i * 120 - open * 40 * (4 - i) * 0.3; return <g key={i}><rect x={960 - g * 1.25} y={540 - g * 0.72} width={g * 2.5} height={g * 1.44} rx={60} fill="#5f0d14" opacity={0.2} transform="translate(9 13)" /><rect x={960 - g * 1.25} y={540 - g * 0.72} width={g * 2.5} height={g * 1.44} rx={60} fill={['#c4302d', '#cd3732', '#d64139', '#df4c41', '#e8584b'][i]} transform={`rotate(${(i - 2) * 0.6 * wave(t, 1, i * 0.15)} 960 540)`} /></g>; })}
      {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${f.l / 2} 5 ${f.l} 0`} transform={`rotate(${f.a} ${f.x} ${f.y})`} stroke="#fff" strokeWidth={1.5} opacity={0.13} fill="none" />)}
      {tip < 0.001 && <g transform="translate(960 540)"><path d={`M-330 ${T0}H330V${T0 + BH}H-330Z`} fill="#4d0a10" opacity={0.34} transform="translate(12 18)" /><path d={`M-330 ${T0}H330V${T0 + BH}H-330Z`} fill="url(#p343)" /><Ink /><path d={`M-330 ${T0}V${T0 + BH}`} stroke="#fff" strokeWidth={9} /><path d={`M326 ${T0}V${T0 + BH}`} stroke="#cfc6b8" strokeWidth={5} /></g>}
      {tip >= 0.001 && [-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * (open * 270 + bre)} ${540 + open * 26}) rotate(${s * open * 11} ${s * 160} 430)`}>
        <path d={half(s)} fill="#4d0a10" opacity={s < 0 ? 0.34 : 0.34 * Math.min(1, open * 5)} transform={`translate(${12 + open * 10} ${18 + open * 16})`} /><path d={edge(s)} fill="#fffdf8" stroke="#d9d0c2" strokeWidth={1.5} /><path d={half(s)} fill="url(#p343)" />
        <g clipPath={`url(#h343${s + 1})`}><Ink /><path d={`M${s * 330} ${T0}V${T0 + BH}`} stroke={s < 0 ? '#fff' : '#cfc6b8'} strokeWidth={9} /></g></g>)}
      {/* serpihan kertas */}
      {Array.from({length: 18}, (_, i) => { const q = (t - 0.12 - (i / 18) * 0.18) / 0.36; if (q <= 0 || q >= 1) return null; return <path key={i} transform={`translate(${960 + (i % 2 ? 1 : -1) * q * (40 + (i * 53) % 160)} ${130 + (i / 18) * 720 + q * q * 300 - q * 60}) rotate(${q * 500 * (i % 2 ? 1 : -1)}) scale(${Math.min(1, (1 - q) * 4)})`} d="M-9 -6L7 -9L11 5L-5 9Z" fill="#fffdf8" />; })}
    </svg></AbsoluteFill>
  );
};
