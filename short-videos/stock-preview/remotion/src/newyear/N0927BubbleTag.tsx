import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** 2028 grafiti belon menitis: huruf kembang, titis turun. */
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
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const L = ['2', '0', '2', '8'].map((d, j) => dig(d, 220, 330, 2, 0.46).map((l) => l.map(([x, y]) => [x - 110, y - 165] as Pt)));
const C = [['#ff2fa0', '#7a0f63'], ['#19c8ff', '#0b4a96'], ['#ffd62e', '#d0641a'], ['#7cf03a', '#14804a']];
const DP = [[-90, 150, 90], [40, 165, 130], [-20, 168, 60], [70, 160, 100]];

export const N0927BubbleTag: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#9aa0a6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#b9bec3 #8d9399" />{C.map((c, i) => <LG key={i} id={`c${i}`} s={`${lit(c[0], 0.5)} ${c[0]}:0.45 ${c[1]}`} u={[0, -220, 0, 220]} />)}</defs><rect {...R(W, H)} fill="url(#w)" />
{rnd(40, 90).map((s, i) => <ellipse key={i} cx={s[0] * W} cy={s[1] * H} rx={2 + s[2] * 9} ry={1.5 + s[3] * 5} fill={s[4] > 0.5 ? '#7d8389' : '#c7ccd0'} opacity={0.6} />)}<path d="M640 0V1080M1290 0V1080M0 350H1920M0 760H1920" stroke="#787e84" strokeWidth={5} opacity={0.6} />
<g fill="#ffffff" opacity={0.2}>{rep(9, (i) => <circle key={i} cx={240 + i * 180} cy={540 + (i % 2 ? 130 : -130)} r={190 + 12 * wave(t, 1, i * 0.1)} />)}</g>
<path d="M120 860C420 700 700 980 1000 840S1560 720 1830 880L1800 960C1500 840 1300 980 1020 930S460 800 150 950Z" fill="#6a2bd9" stroke="#1a1030" strokeWidth={10} />
{L.map((g, i) => { const k = 1 + 0.045 * wave(t, 2, i * 0.22), w = 124 + 10 * wave(t, 2, i * 0.22); return <g key={i} transform={`translate(${390 + i * 380} ${525 + (i % 2 ? 24 : -14)}) rotate(${[-7, 4, -3, 7][i] + 2 * wave(t, 1, i * 0.2)}) scale(${k} ${2 - k})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
<path d={dp(g)} stroke="#ffffff" strokeWidth={w + 66} /><path d={dp(g)} stroke="#1a1030" strokeWidth={w + 44} />{rep(5, (q) => <path key={q} d={dp(g)} stroke="#1a1030" strokeWidth={w + 30} transform={`translate(${q * 6} ${q * 7})`} />)}<path d={dp(g)} stroke="#1a1030" strokeWidth={w + 24} />
{DP.map(([x, y, h], q) => { const e = ss(0, 1, (1 + wave(t, 1, q * 0.2 + i * 0.3)) / 2); return <g key={q}><path d={`M${x} ${y}V${y + 60 + h * (0.4 + 0.6 * e)}`} stroke="#1a1030" strokeWidth={30} /><path d={`M${x} ${y}V${y + 58 + h * (0.4 + 0.6 * e)}`} stroke={C[i][1]} strokeWidth={15} /></g>; })}
<path d={dp(g)} stroke={`url(#c${i})`} strokeWidth={w} /><path d={dp(g)} stroke="#ffffff" strokeOpacity={0.85} strokeWidth={13} transform={`translate(-26 -30)`} strokeDasharray="70 44 16 700" /></g>; })}
{rep(6, (i) => <path key={i} d="M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z" transform={`translate(${[240, 620, 980, 1380, 1730, 1130][i]} ${[250, 190, 800, 200, 330, 250][i]}) scale(${0.3 + 1.1 * pulse(t * 2, i / 6, 0.14)})`} fill="#fff" stroke="#1a1030" strokeWidth={4} />)}
      </svg>
    </AbsoluteFill>
  );
};
