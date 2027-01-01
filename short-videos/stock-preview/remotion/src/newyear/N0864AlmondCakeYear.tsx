import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** kek vasilopita dengan 2028 badam: gula jatuh, syiling berkilau dalam hirisan. */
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
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const len = (l: Pt[]) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(0, -92, 104, 172, 46, 2.1, 0.46);
const AL = Y.flat().flatMap((l) => { const n = Math.round(len(l) / 42); return along(l, len(l) / n).slice(0, n + 1); });
const SG = rnd(31, 320, 4);

export const N0864AlmondCakeYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#2f6fa3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="k" s="#e9ad5a #c97d32:0.72 #8f4d1c" /><RG id="p" s="#fff #eef3f6:0.85 #c6d3dc" /><LG id="a" s="#f6d7a4 #c98a4a" /></defs>
<rect {...R(W, H)} fill="#2f74ad" />{rep(15 * 9, (i) => { const x = (i % 15) * 130, y = Math.floor(i / 15) * 130; return <g key={i} transform={`translate(${x + 50} ${y + 20})`}><rect x={-62} y={-62} width={124} height={124} fill={(i % 2) ? '#2b6aa0' : '#3580ba'} /><path d="M0 -40L12 -12L40 0L12 12L0 40L-12 12L-40 0L-12 -12Z" fill="none" stroke="#9fd0ee" strokeWidth={4} opacity={0.55} /></g>; })}
<path d="M0 0H1920V120L1800 180L1680 120L1560 180L1440 120L1320 180L1200 120L1080 180L960 120L840 180L720 120L600 180L480 120L360 180L240 120L120 180L0 120Z" fill="#fff" opacity={0.95} /><path d="M0 92L120 150L240 92L360 150L480 92L600 150L720 92L840 150L960 92L1080 150L1200 92L1320 150L1440 92L1560 150L1680 92L1800 150L1920 92" stroke="#2b6aa0" strokeWidth={6} fill="none" />
<Sh x={986} y={612} rx={560} ry={520} o={0.55} c="#0b2c48" /><circle cx={960} cy={580} r={478} fill="url(#p)" /><circle cx={960} cy={580} r={450} fill="none" stroke="#2f74ad" strokeWidth={9} /><circle cx={960} cy={580} r={434} fill="none" stroke="#2f74ad" strokeWidth={3} />
<circle cx={960} cy={592} r={398} fill="#6b3512" /><circle cx={960} cy={580} r={398} fill="url(#k)" />{rep(36, (i) => <path key={i} d="M0 -392Q16 -366 0 -346Q-16 -366 0 -392Z" transform={`translate(960 580) rotate(${i * 10})`} fill="#a8622a" opacity={0.5} />)}{rep(90, (i) => <circle key={i} cx={960 + Math.cos(i * 2.4) * 40 * Math.sqrt(i * 0.95)} cy={580 + Math.sin(i * 2.4) * 40 * Math.sqrt(i * 0.95)} r={3 + (i % 3)} fill="#a8622a" opacity={0.3} />)}
{SG.map((s, i) => { const r = Math.sqrt(s[0]) * 385, a = s[1] * TAU; return <circle key={i} cx={960 + Math.cos(a) * r} cy={580 + Math.sin(a) * r} r={1.8 + s[2] * 3.4} fill="#fffaf0" opacity={0.75} />; })}
<g transform="translate(960 590)"><path d={dp(Y.flat())} fill="none" stroke="#6b3410" strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />{AL.map((p, i) => { const g = pulse(t * 2, i / AL.length, 0.05); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${(p[2] * 180) / Math.PI}) scale(1.06)`}><path d="M-24 0C-20 -16 4 -18 26 0C4 18 -20 16 -24 0Z" fill="#5b2c0c" opacity={0.5} transform="translate(3 5)" /><path d="M-24 0C-20 -16 4 -18 26 0C4 18 -20 16 -24 0Z" fill={mix('#fbdcaa', '#ffffff', g)} stroke="#a8622a" strokeWidth={2} /><path d="M-18 0H18M-14 -6Q2 -9 16 -3M-14 6Q2 9 16 3" stroke="#a8622a" strokeWidth={1.8} fill="none" opacity={0.65} /></g>; })}{rep(40, (i) => <g key={`r${i}`} transform={`rotate(${i * 9}) translate(0 -318) rotate(90)`}><path d="M-20 0C-16 -13 4 -15 22 0C4 15 -16 13 -20 0Z" fill="#e3ae6a" stroke="#a8622a" strokeWidth={2} /></g>)}</g>
{rnd(12, 120, 5).map((s, i) => { const k = md(s[0] + t * (1 + Math.floor(s[1] * 2))), x = 480 + s[2] * 960 + 24 * wave(t, 1, s[3]); return <circle key={i} cx={x} cy={-20 + k * 1000} r={2 + s[4] * 3.4} fill="#fff" opacity={0.95 * ss(0, 0.05, k) * (1 - ss(0.75, 1, k))} />; })}
<g transform={`translate(1690 880) rotate(${6 * wave(t, 1)})`}>{[[0, 0, 62], [-110, 60, 52], [76, 96, 46]].map(([x, y, r], i) => { const k = Math.abs(Math.cos(TAU * (i ? 0 : t))); return <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={r} ry={r} cx={5} cy={8} fill="#0b2c48" opacity={0.4} /><g transform={`scale(${i ? 1 : Math.max(0.1, k)} 1)`}><circle r={r} fill="#b9852a" /><circle r={r - 5} fill="#f0c453" /><circle r={r - 15} fill="none" stroke="#b9852a" strokeWidth={4} /><path d={`M0 ${-r * 0.5}L${r * 0.14} ${-r * 0.14}L${r * 0.5} 0L${r * 0.14} ${r * 0.14}L0 ${r * 0.5}L${-r * 0.14} ${r * 0.14}L${-r * 0.5} 0L${-r * 0.14} ${-r * 0.14}Z`} fill="#b9852a" /></g></g>; })}</g>
<g transform="translate(220 860) rotate(-30)"><path d="M0 120C-20 40 10 -40 0 -150" stroke="#5f7a3a" strokeWidth={8} fill="none" />{rep(11, (i) => <path key={i} d="M0 0C20 -18 60 -16 76 0C60 14 20 16 0 0Z" transform={`translate(${i % 2 ? 2 : -2} ${100 - i * 24}) rotate(${(i % 2 ? -28 : 208) + 3 * wave(t, 1, i * 0.1)})`} fill={i % 3 ? '#8fa868' : '#6f8f4f'} />)}{[[24, 30], [-26, -10], [22, -60]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={15} ry={20} fill="#4a4a5f" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
