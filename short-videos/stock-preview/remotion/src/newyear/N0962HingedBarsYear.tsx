import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** rantai bar berengsel melipat dari garis lurus jadi 2028: bar berpusing pada engsel. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const T = yr(960, 330, 240, 420, 120, 2.4).map((g) => { const l = g.length > 1 ? [...g[0].slice(0, -2), ...g[1].slice(0, -2)] : g[0]; return along(l, len(l) / 15.999).map((p) => [p[0], p[1]] as Pt); });
const C = ['#f2553d', '#ff9b71', '#2f4858', '#33a1a1'];

export const N0962HingedBarsYear: React.FC = () => {
  const t = useT();
const k = env(t + 0.5, 0.06, 0.3, 0.7, 0.28);
const mix2 = (a: number, b: number, e: number) => a + (b - a) * e;
const G = T.map((p, j) => { const n = p.length - 1, mx = 960 + (j - 1.5) * 360; return p.map((q, i) => { const s = cl(k * 1.6 - (i / n) * 0.6), e = s * s * (3 - 2 * s); return [mix2(mx - 165 + (i / n) * 330, q[0], e), mix2(780, q[1], e) - Math.sin(Math.PI * e) * (i % 2 ? 46 : -10)] as Pt; }); });
  return (
    <AbsoluteFill style={{background: '#fdf0e7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#fdf0e7" /><rect y={812} width={W} height={268} fill="#f8dfd0" />
{G.map((p, j) => <g key={j}><Sh x={960 + (j - 1.5) * 360} y={826} rx={210} ry={22} o={0.22} c="#6b2b17" />
{p.slice(1).map((q, i) => <line key={i} x1={p[i][0] + 6} y1={p[i][1] + 9} x2={q[0] + 6} y2={q[1] + 9} stroke={lit(C[j], -0.35)} strokeWidth={46} strokeLinecap="round" />)}
{p.slice(1).map((q, i) => <line key={i} x1={p[i][0]} y1={p[i][1]} x2={q[0]} y2={q[1]} stroke={i % 2 ? C[j] : lit(C[j], 0.16)} strokeWidth={46} strokeLinecap="round" />)}
{p.map((q, i) => <g key={i} transform={`translate(${q[0]} ${q[1]})`}><circle r={12} fill={lit(C[j], -0.3)} /><circle r={9} cy={-1.5} fill="#fff3e6" /><path d="M-5 -1.5H5" stroke={lit(C[j], -0.3)} strokeWidth={2.4} transform={`rotate(${i * 50 + k * 360} 0 -1.5)`} /></g>)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
