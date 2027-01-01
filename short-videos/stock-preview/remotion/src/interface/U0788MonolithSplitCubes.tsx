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

/** monolit berpecah jadi kiub kecil dan bercantum semula. */
export const U0788MonolithSplitCubes: React.FC = () => { const t = md(useT() + 0.33); const e = hold(t, 0.1, 0.38, 0.6, 0.9), nx = 3, ny = 3, nz = 6, I = mk(1260, 560, 62); const cs = ra(nx * ny * nz, (i) => { const a = i % 3 - 1, b = Math.floor(i / 3) % 3 - 1, c = Math.floor(i / 9) - 2.5, d = md(i * 0.618), k = es(cl(e * 1.5 - d * 0.5)); return {i, x: a * (1 + k * 1.15), y: b * (1 + k * 1.15), z: c * (1 + k * 0.62) + k * 0.14 * wave(t, 2, d), k, red: [4, 22, 31, 47].includes(i)}; }).filter((c) => e > 0.002 || c.x > 0.5 || c.y > 0.5 || c.z > 2).sort((p, q) => (p.x + p.y + p.z) - (q.x + q.y + q.z)); return <><Sv><defs><LG id="s" c={['#f7f7f5', '#e6e6e3', '#d3d3cf']} /><RG id="sh" c="#55554f" a={0.5} /><RG id="g" c="#ffffff" a={0.9} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1260} cy={430} r={620} fill="url(#g)" /><ellipse cx={1260} cy={930} rx={330 + e * 240} ry={90 + e * 50} fill="url(#sh)" opacity={0.85 - e * 0.35} />
    {cs.map((c) => { const s = 1, q = s / 2; return <g key={c.i}>{c.red ? <Bx I={I} x={c.x - q} y={c.y - q} z={c.z - q} w={s} d={s} h={s} c="#ff5a46" l="#dd3222" r="#a81c12" /> : <Bx I={I} x={c.x - q} y={c.y - q} z={c.z - q} w={s} d={s} h={s} c="#ffffff" l={mx('#d6d6d2', '#26262a', c.i % 7 === 3 ? c.k * 0.9 : 0)} r={mx('#a5a5a1', '#131316', c.i % 7 === 3 ? c.k * 0.9 : 0)} />}</g>; })}{ra(3, (i) => { const q = cl((t - 0.1 - i * 0.04) / 0.3); return q > 0 && q < 1 ? <ellipse key={i} cx={1260} cy={930} rx={280 + q * 560} ry={80 + q * 170} fill="none" stroke="#fff" strokeWidth={8 * (1 - q)} opacity={Math.sin(Math.PI * q)} /> : null; })}</Sv><Gr a={0.05} /></>; };
