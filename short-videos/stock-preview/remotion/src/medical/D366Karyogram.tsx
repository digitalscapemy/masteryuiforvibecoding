import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Linocut: 23 pasang kromosom tersusun; gelombang goyang lalu, satu pasangan pada satu masa menyala merah. */
const r = mulberry32(366), INK = '#1d1a1c', RED = '#d8402f';
const N = 23, ROW = [6, 6, 6, 5];
const CH = Array.from({length: N}, (_, i) => { let q = i, row = 0; while (q >= ROW[row]) { q -= ROW[row]; row++; } const h = 196 - i * 5.4 + (i === 22 ? 26 : 0); return {i, x: 200 + q * 232, y: 168 + row * 248, h, c: [0.4, 0.42, 0.5, 0.3, 0.3, 0.42, 0.42, 0.4, 0.42, 0.42, 0.44, 0.32, 0.18, 0.18, 0.18, 0.44, 0.38, 0.32, 0.5, 0.5, 0.24, 0.24, 0.42][i], b: Array.from({length: 7}, () => [r(), 0.05 + r() * 0.07])}; });
const CUT = Array.from({length: 260}, () => { const a = r() * 6.28; return `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(Math.cos(a) * 14).toFixed(0)} ${(Math.sin(a) * 7).toFixed(0)}`; }).join('');
const SPK = Array.from({length: 700}, () => [r() * W, r() * H, 0.8 + r() * 1.7, r()]);

export const D366Karyogram: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#f2e8d4" /><path d="M36 30Q960 22 1886 34L1882 1046Q960 1056 34 1048Z" fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d={CUT} stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.28} />
      {ROW.map((_, k) => <path key={k} d={`M90 ${272 + k * 248}Q800 ${268 + k * 248} ${k === 3 ? 1300 : 1500} ${273 + k * 248}`} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />)}
      {CH.map((c) => {
        const on = Math.max(0, Math.cos(2 * Math.PI * (t - c.i / N))) ** 40, sw = 7 * wave(t, 2, -c.i / N * 2), hop = 16 * on, col = on > 0.02 ? `rgb(${Math.round(29 + 187 * on)},${Math.round(26 + 38 * on)},${Math.round(28 + 19 * on)})` : INK, w = 21;
        const chrom = (d: number) => { const h1 = c.h * c.c, h2 = c.h - h1, len = c.i === 22 && d > 0 ? 0.5 : 1, a = h1 * len, b = h2 * len; return <g key={d} transform={`translate(${d * 31} 0) rotate(${d * 3 + sw})`}><path d={`M${-w} ${-a + w}A${w} ${w} 0 0 1 ${w} ${-a + w}C${w} ${-16} ${w * 0.8} -8 ${w * 0.42} 0C${w * 0.8} 8 ${w} 16 ${w} ${b * 0.4}V${b - w}A${w} ${w} 0 0 1 ${-w} ${b - w}V${b * 0.4}C${-w} 16 ${-w * 0.8} 8 ${-w * 0.42} 0C${-w * 0.8} -8 ${-w} -16 ${-w} ${-a + w}Z`} fill={col} />{c.b.map(([u, k], j) => { const y = -a + 12 + u * (a + b - 24); return Math.abs(y) < 11 ? null : <path key={j} d={`M${-w + 5} ${y}Q0 ${y + 4} ${w - 5} ${y}`} stroke="#f2e8d4" strokeWidth={Math.max(4, k * c.h * 0.62)} fill="none" />; })}<path d={`M${-w + 7} ${-a + w + 4}V${b - w - 4}`} stroke="#f2e8d4" strokeWidth={2.6} opacity={0.7} strokeDasharray="16 9" /></g>; };
        return <g key={c.i} transform={`translate(${c.x} ${c.y + (c.c - 0.5) * c.h - hop}) scale(${1 + 0.1 * on})`}>{chrom(-1)}{chrom(1)}{on > 0.15 && [-1, 1].map((d) => [0, 1, 2].map((k) => <path key={`${d}${k}`} d={`M${d * 74} ${-40 + k * 40}h${d * 24 * on}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />))}</g>;
      })}
      {/* kaca pembesar merah di kanan mengikuti */}
      <g transform={`translate(${1690 + 8 * wave(t, 1)} ${300 + 12 * wave(t, 1, 0.25)}) rotate(${4 * wave(t, 1)})`}><path d="M66 72L132 196" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M74 88L130 192" stroke={RED} strokeWidth={20} strokeLinecap="round" /><circle r={106} fill="#f2e8d4" stroke={INK} strokeWidth={22} /><g transform="scale(1.5)">{[-1, 1].map((d) => <g key={d} transform={`rotate(${d * 13 + 5 * wave(t, 2)})`}><path d="M-12 -46A12 12 0 0 1 12 -46C12 -16 9 -6 4 0C9 6 12 16 12 46A12 12 0 0 1 -12 46C-12 16 -9 6 -4 0C-9 -6 -12 -16 -12 -46Z" fill={d < 0 ? RED : INK} />{[-32, -18, 22, 38].map((y) => <path key={y} d={`M-9 ${y}H9`} stroke="#f2e8d4" strokeWidth={5} />)}</g>)}</g><path d="M-72 -34A80 80 0 0 1 -30 -74" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      {SPK.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill={p < 0.55 ? '#f2e8d4' : INK} opacity={p < 0.55 ? 0.75 : 0.22} />)}
    </svg>
  );
};
