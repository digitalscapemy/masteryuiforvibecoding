import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** blok lino 2028 dicetak pada kertas: blok angkat, cetakan tinggal. */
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
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -190, 210, 380, 84, 2.3, 0.46), D = dp(Y.flat());
const leaf = rep(14, (i) => [i < 7 ? -560 + i * 187 : -560 + (i - 7) * 187, i < 7 ? -262 : 262, i * 47]);
const Art: React.FC<{a: string; b: string}> = ({a, b}) => <><rect x={-650} y={-330} width={1300} height={660} fill={a} /><path d={D} fill="none" stroke={b} strokeWidth={80} strokeLinejoin="round" strokeLinecap="round" /><path d={D} fill="none" stroke={a} strokeWidth={7} strokeDasharray="34 13" />{leaf.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-62 0C-30 -30 30 -30 62 0C30 30 -30 30 -62 0Z" fill={b} /><path d="M-50 0H50M-26 0l14 -14M-4 0l14 -15M-26 0l14 14M-4 0l14 15" stroke={a} strokeWidth={4} /></g>)}<path d="M-630 -310H630V310H-630Z" fill="none" stroke={b} strokeWidth={6} strokeDasharray="26 9" />{rep(60, (i) => <path key={i} d={`M${-640 + ((i * 211) % 1270)} ${-320 + ((i * 97) % 630)}l${16 + (i % 4) * 6} 5`} stroke={b} strokeWidth={3} opacity={0.5} />)}</>;

export const N0935LinoPrintYear: React.FC = () => {
  const t = useT();
const u = md(t + 0.68), lf = env(u, 0.3, 0.18, 0.86, 0.12), pr = pulse(u, 0.2, 0.05), x = 700 + lf * 20, sc = 1 + lf * 0.08 - pr * 0.02, inkOn = ss(0.2, 0.22, u) * (1 - ss(0.9, 0.99, u));
  return (
    <AbsoluteFill style={{background: '#c8b596'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="k" s="#4f6b58 #2f4a3a" /></defs><rect {...R(W, H)} fill="#b89b72" />{rep(9, (i) => <rect key={i} x={i * 220} width={216} height={H} fill={i % 2 ? '#c2a67d' : '#b99d74'} />)}
<g transform="translate(900 540)"><rect x={-740} y={-420} width={1480} height={840} fill="#4a3618" opacity={0.28} transform="translate(12 16)" /><rect x={-740} y={-420} width={1480} height={840} fill="#fbf5e6" /><g opacity={inkOn}><Art a="#1f4a38" b="#f7efdc" /></g></g>
<g transform={`translate(${900 + lf * 1560} ${540 - lf * 40}) rotate(${lf * 9}) scale(${sc})`}><rect x={-650} y={-330} width={1300} height={660} rx={6} fill="#2b1e0c" opacity={0.36} transform={`translate(${10 + lf * 50} ${14 + lf * 70})`} /><rect x={-658} y={-338} width={1316} height={676} rx={6} fill="#9a6a3c" /><rect x={-650} y={-330} width={1300} height={660} fill="url(#k)" /><path d={D} fill="none" stroke="#3c5746" strokeWidth={80} strokeLinejoin="round" strokeLinecap="round" opacity={0.5} />{rep(13, (i) => <path key={i} d={`M${-600 + i * 100} -300q20 300 0 600`} stroke="#6a8874" strokeWidth={2.5} fill="none" opacity={0.3} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
