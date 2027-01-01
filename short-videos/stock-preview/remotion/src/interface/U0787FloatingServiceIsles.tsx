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

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** pulau terapung setiap satu fungsi bersambung jambatan. */
export const U0787FloatingServiceIsles: React.FC = () => { const t = useT(); const I = mk(960, 250, 54); const IS = [[0, 4.4, '#ffb35c', 0], [6.2, 0.2, '#ff7f8f', 1], [6.6, 7, '#5fb4f0', 2], [12.6, 3.2, '#8f7fe8', 3], [1.2, 11, '#4fc9a0', 4]] as [N, N, string, N][]; const zo = (i: N) => wave(t, 1, i * 0.21) * 0.22; const BR = [[0, 1], [0, 2], [1, 3], [2, 3], [4, 2]]; const c = (i: N) => [IS[i][0] + 1.8, IS[i][1] + 1.8, zo(i)]; const Il = ({i}: {i: N}) => { const [x, y, col] = IS[i], z = zo(i), s = 3.6, a = I(x, y + s, z), b = I(x + s, y + s, z), d = I(x + s, y, z), m1 = I(x + 0.9, y + s - 0.5, z - 1.7), m2 = I(x + s - 0.6, y + s - 0.6, z - 2.7), m3 = I(x + s - 0.5, y + 0.9, z - 1.8); return <g><path d={pg([a, b, m2, m1])} fill="#b99bd9" /><path d={pg([a, m1, [lp(a[0], m1[0], 0.5) + 30, lp(a[1], m1[1], 0.3)], ])} fill="#d3bdea" /><path d={pg([b, d, m3, m2])} fill="#8f74b8" /><path d={pg([b, m2, [lp(b[0], m3[0], 0.5), lp(b[1], m3[1], 0.5)]])} fill="#a387cc" /><Bx I={I} x={x} y={y} z={z - 0.35} w={s} d={s} h={0.35} c="#7fcf7a" l="#5fae62" r="#458f50" /><path d={pg([I(x + 0.3, y + 0.3, z), I(x + 2.2, y + 0.3, z), I(x + 0.3, y + 1.9, z)])} fill="#98dd8c" />{[[0.35, 0.5], [2.8, 0.4]].map(([u, v], k) => { const p = I(x + u + 0.2, y + v + 0.2, z); return <g key={k} transform={`translate(${p[0]} ${p[1]})`}><path d="M-5 0V-20H5V0Z" fill="#8a5a44" /><path d="M0 -92L-26 -16L0 -6Z" fill="#4fae6a" /><path d="M0 -92L26 -16L0 -6Z" fill="#3a8a55" /></g>; })}
      <Bx I={I} x={x + 1.1} y={y + 1.1} z={z} w={1.5} d={1.5} h={1.1} c={col} /><g transform={fc(I, 'l', x + 1.1, y + 2.6, z + 1.1)}><rect x={0.25} y={0.25} width={0.4} height={0.4} fill="#fff6c9" /><rect x={0.85} y={0.25} width={0.4} height={0.85} fill="#fff" opacity={0.85} /></g>{i % 2 ? <Bx I={I} x={x + 1.45} y={y + 1.45} z={z + 1.1} w={0.8} d={0.8} h={0.7} c={mx(col, '#ffffff', 0.25)} /> : (() => { const p = [I(x + 1, y + 2.7, z + 1.1), I(x + 2.7, y + 2.7, z + 1.1), I(x + 2.7, y + 1, z + 1.1), I(x + 1.85, y + 1.85, z + 2.1)]; return <><path d={pg([p[0], p[1], p[3]])} fill={mx(col, '#ffffff', 0.35)} /><path d={pg([p[1], p[2], p[3]])} fill={mx(col, '#2b1f4a', 0.25)} /></>; })()}{(() => { const p = I(x + 1.85, y + 1.85, z + 2.9 + 0.12 * wave(t, 2, i * 0.3)); return <path d="M0 -20L16 0L0 20L-16 0Z" transform={`translate(${p[0]} ${p[1]})`} fill="#fff" stroke={col} strokeWidth={6} />; })()}</g>; };
  const edge = (a: N, b: N) => { const p = c(a), q = c(b), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.max(Math.abs(dx), Math.abs(dy)), k = 1.85 / L; return [[p[0] + dx * k, p[1] + dy * k, p[2]], [q[0] - dx * k, q[1] - dy * k, q[2]]]; };
  return <><Sv><defs><LG id="s" c={['#cdb8f2', '#e5d3f5', '#fbe6ea']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(6, (i) => <path key={i} d={cd(300 + i % 3 * 90, 80, 6, i + 3)} transform={`translate(${md(i * 0.19 + t) * 2700 - 400} ${[130, 940, 420, 760, 1010, 240][i]})`} fill="#fff" opacity={0.6} />)}
    {[1, 0, 3, 2, 4].map((i) => <g key={i}><Il i={i} /></g>)}{BR.map(([a, b], k) => { const [p, q] = edge(a, b), n = 9; const P = (u: N, h = 0) => I(lp(p[0], q[0], u), lp(p[1], q[1], u), lp(p[2], q[2], u) + h - Math.sin(Math.PI * u) * 0.18); return <g key={k}>{ra(n, (i) => { const A = P((i + 0.1) / n), B2 = P((i + 0.85) / n), o = [0, 17]; return <path key={i} d={pg([[A[0], A[1] - 11], [B2[0], B2[1] - 11], [B2[0], B2[1] + 15], [A[0], A[1] + 15]])} fill={i % 2 ? '#e0a46a' : '#f0bd85'} stroke="#8a5a44" strokeWidth={2} />; })}{[-14, 14].map((o) => <path key={o} d={'M' + ra(9, (i) => { const A = P(i / 8, 0.42); return `${A[0]} ${A[1] + o}`; }).join('L')} stroke="#8a5a44" strokeWidth={4} fill="none" />)}{ra(2, (j) => { const u = md(t * 2 + j / 2 + k * 0.17), A = P(u, 0.1), o = Math.min(1, u * 8, (1 - u) * 8); return <g key={j} transform={`translate(${A[0]} ${A[1] - 4}) scale(${o})`}><path d="M0 -40L22 -28L0 -16L-22 -28Z" fill={mx(IS[a][2], '#ffffff', 0.45)} /><path d="M-22 -28L0 -16V8L-22 -4Z" fill={IS[a][2]} /><path d="M22 -28L0 -16V8L22 -4Z" fill={mx(IS[a][2], '#2b1f4a', 0.3)} /></g>; })}</g>; })}
  </Sv><Gr a={0.05} /></>; };
