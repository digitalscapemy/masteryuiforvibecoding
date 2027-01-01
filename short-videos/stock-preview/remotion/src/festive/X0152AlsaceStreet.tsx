import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const blot = (p: number[][], s: number, a: number) => { const r = mulberry32(s), o: number[][] = []; p.forEach((q, i) => { const n = p[(i + 1) % p.length], L = Math.hypot(n[0] - q[0], n[1] - q[1]), k = Math.max(1, Math.round(L / 50)); for (let j = 0; j < k; j++) o.push([q[0] + ((n[0] - q[0]) * j) / k + (r() - 0.5) * a, q[1] + ((n[1] - q[1]) * j) / k + (r() - 0.5) * a]); }); return poly(o); };
const VX = 960, VY = 640;
const FC = ['#f3c3a0', '#b9cdb0', '#f0dcb4', '#e3a79a', '#c9d6dc', '#ecd0a8'];
const Facade = React.memo(({side, a, b, h, c, s}: {side: number; a: number; b: number; h: number; c: string; s: number}) => { const P = (u: number, v: number) => { const x = VX + side * (a + (b - a) * u), k = Math.abs(x - VX) / 960; return [x, VY + 330 * k - v * k * h]; }; const q = (u0: number, v0: number, u1: number, v1: number) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)]; const r = mulberry32(s), G = P(0.5, 1.46); const br = '#8a5a44'; return <g>
  <path d={blot([P(0, 0), P(1, 0), P(1, 1), G, P(0, 1)], s, 7)} fill={c} opacity={0.95} /><path d={blot([P(0, 0), P(1, 0), P(1, 0.5), P(0.4, 0.4), P(0, 0.56)], s + 2, 16)} fill={mix(c, '#7a5a6a', 0.4)} opacity={0.28} /><path d={blot([P(0.1, 0.5), P(0.8, 0.6), P(0.9, 1), P(0.4, 1.1)], s + 5, 26)} fill="#fff" opacity={0.22} />
  {[0.34, 0.67, 1].map((v) => <path key={v} d={poly([P(0, v), P(1, v)], false)} stroke={br} strokeWidth={9} opacity={0.85} />)}{[0, 0.25, 0.5, 0.75, 1].map((u) => <path key={u} d={poly([P(u, 0.34), P(u, 1)], false)} stroke={br} strokeWidth={7} opacity={0.85} />)}{[[0, 0.34, 0.25, 0.67], [1, 0.34, 0.75, 0.67], [0.25, 1, 0, 0.67], [0.75, 1, 1, 0.67], [0.28, 1, 0.5, 1.4], [0.72, 1, 0.5, 1.4], [0.18, 1.2, 0.82, 1.2]].map((d, i) => <path key={i} d={poly([P(d[0], d[1]), P(d[2], d[3])], false)} stroke={br} strokeWidth={6} opacity={0.8} />)}
  {[0.25, 0.5].flatMap((u) => [0.38, 0.71].map((v) => <g key={`${u}${v}`}><path d={poly(q(u + 0.05, v, u + 0.2, v + 0.22))} fill="#ffdf94" stroke="#7a4f3c" strokeWidth={4} /><path d={poly([P(u + 0.125, v), P(u + 0.125, v + 0.22)], false)} stroke="#7a4f3c" strokeWidth={3} /><path d={poly(q(u + 0.015, v, u + 0.045, v + 0.22))} fill="#8fa98a" /><path d={poly(q(u + 0.205, v, u + 0.235, v + 0.22))} fill="#8fa98a" /><path d={blot(q(u + 0.03, v - 0.04, u + 0.22, v), s, 8)} fill="#5f8a64" />{seq(4).map((i) => { const p = P(u + 0.06 + i * 0.045, v - 0.02); return <circle key={i} cx={p[0]} cy={p[1]} r={4 + r() * 3} fill="#d9564a" />; })}</g>))}
  <path d={poly(q(0.1, 0, 0.3, 0.26))} fill="#8a5040" /><path d={poly(q(0.42, 0.06, 0.9, 0.27))} fill="#ffe2a0" stroke="#7a4f3c" strokeWidth={5} /><path d={blot([P(0.38, 0.31), P(0.94, 0.31), P(0.96, 0.25), P(0.36, 0.25)], s, 6)} fill={['#c9564a', '#6f9a7a', '#d9905a'][s % 3]} /><path d={blot([P(-0.05, 0.98), G, P(1.05, 0.98), P(1.08, 1.06), [G[0], G[1] - 26], P(-0.08, 1.06)], s, 9)} fill="#fffaf4" stroke="#c9b8b4" strokeWidth={2} /></g>; });
const HL = [{a: 70, b: 190, h: 560}, {a: 180, b: 350, h: 660}, {a: 340, b: 600, h: 600}, {a: 585, b: 1000, h: 700}];
export const X0152AlsaceStreet: React.FC = () => {
  const t = useT();

  const gar = (z: number, k: number) => { const w = 960 * z, y = VY - 440 * z, n = 25, d = 120 * z; return <g key={k}><path d={`M${VX - w} ${y}Q${VX} ${y + d * 2} ${VX + w} ${y}`} stroke="#7a8a6a" strokeWidth={3 + z * 5} fill="none" />{seq(n).map((i) => { const u = (i + 0.5) / n, x = VX - w + 2 * w * u, yy = y + 4 * d * u * (1 - u), b = 0.5 + 0.5 * wave(t, 3, i * 0.33 + k * 0.2); return <g key={i}><circle cx={x} cy={yy + 7 * z} r={(9 + 9 * b) * (0.5 + z)} fill="#ffd880" opacity={0.3} /><circle cx={x} cy={yy + 7 * z} r={6.5 * (0.45 + z)} fill={mix('#f7b04a', '#fff3c4', b)} /></g>; })}<g transform={`translate(${VX} ${y + d + 8}) scale(${0.5 + z}) rotate(${4 * wave(t, 2, k * 0.3)})`}><path d={star(0, 30, 34, 14, 5)} fill="#f7c65a" stroke="#d9973a" strokeWidth={3} /></g></g>; };
  return (
    <Svg bg="#fbf1e6">
      <defs><LG id="s" c={['#b9c9dc', '#f0d3c4 .55', '#fdebd4']} /></defs><rect width={W} height={H} fill="url(#s)" opacity={0.9} />{rg(7, 26, (r, i) => <ellipse key={i} cx={r() * W} cy={r() * 420} rx={120 + r() * 200} ry={40 + r() * 70} fill={i % 2 ? '#fff' : '#a9bcd6'} opacity={0.14} />)}
      <path d="M905 650V470L930 440V380L960 300L990 380V440L1015 470V650Z" fill="#c9b4bc" opacity={0.85} /><path d="M926 384L960 290L994 384Z" fill="#9aa6bc" /><rect x={948} y={420} width={24} height={40} rx={12} fill="#ffe2a0" />
      <path d={blot([[VX - 60, VY], [VX + 60, VY], [W + 60, 1100], [-60, 1100]], 3, 10)} fill="#f4ece8" />{rg(6, 120, (r, i) => { const v = r() ** 0.7, y = VY + 20 + v * 420, x = VX + (r() - 0.5) * 2 * (60 + v * 900); return <ellipse key={i} cx={x} cy={y} rx={8 + v * 26} ry={3 + v * 9} fill={i % 2 ? '#d3c4c9' : '#fffdfa'} opacity={0.6} />; })}
      {HL.map((h, i) => <g key={i}><Facade side={-1} {...h} c={FC[i]} s={i * 3 + 2} /><Facade side={1} {...h} h={h.h * (i % 2 ? 0.92 : 1.06)} c={FC[(i + 3) % 6]} s={i * 3 + 30} /></g>)}
      {[-1, 1].map((s) => [0.24, 0.45, 0.8].map((z, k) => { const b = 0.5 + 0.5 * wave(t, 2, k * 0.3 + s * 0.2); return <ellipse key={`${s}${k}`} cx={VX + s * 960 * z * 0.78} cy={VY + 330 * z + 30 * z} rx={170 * z} ry={34 * z} fill="#ffd27a" opacity={0.22 + 0.2 * b} />; }))}{[0.2, 0.4, 0.78].map(gar)}
      {[[-1, 0.62], [1, 0.66]].map(([s, z], i) => <g key={i} transform={`translate(${VX + s * 960 * z * 0.72} ${VY + 330 * z + 40}) scale(${0.9})`}><path d="M-34 0L-26 50H26L34 0Z" fill="#b5644a" />{[0, 1, 2].map((k) => <path key={k} d={blot([[0, -190 + k * 50], [46 + k * 16, -90 + k * 46], [-46 - k * 16, -90 + k * 46]], k + i * 5, 9)} fill={['#8fb08a', '#77a07a', '#5f8a68'][k]} />)}{seq(13).map((k) => <circle key={k} cx={Math.sin(k * 2.3) * (12 + k * 4)} cy={-160 + k * 13} r={6} fill={mix('#f2953f', '#fff0b4', 0.5 + 0.5 * wave(t, 3, k * 0.3))} />)}</g>)}
      <Snow t={t} n={170} s={6} r={[3, 8]} /><rect width={W} height={H} fill="#f7e3cf" opacity={0.07} />
    </Svg>
  );
};
