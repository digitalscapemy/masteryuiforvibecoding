import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0559LionFolds: React.FC = () => {
  const t = useT(), p = 0.5 + 0.5 * wave(t, 2), jaw = (0.5 + 0.5 * wave(t, 4, 0.1)) * 44, X = 1230, Y = 560, R = ['#8f1420', '#c0242c', '#e23c34', '#f2604a', '#ff8a6a'], G = ['#b8701c', '#e09a2c', '#f6bc4a', '#ffd98a'], C = ['#d2c4b4', '#ece0d0', '#fff8ee'];
  const V: Record<string, number[]> = {a: [0, -330], b: [70, -250], c: [0, -170], d: [150, -230], e: [110, -120], f: [0, -60], g: [230, -130], h: [190, -20], i: [90, -10], j: [60, 60], k: [0, 30], l: [150, 90], m: [230, 70], n: [0, 110], o: [80, 150], q: [170, 170]}, Jv: Record<string, number[]> = {r: [0, 150], s: [110, 180], u: [70, 260], v: [0, 290], w: [150, 130]};
  const P = (n: string) => { const v = V[n] ?? [Jv[n][0], Jv[n][1] + jaw], z = 1 + 0.022 * p * Math.sin(v[0] * 0.05 + v[1] * 0.03); return [v[0] * z, v[1] * z]; };
  const Tr: [string, string, number][] = [['ab c', 'G', 2], ['bdc', 'R', 3], ['dec', 'R', 2], ['cef', 'G', 3], ['dge', 'R', 1], ['geh', 'R', 2], ['hei', 'E', 0], ['eif', 'R', 4], ['ifk', 'R', 3], ['ijk', 'G', 1], ['hil', 'R', 1], ['ijl', 'R', 3], ['hlm', 'R', 0], ['jkn', 'G', 2], ['jno', 'C', 2], ['jlo', 'C', 1], ['loq', 'C', 0], ['lmq', 'R', 1]], J: [string, string, number][] = [['rsv', 'R', 1], ['suv', 'C', 1], ['swr', 'K', 0]];
  const col = (k: string, i: number, d: number) => { const a = k === 'R' ? R : k === 'G' ? G : k === 'K' ? ['#4a0a14'] : k === 'E' ? ['#fff'] : C, h = a[clamp(i, 0, a.length - 1)]; return mix(h, d > 0 ? '#ffffff' : '#200010', Math.abs(d)); };
  const mane = (n: number, r0: number, r1: number, cs: string[], o: number, k: string) => ar(n, (i) => { const a = ((i + o) / n) * TAU, b = TAU / n / 2, br = r1 * (1 + 0.05 * wave(t, 2, i / n * 2)), q = (r: number, x: number) => [X + Math.cos(x) * r, Y + 10 + Math.sin(x) * r * 0.98], L = Math.cos(a + 2.2); return <g key={k + i}><path d={poly([q(r0, a - b * 1.1), q(br, a), q(r0, a)])} fill={mix(cs[0], L > 0 ? '#ffffff' : '#200010', Math.abs(L) * 0.28)} /><path d={poly([q(r0, a), q(br, a), q(r0, a + b * 1.1)])} fill={mix(cs[1], L > 0 ? '#ffffff' : '#200010', Math.abs(L) * 0.28)} /></g>; });
  return (
    <Svg bg="#f6ead8">
      <defs><Rg id="bg" a={[0.64, 0.45, 0.85]} s={[[0, '#fffaf0'], [0.6, '#f4e6d0'], [1, '#dcc4a0']]} /></defs><Full f="url(#bg)" /><ellipse cx={X + 40} cy={1000} rx={430} ry={42} fill="#8a6a44" opacity={0.28} />
      {mane(18, 250, 430, [G[1], G[2]], 0, 'a')}{mane(18, 230, 366, [R[1], R[2]], 0.5, 'b')}{mane(14, 210, 310, [C[1], C[2]], 0, 'c')}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${X + s * 176} ${Y - 220}) scale(${s} 1) rotate(${f1(wave(t, 4, 0.2) * 7)})`}><path d="M0 40L40 -110L90 -20Z" fill={R[1]} /><path d="M40 -110L150 -90L90 -20Z" fill={R[3]} /><path d="M30 20L56 -60L84 -16Z" fill={G[2]} /></g>)}
      {[1, -1].map((s) => <g key={s} transform={`translate(${X} ${Y}) scale(${s} 1)`}>{J.map(([n, k, i], j) => <path key={'j' + j} d={poly(n.split('').map(P))} fill={col(k, i, s > 0 ? -0.12 : 0.05)} stroke={col(k, i, s > 0 ? -0.12 : 0.05)} strokeWidth={1.5} />)}<path d={poly([P('v'), P('u'), [30, 380 + jaw + p * 10]])} fill={s > 0 ? C[0] : C[1]} /><path d={poly([P('u'), P('s'), [110, 320 + jaw + p * 8]])} fill={s > 0 ? C[1] : C[2]} />{Tr.map(([n, k, i], j) => { const c = col(k, i, (s > 0 ? -0.1 : 0.06) + 0.07 * Math.sin(TAU * (t * 2 - j * 0.09))); return <path key={j} d={poly(n.replace(' ', '').split('').map(P))} fill={c} stroke={c} strokeWidth={1.5} />; })}<path d={poly([[112, -96], [176, -36], [104, -24]])} fill="#1c1018" /><path d={poly([[120, -84], [142, -66], [122, -58]])} fill="#fff" /><path d={poly([[40, -130], [120, -196], [206, -140], [116, -128]])} fill={s > 0 ? C[1] : C[2]} /><path d={poly([[120, -196], [206, -140], [190, -210]])} fill={s > 0 ? C[0] : C[1]} /></g>)}
      <path d={`M${X} ${Y - 420}L${X + 46} ${Y - 310}L${X} ${Y - 270}Z`} fill={G[1]} /><path d={`M${X} ${Y - 420}L${X - 46} ${Y - 310}L${X} ${Y - 270}Z`} fill={G[3]} />
      {[[250, 260, 46, 0], [520, 820, 60, 0.3], [150, 700, 34, 0.6], [640, 170, 30, 0.8]].map(([x, y, r, q], i) => { const a = t * TAU + q * 6, w = Math.cos(a); return <g key={i} transform={`translate(${x} ${f1(y + wave(t, 1, q) * 20)}) rotate(${i * 40})`}><path d={`M0 ${-r}L${f1(r * w)} ${f1(r * 0.5)}L0 ${f1(r * 0.2)}Z`} fill={['#e23c34', '#f6bc4a', '#f2604a', '#e09a2c'][i]} /><path d={`M0 ${-r}L${f1(-r * 0.9)} ${f1(r * 0.5)}L0 ${f1(r * 0.2)}Z`} fill={['#c0242c', '#e09a2c', '#e23c34', '#b8701c'][i]} /></g>; })}
    </Svg>
  );
};
