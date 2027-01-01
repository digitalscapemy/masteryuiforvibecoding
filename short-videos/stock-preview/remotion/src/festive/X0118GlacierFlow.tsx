import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

const P0 = (u: number) => { const y = -420 + u * 1920; return [960 + 210 * Math.sin(u * 5.2 + 0.3) + 40 * Math.sin(u * 9 + 1), y]; };
const PR = seq(141).map((i) => { const u = i / 140, a = P0(u), b = P0(u + 0.004), L = Math.hypot(b[0] - a[0], b[1] - a[1]); return {x: a[0], y: a[1], nx: -(b[1] - a[1]) / L, ny: (b[0] - a[0]) / L, w: 300 + 50 * Math.sin(u * 5 + 2) + u * 80}; });
const ln = (v: number, wob = 0, ph = 0) => poly(PR.map((p, i) => { const q = v + wob * Math.sin(i * 0.19 + ph) * 0.03; return [p.x + p.nx * p.w * q, p.y + p.ny * p.w * q]; }), false);
const band = (a: number, b: number) => poly([...PR.map((p, i) => [p.x + p.nx * p.w * (a + 0.012 * Math.sin(i * 0.5 + a * 20)), p.y + p.ny * p.w * (a + 0.012 * Math.sin(i * 0.5 + a * 20))]), ...[...PR].reverse().map((p, i) => [p.x + p.nx * p.w * (b + 0.012 * Math.sin(i * 0.43 + b * 20)), p.y + p.ny * p.w * (b + 0.012 * Math.sin(i * 0.43 + b * 20))])]);
const MO = [[-0.66, 0.04, '#4a4a52'], [-0.4, 0.05, '#5c5a5e'], [-0.16, 0.022, '#6e6a6a'], [0.06, 0.07, '#3f4048'], [0.3, 0.03, '#62605f'], [0.56, 0.055, '#4a4a52'], [0.78, 0.03, '#5c5a5e']] as [number, number, string][];
const RG1 = [-1, 1].flatMap((s) => rg(s + 9, 64, (r, i) => { const j = Math.min(139, Math.floor((i / 64) * 140 + r() * 3)), p = PR[j], L = 260 + r() * 620, sp = 24 + r() * 26, q = (d: number, o: number) => [p.x - p.nx * 0 + p.nx * s * (p.w + d) + (r() - 0.5) * 20 - p.ny * -o, p.y + p.ny * s * (p.w + d) + p.nx * -o + (r() - 0.5) * 20]; const a = q(-14, 0), t1 = q(L * 0.5, sp), t2 = q(L, 0), b = q(L * 0.5, -sp); return {d1: poly([a, t1, t2]), d2: poly([a, b, t2]), k: r(), s, rl: poly(seq(5).map((m) => { const v = m / 4; return [a[0] + (t2[0] - a[0]) * v + (r() - 0.5) * 20, a[1] + (t2[1] - a[1]) * v + (r() - 0.5) * 16]; }), false)}; }));
export const X0118GlacierFlow: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#8d98a8">
      <defs><LG id="ic" c={['#f5fafd', '#dcebf4 .5', '#c9dfec']} /></defs>
      <rect width={W} height={H} fill="#a7b2c0" />{rg(4, 70, (r, i) => <path key={i} d={poly([[r() * W, r() * H], [r() * W, r() * H], [r() * W, r() * H]])} fill={i % 2 ? '#dfe8ef' : '#6d7a8c'} opacity={0.07} />)}
      {RG1.map((q, i) => <g key={i}><path d={q.d1} fill={mix('#f4f8fb', '#cbd8e4', q.k)} /><path d={q.d2} fill={mix('#5f6c80', '#8592a5', q.k)} /><path d={q.rl} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} /></g>)}
      <path d={band(-1.03, 1.03)} fill="#3d4654" opacity={0.55} transform="translate(12 14)" /><path d={band(-1, 1)} fill="url(#ic)" />
      {seq(13).map((i) => { const v = -0.9 + i * 0.15; return <path key={i} d={ln(v, 1, i)} stroke={i % 2 ? '#9cc3da' : '#ffffff'} strokeWidth={9} fill="none" strokeDasharray="130 50 46 74" strokeDashoffset={-t * 300 * (2 - Math.round(Math.abs(v)))} opacity={0.55} strokeLinecap="round" />; })}
      {MO.map(([v, w, c], i) => <g key={i}><path d={band(v - w, v + w)} fill={c} /><path d={band(v - w * 1.5, v + w * 1.5)} fill={c} opacity={0.25} />{[-0.6, 0, 0.6].map((q, k) => <path key={k} d={ln(v + w * q, 1, i + k)} stroke={k === 1 ? '#2b2c34' : '#a39f9b'} strokeWidth={5} fill="none" strokeDasharray={['14 26 40 20', '60 30 20 40', '22 18 50 10'][k]} strokeDashoffset={-t * [300, 300, 300][k] * (2 - Math.round(Math.abs(v)))} opacity={0.8} strokeLinecap="round" />)}</g>)}
      {seq(28).map((i) => { const u = mod(i / 28 + t / 28 * 4), j = Math.min(139, Math.floor(u * 140)), f = u * 140 - j, p = PR[j], q = PR[Math.min(140, j + 1)], X = p.x + (q.x - p.x) * f, Y = p.y + (q.y - p.y) * f, s = i % 2 ? 1 : -1, op = Math.min(1, u * 12, (1 - u) * 12); return <path key={i} d={`M${X + p.nx * p.w * 0.97 * s} ${Y + p.ny * p.w * 0.97 * s}Q${X + p.nx * p.w * 0.8 * s} ${Y + 34} ${X + p.nx * p.w * 0.66 * s} ${Y + 14}`} stroke="#4f9cc4" strokeWidth={8} fill="none" strokeLinecap="round" opacity={op * 0.8} />; })}
      {[0, 0.34, 0.67].map((p, i) => { const q = mod(t + p); return <g key={i} opacity={Math.sin(q * Math.PI) * 0.8}><ellipse cx={q * 2900 - 480 + 90} cy={260 + i * 290 + 90} rx={230} ry={70} fill="#2f3b4c" opacity={0.18} />{seq(6).map((k) => <ellipse key={k} cx={q * 2900 - 480 + (k - 2.5) * 74} cy={260 + i * 290 + (k % 2) * 22} rx={100} ry={44} fill="#fff" opacity={0.5} />)}</g>; })}
    </Svg>
  );
};
