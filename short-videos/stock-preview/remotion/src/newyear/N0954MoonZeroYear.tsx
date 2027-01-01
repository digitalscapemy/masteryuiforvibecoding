import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 2028 minimal dengan sifar sebagai bulan: fasa sifar berubah. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const L = yr(960, 400, 190, 300, 150);

export const N0954MoonZeroYear: React.FC = () => {
  const t = useT();
const q = TAU * t, R0 = 158, k = Math.cos(q), lx = R0 * Math.abs(k);
const lit0 = Math.sin(q) >= 0 ? 1 : 0;
const ph = `M0 ${-R0}A${R0} ${R0} 0 0 ${lit0} 0 ${R0}A${lx} ${R0} 0 0 ${k > 0 ? 1 - lit0 : lit0} 0 ${-R0}Z`;
  return (
    <AbsoluteFill style={{background: '#f3efe4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="m" s="#fffdf6 #efe7d2" /></defs>
<rect {...R(W, H)} fill="#24262f" />
{rnd(5, 46).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * H} r={1 + s[2] * 1.8} fill="#f3efe4" opacity={0.2 + 0.35 * (0.5 + 0.5 * wave(t, 1 + (i % 3), s[3]))} />)}
<g fill="none" stroke="#f3efe4" strokeWidth={15} strokeLinecap="butt" strokeLinejoin="round"><path d={dp(L[0])} /><path d={dp(L[2])} /><path d={dp(L[3])} /></g>
<g transform="translate(790 550)"><Gw x={0} y={0} r={360} c="#fff4d6" o={0.1 + 0.16 * (0.5 - 0.5 * k)} /><circle r={R0} fill="#33363f" /><circle r={R0} fill="none" stroke="#4a4e5a" strokeWidth={2} /><path d={ph} fill="url(#m)" /></g>
<rect x={300} y={760} width={1320} height={1.5} fill="#f3efe4" opacity={0.25} />
<circle cx={300 + 1320 * md(t)} cy={760.7} r={6} fill="#f3efe4" opacity={Math.sin(Math.PI * t) ** 0.5} />
      </svg>
    </AbsoluteFill>
  );
};
