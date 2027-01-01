import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** lipatan kertas tuju nasib bertanda 2028: kuncup buka dan tutup. */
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
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y4 = [2, 0, 2, 8].map((_, i) => { const l = yr(0, -44, 56, 88, 40, 1.5)[i], x0 = (i - 1.5) * 96; return l.map((q) => q.map(([x, y]) => [x - x0, y] as [number, number])); });

export const N0837CootieCatcher: React.FC = () => {
  const t = useT();
const o = 0.5 - 0.5 * Math.cos(TAU * t * 3), ax = 0.5 + 0.5 * wave(t, 1), a = 0.35 + 0.65 * o * ax, b = 0.35 + 0.65 * o * (1 - ax), R0 = 330;
const petal = (i: number) => { const ho = i % 2 ? a : b, c1 = ['#ff7fa6', '#ffd24a', '#ff7fa6', '#ffd24a'][i], c2 = lit(c1, -0.13), c3 = lit(c1, 0.3), d = 60 + 120 * ho, e = 110 + 190 * (i % 2 ? b : a) * 0.55; return <g key={i} transform={`rotate(${i * 90 + 45})`}><path d={`M0 0L${e} ${-d - 40}L0 ${-R0 - 60 * ho}L${-e} ${-d - 40}Z`} fill="#b8486e" opacity={0.25} transform="translate(13 20)" /><path d={`M0 0L${e} ${-d - 40}L0 ${-R0 - 60 * ho}Z`} fill={c2} /><path d={`M0 0L${-e} ${-d - 40}L0 ${-R0 - 60 * ho}Z`} fill={c1} /><path d={`M0 0L${e * 0.62} ${-d * 0.72 - 30}L0 ${-R0 * 0.62}Z`} fill={c3} /><path d={`M0 0L${-e * 0.62} ${-d * 0.72 - 30}L0 ${-R0 * 0.62}Z`} fill={lit(c1, 0.44)} /><path d={`M0 ${-R0 * 0.62}V${-R0 - 60 * ho}M0 0V${-R0 * 0.62}`} stroke="#fff" strokeWidth={4} opacity={0.6} /></g>; };
  return (
    <AbsoluteFill style={{background: '#ffd9e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#fff0f4 #ffd9e4:0.6 #ffc2d3" cx={960} cy={540} r={1100} u /></defs><rect {...R(W, H)} fill="url(#b)" />{rep(12, (i) => <path key={i} d="M0 0L-150 -1300H150Z" transform={`translate(960 540) rotate(${i * 30 + md(t) * 60})`} fill="#fff" opacity={0.28} />)}
{rep(20, (i) => { const q = i * 0.3142 + 0.1, r = 620 + (i % 3) * 130, x = 960 + Math.cos(q) * r * 1.25, y = 540 + Math.sin(q) * r * 0.66, s = 0.7 + (i % 3) * 0.22; return <g key={i} transform={`translate(${x} ${y + 15 * wave(t, 2, i * 0.13)}) rotate(${i * 40 + 20 * wave(t, 1, i * 0.2)}) scale(${s})`}>{i % 3 ? <><path d="M0 -44L38 22H-38Z" fill={i % 2 ? '#ffd24a' : '#ff7fa6'} /><path d="M0 -44L0 22H-38Z" fill={i % 2 ? '#ffe48a' : '#ffa6c2'} /></> : <><path d="M-54 0L0 -30L54 0L0 30Z" fill="#fff" /><path d="M-54 0L0 -30V30Z" fill="#ffeaf0" /><path d="M0 -30L54 0L0 6Z" fill="#ffd0de" /></>}</g>; })}
<g transform={`translate(960 540) scale(1.36) rotate(${4 * wave(t, 1)})`}>{rep(4, (i) => petal(i))}<circle r={19} fill="#fff" />
{rep(4, (i) => { const ho = i % 2 ? a : b, an = [-135, -45, 135, 45][i] * Math.PI / 180, r = 0.83 * R0 + 34 * ho, l = Y4[i]; return <g key={i} transform={`translate(${Math.cos(an) * r} ${Math.sin(an) * r})`}><circle r={84} fill="#b8486e" opacity={0.25} cx={5} cy={9} /><circle r={82} fill="#fffaf0" /><circle r={70} fill="none" stroke={i % 2 ? '#ff7fa6' : '#ffb52e'} strokeWidth={5} strokeDasharray="11 9" /><path d={dp(l)} fill="none" stroke="#c22a5e" strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" /></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
