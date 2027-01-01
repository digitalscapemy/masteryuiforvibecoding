import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Lutsinar: kontur ameba berubah bentuk, pseudopod menjulur ke bakteria dan menelannya. */
const CX = 760, CY = 560, r = mulberry32(99), GRN = R(150, () => ({a: r() * TAU, q: Math.sqrt(r()) * 0.84, s: 2.5 + r() * 7, k: r() > 0.5 ? 1 : -1, c: r(), p: r()})), BT = R(34, () => ({x: r() * W, y: r() * H, a: r() * 360, s: 0.6 + r() * 0.6, p: r()}));
export const G0660SoilAmoeba: React.FC = () => {
  const t = useT();
  const A = TAU * t, lobes = [[0.25, 0], [1.35, 0.3], [2.5, 0.62], [3.5, 0.15], [4.5, 0.8], [5.5, 0.45]];
  const rad = (a: number) => 205 + 14 * Math.sin(3 * a + A) + lobes.reduce((s, [b, p]) => { const d = Math.atan2(Math.sin(a - b), Math.cos(a - b)), e = 0.5 + 0.5 * Math.sin(A + TAU * p); return s + (60 + 190 * e) * Math.exp(-((d / (0.34 - 0.08 * e)) ** 2)); }, 0);
  const ring = (k: number, o = 0) => { const P = R(90, (i) => { const a = (i / 90) * TAU, q = rad(a) * k + o; return [CX + Math.cos(a) * q * 1.12, CY + Math.sin(a) * q * 0.94]; }); return pa(P); };
  const Bac = (x: number, y: number, a: number, s: number, o: number, k: string | number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}><path d="M34 0q18 -14 34 0t34 0" stroke="#ff7ad0" strokeWidth={3.4} fill="none" /><rect x={-36} y={-15} width={72} height={30} rx={15} fill="#e2359c" /><rect x={-28} y={-10} width={46} height={8} rx={4} fill="#ffc2ea" opacity={0.8} /></g>;
  return (
    <Sv bg="#05121f">
      <defs><G id="b" r c={['#0f3a52', '#0a2034', '#040b16']} u="0.4 0.52 0.8" /><G id="am" r c={['#8ff7ff .3', '#2fb9d9 .34 .6', '#1a7fb5 .5 .9', '#7ff2ff .7']} u="0.45 0.45 0.62" /><G id="nu" r c={['#ffe9a8', '#f2a23c .9 .6', '#b3561a .8']} u="0.4 0.35 0.7" /><G id="va" r c={['#ffffff .05', '#b9f6ff .35 .8', '#e9feff .9']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(70, (i) => <circle key={i} cx={(i * 283) % W + 18 * wave(t, 1, i * 0.1)} cy={(i * 167) % H} r={2 + (i % 4) * 2} fill="#7fd9ef" opacity={0.16} />)}
      {BT.map((b, i) => Math.hypot(b.x - CX, b.y - CY) > 470 ? Bac(b.x + 26 * wave(t, 1, b.p), b.y + 20 * wave(t, 1, b.p + 0.25), b.a + 24 * wave(t, 2, b.p), b.s, 0.72, i) : null)}
      <path d={ring(1, 26)} fill="#2fb9d9" opacity={0.1} /><path d={ring(1, 12)} fill="#2fb9d9" opacity={0.14} /><path d={ring(1)} fill="url(#am)" stroke="#a9f6ff" strokeWidth={6} /><path d={ring(0.86)} fill="#8ff7ff" opacity={0.1} /><path d={ring(0.94)} fill="none" stroke="#e9feff" strokeWidth={2.5} strokeDasharray="60 40" opacity={0.5} />
      <clipPath id="c"><path d={ring(0.97)} /></clipPath><g clipPath="url(#c)">{GRN.map((g, i) => { const a = g.a + 0.5 * Math.sin(A + g.p * TAU) * g.k, q = rad(a) * g.q; return <circle key={i} cx={CX + Math.cos(a) * q * 1.12} cy={CY + Math.sin(a) * q * 0.94} r={g.s} fill={g.c > 0.7 ? '#ffd27a' : g.c > 0.35 ? '#d9fbff' : '#4fd0e8'} opacity={0.65} />; })}</g>
      {/* vakuol mengecut, nukleus */}
      <circle cx={CX + 110} cy={CY - 90} r={38 + 18 * wave(t, 2)} fill="url(#va)" /><circle cx={CX - 130} cy={CY + 90} r={30} fill="url(#va)" />
      <g transform={`translate(${CX - 40 + 16 * Math.cos(A)} ${CY - 10 + 12 * Math.sin(A)})`}><circle r={74} fill="url(#nu)" /><circle r={74} fill="none" stroke="#ffe9a8" strokeWidth={4} opacity={0.8} /><circle cx={12} cy={8} r={26} fill="#8f3a10" opacity={0.75} /><circle cx={-24} cy={-26} r={13} fill="#fff6d6" opacity={0.8} /></g>
      {/* mangsa: hanyut ke pseudopod, ditelan, larut */}
      {lobes.map(([b, p], i) => { const u = fr(t + p + 0.25 - 0.5 + 0.5), R0 = 660, e = 0.5 + 0.5 * Math.sin(A + TAU * p); const u2 = fr(t + p - 0.0), q = u2 < 0.3 ? mix(R0, rad(b) + 22, ss(0, 0.3, u2)) : mix(rad(b) + 22, 130, ss(0.3, 0.72, u2)), o = Math.min(1, u2 * 8) * (1 - ss(0.66, 0.9, u2)), x = CX + Math.cos(b) * q * 1.12, y = CY + Math.sin(b) * q * 0.94, s = 0.95 * (1 - 0.55 * ss(0.5, 0.9, u2)); return <g key={i}>{u2 > 0.34 && <circle cx={x} cy={y} r={50} fill="url(#va)" opacity={ss(0.34, 0.44, u2) * (1 - ss(0.8, 0.97, u2))} />}{Bac(x, y, b * 57 + 40 * Math.sin(u2 * 9), s, o, 'b')}{e > 2 ? u : null}</g>; })}
    </Sv>
  );
};
