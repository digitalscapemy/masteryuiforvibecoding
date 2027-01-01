import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const U = 120, CX = 960;
type Q = {p: number[][]; f: string; x: number; y: number};
const QS: Q[] = (() => { const o: Q[] = [], r = mulberry32(27), bgf = ['cr', 'dt', 'cs', 'cr']; const tri = (a: number[][], f: string) => o.push({p: a, f, x: (a[0][0] + a[1][0] + a[2][0]) / 3, y: (a[0][1] + a[1][1] + a[2][1]) / 3});
  const col = (x: number, y: number, up: boolean) => { const j = Math.floor(y / U), dx = Math.abs(x - CX) / U; if (j === 8 || j < 0) return null; const T: [number, number, number][] = [[1, 2, 1], [3, 4, 1.5], [5, 6, 2]]; void T; void up; return dx; }; void col;
  for (let j = 0; j < 9; j++) for (let i = -1; i < 17; i++) { const x = i * U, y = j * U, c = i - 7.5, a = [x, y], b = [x + U, y], d = [x + U, y + U], e = [x, y + U]; const L = c < 0, k = Math.abs(c) - 0.5; // k: 0,1,2.. dari tengah
    const lim = [-1, 0, 1, 1, 2, 2, 3, -1, -1][j]; let fin = '', edge = false; if (j >= 1 && j <= 6) { if (k < lim) fin = 'g'; else if (k === lim) edge = true; } const g = () => ['g1', 'g2', 'g3', 'rd'][Math.floor(r() * 4)], w = () => bgf[Math.floor(r() * 4)];
    if (j === 7 && k === 0) { tri([a, b, d], 'br'); tri([a, d, e], 'br'); } else if (edge) { if (L) { tri([b, d, e], g()); tri([a, b, e], w()); } else { tri([a, d, e], g()); tri([a, b, d], w()); } } else if (fin) { if ((i + j) % 2) { tri([a, b, d], g()); tri([a, d, e], g()); } else { tri([a, b, e], g()); tri([b, d, e], g()); } } else { const ff = w(), gg = w(); if ((i + j) % 2) { tri([a, b, d], ff); tri([a, d, e], gg); } else { tri([a, b, e], ff); tri([b, d, e], gg); } } } return o; })();
export const X0048PatchworkTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#b9a684">
      <defs>
        {[['cr', '#f4ead4', '#e2cfa8'], ['g1', '#2f6b4a', '#57966f'], ['rd', '#b5322f', '#e0746a'], ['cs', '#ece0c6', '#c9574c']].map(([id, a, b]) => <pattern key={id} id={id} width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill={a} /><circle cx="7" cy="7" r="3.4" fill={b} /><circle cx="20" cy="20" r="3.4" fill={b} /></pattern>)}
        <pattern id="g2" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#8fb592" /><rect width="15" height="30" fill="#3d7f5a" opacity="0.6" /><rect width="30" height="15" fill="#3d7f5a" opacity="0.6" /></pattern><pattern id="g3" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="24" height="24" fill="#1f5140" /><rect width="6" height="24" fill="#d9c48c" /></pattern><pattern id="dt" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#efe3c8" /><path d="M20 8l3 9l9 3l-9 3l-3 9l-3 -9l-9 -3l9 -3Z" fill="#8fb592" /></pattern><pattern id="br" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#7a4e30" /><rect width="16" height="4" fill="#94623e" /></pattern>
        <RG id="v" c={['#fff 0 .14', '#fff .5 0', '#3a2414 1 .5']} x={0.45} y={0.38} r={0.8} />
      </defs>
      {QS.map((q, i) => { const k = pulse(t, mod((q.x + q.y * 0.7) / 2700 + 0.06), 0.06) + pulse(t, mod((q.x + q.y * 0.7) / 2700 + 0.56), 0.06), s = 0.965 + 0.1 * k, dy = -13 * k, P = (z: number, ox: number, oy: number) => poly(q.p.map(([x, y]) => [q.x + (x - q.x) * z + ox, q.y + (y - q.y) * z + oy])); return <g key={i}><path d={P(0.99, 3 + 12 * k, 4 + 20 * k)} fill="#3a2414" opacity={0.35 - 0.1 * k} /><path d={P(s, 0, dy)} fill={`url(#${q.f})`} stroke="#00000022" strokeWidth={2} /><path d={P(s, 0, dy)} fill="#fff" opacity={0.2 * k} /><path d={P(s * 0.82, 0, dy)} fill="none" stroke={q.f[0] === 'g' || q.f === 'rd' || q.f === 'br' ? '#fff4dc' : '#a88c5c'} strokeWidth={2.6} strokeDasharray="9 7" strokeLinecap="round" opacity={0.85} /></g>; })}
      {[[960, 300], [900, 420], [1030, 545], [860, 640], [1090, 760], [800, 790], [960, 700]].map(([x, y], i) => { const k = pulse(t, mod((x + y * 0.7) / 2700 + 0.06), 0.06) + pulse(t, mod((x + y * 0.7) / 2700 + 0.56), 0.06); return <g key={i} transform={`translate(${x} ${y - 14 * k})`}><circle cx={4} cy={6 + 12 * k} r={23} fill="#3a2414" opacity={0.4} /><circle r={23} fill={['#e2b04a', '#c9372f', '#f4ead4'][i % 3]} /><circle r={16} fill="none" stroke="#3a2414" strokeWidth={2.5} opacity={0.3} />{[[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={2.8} fill="#4a3020" />)}</g>; })}
      <g transform={`translate(960 92) rotate(${7 * wave(t, 1)})`}><path d={star(4, 8, 84, 37)} fill="#3a2414" opacity={0.35} /><path d={star(0, 0, 84, 37)} fill="#e2b04a" stroke="#c48f2a" strokeWidth={4} strokeLinejoin="round" /><path d={star(0, 0, 64, 28)} fill="none" stroke="#fff4dc" strokeWidth={3} strokeDasharray="9 7" strokeLinecap="round" /></g>
      <rect width={W} height={H} fill="url(#v)" />
    </Svg>
  );
};
