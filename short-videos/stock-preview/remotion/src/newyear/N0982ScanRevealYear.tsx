import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** garis imbasan menukar latar dan 2028 songsang: garis melintas menyongsangkan warna. */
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
const L = yr(960, 250, 300, 560, 120, 3.2).flat();

export const N0982ScanRevealYear: React.FC = () => {
  const t = useT();
const x = -260 + 2440 * md(t * 2), f = md(t * 2, 2) < 1, d = dp(L);
  return (
    <AbsoluteFill style={{background: '#111111'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><clipPath id="a"><path d={`M-10 -10H${x + 130}L${x - 130} 1090H-10Z`} /></clipPath></defs>
{[0, 1].map((q) => { const inv = (q === 1) === f, B = inv ? '#ffd60a' : '#111111', F = inv ? '#111111' : '#ffd60a'; return <g key={q} clipPath={q ? 'url(#a)' : undefined}><rect {...R(W, H)} fill={B} /><path d={d} fill="none" stroke={F} strokeWidth={104} strokeLinejoin="round" /><g fill={F}>{rep(24, (i) => <rect key={i} x={60 + i * 76} y={960} width={i % 4 ? 26 : 50} height={i % 4 ? 6 : 14} />)}<rect x={60} y={70} width={1800} height={8} /></g></g>; })}
<path d={`M${x + 130} 0L${x - 130} 1080`} stroke="#ffffff" strokeWidth={10} /><path d={`M${x + 112} 0L${x - 148} 1080`} stroke="#ffffff" strokeWidth={3} opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
