import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dakwat: skrol rekod tanpa hujung terburai turun gunung seperti air terjun. */
const R = mulberry32(212);
// garis tengah skrol: y dari puncak ke kolam, x lengkung, lebar membesar
const C = (v: number) => { const y = 150 + 800 * v; return {x: 600 + 46 * Math.sin(v * 7.2) * v + 40 * v, y, w: 46 + 118 * v ** 1.2}; };
const MARK = Array.from({length: 84}, (_, i) => ({p: i / 84, l: 0.35 + R() * 0.5, o: R(), red: i % 14 === 5}));
const ridge = (seed: number, x0: number, y0: number, w: number, h: number) => { const r = mulberry32(seed); const n = 34; return `M${x0} 1080L` + Array.from({length: n + 1}, (_, i) => { const u = i / n, e = 1 - Math.abs(u * 2 - 1) ** 1.35; return `${(x0 + w * u).toFixed(0)} ${(y0 + h * (1 - e) + (r() - 0.5) * h * 0.09 * (0.4 + e)).toFixed(0)}`; }).join('L') + `L${x0 + w} 1080Z`; };
const STROKES = Array.from({length: 150}, () => { const s = R() > 0.5 ? 1 : -1, v = R(); return {x: 600 + s * (70 + v * 90 + R() * (60 + 330 * v)), y: 170 + v * 640, l: 40 + R() * 120, w: 3 + R() * 13, o: 0.12 + R() * 0.4, s}; });
const SPL = Array.from({length: 90}, () => ({x: R() * W, y: R() * H, r: R() * 5}));
const PINE = Array.from({length: 9}, (_, i) => ({x: 850 + i * 24 + R() * 30, y: 705 + i * 22, s: 0.6 + R() * 0.6}));

export const Y212ScrollFall: React.FC = () => {
  const t = useT();
  const side = (s: number) => Array.from({length: 41}, (_, i) => { const v = i / 40, c = C(v); return `${(c.x + s * c.w + 6 * v * wave(t, 2, -v * 2 + (s > 0 ? 0.1 : 0))).toFixed(1)} ${c.y.toFixed(1)}`; });
  const L = side(-1), RR = side(1);
  return (
    <AbsoluteFill style={{background: '#f1e8d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#f9f3e6" /><stop offset="0.7" stopColor="#efe4cf" /><stop offset="1" stopColor="#d8c8ab" /></radialGradient>
          {[['m1', '#8d9298', 0.5], ['m2', '#5d646d', 0.72], ['m3', '#23282f', 0.95]].map(([id, c, o]) => <linearGradient key={id as string} id={id as string} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c as string} stopOpacity={o as number} /><stop offset="0.55" stopColor={c as string} stopOpacity={(o as number) * 0.5} /><stop offset="0.95" stopColor={c as string} stopOpacity="0.02" /></linearGradient>)}
          <linearGradient id="sc" x1="0" x2="1"><stop offset="0" stopColor="#d9ccb0" /><stop offset="0.2" stopColor="#fffdf5" /><stop offset="0.7" stopColor="#fff9ea" /><stop offset="1" stopColor="#cfc0a0" /></linearGradient>
          <radialGradient id="ms"><stop offset="0" stopColor="#f6eede" stopOpacity="0.96" /><stop offset="0.6" stopColor="#f4ebda" stopOpacity="0.55" /><stop offset="1" stopColor="#f4ebda" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />
        <circle cx={1460} cy={270} r={112} fill="#b5402c" opacity={0.86} /><circle cx={1468} cy={276} r={106} fill="none" stroke="#f1e8d6" strokeWidth={3} opacity={0.4} />
        <path d={ridge(3, 900, 520, 1150, 560)} fill="url(#m1)" /><path d={ridge(9, -420, 400, 900, 640)} fill="url(#m1)" /><path d={ridge(15, 1250, 640, 900, 440)} fill="url(#m1)" />
        {/* gunung utama berlapis basuhan */}
        <path d={ridge(21, 120, 120, 960, 900)} fill="url(#m2)" /><path d={ridge(27, 190, 150, 820, 900)} fill="url(#m3)" opacity={0.62} />
        {STROKES.map((s, i) => <path key={i} d={`M${s.x} ${s.y}q${s.s * 16} ${s.l * 0.5} ${s.s * 34} ${s.l}q${-s.s * 26} ${-s.l * 0.3} ${-s.s * 34} ${-s.l}`} fill="#171b21" opacity={s.o} stroke="#171b21" strokeWidth={s.w * 0.4} strokeLinejoin="round" />)}
        {/* skrol */}
        <path d={`M${L.join('L')}L${[...RR].reverse().join('L')}Z`} fill="#0d1015" opacity={0.35} transform="translate(16 8)" />
        <path d={`M${L.join('L')}L${[...RR].reverse().join('L')}Z`} fill="url(#sc)" />
        {MARK.map((m, i) => {
          const v = (m.p + t * 1) % 1, c = C(v), dx = 6 * v * wave(t, 2, -v * 2), w = c.w * 1.45, o = Math.min(1, v * 12) * Math.min(1, (1 - v) * 9);
          return <path key={i} d={`M${c.x - w / 2 + dx} ${c.y}q${w * m.l * 0.5} ${2 + 5 * v} ${w * m.l} 0`} stroke={m.red ? '#b5402c' : '#22272e'} strokeWidth={2.2 + 5.5 * v} opacity={o * 0.82} strokeLinecap="round" fill="none" />;
        })}
        <path d={`M${L.join('L')}`} stroke="#171b21" strokeWidth={5} fill="none" /><path d={`M${RR.join('L')}`} stroke="#171b21" strokeWidth={4} fill="none" />
        {/* gulungan di puncak berputar */}
        <g transform="translate(600 140)"><path d="M-98 -34H98V26H-98Z" fill="#fffaf0" stroke="#171b21" strokeWidth={5} />{[0, 1, 2, 3].map((i) => { const u = (i / 4 + t * 4) % 1; return <path key={i} d={`M-90 ${-30 + u * 52}H90`} stroke="#8b8576" strokeWidth={3} opacity={Math.sin(Math.PI * u)} />; })}<path d="M-138 -16H-98V8H-138ZM98 -16H138V8H98Z" fill="#b5402c" stroke="#171b21" strokeWidth={4} /><circle cx={-146} cy={-4} r={17} fill="#171b21" /><circle cx={146} cy={-4} r={17} fill="#171b21" /></g>
        {PINE.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s}) rotate(${wave(t, 1, i * 0.13) * 2})`}><path d="M0 60C-4 20 4 -20 0 -70" stroke="#12161b" strokeWidth={8} fill="none" />{[-56, -30, -4, 22].map((y, k) => <path key={k} d={`M0 ${y}C-24 ${y + 6} ${-34 - k * 9} ${y + 18} ${-38 - k * 11} ${y + 28}C-20 ${y + 20} 20 ${y + 20} ${38 + k * 11} ${y + 28}C${34 + k * 9} ${y + 16} 24 ${y + 4} 0 ${y}Z`} fill="#12161b" opacity={0.85} />)}</g>)}
        {/* helaian berlipat di kaki dan kabus */}
        {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <path key={i} d={`M${640 - 150 - u * 330} ${948 + u * 60}Q640 ${900 + u * 40} ${640 + 150 + u * 460} ${952 + u * 62}`} stroke="#171b21" strokeWidth={5 * Math.sin(Math.PI * u) + 0.5} opacity={Math.sin(Math.PI * u) * 0.75} fill="none" />; })}
        {[[640, 990, 420, 90, 0], [360, 940, 330, 70, 0.3], [980, 960, 380, 76, 0.6], [1400, 900, 460, 60, 0.15], [160, 800, 300, 60, 0.5]].map(([x, y, a, b, p], i) => <ellipse key={i} cx={x + 44 * wave(t, 1, p)} cy={y} rx={a} ry={b} fill="url(#ms)" />)}
        {Array.from({length: 26}, (_, i) => { const u = (t * 2 + i * 0.137) % 1, d = ((i * 47) % 100) / 50 - 1; return <circle key={i} cx={640 + d * (120 + 180 * u)} cy={955 - Math.sin(Math.PI * u) * (60 + (i % 6) * 22)} r={(2 + (i % 4) * 2) * (1 - u) + 0.5} fill="#2a2f37" opacity={0.6 * (1 - u)} />; })}
        {[0, 1, 2].map((i) => { const u = (t + i / 3) % 1, x = 1100 + u * 700, y = 470 - 60 * Math.sin(u * 3) - i * 30, f = wave(t, 8, i * 0.3) * 13; return <path key={i} d={`M${x - 26} ${y - f}Q${x - 12} ${y - 5} ${x} ${y}Q${x + 12} ${y - 5} ${x + 26} ${y - f}`} stroke="#171b21" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.min(1, u * 6, (1 - u) * 6)} />; })}
        {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.6} fill={i % 7 ? '#5b5548' : '#b5402c'} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
