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

/** tapak binaan di mana kren membina laman web. */
export const U0686ScaffoldWebsite: React.FC = () => { const t = md(useT() + 0.5); const I = mk(760, 330, 58); const B: [N, N, N, N, string][] = [[0.3, 0.3, 6.4, 0.7, '#5a4fd0'], [0.3, 1.3, 6.4, 1.9, '#ff9a4d'], [0.3, 3.5, 1.9, 1.6, '#ffd27a'], [2.55, 3.5, 1.9, 1.6, '#ff7f9a'], [4.8, 3.5, 1.9, 1.6, '#7fd0d9'], [0.3, 5.4, 6.4, 0.7, '#8a7df0']]; const bn = 6; const s = (i: N) => hold(t, 0.06 + i * 0.12, 0.15 + i * 0.12, 0.88, 0.97); const cur = Math.min(5, Math.floor(cl((t - 0.02) / 0.72) * 6)), f = cl((t - 0.02 - cur * 0.12) / 0.12); const tg = B[cur], tx = tg[0] + tg[2] / 2, ty = tg[1] + tg[3] / 2; const prev = cur ? B[cur - 1] : [3, 3, 0, 0]; const mm = es(f / 0.5); const hm = seg(t, 0.82, 0.96); const hx = lp(lp(prev[0] + (prev[2] as N) / 2, tx, mm), 3, hm), hy = lp(lp(prev[1] + (prev[3] as N) / 2, ty, mm), 3, hm); const hz = t > 0.8 ? 4.6 : lp(4.6, 1.2, hold(f, 0.5, 0.8, 0.86, 1));
  return <><Sv><defs><LG id="s" c={['#4b3a8f', '#c9608f', '#ffb27a']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1560} cy={260} r={130} fill="#ffe2a8" opacity={0.9} />{ra(4, (i) => <rect key={i} x={md(i * 0.26 + t) * 2400 - 300} y={130 + i * 60} width={260} height={18} rx={9} fill="#ffd9c2" opacity={0.35} />)}
    <path d={pg([I(-5, -5), I(13, -5), I(13, 11), I(-5, 11)])} fill="#6b4a8a" /><path d={pg([I(-1, -1), I(8, -1), I(8, 7.4), I(-1, 7.4)])} fill="#8a63a3" stroke="#ffc98a" strokeWidth={5} strokeDasharray="22 16" /><Bx I={I} x={0} y={0} z={0} w={7} d={6.4} h={0.5} c="#f6efff" /><path d={pg([I(0.3, 0.3, 0.5), I(6.7, 0.3, 0.5), I(6.7, 6.1, 0.5), I(0.3, 6.1, 0.5)])} fill="none" stroke="#cbb8ea" strokeWidth={4} strokeDasharray="12 10" />
    {B.map(([x, y, w, d, c], i) => { const k = s(i), z = 0.5 + (t < 0.85 ? Math.pow(1 - k, 1) * 3.2 : 0), h = t < 0.85 ? 0.5 : 0.5 * k; return k > 0.01 && <g key={i} opacity={t < 0.85 ? Math.min(1, k * 4) : 1}><Bx I={I} x={x} y={y} z={z} w={w} d={d} h={h} c={c} /><g transform={fc(I, 'a', x, y, z + h)}>{i === 0 ? <><circle cx={0.35} cy={0.35} r={0.14} fill="#fff" />{ra(3, (q) => <rect key={q} x={3.6 + q * 0.9} y={0.27} width={0.6} height={0.16} rx={0.08} fill="#fff" />)}</> : i === 1 ? <><path d="M.3 1.65L1.5 .5L2.3 1.2L2.9 .8L3.7 1.65Z" fill="#fff" opacity={0.85} /><rect x={4.2} y={0.5} width={1.8} height={0.2} rx={0.1} fill="#fff" /><rect x={4.2} y={0.9} width={1.2} height={0.2} rx={0.1} fill="#fff" /></> : i < 5 ? <><circle cx={0.95} cy={0.6} r={0.32} fill="#fff" /><rect x={0.4} y={1.1} width={1.1} height={0.16} rx={0.08} fill="#fff" /></> : ra(4, (q) => <rect key={q} x={0.3 + q * 1.5} y={0.27} width={1} height={0.16} rx={0.08} fill="#fff" opacity={0.8} />)}</g></g>; })}
    {(() => { const p = I(hx, hy, hz), tp = I(hx, hy, 8.2); const m = I(8.6, -0.6, 0), mt = I(8.6, -0.6, 8.6), e = I(hx - (8.6 - hx) * 0.25, hy + (hy + 0.6) * 0.25, 8.4), cb = I(8.6 + (8.6 - hx) * 0.3, -0.6 - (hy + 0.6) * 0.3, 8.4); return <g><Bx I={I} x={8} y={-1.2} z={0} w={1.2} d={1.2} h={0.5} c="#8a63a3" /><path d={`M${m[0] - 15} ${m[1]}V${mt[1]}M${m[0] + 15} ${m[1]}V${mt[1]}`} stroke="#ffc24a" strokeWidth={8} />{ra(12, (i) => <path key={i} d={`M${m[0] - 15} ${m[1] - i * 41}L${m[0] + 15} ${m[1] - 41 - i * 41}`} stroke="#ffc24a" strokeWidth={5} />)}<path d={pg([cb, mt, e], false)} stroke="#a8651c" strokeWidth={20} /><path d={pg([cb, mt, e], false)} stroke="#ffc24a" strokeWidth={13} /><path d={pg([cb, [mt[0], mt[1] - 90], e], false)} stroke="#ffe2a8" strokeWidth={4} fill="none" /><path d={`M${mt[0]} ${mt[1]}V${mt[1] - 92}`} stroke="#ffc24a" strokeWidth={9} /><rect x={cb[0] - 24} y={cb[1] - 6} width={48} height={50} fill="#5a3f7a" /><rect x={mt[0] - 24} y={mt[1] - 12} width={48} height={46} rx={6} fill="#fff" /><path d={`M${tp[0]} ${tp[1]}L${p[0]} ${p[1]}`} stroke="#fff" strokeWidth={4} /><circle cx={p[0]} cy={p[1]} r={11} fill="#ff7f5a" /></g>; })()}
    {ra(4, (i) => <Bx key={i} I={I} x={-3 + (i % 2) * 1} y={2 + Math.floor(i / 2) * 1.1} z={0} w={0.8} d={0.8} h={0.5 + (i % 3) * 0.3} c={['#ff9a4d', '#5a4fd0', '#ffd27a', '#7fd0d9'][i]} />)}{ra(3, (i) => { const p = I(1 + i * 2.6, 8.6, 0); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><path d="M-20 0L0 -54L20 0Z" fill="#ff7f5a" /><path d="M-12 -22H12" stroke="#fff" strokeWidth={10} /></g>; })}
  </Sv><Gr a={0.05} /></>; };
