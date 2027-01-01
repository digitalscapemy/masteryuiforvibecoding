import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** 2028 dikelilingi paku pakis sianotip: biru menjadi pekat kemudian pudar. */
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
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 360, 210, 350, 100, 2.1, 0.45);
const FN: {x: number; y: number; r: number; s: number; n: number; p: number}[] = [[-20, 1090, -52, 1.25, 17, 0], [230, 1110, -74, 0.95, 15, 0.2], [1940, 1090, -128, 1.25, 17, 0.5], [1690, 1110, -106, 0.95, 15, 0.7], [-20, -10, 48, 1, 15, 0.3], [1940, -10, 132, 1, 15, 0.8], [620, 1120, -84, 0.62, 12, 0.4], [1300, 1120, -96, 0.62, 12, 0.6]].map(([x, y, r, s, n, p]) => ({x, y, r, s, n, p}));

export const N0937SunprintFern: React.FC = () => {
  const t = useT();
const ex = 0.55 + 0.45 * Math.cos(TAU * t), inkc = mix('#eaf3fb', '#8fb6d8', 1 - ex);
  return (
    <AbsoluteFill style={{background: '#0e3a6b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s={`${mix('#1c5c9e', '#2f78ba', 1 - ex)} ${mix('#0b2f5c', '#1c5590', 1 - ex)}`} r={0.75} /></defs>
<rect {...R(W, H)} fill="#f3efe2" /><path d="M44 52L380 40L800 54L1300 38L1880 50L1872 420L1884 800L1874 1036L1300 1044L700 1030L40 1042L50 700L38 360Z" fill="url(#b)" />{rep(36, (i) => <path key={i} d={`M${50 + i * 51} ${46 + (i % 3) * 6}q8 ${480 + (i % 5) * 20} -6 980`} stroke="#fff" strokeWidth={6 + (i % 4) * 5} opacity={0.025} fill="none" />)}
{FN.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.r + 3 * wave(t, 1, f.p)}) scale(${f.s})`}><path d={`M0 0Q260 ${-40 + 12 * wave(t, 1, f.p)} 620 0`} stroke={inkc} strokeWidth={6} fill="none" opacity={0.92} />{rep(f.n, (q) => { const u = (q + 1) / (f.n + 1), x = 60 + u * 540, y = -80 * u * (1 - u), l = 190 * Math.sin(Math.PI * (0.16 + u * 0.82)) + 14; return <g key={q} transform={`translate(${x} ${y})`}>{[-1, 1].map((d) => <g key={d} transform={`rotate(${d * (62 - u * 18) + 3 * wave(t, 2, f.p + u)})`}><path d={`M0 0Q${l * 0.5} ${-9 * d} ${l} 0Q${l * 0.5} ${15 * d} 0 7Z`} fill={inkc} opacity={0.88} />{rep(Math.floor(l / 20), (k) => <ellipse key={k} cx={14 + k * 19} cy={d * 3} rx={6.5} ry={12 * (1 - k / (l / 17))} fill={inkc} opacity={0.8} />)}</g>)}</g>; })}</g>)}
<g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={dp(Y.flat())} stroke={mix('#0b2f5c', '#1c5590', 1 - ex)} strokeWidth={100} opacity={0.55} /><path d={dp(Y.flat())} stroke={mix('#ffffff', '#b8d2e8', 1 - ex)} strokeWidth={60} /><path d={dp(Y.flat())} stroke="#c9dff0" strokeWidth={3} strokeDasharray="18 10" opacity={0.7} /></g>
<circle cx={960} cy={190} r={54} fill={inkc} opacity={0.9} />{rep(16, (i) => <path key={i} d="M0 -70V-104" transform={`translate(960 190) rotate(${i * 22.5 + t * 22.5})`} stroke={inkc} strokeWidth={6} strokeLinecap="round" opacity={0.85} />)}
      </svg>
    </AbsoluteFill>
  );
};
