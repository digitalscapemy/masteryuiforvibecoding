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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** kapal kontena dengan kontena berikon app melintasi laut. */
export const U0652ContainerShipIso: React.FC = () => { const t = useT(); const b = wave(t, 2) * 5, I = mk(820, 300 + b, 40); const C = ['#ef5b4c', '#ffc53a', '#3f7fe0', '#f3efe4', '#f08a3c']; const J = mk(820, 300, 40);
  return <><Sv><defs><LG id="s" c={['#35b7ad', '#168c93']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(90, (i) => { const u = md((i * 0.618) + 0) * 60 - 22, v = (i * 0.377 % 1) * 52 - 18, uu = md(u + 22 + t * 60, 60) - 22, p = J(uu, v); return <path key={i} d={`M${p[0]} ${p[1]}q18 -12 36 -3t36 -3`} stroke="#8fe3d6" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.25 + 0.35 * (i % 3) / 2} />; })}
    {ra(12, (i) => { const q = (i + md(t * 6)) / 12; return <path key={i} d={pg([J(20.6 + q * 8 - 8 * q, 5.6 + q * 7), J(20 + q * 6, 5.6 + q * 8)], false)} stroke="#fff" strokeWidth={9 * (1 - q)} opacity={0} />; })}
    {[1, -1].map((s) => ra(9, (i) => { const q = (i + md(t * 9)) / 9, a = J(-1 + q * 24, s > 0 ? 6.4 + q * 2.6 : -0.6 - q * 2.6), c = J(1.4 + q * 24, s > 0 ? 6.5 + q * 2.6 : -0.7 - q * 2.6); return <path key={s + '-' + i} d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`} stroke="#fff" strokeWidth={10 * (1 - q) + 2} strokeLinecap="round" opacity={(1 - q) * 0.85} />; }))}
    <path d={pg([J(-2, 2.8), J(1, -0.3), J(23, -0.4), J(24, 6.6), J(1, 6.5)])} fill="#0f6a73" opacity={0.5} />
    {(() => { const h = (z: N, o = 0) => [I(-3.4 + o, 3, z), I(0.6, 6 - o * 0.4, z), I(22, 6 - o * 0.4, z), I(22, 0 + o * 0.4, z), I(0.6, 0 + o * 0.4, z)]; const a = h(0, 0.7), t2 = h(2.6); return <><path d={pg([a[0], a[1], a[2], t2[2], t2[1], t2[0]])} fill="#23345f" /><path d={pg([a[2], a[3], t2[3], t2[2]])} fill="#182548" /><path d={pg([a[0], a[1], a[2], ...[2, 1, 0].map((k) => [a[k][0], a[k][1] - 26])])} fill="#c8402f" /><path d={pg([a[2], a[3], [a[3][0], a[3][1] - 26], [a[2][0], a[2][1] - 26]])} fill="#98301f" /><path d={pg(t2)} fill="#d9dfe9" /><path d={pg(t2)} fill="none" stroke="#fff" strokeWidth={5} /></>; })()}
    {ra(6, (i) => ra(3, (j) => ra(1 + ((i * 2 + j) % 3) + (i > 1 && i < 5 ? 1 : 0), (k) => { const x = 1.6 + i * 2.75, y = 0.5 + j * 1.72, z = 2.6 + k * 1.5, c = C[(i * 3 + j * 2 + k) % 5]; return <g key={i + '-' + j + '-' + k}><Bx I={I} x={x} y={y} z={z} w={2.6} d={1.6} h={1.42} c={c} st={mx(c, '#1a1440', 0.5)} sw={1.5} /><g transform={fc(I, 'l', x, y + 1.6, z + 1.42)}>{ra(9, (q) => <rect key={q} x={0.15 + q * 0.27} y={0.14} width={0.08} height={1.14} fill="#1a1440" opacity={0.16} />)}{j === 2 && <g transform="translate(1.3 .71) scale(.0125)"><Ap k={i * 3 + k} c="#ffffff" g={mx(c, '#1a1440', 0.25)} r={50} /></g>}</g></g>; })))}
    <Bx I={I} x={18.6} y={0.6} z={2.6} w={2.8} d={4.8} h={4.6} c="#fff" /><g transform={fc(I, 'l', 18.6, 5.4, 7.2)}>{ra(4, (k) => <rect key={k} x={0.3} y={0.5 + k * 1} width={2.2} height={0.42} rx={0.1} fill="#2b5b9a" />)}</g><g transform={fc(I, 'r', 21.4, 0.6, 7.2)}>{ra(4, (k) => <rect key={k} x={0.3} y={0.5 + k * 1} width={4.1} height={0.42} rx={0.1} fill="#1d3f73" />)}</g><Bx I={I} x={19.4} y={2.2} z={7.2} w={1.2} d={1.5} h={1.8} c="#ef5b4c" />{ra(5, (i) => { const q = md(i / 5 + t * 3), p = I(20 + q * 5, 3, 9.4 + q * 4); return <circle key={i} cx={p[0]} cy={p[1]} r={14 + q * 40} fill="#fff" opacity={Math.sin(Math.PI * q) * 0.55} />; })}
    {ra(4, (i) => { const x = 1500 + wave(t, 1, i * 0.2) * 130 - i * 80, y = 170 + i * 46 + wave(t, 2, i * 0.3) * 12, f = wave(t, 6, i * 0.2) * 12; return <path key={i} d={`M${x - 30} ${y - f}Q${x - 12} ${y - 12} ${x} ${y}Q${x + 12} ${y - 12} ${x + 30} ${y - f}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
  </Sv><Gr a={0.04} /></>; };
