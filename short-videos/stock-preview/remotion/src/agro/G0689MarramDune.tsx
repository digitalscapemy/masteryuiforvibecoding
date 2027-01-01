import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Lakaran pensel: dune terpotong tunjuk rizom; rumput melentur, pasir menyapu puncak. */
const r = mulberry32(89), K = '#4a4642', DY = (x: number) => 640 - 250 * Math.exp(-(((x - 1080) / 470) ** 2)) * (x > 1080 ? 1 - 0.1 * Math.sin((x - 1080) / 90) : 1) + 30 * Math.sin(x / 330 + 2) + 90;
const HT = R(560, () => { const x = r() * W, d = r() ** 1.4; return {x, y: DY(x) + 14 + d * 420, l: 24 + r() * 60, a: -0.34 + r() * 0.12 + (x > 1080 ? 0.5 : 0), o: (1 - d) * 0.5 + 0.1}; });
const TF = [[620, 0.72], [760, 0.95], [900, 1.1], [1030, 1.25], [1160, 1.15], [1300, 0.9], [1450, 0.72], [420, 0.55]].map(([x, s]) => ({x, s, b: R(22, () => [(r() - 0.5) * 2, 0.6 + r() * 0.5, r()])})), GS = R(260, () => ({p: r(), h: r() ** 2, k: 1 + Math.floor(r() * 2), s: 1.6 + r() * 3}));
const RZ = TF.map((f, i) => R(5, (k) => { let x = f.x, y = DY(f.x) + 6, a = Math.PI / 2 + (k - 2) * 0.42; let d = `M${x} ${y.toFixed(0)}`; for (let n = 0; n < 9; n++) { x += Math.cos(a) * 42 * f.s; y += Math.sin(a) * 40 * f.s; a += (r() - 0.5) * 0.5; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; }));
export const G0689MarramDune: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f4efe4">
      <defs><G id="sd" c={['#efe0bf', '#e2cc9f 1 .5', '#cfb585']} /><G id="sk" c={['#f7f3ea', '#f1e9da']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />{R(70, (i) => <path key={i} d={`M${(i * 211) % W} ${40 + ((i * 97) % 420)}l${120 + (i % 5) * 40} ${-26 - (i % 3) * 9}`} stroke="#b9b3a6" strokeWidth={2} opacity={0.28} strokeLinecap="round" />)}
      {/* laut */}
      <path d="M0 640H1920V760H0Z" fill="#d9dfdc" />{R(26, (i) => <path key={i} d={wl(-10, W + 10, 50, (x) => 650 + i * 5 + 2 * Math.sin(TAU * (x / 193 - 2 * t) + i))} stroke={K} strokeWidth={1.8} strokeDasharray={`${40 + (i % 4) * 30} ${50 + (i % 5) * 24}`} opacity={0.4} fill="none" />)}
      <path d={wl(-10, W + 10, 120, DY) + 'V1090H-10Z'} fill="url(#sd)" />{HT.map((h, i) => <path key={i} d={`M${h.x} ${h.y}l${Math.cos(h.a) * h.l} ${Math.sin(h.a) * h.l * 0.5}`} stroke={K} strokeWidth={2} opacity={h.o * 0.7} strokeLinecap="round" />)}
      <path d={wl(-10, W + 10, 120, DY)} stroke={K} strokeWidth={5} fill="none" /><path d={wl(-10, W + 10, 120, (x) => DY(x) + 5 + 2 * Math.sin(x / 9))} stroke={K} strokeWidth={2} fill="none" opacity={0.6} />
      {/* rizom mendatar + akar */}
      {[90, 190].map((o, i) => <path key={i} d={wl(330, 1560, 60, (x) => DY(x) + o + 12 * Math.sin(x / 47 + i))} stroke={K} strokeWidth={9 - i * 2} fill="none" strokeLinecap="round" />)}{[90, 190].map((o, i) => <path key={i} d={wl(330, 1560, 60, (x) => DY(x) + o + 12 * Math.sin(x / 47 + i) - 1)} stroke="#e9dcc0" strokeWidth={4} fill="none" strokeDasharray="22 7" strokeDashoffset={-t * 29 * 3} />)}
      {RZ.map((g, i) => g.map((d, k) => <path key={`${i}${k}`} d={d} stroke={K} strokeWidth={k === 2 ? 5 : 3} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.85} />))}{R(60, (i) => { const x = 360 + i * 20, y = DY(x) + 90 + 12 * Math.sin(x / 47); return <path key={i} d={`M${x} ${y}q${(i % 3) * 5 - 5} 18 ${(i % 2) * 14 - 7} 40`} stroke={K} strokeWidth={2} fill="none" opacity={0.6} />; })}
      {/* rumput */}
      {TF.map((f, i) => f.b.map((b, k) => { const gs = 0.5 + 0.5 * wave(t, 2, -f.x / 1700 + b[2] * 0.08), L = 240 * f.s * b[1], lean = b[0] * 70 * f.s + (70 + 80 * gs) * f.s, x0 = f.x + b[0] * 26 * f.s, y0 = DY(x0) + 4, x1 = x0 + lean, y1 = y0 - L * (0.9 - 0.16 * gs), q = `Q${x0 + lean * 0.14} ${y0 - L * 0.66}`; return <g key={`${i}${k}`}><path d={`M${x0 - 4} ${y0}${q} ${x1} ${y1}Q${x0 + lean * 0.14 + 11} ${y0 - L * 0.58} ${x0 + 5} ${y0}Z`} fill={k % 3 ? '#a9b08a' : '#c9cba8'} stroke={K} strokeWidth={2.4} strokeLinejoin="round" />{k % 7 === 0 && R(7, (n) => <path key={n} d={`M${x1 - 4 * n} ${y1 + 9 * n}l-7 -10M${x1 - 4 * n} ${y1 + 9 * n}l8 -6`} stroke={K} strokeWidth={2.6} />)}</g>; }))}
      {/* pasir ditiup */}
      {GS.map((g, i) => { const u = fr(t * g.k * 2 + g.p), x = 260 + 1560 * u, b = DY(x), sh = x > 1080 ? Math.max(0, (x - 1080) / 700) : 0, y = b - 8 - g.h * 90 - 40 * hp(fr(u * 5 + g.p)) * (1 - g.h) - sh * 20; return <path key={i} d={`M${x} ${y}l${-12 - g.s * 3} ${2}`} stroke="#8a7a5c" strokeWidth={g.s} strokeLinecap="round" opacity={0.75 * hp(u)} />; })}
      {R(7, (i) => { const u = fr(t * 2 + i / 7); return <path key={i} d={`M${200 + i * 210 + 300 * u} ${250 + (i % 4) * 66}q60 -22 130 0t120 -6`} stroke={K} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.4 * hp(u)} />; })}
      {[[240, 200], [330, 240], [1660, 190]].map(([x, y], i) => { const w = 10 * wave(t, 4, i * 0.2); return <path key={i} d={`M${x - 34} ${y - w}Q${x - 14} ${y - 15} ${x} ${y}Q${x + 14} ${y - 15} ${x + 34} ${y - w}`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
    </Sv>
  );
};
