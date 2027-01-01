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

/** feri kecil ulang-alik membawa kiub antara dua dermaga awan. */
export const U0646CloudFerryDock: React.FC = () => { const t = useT(); const p = 0.5 - 0.5 * Math.cos(TAU * t), v = Math.sin(TAU * t), x = lp(600, 1330, p), k = 1;
  const row = (i: N) => `M-460 1100L-460 ${760 + i * 62}` + ra(30, (j) => `q50 ${-50 - ((j * 7 + i * 5) % 4) * 16} 100 0`).join('') + 'V1100Z'; const cubes = (o: N) => ra(3, (i) => <g key={i} transform={`translate(${-44 + i * 44} ${-34 - (i === 1 ? 0 : 0)}) scale(${o})`}><rect x={-19} y={-38} width={38} height={38} rx={6} fill={['#ffd48a', '#8fe3e0', '#ffb0c4'][i]} /><rect x={-19} y={-38} width={38} height={11} rx={5} fill="#fff" opacity={0.6} /></g>);
  return <><Sv><defs><LG id="s" c={['#5d7fc4', '#b59fd4', '#f6b3b8', '#ffe0c2']} /><RG id="g" c="#fff3d6" /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={700} r={480} fill="url(#g)" /><circle cx={960} cy={700} r={110} fill="#fff6e3" />{ra(5, (i) => <rect key={i} x={md(i * 0.23 + t) * 2500 - 300} y={180 + i * 80} width={260 - i * 20} height={10 + i * 2} rx={8} fill="#fff" opacity={0.35} />)}
    {[0, 1].map((i) => <path key={i} d={row(i)} fill={['#e6b6d0', '#dcb3dc'][i]} transform={`translate(${(i % 2 ? -400 * t : 400 * t)} ${wave(t, 2, i * 0.3) * 8})`} />)}
    {[1, -1].map((s) => <g key={s} transform={`translate(${s > 0 ? 250 : 1670} 860) scale(${s} 1)`}><path d="M-260 0H150V16H-260Z" fill="#5a4a86" /><path d="M-200 16V300M-60 16V300M90 16V300" stroke="#4a3b73" strokeWidth={18} /><rect x={-190} y={-120} width={150} height={120} fill={s > 0 ? '#6f62a8' : '#5f7fb8'} /><path d="M-210 -120L-115 -176L-20 -120Z" fill="#4a3b73" /><rect x={-165} y={-86} width={40} height={44} fill="#ffe3a6" /><rect x={-105} y={-86} width={40} height={86} fill="#4a3b73" />{s > 0 ? <g><path d="M30 0L42 -210H74L86 0Z" fill="#fff" /><path d="M36 -100L39 -150H77L80 -100Z" fill="#ef7f8a" /><rect x={36} y={-246} width={44} height={38} fill="#ffe3a6" /><path d="M30 -246L58 -276L86 -246Z" fill="#4a3b73" /></g> : <g transform="translate(60 0)">{ra(2, (i) => <rect key={i} x={-30 + i * 20} y={-34 - i * 40} width={38} height={36} rx={5} fill={i ? '#8fe3e0' : '#ffb0c4'} />)}</g>}</g>)}
    <g transform={`translate(${x} ${862 + wave(t, 4) * 6}) rotate(${wave(t, 4, 0.1) * 1.6}) scale(1)`}><path d="M-130 -30H150L112 34H-100Z" fill="#37407a" /><path d="M-130 -30H150L144 -18H-124Z" fill="#ef7f8a" /><rect x={-104} y={-98} width={60} height={68} rx={8} fill="#fff" /><rect x={-92} y={-86} width={36} height={24} rx={4} fill="#5d7fc4" /><rect x={-86} y={-134} width={20} height={38} fill="#ef7f8a" /><g transform="translate(44 4)">{cubes(1)}</g></g>
    {ra(5, (i) => { const q = md(i / 5 + t * 3); return <circle key={i} cx={x - k * 76 - v * q * 110} cy={720 - q * 90} r={8 + q * 20} fill="#fff" opacity={Math.sin(Math.PI * q) * 0.6} />; })}
    {[2, 3, 4].map((i) => <path key={i} d={row(i)} fill={['#f3cfe0', '#fbe3ea', '#fff6f4'][i - 2]} transform={`translate(${(i % 2 ? -520 * t : 520 * t - 100)} ${wave(t, 2, i * 0.3) * 9}) scale(1.3 1)`} />)}
  </Sv><Gr a={0.05} /></>; };
