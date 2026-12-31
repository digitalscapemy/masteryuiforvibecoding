import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jaring tebar dari atas: terbang dari sudut, mengembang jadi bulatan penuh, mencecah air lalu menguncup semula. */
const C = {x: 1130, y: 560}, SP = 32, RG = 13;
const e = (v: number) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
const r = mulberry32(38);
const FISH = Array.from({length: 13}, () => ({a: r() * TAU, d: 90 + r() * 330, s: 0.7 + r() * 0.6, ph: r()}));
export const F344CastNet: React.FC = () => {
  const t = (useT() + 0.25) % 1; // frame 0 = jaring sedang mengembang
  // 0-.3 terbang+kembang, .3-.42 jatuh, .42-.6 di air, .6-.95 ditarik kuncup dan balik ke sudut
  const open = e(t / 0.3) * (1 - e((t - 0.58) / 0.34)), fly = e(t / 0.3) * (1 - e((t - 0.64) / 0.33)), alt = 1 - e((t - 0.24) / 0.16) * (1 - e((t - 0.6) / 0.3)), wet = 1 - alt;
  const cx = 2060 + (C.x - 2060) * fly, cy = -150 + (C.y + 150) * fly, spin = 0.9 * open + 0.3 * wave(t, 1) * 0.2, R = 40 + 430 * open;
  const P = (i: number, j: number) => { const u = j / RG, a = (i / SP) * TAU + spin * (1.1 - u * 0.5) + 0.02 * Math.sin(TAU * (3 * t + i / 8)); const flare = 1 + 0.09 * (1 - wet) * Math.sin((i / SP) * TAU * 8 + TAU * 4 * t) * u * open, rr = R * Math.pow(u, 0.92) * flare; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * (0.94 + 0.06 * wet)] as const; };
  const f = (p: readonly [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const mesh = (col: string, w: number, o: number, tr?: string) => (
    <g stroke={col} fill="none" opacity={o} transform={tr} strokeLinejoin="round">
      {/* jaring belah ketupat: dua set lingkaran serong */}
      {[1, -1].map((s) => Array.from({length: SP}, (_, i) => <path key={`${s}${i}`} d={`M${Array.from({length: RG + 1}, (_, j) => f(P(i + (s * j) / 2, j))).join('L')}`} strokeWidth={w} />))}
      <path d={`M${Array.from({length: SP * 2 + 1}, (_, i) => f(P(i / 2, RG))).join('L')}`} strokeWidth={w * 3} />
    </g>
  );
  const hit = t > 0.36 && t < 0.72 ? (t - 0.36) / 0.36 : -1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#4f7f5c'}}>
      <defs>
        <radialGradient id="w" cx="0.4" cy="0.4" r="0.85"><stop offset="0" stopColor="#9cc79a" /><stop offset="0.5" stopColor="#5c9474" /><stop offset="1" stopColor="#2a5a52" /></radialGradient>
        <radialGradient id="nt"><stop offset="0" stopColor="#fff" stopOpacity="0.18" /><stop offset="1" stopColor="#fff" stopOpacity="0.03" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#w)" />
      {/* riak geometri tenang */}
      {Array.from({length: 13}, (_, j) => <path key={j} d={`M-40 ${40 + j * 88}` + Array.from({length: 50}, (_, i) => `L${-40 + i * 42} ${(40 + j * 88 + 9 * Math.sin(TAU * (i / 9 - (1 + (j % 2)) * t + j * 0.21))).toFixed(1)}`).join('')} stroke="#d5edc9" strokeWidth={3} fill="none" opacity={0.22} />)}
      {/* ikan berselerak apabila bayang jaring datang */}
      {FISH.map((q, i) => { const sc = e((t - 0.2) / 0.2) * (1 - e((t - 0.7) / 0.28)), a = q.a + 0.5 * Math.sin(TAU * (t + q.ph)), d = q.d + sc * 330, x = C.x + Math.cos(a) * d, y = C.y + Math.sin(a) * d * 0.9, h = (a * 180) / Math.PI + (sc > 0.02 && t < 0.5 ? 0 : 90 * (1 - sc)), w = wave(t, 10, q.ph) * 9; return <g key={i} transform={`translate(${x} ${y}) rotate(${h}) scale(${q.s})`}><path d={`M58 0C40 -20 -8 -20 -40 -5L-72 ${-18 + w}L-62 ${w}L-72 ${18 + w}L-40 5C-8 20 40 20 58 0Z`} fill="#173f3c" opacity={0.62} /><path d="M40 -3C20 -10 -10 -9 -30 -2" stroke="#b9dcae" strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" /></g>; })}
      {/* daun teratai di penjuru kiri */}
      {[[150, 930, 130, 20], [330, 1020, 90, 200], [90, 740, 80, 100], [1840, 950, 110, 300]].map(([x, y, R0, a], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.2) * 8} ${y + wave(t, 1, i * 0.2 + 0.25) * 6}) rotate(${a + wave(t, 1, i * 0.3) * 6})`}><circle r={R0} fill="#173f3c" opacity={0.35} cx={10} cy={-16} /><path d={`M0 0L${R0} ${-R0 * 0.16}A${R0} ${R0} 0 1 0 ${R0} ${R0 * 0.16}Z`} fill={i % 2 ? '#8fbf5a' : '#74a84c'} />{Array.from({length: 11}, (_, k) => { const q = 0.4 + (k / 10) * (TAU - 0.8); return <path key={k} d={`M0 0L${Math.cos(q) * R0 * 0.9} ${Math.sin(q) * R0 * 0.9}`} stroke="#cfe89a" strokeWidth={3} />; })}</g>)}
      {/* bayang jaring di air */}
      {mesh('#12332f', 3, 0.34 * (0.25 + 0.75 * open), `translate(${-70 * alt - 8} ${110 * alt + 10})`)}
      {/* gelang percikan ketika mencecah */}
      {hit >= 0 && [0, 0.12, 0.24].map((o, k) => { const v = Math.max(0, hit - o) / (1 - o); return v > 0 ? <circle key={k} cx={C.x} cy={C.y} r={450 + v * 330} fill="none" stroke="#f1ffe6" strokeWidth={13 * (1 - v)} opacity={(1 - v) * Math.min(1, v * 7)} /> : null; })}
      {hit >= 0 && hit < 0.5 && Array.from({length: SP * 2}, (_, i) => { const v = hit / 0.5, a = (i / (SP * 2)) * TAU, d = 460 + v * (70 + (i % 5) * 16); return <circle key={i} cx={C.x + Math.cos(a) * d} cy={C.y + Math.sin(a) * d} r={(9 + (i % 3) * 4) * Math.sin(Math.PI * v)} fill="#f1ffe6" />; })}
      <path d={`M${Array.from({length: SP + 1}, (_, i) => f(P(i, RG))).join('L')}Z`} fill="url(#nt)" />
      {/* tali tarik */}
      <path d={`M${cx} ${cy}Q${(cx + 2000) / 2 + 60 * Math.sin(TAU * 2 * t)} ${(cy - 80) / 2 + 130 * (1 - wet) + 40} 1990 -70`} stroke="#fff6dc" strokeWidth={7} fill="none" strokeDasharray="15 5" />
      {mesh('#fffaf0', 3.4, 0.95)}
      {/* pemberat rantai di bibir jaring */}
      {Array.from({length: SP * 2}, (_, i) => { const p = P(i / 2, RG); return <g key={i}><circle cx={p[0]} cy={p[1]} r={8.5} fill="#33444a" /><circle cx={p[0] - 2.5} cy={p[1] - 2.5} r={3} fill="#c9d6d2" /></g>; })}
      <circle cx={cx} cy={cy} r={17} fill="#d9653a" /><circle cx={cx - 5} cy={cy - 5} r={5} fill="#ffc9a8" />
    </svg>
  );
};
