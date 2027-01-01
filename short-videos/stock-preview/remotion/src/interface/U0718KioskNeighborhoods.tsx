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

/** gudang pusat menghantar stok ke kiosk setiap kejiranan. */
export const U0718KioskNeighborhoods: React.FC = () => { const t = useT(); const I = mk(960, 320, 52); const KS: [N, N, string][] = [[-4.6, 3.4, '#ff8a6b'], [3.2, -4.4, '#5fb8e8'], [11, 3.2, '#8fd07a'], [3.2, 11, '#f2b84a']]; const Ho: React.FC<{x: N; y: N; c: string}> = ({x, y, c}) => <g><Bx I={I} x={x} y={y} w={1.1} d={1.1} h={0.8} c="#fdf3e4" /><path d={pg([I(x - 0.1, y + 1.2, 0.8), I(x + 1.2, y + 1.2, 0.8), I(x + 1.2, y + 0.55, 1.5), I(x - 0.1, y + 0.55, 1.5)])} fill={c} /><path d={pg([I(x + 1.2, y + 1.2, 0.8), I(x + 1.2, y - 0.1, 0.8), I(x + 1.2, y + 0.55, 1.5)])} fill={mx(c, '#3a2550', 0.35)} /><g transform={fc(I, 'l', x, y + 1.1, 0.8)}><rect x={0.2} y={0.2} width={0.26} height={0.3} fill="#7fb8d9" /><rect x={0.62} y={0.25} width={0.26} height={0.55} fill="#8a5a3c" /></g></g>; const Tr = ({x, y}: {x: N; y: N}) => { const p = I(x, y); return <g transform={`translate(${p[0]} ${p[1]})`}><path d="M0 0V-26" stroke="#7a5236" strokeWidth={7} /><circle cy={-44} r={24} fill="#5fa862" /><circle cx={-7} cy={-51} r={10} fill="#8fcf7f" /></g>; };
  const paths: N[][][] = [[[2.9, 4.2], [-3, 4.2]], [[4.1, 3], [4.1, -3]], [[5.5, 4], [10.4, 4]], [[4, 5.5], [4, 10.4]]]; const items: {d: N; g: React.ReactNode}[] = []; KS.forEach(([x, y, c], i) => { const arr = pulse(md(t * 2 + i * 0.25), 0.44, 0.05); items.push({d: x + y + 2.4, g: <g key={'k' + i}><Bx I={I} x={x} y={y} w={1.7} d={1.7} h={1.1} c={mx('#fdf3e4', '#fff6c0', arr)} /><Bx I={I} x={x - 0.15} y={y - 0.15} z={1.1} w={2} d={2} h={0.24} c={c} /><g transform={fc(I, 'l', x, y + 1.7, 1.1)}><rect x={0.15} y={0.15} width={1.4} height={0.5} fill="#3f4a78" />{ra(4, (k) => <rect key={k} x={0.2 + k * 0.33} y={0.3} width={0.24} height={0.35} fill={['#ffd76a', '#ff8a6b', '#8fd07a', '#5fb8e8'][k]} />)}</g><g transform={fc(I, 'r', x + 1.7, y, 1.1)}><rect x={0.3} y={0.2} width={1.1} height={0.5} rx={0.1} fill={c} /></g>{arr > 0.1 && (() => { const p = I(x + 0.9, y + 0.9, 2.2); return <g transform={`translate(${p[0]} ${p[1] - arr * 24})`} opacity={arr}><circle r={26} fill="#3fbf7f" /><path d="M-11 0L-3 9L12 -9" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })()}</g>}); });
  paths.forEach((p, i) => { const q = md(t * 2 + i * 0.25), f = q < 0.42 ? es(q / 0.42) : q < 0.52 ? 1 : 1 - es((q - 0.52) / 0.42), x = lp(p[0][0], p[1][0], f), y = lp(p[0][1], p[1][1], f), h = i % 2 === 0; items.push({d: x + y + 0.9, g: <g key={'v' + i}><Bx I={I} x={x - (h ? 0.5 : 0.3)} y={y - (h ? 0.3 : 0.5)} z={0.16} w={h ? 1 : 0.6} d={h ? 0.6 : 1} h={0.6} c="#fff" /><Bx I={I} x={h ? x + (i === 2 ? 0.5 : -0.84) : x - 0.3} y={h ? y - 0.3 : y + (i === 3 ? 0.5 : -0.84)} z={0.16} w={h ? 0.34 : 0.6} d={h ? 0.6 : 0.34} h={0.42} c={KS[i][2]} /></g>}); });
  items.push({d: 9.6, g: <g key="w"><Bx I={I} x={2.9} y={2.9} w={2.5} d={2.5} h={2} c="#7a86d9" />{ra(3, (k) => <Bx key={k} I={I} x={2.9} y={2.9 + k * 0.84} z={2} w={2.5} d={0.4} h={0.4} c="#a9b3f0" />)}<g transform={fc(I, 'l', 2.9, 5.4, 2)}>{ra(2, (k) => <g key={k}><rect x={0.25 + k * 1.1} y={0.9} width={0.9} height={1.1} fill="#3f4a98" />{ra(4, (q) => <path key={q} d={`M${0.25 + k * 1.1} ${1.1 + q * 0.24}h.9`} stroke="#5f6ac0" strokeWidth={0.05} />)}</g>)}<rect x={0.6} y={0.25} width={1.3} height={0.3} rx={0.15} fill="#ffd76a" /></g><g transform={fc(I, 'r', 5.4, 2.9, 2)}>{ra(3, (k) => <rect key={k} x={0.25 + k * 0.75} y={0.4} width={0.5} height={0.5} fill="#ffe7a8" opacity={0.6 + 0.4 * wave(t, 1, k * 0.3)} />)}</g></g>});
  const hs: [N, N, string][] = [[-6.4, 1, '#e0705f'], [-4.6, 0.6, '#6f8fd0'], [-6.6, 6, '#6f8fd0'], [-4.4, 6.8, '#e0a95f'], [1, -6, '#e0705f'], [6.4, -5.6, '#e0a95f'], [6.6, -3.4, '#6f8fd0'], [0.4, -3.4, '#8fb06f'], [13.4, 1, '#e0705f'], [11, 0.4, '#6f8fd0'], [13.2, 6, '#e0a95f'], [10.6, 6.6, '#8fb06f'], [0.6, 12.4, '#6f8fd0'], [6.6, 11, '#e0705f'], [6.8, 13.2, '#8fb06f'], [0.2, 9.8, '#e0a95f']]; hs.forEach(([x, y, c], i) => items.push({d: x + y + 1.1, g: <Ho key={'h' + i} x={x} y={y} c={c} />})); [[-2.5, 1.6], [-1, 6.6], [1.4, 1.2], [1.6, 7], [7, 1.4], [7.4, 6.8], [-7.6, 3.4], [8.8, -1], [-1.6, -1.6], [8.6, 9], [-1.4, 9.4], [3, 13.6], [14.6, 3.6]].forEach(([x, y], i) => items.push({d: x + y, g: <Tr key={'t' + i} x={x} y={y} />}));
  return <><Sv><defs><LG id="s" c={['#fbd6b5', '#f4b79a']} /></defs><rect width={W} height={H} fill="url(#s)" /><path d={pg([I(-9.4, -9.4), I(17.6, -9.4), I(17.6, 17.6), I(-9.4, 17.6)])} fill="#a9d690" /><path d={pg([I(-9.4, 3.5), I(17.6, 3.5), I(17.6, 4.8), I(-9.4, 4.8)])} fill="#8a8fa8" /><path d={pg([I(3.5, -9.4), I(4.8, -9.4), I(4.8, 17.6), I(3.5, 17.6)])} fill="#8a8fa8" /><path d={pg([I(-9.4, 4.15), I(17.6, 4.15)], false) + pg([I(4.15, -9.4), I(4.15, 17.6)], false)} stroke="#fff" strokeWidth={5} strokeDasharray="22 18" /><path d={pg([I(1.9, 1.9), I(6.4, 1.9), I(6.4, 6.4), I(1.9, 6.4)])} fill="#c9cde0" />{items.sort((a, b) => a.d - b.d).map((q) => q.g)}</Sv><Gr a={0.05} /></>; };
