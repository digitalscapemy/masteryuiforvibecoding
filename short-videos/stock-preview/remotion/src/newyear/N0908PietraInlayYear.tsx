import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** 2028 tatahan marmar dengan bunga batu: kilau melintas permukaan. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(960, 330, 230, 400, 130, 2, 0.45);
const ST = ['#2f8f6b', '#c8553d', '#2d6fa8', '#d9a441'];
const V = rnd(14, 26, 8);
const fl = (x: number, y: number, s: number, c: string, r: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{rep(5, (i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 0C-26 -18 -26 -52 0 -62C26 -52 26 -18 0 0Z" fill={c} stroke="#e9dcc0" strokeWidth={2.5} /><path d="M0 -8V-44" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} /></g>)}<circle r={11} fill="#d9a441" stroke="#e9dcc0" strokeWidth={2} /></g>;
const lf = (x: number, y: number, r: number, s: number) => <path key={`l${x}${y}`} d="M0 0C16 -18 50 -20 70 0C50 20 16 18 0 0Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="#3f9c6e" stroke="#e9dcc0" strokeWidth={2.2} />;

export const N0908PietraInlayYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#101214'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#23272b #131517 #0b0c0d" r={0.75} /><LG id="k" s="#fff@0 #fff@0.34 #fff@0" a={0} />{ST.map((c, i) => <pattern key={i} id={`m${i}`} width={120} height={90} patternUnits="userSpaceOnUse"><rect width={120} height={90} fill={c} /><path d="M0 20C30 0 60 50 120 20M0 62C40 90 70 40 120 62" stroke={lit(c, 0.35)} strokeWidth={5} fill="none" opacity={0.55} /><path d="M0 40C40 20 80 66 120 40" stroke={lit(c, -0.35)} strokeWidth={4} fill="none" opacity={0.5} /></pattern>)}<mask id="u"><path d={dp(Y.flat())} stroke="#fff" strokeWidth={74} fill="none" strokeLinecap="round" strokeLinejoin="round" /></mask></defs>
<rect {...R(W, H)} fill="url(#b)" />{V.map((s, i) => <path key={i} d={`M${s[0] * W} ${s[1] * H}q${s[2] * 200 - 60} ${s[3] * 80 - 20} ${s[4] * 340} ${s[5] * 160 - 40}t${s[6] * 260} ${s[7] * 90}`} stroke="#cfd6da" strokeOpacity={0.09 + 0.08 * s[2]} strokeWidth={1 + s[3] * 2.5} fill="none" />)}
<path d="M70 70H1850V1010H70ZM96 96H1824V984H96Z" fill="none" stroke="#d9a441" strokeWidth={4} /><path d="M83 83H1837V997H83Z" fill="none" stroke="#2f8f6b" strokeWidth={14} strokeDasharray="60 22" />
<path d="M150 900C260 800 300 930 420 860M150 180C260 280 300 150 420 220M1770 900C1660 800 1620 930 1500 860M1770 180C1660 280 1620 150 1500 220" stroke="#e9dcc0" strokeWidth={4} fill="none" />
{[[250, 862, -40, 1], [360, 890, 20, 0.9], [250, 218, 40, 1], [360, 190, -20, 0.9], [1670, 862, 220, 1], [1560, 890, 160, 0.9], [1670, 218, 140, 1], [1560, 190, 200, 0.9]].map(([x, y, r, s]) => lf(x, y, r, s))}
{[[170, 900, 1.05, '#c8553d', 0], [440, 856, 0.72, '#2d6fa8', 20], [170, 180, 1.05, '#2d6fa8', 10], [440, 224, 0.72, '#c8553d', 30], [1750, 900, 1.05, '#c8553d', 15], [1480, 856, 0.72, '#2d6fa8', 5], [1750, 180, 1.05, '#2d6fa8', 40], [1480, 224, 0.72, '#c8553d', 12]].map(([x, y, s, c, r]) => fl(x as number, y as number, s as number, c as string, r as number))}
{Y.map((g, i) => <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={dp(g)} stroke="#e9dcc0" strokeWidth={86} /><path d={dp(g)} stroke="#101214" strokeWidth={79} /><path d={dp(g)} stroke={`url(#m${i})`} strokeWidth={74} /><path d={dp(g)} stroke="#e9dcc0" strokeWidth={3} strokeDasharray="2 20" /></g>)}
<g mask="url(#u)"><rect x={-500 + md(t) * 2900} y={-100} width={360} height={1300} fill="url(#k)" transform="skewX(-20)" /></g><rect x={-700 + md(t) * 2900} y={-100} width={700} height={1300} fill="url(#k)" opacity={0.18} transform="skewX(-20)" />
      </svg>
    </AbsoluteFill>
  );
};
