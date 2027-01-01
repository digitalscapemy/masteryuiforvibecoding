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

/** penyesuai palam pelbagai bentuk bercantum jadi satu. */
export const U0767AdapterStack: React.FC = () => { const t = useT(); const k = hold(t, 0.08, 0.34, 0.62, 0.88), K = '#2b2f3a'; const ux = 0.87, uy = -0.42; const Pt: React.FC<{i: N; children: React.ReactNode}> = ({i, children}) => { const d = (i - 2) * lp(138, 262, k) + 0; return <g transform={`translate(${1090 + d * ux} ${560 + d * uy + wave(t, 2, i * 0.15) * 7 * k})`}>{children}</g>; }; const cyl = (rx: N, ry: N, L: N, c: string, cf: string) => { const dx = L * ux, dy = L * uy; return <g><path d={`M0 ${-ry}L${dx} ${dy - ry}A${rx} ${ry} 0 0 1 ${dx} ${dy + ry}L0 ${ry}Z`} fill={c} stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d={`M${dx * 0.1} ${dy * 0.1 - ry + 16}L${dx * 0.94} ${dy * 0.94 - ry + 16}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.55} /><ellipse rx={rx} ry={ry} fill={cf} stroke={K} strokeWidth={6} /></g>; };
  return <><Sv><defs><LG id="s" c={['#fbf7f2', '#e9dfd3']} /><RG id="g" c="#ff8a3c" a={0.4} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1090} cy={560} r={620} fill="url(#g)" opacity={0.5 + 0.3 * (1 - k)} />{ra(9, (i) => <path key={i} d={`M${300 + i * 200} 1080L${1200 + i * 200} 646`} stroke="#dccfbf" strokeWidth={4} />)}<path d={`M${1090 - 660 * ux} ${560 - 660 * uy}L${1090 + 700 * ux} ${560 + 700 * uy}`} stroke="#ff8a3c" strokeWidth={5} strokeDasharray="5 18" strokeLinecap="round" strokeDashoffset={-23 * 8 * t} opacity={k} /><ellipse cx={1060} cy={930} rx={620} ry={54} fill="#8a7a66" opacity={0.25} />
    <Pt i={4}>{cyl(58, 120, 210, '#ff8a3c', '#ffb57f')}{[0, 1, 2].map((q) => <path key={q} d={`M${(60 + q * 40) * ux} ${(60 + q * 40) * uy - 118}A58 120 0 0 1 ${(60 + q * 40) * ux} ${(60 + q * 40) * uy + 118}`} stroke={K} strokeWidth={6} fill="none" />)}<path d={`M${210 * ux} ${210 * uy}C${300 * ux} ${300 * uy} ${330} ${-60 + wave(t, 1) * 16} ${470} ${-190}S760 -330 980 -420`} stroke={K} strokeWidth={42} fill="none" /><path d={`M${210 * ux} ${210 * uy}C${300 * ux} ${300 * uy} ${330} ${-60 + wave(t, 1) * 16} ${470} ${-190}S760 -330 980 -420`} stroke="#fff" strokeWidth={26} fill="none" /></Pt>
    <Pt i={3}>{cyl(56, 112, 112, '#ffffff', '#f4efe8')}<ellipse rx={34} ry={70} fill="#dccfbf" stroke={K} strokeWidth={5} />{[-34, 0, 34].map((y) => <circle key={y} cx={0} cy={y} r={10} fill={K} />)}</Pt>
    <Pt i={2}>{[-40, 40].map((y) => <g key={y}>{[0].map(() => <path key="p" d={`M${-96 * ux} ${y - 96 * uy - 10}L0 ${y - 10}V${y + 10}L${-96 * ux} ${y - 96 * uy + 10}Z`} fill="#c9ced9" stroke={K} strokeWidth={5} strokeLinejoin="round" />)}</g>)}{cyl(60, 124, 116, '#8f96a6', '#b5bbc8')}<path d="M0 -60A30 60 0 0 1 0 60A30 60 0 0 1 0 -60Z" fill="#ff8a3c" stroke={K} strokeWidth={5} /></Pt>
    <Pt i={1}>{[[-34, -24], [34, -24], [0, 44]].map(([, y], q) => <path key={q} d={`M${-84 * ux + q * 12 - 12} ${y - 84 * uy - 9}L${q * 12 - 12} ${y - 9}V${y + 9}L${-84 * ux + q * 12 - 12} ${y - 84 * uy + 9}Z`} fill="#e0b455" stroke={K} strokeWidth={5} strokeLinejoin="round" />)}{cyl(56, 112, 112, '#ffffff', '#f4efe8')}<path d="M-20 -50L26 -10V40L-20 60Z" fill="#ff8a3c" stroke={K} strokeWidth={5} strokeLinejoin="round" opacity={0.0} /></Pt>
    <Pt i={0}><path d={`M${-120 * ux} ${-120 * uy - 42}L0 -42V42L${-120 * ux} ${-120 * uy + 42}Z`} fill="#dfe3ea" stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d={`M${-104 * ux} ${-104 * uy - 20}L${-40 * ux} ${-40 * uy - 20}M${-104 * ux} ${-104 * uy + 20}L${-40 * ux} ${-40 * uy + 20}`} stroke={K} strokeWidth={9} strokeLinecap="round" />{cyl(58, 120, 130, '#ff8a3c', '#ffb57f')}<path d="M-14 -12L-28 2L-14 16M14 -12L28 2L14 16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Pt>
    {k < 0.03 && <circle cx={1090} cy={560} r={280 + 260 * md(t * 4)} fill="none" stroke="#ff8a3c" strokeWidth={13 * (1 - md(t * 4))} opacity={Math.sin(Math.PI * md(t * 4)) * 0.8 * (1 - k / 0.03)} />}
  </Sv><Gr a={0.05} /></>; };
