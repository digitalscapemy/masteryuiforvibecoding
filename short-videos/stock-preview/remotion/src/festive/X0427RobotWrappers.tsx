import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: sudut (x,y,z), saiz (a,b,h). c = [atas, kiri, kanan]. */
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => { const P = (i: number, j: number, k: number) => iso(x + i * a, y + j * b, z + k * h); return <g><path d={poly([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)])} fill={c[0]} stroke={c[0]} /><path d={poly([P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)])} fill={c[1]} stroke={c[1]} /><path d={poly([P(1, 1, 1), P(1, 0, 1), P(1, 0, 0), P(1, 1, 0)])} fill={c[2]} stroke={c[2]} /></g>; };
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0427RobotWrappers: React.FC = () => {
  const t = useT(), N = 7, S = 270, cyc = mod(t * 6), mv = ss(0.55, 1, cyc), x0 = (i: number) => -3.5 * S + (i + mv) * S, C = [['#ff6f61', '#c93f47', '#9c2b3c'], ['#39b58c', '#1f8067', '#155c50'], ['#4c8df0', '#2b5dbb', '#1f4390']];
  const step = Math.round(t * 6 - cyc + 1e-6);
  const arm = (x: number, y: number, ph: number, col: string, side: number) => {
    const wk = Math.sin(Math.PI * clamp(cyc / 0.55)), a = wave(t, 10, ph) * 20 * wk, B = iso(x, y, 0), sh = iso(x, y, 110), tip = iso(x + a, y + side * lerp(96, 205, wk), lerp(300, 158 + 12 * Math.cos(TAU * cyc * 4), wk)), dx = tip[0] - sh[0], dy = tip[1] - sh[1], d = Math.hypot(dx, dy), L = 215, h = Math.sqrt(Math.max(400, L * L - (d * d) / 4)), el = [sh[0] + dx / 2 + (dy / d) * h * (dx > 0 ? 1 : -1), sh[1] + dy / 2 - Math.abs(dx / d) * h];
    return <g><ellipse cx={B[0]} cy={B[1] + 6} rx={104} ry={54} fill="#1e2438" opacity={0.35} /><Box x={x - 54} y={y - 54} a={108} b={108} h={34} c={['#56607e', '#39415c', '#2a3048']} /><path d={`M${B[0] - 36} ${B[1] - 30}L${sh[0] - 30} ${sh[1]}H${sh[0] + 30}L${B[0] + 36} ${B[1] - 30}Z`} fill="#454e6c" />
      <path d={`M${f1(sh[0])} ${f1(sh[1])}L${f1(el[0])} ${f1(el[1])}`} stroke="#a14b12" strokeWidth={52} strokeLinecap="round" /><path d={`M${f1(sh[0] - 4)} ${f1(sh[1] - 5)}L${f1(el[0] - 4)} ${f1(el[1] - 5)}`} stroke={col} strokeWidth={38} strokeLinecap="round" /><path d={`M${f1(el[0])} ${f1(el[1])}L${f1(tip[0])} ${f1(tip[1] - 30)}`} stroke="#a14b12" strokeWidth={38} strokeLinecap="round" /><path d={`M${f1(el[0] - 3)} ${f1(el[1] - 4)}L${f1(tip[0] - 3)} ${f1(tip[1] - 34)}`} stroke={col} strokeWidth={27} strokeLinecap="round" />
      {[sh, el].map((p, i) => <g key={i}><circle cx={f1(p[0])} cy={f1(p[1])} r={34 - i * 6} fill="#2f3650" /><circle cx={f1(p[0])} cy={f1(p[1])} r={17 - i * 3} fill="#cfd8ee" /></g>)}
      <path d={`M${f1(tip[0] - 24)} ${f1(tip[1] - 34)}h48v20h-48Z`} fill="#2f3650" /><path d={`M${f1(tip[0] - 20)} ${f1(tip[1] - 16)}l-8 34h13l6 -34ZM${f1(tip[0] + 20)} ${f1(tip[1] - 16)}l8 34h-13l-6 -34Z`} fill="#cfd8ee" /><circle cx={f1(el[0])} cy={f1(el[1] - 46)} r={9} fill={cyc < 0.55 ? '#7dffb0' : '#ffd35c'} /></g>;
  };
  const box = (i: number) => { const x = x0(i), c = C[mod(i - step, 3)], w = 150, h = 112, st = i + mv, P = (u: number, v: number, z: number) => iso(x + u * w, -w / 2 + v * w, 62 + z), r1 = i > 3 || (i === 3 && cyc > 0.3), r2 = i > 2 || (i === 2 && cyc > 0.3), bow = i > 4 || (i === 4 && cyc > 0.3), raw = ['#dcb283', '#b98a5b', '#976b42'], q = r2 ? c : raw, pop = i === 4 ? ss(0.3, 0.5, cyc) : 1, top = P(0.5, 0.5, h); return st < 0.05 || st > 6.95 ? null : <g key={i}><Box x={x} y={-w / 2} z={62} a={w} b={w} h={h} c={q} />{!r2 && <path d={poly([P(0, 0.44, h), P(1, 0.44, h), P(1, 0.56, h), P(0, 0.56, h)])} fill="#f0d3a8" />}{r1 && <g><path d={poly([P(0.42, 0, h), P(0.58, 0, h), P(0.58, 1, h), P(0.42, 1, h)]) + poly([P(0, 0.42, h), P(1, 0.42, h), P(1, 0.58, h), P(0, 0.58, h)])} fill="#fff4d6" /><path d={poly([P(0.42, 1, h), P(0.58, 1, h), P(0.58, 1, 0), P(0.42, 1, 0)])} fill="#ead9ad" /><path d={poly([P(1, 0.42, h), P(1, 0.58, h), P(1, 0.58, 0), P(1, 0.42, 0)])} fill="#cdb887" /></g>}{bow && <T x={top[0]} y={top[1]} s={f1(pop * 100) / 100}><path d="M0 4C-60 -14 -76 -60 -40 -62C-14 -62 -4 -24 0 4C4 -24 14 -62 40 -62C76 -60 60 -14 0 4Z" fill="#fff4d6" stroke="#cdb887" strokeWidth={4} /><circle cy={-4} r={11} fill="#ffd35c" /></T>}</g>; };
  return (
    <Svg bg="#f6a44c">
      <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#ffd08a'], [1, '#ef8a3c']]} /></defs><Full f="url(#bg)" />
      <g transform="translate(960 560)">{ar(13, (i) => { const a = iso(-1500, (i - 6) * 200), b = iso(1500, (i - 6) * 200), c = iso((i - 6) * 200, -1500), d = iso((i - 6) * 200, 1500); return <path key={i} d={`M${a}L${b}M${c}L${d}`} stroke="#fff" strokeWidth={3} opacity={0.2} />; })}
        {arm(-120, -250, 0, '#ff8a2a', 1)}{arm(160, -250, 0.3, '#ff8a2a', 1)}
        <Box x={-1500} y={-118} a={3000} b={236} h={50} c={['#3c4560', '#262d44', '#1b2034']} /><Box x={-1500} y={-98} z={50} a={3000} b={196} h={8} c={['#525d7e', '#39415c', '#2a3048']} />
        {ar(44, (i) => { const x = -1500 + (i + mod(mv * 4) ) * (S / 4), p = iso(x, -98, 58), q = iso(x, 98, 58); return <path key={i} d={`M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}`} stroke="#2a3048" strokeWidth={5} />; })}{ar(22, (i) => { const p = iso(-1450 + i * 140, 118, 26); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={10} ry={12} fill="#ffcf5c" />; })}
        {ar(N, (i) => box(i))}
        {arm(20, 262, 0.6, '#ff6f4a', -1)}
      </g>
      {ar(3, (i) => { const k = mod(t * 5 + i / 3); return <circle key={i} cx={960 + 0} cy={480} r={0} opacity={k * 0} />; })}
    </Svg>
  );
};
