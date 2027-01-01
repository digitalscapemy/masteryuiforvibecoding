import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** 2028 tatahan venir kayu: urat kayu berkilau ikut cahaya. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 330, 240, 420, 120, 2.2);
const C = ['#e7c48c', '#a8522d', '#d9a05a', '#6f3a1e'];
const wood = (id: string, c: string, a: number, s: number) => <pattern key={id} id={id} width={260} height={130} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><rect width={260} height={130} fill={c} />{rep(11, (i) => <path key={i} d={`M0 ${i * 12 + 3}C70 ${i * 12 - 7 + s} 130 ${i * 12 + 15 - s} 260 ${i * 12 + 3}`} stroke={lit(c, i % 3 ? -0.2 : -0.34)} strokeWidth={i % 3 ? 2 : 3.4} fill="none" opacity={0.65} />)}<path d="M0 60C80 48 120 78 260 60" stroke={lit(c, 0.3)} strokeWidth={4} fill="none" opacity={0.5} /></pattern>;

export const N0932MarquetryYear: React.FC = () => {
  const t = useT();
const sh = (i: number) => 0.5 + 0.5 * Math.sin(TAU * (t - i * 0.06));
  return (
    <AbsoluteFill style={{background: '#5a3a20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs>{wood('b0', '#4a2a17', 0, 4)}{wood('b1', '#5b351d', 90, 2)}{C.map((c, i) => wood(`w${i}`, c, [38, -50, 15, 75][i], i))}{wood('e0', '#e7c48c', 45, 2)}{wood('e1', '#8a4a28', -45, 2)}<linearGradient id="l" gradientUnits="userSpaceOnUse" x1={-1400 + md(t) * 4100} y1={0} x2={-800 + md(t) * 4100} y2={260}><stop offset="0" stopColor="#fff3d8" stopOpacity="0" /><stop offset="0.5" stopColor="#fff3d8" stopOpacity="0.4" /><stop offset="1" stopColor="#fff3d8" stopOpacity="0" /></linearGradient></defs>
<rect {...R(W, H)} fill="url(#b1)" />{rep(8 * 4, (i) => { const gx = i % 8, gy = Math.floor(i / 8), x = 120 + gx * 210, y = 120 + gy * 210; return <g key={i} transform={`translate(${x} ${y})`}><rect width={210} height={210} fill="url(#b0)" /><path d="M0 0L105 105L0 210ZM210 0L105 105L210 210Z" fill="url(#b1)" /></g>; })}
<path d="M90 90H1830V990H90ZM120 120V960H1800V120Z" fill="url(#e0)" fillRule="evenodd" stroke="#2b170b" strokeWidth={3} />{rep(29, (i) => <path key={i} d="M0 -13L13 0L0 13L-13 0Z" transform={`translate(${105 + i * 61} 105)`} fill="url(#e1)" />)}{rep(29, (i) => <path key={i} d="M0 -13L13 0L0 13L-13 0Z" transform={`translate(${105 + i * 61} 975)`} fill="url(#e1)" />)}{rep(28, (i) => <path key={i} d="M0 -13L13 0L0 13L-13 0Z" transform={`translate(${i % 2 ? 1815 : 105} ${165 + Math.floor(i / 2) * 58})`} fill="url(#e1)" />)}
<g fill="none" strokeLinecap="round" strokeLinejoin="round">{Y.map((g, i) => <g key={i}><path d={dp(g)} stroke="#241208" strokeWidth={102} /><path d={dp(g)} stroke="url(#e0)" strokeWidth={96} /><path d={dp(g)} stroke="#241208" strokeWidth={84} /><path d={dp(g)} stroke={`url(#w${i})`} strokeWidth={80} /><path d={dp(g)} stroke="#fff3d8" strokeOpacity={0.2 * sh(i)} strokeWidth={80} /></g>)}</g>
<rect {...R(W, H)} fill="url(#l)" />
      </svg>
    </AbsoluteFill>
  );
};
