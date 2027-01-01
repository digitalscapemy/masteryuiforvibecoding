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

/** botol mesej hanyut ke beberapa pulau serentak. */
export const U0736BottleIslands: React.FC = () => { const t = useT(); const IS: [N, N, N][] = [[1560, 300, 1], [1660, 760, 1.15], [1060, 860, 0.9], [980, 240, 0.72]]; const O = [180, 560]; const isl = (x: N, y: N, s: N, i: N) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{ra(3, (k) => { const q = (k + md(t * 2 + i * 0.25)) / 3; return <ellipse key={k} rx={170 + q * 90} ry={74 + q * 46} fill="none" stroke="#fff" strokeWidth={7 * (1 - q)} opacity={(1 - q) * 0.9} />; })}<ellipse rx={182} ry={80} fill="#9fe0d8" opacity={0.7} /><path d="M-160 6C-150 -50 -60 -66 10 -60C90 -66 160 -40 160 6C140 56 40 64 -20 58C-100 60 -160 46 -160 6Z" fill="#f2dcae" /><path d="M-160 6C-140 50 -40 62 30 58C100 58 150 40 160 6C130 30 -100 40 -160 6Z" fill="#d9b884" opacity={0.6} /><path d="M-96 -10C-80 -44 -20 -52 20 -46C70 -50 110 -34 106 -6C60 20 -60 22 -96 -10Z" fill="#8fc48a" />{[[-20, -20, 1], [46, -14, 0.78]].map(([a, b, z], k) => <g key={k} transform={`translate(${a} ${b}) scale(${z})`}><path d={`M-8 0Q${10} -70 ${26 + wave(t, 1, i * 0.2 + k * 0.1) * 5} -140`} stroke="#9a6b47" strokeWidth={14} fill="none" strokeLinecap="round" /><g transform={`translate(${26 + wave(t, 1, i * 0.2 + k * 0.1) * 5} -140)`}>{[-170, -130, -80, -35, 5, 40].map((d, q) => <path key={q} d="M0 0Q46 -30 98 10Q50 4 0 9Z" fill={q % 2 ? '#4f9a6a' : '#6fb87f'} transform={`rotate(${d + wave(t, 2, q * 0.1 + i * 0.2) * 5})`} />)}</g></g>)}</g>;
  const bz = (i: N, q: N) => { const [x, y] = IS[i], e = [x - 150 * IS[i][2], y + 20], c = [[620, 120], [700, 1000], [420, 960], [420, 190]][i], m = 1 - q; return [m * m * O[0] + 2 * m * q * c[0] + q * q * e[0], m * m * O[1] + 2 * m * q * c[1] + q * q * e[1]]; };
  return <><Sv><defs><LG id="s" c={['#8fd6d9', '#5fb8c9', '#3f98b5']} />{['#c9f0ea', '#4fa8c0', '#e9fbf6', '#3a8fae'].map((c, i) => <RG key={i} id={'w' + i} c={c} a={0.6} />)}</defs><rect width={W} height={H} fill="url(#s)" />{ra(22, (i) => <ellipse key={i} cx={md(i * 0.7548) * 2100 - 90 + wave(t, 1, i * 0.13) * 50} cy={md(i * 0.5698) * H} rx={260 + i % 4 * 70} ry={80 + i % 3 * 34} fill={`url(#w${i % 4})`} />)}{ra(70, (i) => <path key={i} d={`M${md(i * 0.7548) * W + wave(t, 1, i * 0.17) * 26} ${md(i * 0.5698 + 0.1) * H}q18 -11 36 0t36 0`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.25 + 0.3 * Math.abs(wave(t, 1, i * 0.21))} />)}
    {IS.map((z, i) => isl(z[0], z[1], z[2], i))}{IS.map((_, i) => <path key={i} d={pg(ra(25, (k) => bz(i, k / 24 * 0.98)), false)} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="3 19" strokeLinecap="round" opacity={0.75} />)}
    <g transform="translate(150 560)"><ellipse rx={120} ry={40} fill="#fff" opacity={0.35} />{ra(2, (k) => { const q = md(t * 2 + k / 2); return <ellipse key={k} rx={60 + q * 150} ry={20 + q * 50} fill="none" stroke="#fff" strokeWidth={6 * (1 - q)} />; })}</g>
    {IS.map((z, i) => ra(2, (k) => { const q = md(t + k / 2), p = bz(i, q), sc = Math.min(1, q * 9, (1 - q) * 14) * 0.95, b = wave(t, 4, i * 0.2 + k * 0.5); return <g key={i + '-' + k} transform={`translate(${p[0]} ${p[1] + b * 7}) rotate(${-24 + b * 9}) scale(${sc})`}><ellipse cx={4} cy={30} rx={76} ry={13} fill="#1f5f7a" opacity={0.28} transform="rotate(24)" /><path d="M-70 -24H26Q46 -22 56 -12H84V12H56Q46 22 26 24H-70Q-84 24 -84 10V-10Q-84 -24 -70 -24Z" fill="#dff7ef" opacity={0.75} stroke="#4f9a94" strokeWidth={5} /><rect x={82} y={-14} width={24} height={28} rx={6} fill="#b5804f" /><rect x={-58} y={-13} width={80} height={27} rx={6} fill="#fff3d6" stroke="#d9a86a" strokeWidth={3} /><path d="M-18 -13V14" stroke={['#e0705f', '#e0a93c', '#7a6fb5', '#4f8fc0'][i]} strokeWidth={9} /><path d="M-70 -14H10" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.9} /></g>; }))}
  </Sv><Gr a={0.15} n={46000} c={['#fff', '#2f7f9a']} s={2.4} /></>; };
