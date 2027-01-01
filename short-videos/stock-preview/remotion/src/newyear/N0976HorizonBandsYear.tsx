import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** jalur ufuk warna beralih dalam 2028: jalur naik perlahan dalam digit. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const L = yr(960, 300, 275, 470, 115, 2.1).flat();
const C = ['#2b2d6e', '#6a3d8f', '#c2497c', '#ef6f5e', '#f9a65a', '#ffd98a', '#f9a65a', '#ef6f5e', '#c2497c', '#6a3d8f'];

export const N0976HorizonBandsYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#fff3e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><clipPath id="u"><rect x={0} y={240} width={W} height={590} /></clipPath><mask id="m"><rect {...R(W, H)} fill="#000" /><path d={dp(L)} fill="none" stroke="#fff" strokeWidth={92} strokeLinecap="round" strokeLinejoin="round" /></mask></defs>
<rect {...R(W, H)} fill="#fff3e2" /><path d={dp(L)} fill="none" stroke="#c2497c" strokeOpacity={0.14} strokeWidth={92} strokeLinecap="round" strokeLinejoin="round" transform="translate(0 18)" />
<g mask="url(#m)">{rep(34, (j) => { const i = 23 - j, y = 1000 - (i + t * 10) * 40; const p = rep(25, (q) => `${q * 80} ${y + 13 * Math.sin(TAU * (q / 8 + t + md(i, 10) * 0.1)) + 6 * Math.sin(TAU * (q / 5 - t * 2))}`).join('L'); return <path key={i} d={`M0 1100L${p}L1920 1100Z`} fill={C[md(i, 10)]} />; })}</g>
<path d={`M0 905H${W}`} stroke="#2b2d6e" strokeWidth={2} opacity={0.18} />{rep(33, (i) => <rect key={i} x={i * 60} y={899 - 10 * pulse(t, i / 33, 0.05)} width={2} height={12 + 20 * pulse(t, i / 33, 0.05)} fill="#2b2d6e" opacity={0.4} />)}
      </svg>
    </AbsoluteFill>
  );
};
