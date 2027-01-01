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

/** wesel landasan menukar kereta dari laluan biru ke hijau. */
export const U0657BlueGreenRails: React.FC = () => { const t = md(useT() + 0.2); const sw = hold(t, 0.34, 0.42, 0.84, 0.92); const A = 430, B = 760; const path = (x: N, g: boolean) => (g ? lp(A, B, es((x - 760) / 560)) : A) ; const ang = (x: N, g: boolean) => Math.atan2(path(x + 4, g) - path(x - 4, g), 8) * 180 / Math.PI;
  const trk = (f: (x: N) => N, c: string, x0 = -40, x1 = 1960) => <g><path d={pg(ra(61, (i) => { const x = lp(x0, x1, i / 60); return [x, f(x)]; }), false)} stroke="#6d6a73" strokeWidth={124} fill="none" />{ra(Math.floor((x1 - x0) / 38), (i) => { const x = x0 + i * 38, a = Math.atan2(f(x + 4) - f(x - 4), 8) * 180 / Math.PI; return <rect key={i} x={-9} y={-52} width={18} height={104} rx={3} fill="#4b3a34" transform={`translate(${x} ${f(x)}) rotate(${a})`} />; })}{[-30, 30].map((o) => <path key={o} d={pg(ra(61, (i) => { const x = lp(x0, x1, i / 60), a = Math.atan2(f(x + 4) - f(x - 4), 8); return [x - Math.sin(a) * o, f(x) + Math.cos(a) * o]; }), false)} stroke={c} strokeWidth={10} fill="none" />)}</g>;
  const train = (q: N, g: boolean) => ra(5, (i) => { const x = -240 + q * 3240 - i * 196, c = i ? ['#f4efe2', g ? '#2fb573' : '#2f7fe0'][i % 2] : g ? '#1f9a5c' : '#1f63c4'; return x > -200 && x < 2100 && <g key={i} transform={`translate(${x} ${path(x, g)}) rotate(${ang(x, g)})`}><rect x={-88} y={-44} width={186} height={104} rx={16} fill="#17161c" opacity={0.35} /><rect x={-112} y={-7} width={30} height={14} fill="#2b2a33" /><path d={i ? 'M-92 -50H92V50H-92Z' : 'M-92 -50H40Q100 -44 100 0T40 50H-92Z'} fill={c} stroke="#1d1b25" strokeWidth={5} />{i ? <>{ra(5, (k) => <rect key={k} x={-76 + k * 32} y={-38} width={20} height={76} rx={4} fill="#1d1b25" opacity={0.16} />)}<Ap s={0.5} k={i + 2} c={i % 2 ? '#fff' : '#f4efe2'} g={g ? '#1f9a5c' : '#1f63c4'} /></> : <><path d="M30 -36Q72 -30 78 0T30 36Z" fill="#bfe6ff" /><rect x={-70} y={-30} width={70} height={60} rx={8} fill={mx(c, '#ffffff', 0.25)} /></>}</g>; });
  return <><Sv bg="#9a8f86">{ra(900, (i) => <circle key={i} cx={i * 167.3 % 1920} cy={i * 91.7 % 1080} r={3 + i % 4} fill={['#877c74', '#aaa097', '#7b716a'][i % 3]} />)}
    {trk(() => 150, '#b7b9c2')}{trk(() => 980, '#b7b9c2')}{trk((x) => path(x, true), '#35d38a')}{trk(() => B, '#35d38a', 1260, 1960)}{trk(() => A, '#4c9dff')}
    <path d={`M700 400L${lp(980, 968, sw)} ${lp(400, 440, sw)}M700 460L${lp(980, 955, sw)} ${lp(460, 498, sw)}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    <g transform="translate(690 270)"><circle r={58} fill="#22202b" /><circle r={42} fill={mx('#4c9dff', '#35d38a', sw)} /><path d="M-22 0H22M6 -16L22 0L6 16" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`rotate(${sw * 42})`} /><path d="M0 58V110" stroke="#22202b" strokeWidth={12} /></g>
    {train(cl((t - 0.0) / 0.4 + 0) , false)}{train(cl((t - 0.46) / 0.42), true)}
    {[[330, 620, '#c9674f'], [330, 800, '#5b6f86']].map(([x, y, c], i) => <g key={i}><rect x={(x as N) - 170} y={(y as N) - 58} width={360} height={140} fill="#17161c" opacity={0.3} /><rect x={(x as N) - 180} y={(y as N) - 70} width={360} height={140} fill={c as string} /><path d={`M${(x as N) - 180} ${y}H${(x as N) + 180}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={5} />{ra(8, (k) => <path key={k} d={`M${(x as N) - 160 + k * 46} ${(y as N) - 66}v132`} stroke="#000" strokeOpacity={0.15} strokeWidth={6} />)}</g>)}
    {[[1500, 290], [1660, 300], [1800, 560], [1120, 880]].map(([x, y], i) => <g key={i}>{ra(6, (k) => <circle key={k} cx={x + Math.cos(k) * 34} cy={y + Math.sin(k) * 34} r={34} fill={k % 2 ? '#5f8a4f' : '#4c743f'} />)}<circle cx={x - 8} cy={y - 10} r={30} fill="#7fab66" /></g>)}
  </Sv><Gr a={0.1} s={2} /></>; };
