import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 2028 berpecah gaya kubisme: faset beralih sudut. */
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
/** Garis jadi bentuk pen kaligrafi: lebar ikut arah (thin..thick, sudut mata pen a). */
const nib = (l: Pt[], thin: number, thick: number, a = 0) => {
  const L: Pt[] = [], R: Pt[] = [];
  l.forEach((p, i) => {
    const q = l[Math.max(0, i - 1)], r = l[Math.min(l.length - 1, i + 1)], t = Math.atan2(r[1] - q[1], r[0] - q[0]), w = (thin + (thick - thin) * Math.abs(Math.sin(t - a)) ** 1.5) / 2;
    L.push([p[0] - Math.sin(t) * w, p[1] + Math.cos(t) * w]); R.push([p[0] + Math.sin(t) * w, p[1] - Math.cos(t) * w]);
  });
  return 'M' + [...L, ...R.reverse()].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
};
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 280, 260, 510, 110, 3);
const F = (() => { const r = mulberry32(41); return rep(13 * 8, (i) => { const x = (i % 13) * 160 - 80, y = Math.floor(i / 13) * 160 - 60; return {x: x + (r() - 0.5) * 60, y: y + (r() - 0.5) * 60, a: r() * 6, k: Math.floor(r() * 7), q: r(), s: 130 + r() * 110, v: r()}; }); })();
const C = ['#8a6f4e', '#b89a6c', '#6f7c80', '#d8c6a4', '#4d5a63', '#a3805a', '#94a3a0'], N = ['#f4e8d0', '#d96b3f', '#e9c27a', '#2c3e50'];

export const N0915CubistFacets: React.FC = () => {
  const t = useT();
const poly = (f: typeof F[number], g: number) => { const n = 3 + (f.k % 2), a = f.a + 0.14 * wave(t, 1, f.q); return rep(n, (i) => `${(f.x + Math.cos(a + (i * TAU) / n) * f.s * g).toFixed(1)},${(f.y + Math.sin(a + (i * TAU) / n) * f.s * g).toFixed(1)}`).join(' '); };
  return (
    <AbsoluteFill style={{background: '#cdb89a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs>{F.slice(0, 104).map((f, i) => <LG key={i} id={`f${i}`} s={`${lit(C[f.k], 0.25 * f.q)} ${lit(C[f.k], -0.3)}`} a={f.v * 360 + 40 * wave(t, 1, f.q)} />)}{F.slice(0, 104).map((f, i) => <LG key={`n${i}`} id={`n${i}`} s={`${lit(N[f.k % 3], 0.3)} ${lit(N[f.k % 3], -0.22)}`} a={f.v * 360 + 60 * wave(t, 1, f.q)} />)}<clipPath id="u">{Y.flat().map((l, i) => <path key={i} d={nib(l, 96, 96)} />)}</clipPath></defs>
<rect {...R(W, H)} fill="#b89a6c" />{F.map((f, i) => <polygon key={i} points={poly(f, 1)} fill={`url(#f${i})`} stroke="#3b3024" strokeOpacity={0.5} strokeWidth={2.5} />)}
<path d="M300 180C420 420 300 700 520 1000M1620 120C1450 380 1640 640 1400 1020M0 620C500 480 1300 760 1920 520" stroke="#2c2620" strokeWidth={4} fill="none" opacity={0.6} />
<rect {...R(W, H)} fill="#1c2630" opacity={0.42} /><g stroke="#1e1a16" strokeWidth={16} strokeLinejoin="round" fill="#2c3e50">{Y.flat().map((l, i) => <path key={i} d={nib(l, 96, 96)} />)}</g>
<g clipPath="url(#u)"><rect {...R(W, H)} fill="#e9c27a" />{F.map((f, i) => <polygon key={i} points={poly({...f, s: f.s * 0.8}, 1)} fill={`url(#n${i})`} stroke="#3b2a1c" strokeWidth={3} />)}{rep(12, (i) => <path key={i} d={`M${i * 170 + 20 * wave(t, 1, i * 0.1)} 200L${i * 170 + 230} 860`} stroke="#3b2a1c" strokeWidth={2.5} opacity={0.5} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
