import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** label peti oren antik 2028: sinar berputar, daun bergoyang. */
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
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 480, 215, 330, 84, 3.4, 0.47);
const or = (x: number, y: number, r: number, t: number, p: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 1, p)})`}><circle r={r} fill="#8f3d0a" cx={5} cy={7} /><circle r={r} fill="url(#o)" />{rep(16, (i) => <circle key={i} cx={Math.cos(i * 2.4) * r * 0.2 * Math.sqrt(i)} cy={Math.sin(i * 2.4) * r * 0.2 * Math.sqrt(i)} r={2.6} fill="#c65a0d" opacity={0.55} />)}<ellipse cx={-r * 0.35} cy={-r * 0.42} rx={r * 0.26} ry={r * 0.15} fill="#fff" opacity={0.6} transform="rotate(-35)" /><circle cy={-r * 0.82} r={6} fill="#4b6b22" /></g>;
const lf = (x: number, y: number, a: number, s: number, t: number, p: number) => <g key={`l${x}${y}${a}`} transform={`translate(${x} ${y}) rotate(${a + 5 * wave(t, 1, p)}) scale(${s})`}><path d="M0 0C50 -60 150 -60 200 0C150 46 50 46 0 0Z" fill="#2f7d3a" stroke="#123f22" strokeWidth={5} /><path d="M0 0C60 -14 140 -14 200 0" stroke="#9fd06a" strokeWidth={5} fill="none" /><path d="M50 -8l26 -26M90 -12l26 -24M60 -4l24 22M104 -8l24 18" stroke="#9fd06a" strokeWidth={3} /></g>;

export const N0942CrateLabelYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#1c5d8f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="o" s="#ffd06b #ff9a1f:0.45 #e56a08" cx={0.36} cy={0.32} r={0.8} /><LG id="s" s="#123f72 #2f86b8 #ffd98a" /></defs>
<rect {...R(W, H)} fill="#8a5d33" />{rep(7, (i) => <g key={i}><rect y={i * 156} width={W} height={150} fill={i % 2 ? '#a87442' : '#9c6a3a'} /><path d={`M0 ${i * 156 + 50}q480 ${16 - i * 4} 960 0t960 0M0 ${i * 156 + 104}q400 -14 900 0t1020 0`} stroke="#7c5129" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
<rect x={138} y={88} width={1660} height={920} fill="#3a220c" opacity={0.4} /><rect x={126} y={74} width={1660} height={920} fill="#f4e6c3" /><rect x={146} y={94} width={1620} height={880} fill="url(#s)" />
<svg x={146} y={94} width={1620} height={880} viewBox="146 94 1620 880"><g transform={`translate(960 640) rotate(${t * 20})`}>{rep(36, (i) => <path key={i} d="M0 0L-66 -1300H66Z" transform={`rotate(${i * 20})`} fill="#ffe08a" opacity={i < 18 ? 0.34 : 0} />)}</g><circle cx={960} cy={640} r={300} fill="#ffcf4d" opacity={0.75} />
<path d="M146 690L420 520L600 610L820 480L1040 620L1290 500L1500 600L1766 510V974H146Z" fill="#2f6d7e" /><path d="M420 520L470 560L440 590L400 560ZM820 480L880 530L830 560L786 520ZM1290 500L1350 545L1290 566L1250 530Z" fill="#f4e6c3" /><path d="M146 760C500 690 800 800 1100 740S1600 720 1766 760V974H146Z" fill="#2e7d4a" />{rep(5, (r) => rep(26, (i) => <circle key={`${r}${i}`} cx={146 + i * 66 + (r % 2) * 33} cy={790 + r * 40} r={20 + r * 2} fill={r % 2 ? '#1f5f36' : '#2a7040'} />))}{rep(40, (i) => <circle key={i} cx={160 + (i * 137) % 1600} cy={785 + (i * 53) % 180} r={6} fill="#ff9a1f" />)}</svg>
<path d="M230 430C600 360 1320 360 1690 430V850C1320 790 600 790 230 850Z" fill="#b3261e" stroke="#f4e6c3" strokeWidth={12} /><path d="M256 458C610 392 1310 392 1664 458V820C1310 764 610 764 256 820Z" fill="none" stroke="#ffcf4d" strokeWidth={5} />
<g fill="none" strokeLinejoin="round" strokeLinecap="round" transform="translate(0 -28)">{rep(8, (i) => <path key={i} d={dp(Y.flat())} stroke="#4a0d0a" strokeWidth={72} transform={`translate(${i * 1.8} ${i * 2})`} />)}<path d={dp(Y.flat())} stroke="#f4e6c3" strokeWidth={72} /><path d={dp(Y.flat())} stroke="#123f72" strokeWidth={54} /><path d={dp(Y.flat())} stroke="#ffcf4d" strokeWidth={40} /></g>
{lf(330, 250, -150, 0.9, t, 0.1)}{lf(330, 250, -20, 1.1, t, 0.3)}{lf(300, 300, 60, 0.8, t, 0.6)}{or(260, 250, 84, t, 0)}{or(392, 300, 66, t, 0.3)}
{lf(1590, 250, -30, 0.9, t, 0.2)}{lf(1590, 250, -160, 1.1, t, 0.5)}{lf(1620, 300, 120, 0.8, t, 0.7)}{or(1660, 250, 84, t, 0.2)}{or(1528, 300, 66, t, 0.6)}
      </svg>
    </AbsoluteFill>
  );
};
