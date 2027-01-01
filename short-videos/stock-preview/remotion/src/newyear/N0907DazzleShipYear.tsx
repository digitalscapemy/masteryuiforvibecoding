import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kapal bercorak kamuflaj dazzle dengan 2028: kapal melambung, corak bergeser. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(905, 520, 150, 240, 62, 5, 0.47);

export const N0907DazzleShipYear: React.FC = () => {
  const t = useT();
const b = wave(t, 1) * 12, a = wave(t, 1, 0.2) * 0.9, sl = t * 160;
const wv = (y: number, k: number, h: number, p: number) => `M-10 1100V${y}` + rep(65, (i) => `L${i * 30} ${(y + h * Math.sin(TAU * ((i * 30) / (W / k) - t * (k > 4 ? 2 : 1) + p))).toFixed(1)}`).join('') + 'V1100Z';
  return (
    <AbsoluteFill style={{background: '#c9d3d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#b6c3c9 #e6e6dc" /><clipPath id="h"><path d="M180 500H1700L1590 800H330Z" /></clipPath><clipPath id="u"><path d="M560 500V360H760V290H1010V360H1260V500Z" /></clipPath>
<pattern id="z" width={160} height={160} patternUnits="userSpaceOnUse" patternTransform={`translate(${sl} 0) skewX(-35)`}><rect width={160} height={160} fill="#f5f3ea" /><rect width={80} height={160} fill="#16181c" /></pattern>
<pattern id="y" width={120} height={120} patternUnits="userSpaceOnUse" patternTransform={`translate(${-t * 120} 0) skewX(40)`}><rect width={120} height={120} fill="#f5f3ea" /><rect width={60} height={120} fill="#1d5c8a" /></pattern></defs>
<rect {...R(W, H)} fill="url(#s)" />{rep(5, (i) => <rect key={i} x={md(i * 430 + t * 2400, 2400) - 400} y={120 + ((i * 67) % 160)} width={260 + i * 30} height={12} rx={6} fill="#fff" opacity={0.55} />)}
<path d={wv(800, 3, 12, 0.3)} fill="#6e8a92" />
<g transform={`translate(0 ${b}) rotate(${a} 940 700)`}>
<g fill="#16181c"><rect x={700} y={150} width={9} height={220} /><rect x={1130} y={190} width={9} height={180} /><path d="M704 160L190 498M704 160L1135 200L1690 498" stroke="#16181c" strokeWidth={3} fill="none" /></g>
<g transform="translate(905 180)"><path d="M0 120V0H130V120Z" fill="#f5f3ea" /><path d="M0 0H130V34H0Z" fill="#16181c" /><path d="M0 120L130 34V80L70 120Z" fill="#d13a2b" /></g>{rep(7, (i) => { const k = md(i / 7 + t); return <circle key={i} cx={970 + k * 420} cy={165 - k * 110} r={18 + k * 60} fill="#4b555a" opacity={0.4 * (1 - k)} />; })}
<g clipPath="url(#u)"><rect x={540} y={280} width={740} height={230} fill="url(#y)" /><path d="M560 500L760 290L900 290L720 500ZM1010 500L1260 360V440L1120 500Z" fill="#d13a2b" /></g>
<g clipPath="url(#h)"><rect x={100} y={480} width={1700} height={340} fill="url(#z)" /><path d="M180 500H460L330 800H200Z" fill="#1d5c8a" /><path d="M1700 500L1360 500L1560 800H1600Z" fill="#d13a2b" /><path d="M330 790H1600" stroke="#16181c" strokeWidth={14} /></g>
<g fill="none" strokeLinejoin="miter">{Y.map((g, i) => <g key={i}><path d={dp(g)} stroke="#16181c" strokeWidth={74} /><path d={dp(g)} stroke={['#f2b632', '#f5f3ea', '#f2b632', '#f5f3ea'][i]} strokeWidth={46} /></g>)}</g></g>
<path d={wv(812, 4, 16, 0)} fill="#3f626e" /><path d={wv(866, 5, 14, 0.4)} fill="#2c4b57" /><path d={wv(936, 6, 16, 0.1)} fill="#1d3743" /><path d={wv(1010, 7, 12, 0.7)} fill="#13262f" />
      </svg>
    </AbsoluteFill>
  );
};
