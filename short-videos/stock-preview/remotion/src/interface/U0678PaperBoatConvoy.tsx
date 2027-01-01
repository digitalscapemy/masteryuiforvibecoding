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

/** konvoi bot kertas membawa kotak kecil di saluran hujan. */
export const U0678PaperBoatConvoy: React.FC = () => { const t = useT(); const wv = (x: N, k: N, o: N) => Math.sin(TAU * (x / 640 * 1 - t * k + o)) * 9 + Math.sin(TAU * (x / 320 - t * 2 * k + o)) * 4; const wl = (y: N, o: N) => `M0 1090V${y}` + ra(49, (i) => `L${i * 40} ${y + wv(i * 40, 1, o)}`).join('') + 'V1090Z'; const C = ['#e0523f', '#fdf3dc', '#3f9a86', '#f2b544'];
  return <><Sv><defs><LG id="s" c={['#5f9a94', '#a9cdb9', '#e6dfc0']} /><RG id="g" c="#ffe2a0" a={0.95} m="#fffbe6" /></defs><rect width={W} height={H} fill="url(#s)" />
    {ra(8, (i) => { const x = i * 262 - 90, h = 330 + i * 61 % 150; return <g key={i}><rect x={x} y={660 - h} width={236} height={h} fill={['#3f7a74', '#c9725a', '#4f8c86', '#d9a25a'][i % 4]} /><path d={`M${x - 14} ${660 - h}L${x + 118} ${560 - h}L${x + 250} ${660 - h}Z`} fill={['#2b5a56', '#8f4636', '#35665f', '#a8722f'][i % 4]} />{ra(6, (k) => <rect key={k} x={x + 34 + (k % 3) * 64} y={700 - h + Math.floor(k / 3) * 110} width={42} height={62} rx={20} fill={wave(t, 1, i * 0.3 + k * 0.2) > -0.3 ? '#ffe2a0' : '#2b4a4c'} />)}<rect x={x + 90} y={560} width={56} height={100} rx={26} fill="#2b4a4c" /></g>; })}
    <rect y={650} width={W} height={70} fill="#8a8f84" />{ra(20, (i) => <path key={i} d={`M${i * 100} 650v70`} stroke="#70766c" strokeWidth={5} />)}<rect y={650} width={W} height={10} fill="#b3b6a6" />
    {[260, 900, 1540].map((x, i) => <g key={x}><circle cx={x} cy={330} r={220} fill="url(#g)" opacity={0.55 + 0.06 * wave(t, 3, i * 0.3)} /><path d={`M${x} 690V350`} stroke="#23363a" strokeWidth={16} /><path d={`M${x - 30} 350H${x + 30}L${x + 22} 290H${x - 22}Z`} fill="#fff3c4" stroke="#23363a" strokeWidth={8} /><path d={`M${x - 34} 290L${x} 256L${x + 34} 290Z`} fill="#23363a" /></g>)}
    <path d={wl(760, 0)} fill="#4f9a98" />{[0, 1].map((r) => <React.Fragment key={r}>{ra(4, (i) => { const q = md(i / 4 + t + r * 0.13), x = -200 + q * 2340, y = (r ? 850 : 770) + wv(x, 1, r * 0.35), a = Math.cos(TAU * (x / 640 - t + r * 0.35)) * 5, s = r ? 1.25 : 0.85, c = C[(i + r) % 4]; return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-120 -44L-70 30H70L120 -44L0 -8Z" fill={c} /><path d="M0 -8L120 -44L70 30H0Z" fill={mx(c, '#23363a', 0.2)} /><rect x={-50} y={-66} width={42} height={44} rx={4} fill="#c98a4b" /><path d="M-29 -66V-22" stroke="#f2dcae" strokeWidth={8} /><rect x={6} y={-54} width={36} height={34} rx={4} fill="#b5743a" /><path d="M24 -54V-20" stroke="#f2dcae" strokeWidth={7} /><path d="M-60 -26L0 -112L60 -26L0 -8Z" fill={mx(c, '#ffffff', 0.25)} opacity={0.0} /><path d="M-120 -44L-70 30H70L120 -44L60 -18H-60Z" fill={mx(c, '#ffffff', 0.12)} /><path d="M70 30L120 -44L60 -18Z" fill={mx(c, '#23363a', 0.18)} /><path d="M-4 -18V-130L50 -84L-4 -62" fill="#fdf3dc" stroke="#23363a" strokeWidth={4} /><path d="M-90 38q30 14 60 0t60 0t60 0" stroke="#dff0e6" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /></g>; })}<path d={wl(r ? 900 : 806, 0.35 + r * 0.3)} fill={['#3f8788', '#2f7075'][r]} opacity={0.94} /></React.Fragment>)}
    {ra(30, (i) => <rect key={i} x={md(i * 0.137 + t) * 2000 - 60} y={940 + i * 41 % 130} width={60 + i % 4 * 30} height={6} rx={3} fill="#9fd0c4" opacity={0.5} />)}{ra(64, (i) => { const p = md(i * 0.618 + t * (3 + i % 2)), x = (i * 97 % 2000); return <path key={i} d={`M${x - p * 90} ${p * 1180 - 60}l-7 44`} stroke="#eef7ee" strokeWidth={4} strokeLinecap="round" opacity={0.5} />; })}{ra(9, (i) => { const p = md(i * 0.27 + t * 3); return <ellipse key={i} cx={100 + i * 217} cy={960 + i * 37 % 90} rx={6 + p * 44} ry={2 + p * 11} fill="none" stroke="#dff0e6" strokeWidth={4} opacity={1 - p} />; })}
  </Sv><Gr a={0.12} s={2.2} n={36000} /></>; };
