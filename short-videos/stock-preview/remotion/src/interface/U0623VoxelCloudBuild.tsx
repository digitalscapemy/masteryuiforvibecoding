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

const mk = (cx: N, cy: N, s: N) => (x: N, y: N, z = 0): N[] => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
type Is = ReturnType<typeof mk>;
const Bx: React.FC<{I: Is; x: N; y: N; z?: N; w: N; d: N; h: N; c: string; l?: string; r?: string; st?: string; sw?: N}> = ({I, x, y, z = 0, w, d, h, c, l, r, st, sw = 1.5}) => (
  <g stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pg([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={l ?? mx(c, '#1a1440', 0.22)} />
    <path d={pg([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={r ?? mx(c, '#1a1440', 0.42)} />
    <path d={pg([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c} />
  </g>
);
/** Matriks untuk melukis atas muka iso: a=atas, l=kiri (muka y+d), r=kanan (muka x+w). */
const fc = (I: Is, k: 'a' | 'l' | 'r', x: N, y: N, z: N) => { const o = I(x, y, z), u = k === 'r' ? I(x, y + 1, z) : I(x + 1, y, z), v = k === 'a' ? I(x, y + 1, z) : I(x, y, z - 1); return `matrix(${u[0] - o[0]} ${u[1] - o[1]} ${v[0] - o[0]} ${v[1] - o[1]} ${o[0]} ${o[1]})`; };

/** awan dibina kiub demi kiub. */
const VX = (() => { const r = mulberry32(3), o: N[][] = []; for (let x = 0; x < 11; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 7; z++) { const f = (a: N, b: N, c: N, q: N) => Math.hypot(x - a, (y - b) * 0.7, z - c) < q; if (f(1.8, 1, 0.8, 2.15) || f(4.2, 1, 2.6, 2.9) || f(7.2, 1, 1.9, 2.5) || f(9, 1, 0.5, 1.9)) o.push([x, y, z, r(), r()]); } return o.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2] || a[2] - b[2]); })();
export const U0623VoxelCloudBuild: React.FC = () => { const t = md(useT() + 0.45); const S = new Set(VX.map((v) => v.slice(0, 3).join())); const I = mk(1060, 470, 56);
  return <Sv><defs><LG id="s" c={['#dcd3ff', '#f3e9ff', '#ffe9e2']} /><RG id="g" c="#8c7cc9" a={0.5} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(13, (i) => <path key={i} d={pg([I(-8 + i * 2, -8), I(-8 + i * 2, 14)], false) + pg([I(-8, -8 + i * 2), I(18, -8 + i * 2)], false)} stroke="#fff" strokeWidth={3} opacity={0.6} />)}
    <ellipse cx={I(5, 2.5)[0]} cy={I(5, 2.5)[1] + 60} rx={560} ry={200} fill="url(#g)" /><Bx I={I} x={-1} y={-2} z={-0.7} w={13} d={7} h={0.5} c="#b6a8f2" />
    {VX.map(([x, y, z, a, b], i) => { const d = (z * 0.045 + x * 0.018 + a * 0.05), k = hold(t, 0.03 + d * 0.7, 0.09 + d * 0.7, 0.7 + d * 0.6, 0.76 + d * 0.6); if (k < 0.02) return null; if (k > 0.999 && S.has([x + 1, y, z].join()) && S.has([x, y + 1, z].join()) && S.has([x, y, z + 1].join()) && t > 0.4 && t < 0.68) return null; const q = 1 - k, up = t < 0.5 ? 9 : 12; const c = mx('#ffffff', '#9fc4ff', cl((5 - z) / 7 + b * 0.16)); const s = Math.min(1, k * 2.2); return <Bx key={i} I={I} x={x + (1 - s) / 2 + q * (a - 0.5) * 9} y={y + (1 - s) / 2 + q * (b - 0.5) * 9} z={z + q * up} w={s} d={s} h={s} c={c} l={mx(c, '#8d7fe0', 0.35)} r={mx(c, '#5c50b8', 0.5)} st="#8d7fe0" sw={1} />; })}
    {ra(9, (i) => { const p = md(i / 9 + t), q = I(-5 + (i * 7 % 20), -6 + (i * 5 % 17), 0); return <g key={i} opacity={Math.sin(Math.PI * p) * 0.9}><Bx I={I} x={-5 + (i * 7 % 20)} y={i % 2 ? -6 : 10} z={p * 8} w={0.5} d={0.5} h={0.5} c={['#ffb59a', '#9ff0dc', '#ffd76e'][i % 3]} /></g>; })}
  </Sv>; };
