import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 1300;
const OUT = (() => { const c = [[0, 170], [120, 380], [66, 380], [210, 610], [120, 610], [310, 870], [0, 870]], o: number[][] = []; for (let i = 0; i < c.length - 1; i++) { const [x0, y0] = c[i], [x1, y1] = c[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 34)); for (let k = 0; k < n; k++) o.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]); } return [...o, [0, 870], ...o.slice(1).reverse().map(([x, y]) => [-x, y])]; })();
const N = OUT.length;
const TH = (() => { const o: {a: number[]; b: number[]; c: string}[] = []; [[17, '#f6f1e2'], [29, '#9fd0a4'], [23, '#f6f1e2'], [37, '#5fa673']].forEach(([s, c], k) => { let p = k * 3; for (let i = 0; i < N; i++) { const q = (i * 1 + Number(s)) % N; p = i; o.push({a: OUT[p], b: OUT[q], c: c as string}); } }); return o.filter(({a, b}) => seq(7).every((i) => { const u = (i + 1) / 8, x = Math.abs(a[0] + (b[0] - a[0]) * u), y = a[1] + (b[1] - a[1]) * u; const w = y < 380 ? ((y - 170) / 210) * 120 : y < 610 ? 66 + ((y - 380) / 230) * 144 : 120 + ((y - 610) / 260) * 190; return x <= w + 9; })); })();
const GR = rg(5, 54, (r) => { const y = r() * H, a = r() * 6; return `M${r() * 300 - 200} ${y}C500 ${y + a * 4} 1200 ${y - a * 5} ${W} ${y + a}`; });
export const X0011StringArtTree: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.62), a = ss(0.04, 0.5, u) * TH.length, b = ss(0.76, 0.98, u) * TH.length, tip = TH[Math.min(TH.length - 1, Math.floor(a))], f = a - Math.floor(a);
  return (
    <Svg bg="#8a5f3f">
      <defs><LG id="w" c={['#a87750', '#8d5f3d .5', '#6f472c']} /><RG id="v" c={['#ffdcae 0 .42', '#5a351d .6 .1', '#1d0e06 1 .62']} x={0.3} y={0.2} r={0.95} /></defs>
      <rect width={W} height={H} fill="url(#w)" />{seq(5).map((i) => <g key={i}><rect y={i * 220} width={W} height={216} fill={['#a06f49', '#8f613f', '#a87850', '#956543', '#8b5c3b'][i]} opacity={0.6} /><rect y={i * 220 + 214} width={W} height={7} fill="#2b170c" /><rect y={i * 220 + 1} width={W} height={2} fill="#dba878" opacity={0.5} /></g>)}
      {GR.map((d, i) => <path key={i} d={d} stroke="#4d2d19" strokeWidth={1 + (i % 3)} fill="none" opacity={0.3} />)}{[[380, 330], [820, 760], [1740, 540], [240, 900]].map(([x, y], i) => <g key={i} fill="none" stroke="#4d2d19" opacity={0.5}><ellipse cx={x} cy={y} rx={34} ry={13} strokeWidth={3} /><ellipse cx={x} cy={y} rx={18} ry={6} strokeWidth={5} /></g>)}
      <rect width={W} height={H} fill="url(#v)" />
      <g transform={`translate(${CX} 0)`}>
        <g transform="translate(9 12)" stroke="#2a150a" strokeWidth={2.4} opacity={0.2}>{TH.map((l, i) => i < a && i >= b && i % 2 === 0 && <path key={i} d={poly([l.a, l.b], false)} />)}</g>
        {TH.map((l, i) => { if (i >= a || i < b) return null; const k = i > a - 1 ? f : 1; return <path key={i} d={poly([l.a, [l.a[0] + (l.b[0] - l.a[0]) * k, l.a[1] + (l.b[1] - l.a[1]) * k]], false)} stroke={l.c} strokeWidth={2.2} opacity={0.9} />; })}
        {a < TH.length - 1 && b === 0 && <circle cx={tip.a[0] + (tip.b[0] - tip.a[0]) * f} cy={tip.a[1] + (tip.b[1] - tip.a[1]) * f} r={7} fill="#fff" />}
        {[[-34, 874], [34, 874], [34, 950], [-34, 950]].map(([x, y], i, A) => <path key={i} d={poly([[x, y], A[(i + 1) % 4]], false)} stroke="#e0b078" strokeWidth={6} />)}{seq(7).map((i) => <path key={i} d={`M-34 ${880 + i * 11}L34 ${890 + i * 10}`} stroke="#f0cf9a" strokeWidth={3} />)}
        {OUT.map(([x, y], i) => <g key={i}><path d={`M${x} ${y}l9 12`} stroke="#1f0f07" strokeWidth={6} opacity={0.35} strokeLinecap="round" /><circle cx={x} cy={y} r={7.5} fill="#8a5a1f" /><circle cx={x - 1.5} cy={y - 1.5} r={5.4} fill="#eec36c" /><circle cx={x - 2.5} cy={y - 2.5} r={2} fill="#fff6d6" /></g>)}
        <g transform={`translate(0 128) rotate(${4 * wave(t, 1)})`}><path d={star(3, 6, 62, 26)} fill="#2a150a" opacity={0.3} /><path d={star(0, 0, 62, 26)} fill="#c8352f" stroke="#f3d08a" strokeWidth={4} strokeLinejoin="round" />{seq(5).map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 0V-54M0 0L-16 -20" stroke="#f7b3a0" strokeWidth={1.8} />)}</g>
      </g>
    </Svg>
  );
};
