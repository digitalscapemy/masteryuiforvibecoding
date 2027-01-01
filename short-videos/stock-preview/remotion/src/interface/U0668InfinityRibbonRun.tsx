import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** reben tak terhingga dengan bekas bergerak tanpa henti. */
export const U0668InfinityRibbonRun: React.FC = () => { const t = useT(); const n = 220; const P = (u: N) => { const a = u * TAU, x = Math.sin(a) * 640, y = Math.sin(a * 2) * 250, z = Math.cos(a) * 130; return [960 + x, 540 + y, z]; }; const seg0 = ra(n, (i) => { const u = i / n, a = P(u), b = P((i + 1.2) / n), tw = TAU * u; const w = 78 + Math.cos(tw) * 22, q = (p: N[], uu: N) => { const d = P(uu + 0.002), e = P(uu - 0.002), an = Math.atan2(d[1] - e[1], d[0] - e[0]); const c = Math.cos(TAU * uu * 1) * 0.5; return [[p[0] - Math.sin(an) * w, p[1] + Math.cos(an) * w * (0.72 + c * 0.2)], [p[0] + Math.sin(an) * w, p[1] - Math.cos(an) * w * (0.72 + c * 0.2)]]; }; const A = q(a, u), B = q(b, u + 1.2 / n); const sh = 0.5 + 0.5 * Math.sin(TAU * (u * 2 - 0.1)), sp = pulse(md(u * 2), md(t * 2), 0.07); return {z: a[2], el: <path key={i} d={pg([A[0], A[1], B[1], B[0]])} fill={mx(mx(mx('#ff8a3c', '#7a3cff', 0.5 + 0.5 * Math.sin(TAU * u)), '#1a0a4a', (1 - sh) * 0.4), '#ffffff', sp * 0.45)} />, ed: [A, B], u}; });
  const caps = ra(14, (i) => { const u = md(i / 14 + t * 2 / 14 * 7 / 7 * 1), p = P(u), d = P(u + 0.004), an = Math.atan2(d[1] - p[1], d[0] - p[0]) * 180 / Math.PI, s = 1 + p[2] / 700; return {z: p[2] + 45, el: <g key={'c' + i} transform={`translate(${p[0]} ${p[1]}) rotate(${an}) scale(${s})`}><rect x={-46} y={-20} width={92} height={48} rx={24} fill="#12063a" opacity={0.35} /><rect x={-46} y={-26} width={92} height={48} rx={24} fill={i % 2 ? '#fff' : '#ffe2b8'} /><rect x={-34} y={-20} width={60} height={9} rx={4} fill="#fff" opacity={0.9} /><circle cx={22} r={9} cy={-2} fill={i % 2 ? '#7a3cff' : '#ff6a3c'} /><circle cx={-4} r={6} cy={-2} fill={i % 2 ? '#c3a6ff' : '#ffb27a'} /></g>}; });
  return <><Sv><defs><radialGradient id="b" cx=".5" cy=".5"><stop offset="0" stopColor="#3a1a86" /><stop offset="1" stopColor="#12063a" /></radialGradient><RG id="g" c="#ff7a4a" a={0.4} /><RG id="g2" c="#7a5cff" a={0.55} /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={380} cy={540} r={560} fill="url(#g2)" /><circle cx={1560} cy={540} r={560} fill="url(#g)" /><ellipse cx={960} cy={960} rx={720} ry={50} fill="#08021f" opacity={0.55} />
    {[...seg0, ...caps].sort((a, b) => a.z - b.z).map((q) => q.el)}
    {ra(40, (i) => <circle key={i} cx={i * 167 % 1920} cy={md(i * 0.377 - t) * 1160 - 40} r={2 + i % 4} fill="#fff" opacity={0.25 + 0.2 * wave(t, 2, i * 0.3)} />)}
  </Sv></>; };
