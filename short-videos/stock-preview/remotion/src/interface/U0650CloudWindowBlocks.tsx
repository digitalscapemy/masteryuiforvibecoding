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

/** kotak kayu berlubang bentuk, blok awan masuk ke lubang awan. */
export const U0650CloudWindowBlocks: React.FC = () => { const t = useT(); const I = mk(900, 340, 84); const S = (k: N): string => [cd(1.7, 1.05, 4, 3), 'M-.7 -.95H.7V.35H-.7Z', 'M0 -1.05L.85 .4H-.85Z', 'M0 -1.1a.75 .75 0 1 0 .01 0Z'][k]; const C = ['#4f95dd', '#ffc63f', '#e8604c', '#57b894']; const pos = [[1.6, 1.7], [4.4, 1.7], [1.6, 4.5], [4.4, 4.5]];
  const sl = (k: N, x: N, y: N, z: N, h: N, c: string, n = 12) => <g>{ra(n, (i) => <path key={i} d={S(k)} transform={fc(I, 'a', x, y, z + h * i / (n - 1))} fill={i === n - 1 ? c : mx(c, '#3a1f2c', 0.34)} />)}</g>;
  return <><Sv><defs><LG id="s" c={['#dff0ef', '#f6e9d3']} /><RG id="sh" c="#8a6a48" a={0.55} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(11, (i) => <path key={i} d={pg([I(-16 + i * 4, -14), I(-16 + i * 4, 26)], false)} stroke="#e3cfae" strokeWidth={5} opacity={0.7} />)}<ellipse cx={930} cy={680} rx={800} ry={340} fill="url(#sh)" />
    <Bx I={I} x={0} y={0} z={0} w={6} d={6} h={3} c="#f1d5a6" l="#dcb27a" r="#c4965c" />{ra(6, (i) => <g key={i}><path d={pg([I(0, 6, 0.4 + i * 0.45), I(6, 6, 0.44 + i * 0.45)], false)} stroke="#c4965c" strokeWidth={3} opacity={0.6} /><path d={pg([I(6, 0, 0.44 + i * 0.45), I(6, 6, 0.4 + i * 0.45)], false)} stroke="#a87c46" strokeWidth={3} opacity={0.6} /></g>)}
    {pos.map(([x, y], k) => <g key={k}><path d={S(k)} transform={fc(I, 'a', x, y, 3)} fill="#5f3d22" /><path d={S(k)} transform={fc(I, 'a', x, y, 3)} fill="none" stroke="#fff3dc" strokeWidth={0.05} /></g>)}
    {pos.map(([x, y], k) => { const p = md(t - k * 0.25), up = p < 0.16 ? 1 - Math.pow(p / 0.16, 2) : p > 0.78 ? seg(p, 0.78, 1) : 0, z = 3 + up * 5.2 - (1 - up) * 0 + (p < 0.16 || p > 0.78 ? 0 : 0), sunk = p >= 0.16 && p <= 0.78; const bob = up * wave(t, 2) * 0.1; return <g key={k}>{up > 0.02 && <path d={S(k)} transform={fc(I, 'a', x, y, 3)} fill="#3a1f2c" opacity={0.28 * (1 - up * 0.5)} />}{sl(k, x, y, sunk ? 2.9 : z - 0.02 + bob, sunk ? 0.34 + 0.08 * pulse(p, 0.17, 0.02) : 1, C[k])}<path d={S(k)} transform={fc(I, 'a', x, y, (sunk ? 3.24 + 0.08 * pulse(p, 0.17, 0.02) : z + 0.98 + bob))} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={0.05} /></g>; })}
    <g>{sl(3, 9.2, 0.6, 0, 0.9, '#ffc63f')}{sl(1, -1.6, 7.6, 0, 0.9, '#57b894')}</g>
  </Sv><Gr a={0.07} /></>; };
