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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** bot layar membawa layar berikon app berlumba ke garisan pelampung. */
export const U0693PaceCarRegatta: React.FC = () => { const t = useT(); const wv = (y: N, a: N, L: N, k: N, o: N) => `M-20 1100V${y}` + ra(66, (i) => { const x = i * 30 - 20; return `L${x} ${y + Math.sin(TAU * (x / L + k * t + o)) * a}`; }).join('') + 'V1100Z'; const Bt: React.FC<{x: N; y: N; s: N; c: string; k: N; i: N}> = ({x, y, s, c, k, i}) => { const a = -9 + wave(t, 2, i * 0.23) * 4; return <g transform={`translate(${x} ${y + wave(t, 3, i * 0.29) * 9}) rotate(${a}) scale(${s})`}><path d="M14 -16V-420" stroke="#3a2a22" strokeWidth={9} /><path d="M26 -400Q190 -220 200 -40H26Z" fill={c} /><path d="M26 -400Q190 -220 200 -40H150Q140 -220 26 -400Z" fill="#fff" opacity={0.22} /><path d="M2 -370Q-60 -180 -150 -40H2Z" fill="#fbeed3" /><path d="M2 -370Q-60 -180 -150 -40H-106Q-36 -190 2 -370Z" fill="#d9c49a" opacity={0.6} /><path d={GL[k]} transform="translate(90 -120) scale(1.15)" fill="#fbeed3" fillRule="evenodd" /><path d="M14 -420L70 -404L14 -388Z" fill="#d9a441" /><path d="M-170 -26H216Q190 34 130 40H-110Q-150 20 -170 -26Z" fill="#16314f" /><path d="M-170 -26H216L210 -12H-164Z" fill="#d9a441" /><path d={`M190 ${24}q50 -30 90 6`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6 + 0.3 * wave(t, 6, i * 0.3)} /><path d={`M-170 34q-70 -10 -150 8M-160 50q-50 0 -100 10`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /></g>; };
  return <><Sv><defs><LG id="s" c={['#e8b65a', '#f5d99a', '#fbeed3']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(18, (i) => <path key={i} d={pg([[420, 640], [420 + Math.cos(Math.PI + i / 18 * Math.PI) * 1900, 640 + Math.sin(Math.PI + i / 18 * Math.PI) * 1900], [420 + Math.cos(Math.PI + (i + 0.5) / 18 * Math.PI) * 1900, 640 + Math.sin(Math.PI + (i + 0.5) / 18 * Math.PI) * 1900]])} fill="#d98f3f" opacity={0.28} />)}<circle cx={420} cy={640} r={170} fill="#d2553a" /><circle cx={420} cy={640} r={200} fill="none" stroke="#d2553a" strokeWidth={9} />
    <path d="M1300 640L1480 500L1600 580L1760 440L1960 640Z" fill="#3f6f8f" /><path d="M1480 500L1520 526L1470 560L1430 538Z" fill="#fbeed3" opacity={0.0} /><path d={wv(640, 5, 300, 2, 0)} fill="#3f88a8" />{ra(3, (i) => { const q = md(i / 3 + t * 0.0 + 0); return null; })}
    <Bt x={1560 + wave(t, 1, 0.3) * 50} y={690} s={0.5} c="#d2553a" k={1} i={3} /><path d={wv(706, 9, 380, 2, 0.3)} fill="#2f7596" /><Bt x={480 + wave(t, 1, 0.7) * 70} y={778} s={0.78} c="#2f8f8a" k={5} i={1} /><path d={wv(800, 12, 480, 3, 0.6)} fill="#235f82" />
    <g transform={`translate(1640 ${838 + wave(t, 3, 0.5) * 12}) rotate(${wave(t, 3, 0.2) * 8})`}><path d="M-40 20L-16 -110H16L40 20Z" fill="#e9792f" /><path d="M-30 -36L-24 -70H24L30 -36Z" fill="#fbeed3" /><circle cy={-124} r={15} fill="#fff1b8" /></g><Bt x={1090 + wave(t, 1) * 80} y={904} s={1.18} c="#c8402f" k={9} i={0} /><path d={wv(930, 15, 600, 3, 0.1)} fill="#16466b" /><path d={wv(1000, 15, 480, 4, 0.4)} fill="#0f3252" />{ra(13, (i) => <path key={i} d={`M${1950 - md(i / 13 + t * 2) * 2050} ${960 + i * 29 % 90}q40 -18 80 0`} stroke="#8fc6d6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />)}
    <path d="M34 34H1886V1046H34Z" fill="none" stroke="#fbeed3" strokeWidth={9} /><path d="M54 54H1866V1026H54Z" fill="none" stroke="#d9a441" strokeWidth={4} />
  </Sv><Gr a={0.12} s={2} /></>; };
