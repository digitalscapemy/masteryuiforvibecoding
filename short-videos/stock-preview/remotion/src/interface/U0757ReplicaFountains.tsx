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

/** tiga kolam bertingkat menerima salinan air dari kolam utama. */
export const U0757ReplicaFountains: React.FC = () => { const t = useT(); const I = mk(840, 200, 54); const Pl: React.FC<{x: N; y: N; w: N; h: N}> = ({x, y, w, h}) => <g><Bx I={I} x={x} y={y} w={w} d={w} h={h} c="#f4f1ec" /><path d={pg([I(x + 0.3, y + 0.3, h), I(x + w - 0.3, y + 0.3, h), I(x + w - 0.3, y + w - 0.3, h), I(x + 0.3, y + w - 0.3, h)])} fill="#2fa8c9" /><path d={pg([I(x + 0.3, y + 0.5, h), I(x + w - 0.3, y + 0.5, h), I(x + w - 0.3, y + w - 0.3, h), I(x + 0.3, y + w - 0.3, h)])} fill="#4fd0e0" />{ra(3, (k) => { const q = md(t * 3 + k / 3), c = I(x + w / 2, y + w / 2, h), r = q * (w * 0.5 - 0.35) * 54; return <ellipse key={k} cx={c[0]} cy={c[1]} rx={r * 1.15} ry={r * 0.66} fill="none" stroke="#eafcff" strokeWidth={4} opacity={1 - q} />; })}</g>; const Jet: React.FC<{x: N; y: N; z: N; h: N; r: N; n: N}> = ({x, y, z, h, r, n}) => <g>{ra(n, (i) => { const a = i / n * TAU; return ra(4, (k) => { const q = md(t * 5 + k / 4 + i * 0.13), p = I(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q, z + h * 4 * q * (1 - q) + h * 0.3 * (1 - q)); return <circle key={i + '-' + k} cx={p[0]} cy={p[1]} r={7.5 - q * 3} fill={k % 2 ? '#eafcff' : '#8fe6f2'} opacity={0.95} />; }); })}</g>;
  const RP: [N, N][] = [[10.4, 0.6], [10.4, 8.6], [1.6, 10.4]]; const Tr: React.FC<{x: N; y: N; s?: N}> = ({x, y, s = 1}) => { const p = I(x, y); return <g transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><rect x={-7} y={-30} width={14} height={34} fill="#8a6244" /><path d="M0 -150C40 -110 46 -50 26 -24H-26C-46 -50 -40 -110 0 -150Z" fill="#3f8f6a" /><path d="M0 -150C40 -110 46 -50 26 -24H6C20 -60 18 -110 0 -150Z" fill="#2b6b52" /></g>; };
  const fl = (a: N[], b: N[], k: string) => <g key={k}><path d={pg([I(a[0], a[1] - 0.45, 0.02), I(b[0], b[1] - 0.45, 0.02), I(b[0], b[1] + 0.45, 0.02), I(a[0], a[1] + 0.45, 0.02)])} fill="#e6e0d6" /><path d={pg([I(a[0], a[1], 0.05), I(b[0], b[1], 0.05)], false)} stroke="#3fc0d9" strokeWidth={26} /><path d={pg([I(a[0], a[1], 0.05), I(b[0], b[1], 0.05)], false)} stroke="#eafcff" strokeWidth={6} strokeDasharray="26 40" strokeDashoffset={-66 * 7 * t} strokeLinecap="round" /></g>; const fl2 = (a: N[], b: N[], k: string) => <g key={k}><path d={pg([I(a[0] - 0.45, a[1], 0.02), I(a[0] + 0.45, a[1], 0.02), I(b[0] + 0.45, b[1], 0.02), I(b[0] - 0.45, b[1], 0.02)])} fill="#e6e0d6" /><path d={pg([I(a[0], a[1], 0.05), I(b[0], b[1], 0.05)], false)} stroke="#3fc0d9" strokeWidth={26} /><path d={pg([I(a[0], a[1], 0.05), I(b[0], b[1], 0.05)], false)} stroke="#eafcff" strokeWidth={6} strokeDasharray="26 40" strokeDashoffset={-66 * 7 * t} strokeLinecap="round" /></g>;
  return <><Sv><defs><LG id="s" c={['#bfeadb', '#8fd6c0']} /></defs><rect width={W} height={H} fill="url(#s)" /><path d={pg([I(-3, -3), I(15.4, -3), I(15.4, 15.4), I(-3, 15.4)])} fill="#8fca7a" /><path d={pg([I(-3, 15.4), I(15.4, 15.4), I(15.4, 15.4, -0.7), I(-3, 15.4, -0.7)])} fill="#a8774f" /><path d={pg([I(15.4, -3), I(15.4, 15.4), I(15.4, 15.4, -0.7), I(15.4, -3, -0.7)])} fill="#8a5f3f" />{ra(9, (i) => ra(9, (j) => (i + j) % 2 === 0 && <path key={i + '-' + j} d={pg([I(-3 + i * 2.044, -3 + j * 2.044), I(-3 + (i + 1) * 2.044, -3 + j * 2.044), I(-3 + (i + 1) * 2.044, -3 + (j + 1) * 2.044), I(-3 + i * 2.044, -3 + (j + 1) * 2.044)])} fill="#9cd488" />))}
    {fl([5.4, 2], [10.4, 2], 'a')}{fl([5.4, 4.4], [8, 4.4], 'b0')}{fl2([8, 4.4], [8, 10], 'b1')}{fl([8, 10], [10.4, 10], 'b2')}{fl2([3, 5.4], [3, 10.4], 'c')}<Tr x={-2} y={-2} /><Tr x={6.8} y={-1.8} /><Tr x={-2} y={6} s={0.9} />
    <Pl x={0.4} y={0.4} w={5.2} h={0.7} /><Bx I={I} x={2} y={2} z={0.7} w={2} d={2} h={0.8} c="#fff" /><path d={pg([I(2.15, 2.15, 1.5), I(3.85, 2.15, 1.5), I(3.85, 3.85, 1.5), I(2.15, 3.85, 1.5)])} fill="#4fd0e0" /><Bx I={I} x={2.75} y={2.75} z={1.5} w={0.5} d={0.5} h={0.9} c="#fff" /><Jet x={3} y={3} z={2.4} h={0.9} r={1.9} n={11} />
    {RP.map(([x, y], i) => <g key={i}><Pl x={x} y={y} w={3.2} h={0.5} /><Bx I={I} x={x + 1.3} y={y + 1.3} z={0.5} w={0.6} d={0.6} h={0.8} c="#fff" /><Jet x={x + 1.6} y={y + 1.6} z={1.3} h={0.55} r={1.1} n={8} /></g>)}<Tr x={14.2} y={6} /><Tr x={6} y={13.6} s={0.95} /><Tr x={14} y={14} /><Tr x={-1.6} y={13.4} s={0.9} />
  </Sv><Gr a={0.05} /></>; };
