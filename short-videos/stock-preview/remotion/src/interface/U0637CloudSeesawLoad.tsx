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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** jongkang-jongkit antara awan dan komputer riba. */
export const U0637CloudSeesawLoad: React.FC = () => { const t = useT(); const a = wave(t, 1) * 9, C = ['#ff9f7a', '#7fb2f0', '#ffd27a', '#8fd6c0'];
  return <><Sv><defs><radialGradient id="b" cx=".45" cy=".35"><stop offset="0" stopColor="#fff6ea" /><stop offset="1" stopColor="#f2d3bd" /></radialGradient><radialGradient id="c" cx=".4" cy=".15" r=".95"><stop offset="0" stopColor="#fff" /><stop offset=".7" stopColor="#eaf1fb" /><stop offset="1" stopColor="#b5c8e6" /></radialGradient><LG id="p" c={['#ffb08f', '#ef8364']} /><LG id="q" c={['#8fc0f7', '#5a8ed6']} /><RG id="s" c="#a8674a" a={0.5} /></defs><rect width={W} height={H} fill="url(#b)" /><ellipse cx={960} cy={960} rx={860} ry={80} fill="url(#s)" />
    <path d="M960 690Q990 690 1010 730L1110 930Q1120 955 1090 955H830Q800 955 810 930L910 730Q930 690 960 690Z" fill="url(#q)" /><path d="M930 740L860 900" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.5} />
    <g transform={`rotate(${a} 960 700)`}><rect x={260} y={690} width={1400} height={34} rx={17} fill="#c9664a" /><rect x={260} y={676} width={1400} height={34} rx={17} fill="url(#p)" /><rect x={290} y={682} width={1330} height={8} rx={4} fill="#fff" opacity={0.45} />
      <g transform="translate(480 680)"><path d={cd(420, 240, 5, 12)} fill="#9fb6da" transform="translate(6 2)" /><path d={cd(420, 240, 5, 12)} fill="url(#c)" />{[-50, 50].map((x) => <circle key={x} cx={x} cy={-96} r={11} fill="#4a5a86" />)}<path d="M-20 -72q20 20 40 0" stroke="#4a5a86" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(1440 676)"><rect x={-130} y={-190} width={260} height={178} rx={18} fill="#5a6a9c" /><rect x={-114} y={-174} width={228} height={142} rx={9} fill="#dff0ff" /><rect x={-170} y={-22} width={340} height={22} rx={11} fill="#d5dcf0" />{[-36, 36].map((x) => <circle key={x} cx={x} cy={-110} r={9} fill="#4a5a86" />)}<path d="M-16 -86q16 14 32 0" stroke="#4a5a86" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      {ra(4, (i) => { const x = 960 + clamp2(-Math.cos(TAU * (t - 0.06 - i * 0.025)) * 420) * 0.72 + (i - 1.5) * 92, r = (x - 960) * 1.15; return <g key={i} transform={`translate(${x} ${676 - 42})`}><ellipse cy={44} rx={40} ry={6} fill="#8a3f2a" opacity={0.35} /><g transform={`rotate(${r * 0})`}><Ap x={3} y={5} s={0.84} k={i * 2 + 1} c={mx(C[i], '#6b3a4a', 0.3)} /><Ap s={0.84} k={i * 2 + 1} c={C[i]} /></g></g>; })}</g>
    <circle cx={960} cy={706} r={24} fill="#fff" stroke="#c9664a" strokeWidth={9} />{ra(3, (i) => <path key={i} d={cd(200 - i * 30, 64, 4, i + 2)} fill="#fff" opacity={0.7} transform={`translate(${[260, 960, 1650][i] + wave(t, 1, i * 0.3) * 20} ${[250, 170, 280][i]})`} />)}
  </Sv><Gr a={0.05} /></>; }; const clamp2 = (v: N) => Math.max(-300, Math.min(300, v));
