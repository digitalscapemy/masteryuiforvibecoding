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

const Fo: React.FC<{x?: N; y?: N; s?: N; a?: N; c?: string; b?: string; st?: string; sw?: N}> = ({x = 0, y = 0, s = 1, a = 0, c = '#ffc145', b = '#e09a1f', st, sw = 4}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round"><path d="M-50 32V-34a7 7 0 0 1 7 -7H-14l11 12H43a7 7 0 0 1 7 7V32Z" fill={b} /><rect x={-40} y={-30} width={80} height={44} rx={3} fill="#fff" /><path d="M-50 -12H50V33a7 7 0 0 1 -7 7H-43a7 7 0 0 1 -7 -7Z" fill={c} /></g>;
/** Rak pelayan hadapan w x h dari kiri atas; lampu berkelip ikut t. */
const Rk: React.FC<{x?: N; y?: N; w?: N; h?: N; n?: N; t: N; c?: string; u?: string; l?: string[]; st?: string; sw?: N}> = ({x = 0, y = 0, w = 150, h = 240, n = 5, t, c = '#2b3358', u = '#3f4a7d', l = ['#5ef2b0', '#ffd166'], st, sw = 4}) => { const k = (h - 16) / n; return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={10} fill={c} stroke={st} strokeWidth={st ? sw : 0} />{ra(n, (i) => <g key={i}><rect x={9} y={10 + i * k} width={w - 18} height={k - 6} rx={5} fill={u} />{ra(3, (j) => <circle key={j} cx={w - 24 - j * k * 0.42} cy={7 + (i + 0.5) * k} r={k * 0.11} fill={l[(i + j) % l.length]} opacity={0.35 + 0.65 * (wave(t, 3 + ((i * 2 + j) % 4), i * 0.31 + j * 0.17) > 0 ? 1 : 0.15)} />)}<path d={`M${20} ${7 + (i + 0.5) * k}h${w * 0.36}`} stroke={c} strokeWidth={k * 0.14} strokeLinecap="round" strokeDasharray={`${k * 0.02} ${k * 0.24}`} /></g>)}</g>; };
/** Komputer riba hadapan, tapak di y=0. */
const Lt: React.FC<{x?: N; y?: N; s?: N; c?: string; k?: string; e?: string; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, c = '#3a4268', k = '#c9d2ea', e = '#eef3ff', children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={218} rx={16} fill={c} /><rect x={-156} y={-216} width={312} height={190} rx={6} fill={e} />{children}<path d="M-215 -12H215L226 6a12 12 0 0 1 -10 12H-216a12 12 0 0 1 -10 -12Z" fill={k} /><path d="M-36 -12h72l-6 10h-60Z" fill={c} opacity={0.5} /></g>;

/** biri-biri berbulu awan mengunyah fail di padang. */
export const U0618WoollySheepCloud: React.FC = () => { const t = useT(); const ch = Math.abs(wave(t, 4)), nod = wave(t, 2) * 3;
  const Sheep: React.FC<{x: N; y: N; s: N; ph: N}> = ({x, y, s, ph}) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={196} rx={290} ry={28} fill="#2f5a2c" opacity={0.45} />{[-130, -70, 90, 150].map((q, i) => <g key={i}><rect x={q - 16} y={60} width={32} height={134} rx={15} fill={i % 2 ? '#3a3040' : '#4b3f52'} /><rect x={q - 19} y={176} width={38} height={22} rx={10} fill="#1f1826" /></g>)}
      <g transform={`rotate(${wave(t, 4, ph) * 14} 236 -30)`}><path d={cd(90, 54, 4, 3)} fill="#eef1f6" transform="translate(262 -10)" /></g>
      <g transform={`scale(${1 + wave(t, 2, ph) * 0.012} ${1 - wave(t, 2, ph) * 0.012})`}><path d={cd(560, 250, 7, 6)} fill="#c9d2e2" transform="translate(0 102)" /><path d={cd(520, 120, 6, 8)} fill="#c9d2e2" transform="translate(0 88) scale(1 -.45)" /><path d={cd(540, 236, 7, 6)} fill="#f8f9fc" transform="translate(-6 86)" />{ra(26, (i) => <path key={i} d="M-22 0a20 20 0 1 1 32 14" stroke="#d3dbe9" strokeWidth={6} fill="none" strokeLinecap="round" transform={`translate(${-210 + (i * 83 % 420)} ${40 - (i * 47 % 150)}) rotate(${i * 50})`} />)}</g>
      <g transform={`translate(-262 -20) rotate(${nod})`}><path d="M-64 -60Q-120 -66 -128 -30Q-90 -18 -58 -34ZM58 -60Q112 -66 122 -30Q86 -18 54 -34Z" fill="#3a3040" /><path d="M-62 -66Q-70 40 -40 84Q0 116 40 84Q70 40 62 -66Q0 -100 -62 -66Z" fill="#4b3f52" /><path d={cd(140, 64, 4, 5)} fill="#f8f9fc" transform="translate(0 -58)" /><circle cx={-28} cy={-4} r={13} fill="#fff" /><circle cx={28} cy={-4} r={13} fill="#fff" /><circle cx={-28} cy={-1} r={7} fill="#1f1826" /><circle cx={28} cy={-1} r={7} fill="#1f1826" /><g transform={`translate(${wave(t, 4) * 7} ${ch * 7})`}><path d="M-34 60Q0 96 34 60" fill="none" stroke="#1f1826" strokeWidth={6} strokeLinecap="round" /><Fo x={26} y={84} s={0.62} a={20} c="#ffc145" /></g><path d="M-12 40h24l-12 12Z" fill="#d98a9c" /></g></g>;
  return <><Sv><defs><LG id="s" c={['#9fd8f0', '#e4f5ee']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(4, (i) => <path key={i} d={cd(330, 90, 5, i + 2)} fill="#fff" opacity={0.85} transform={`translate(${md(i * 0.27 + t) * 2500 - 300} ${170 + i * 70})`} />)}
    <path d="M0 640Q420 500 900 620T1920 560V1080H0Z" fill="#9ccf7e" /><path d="M0 760Q600 620 1200 730T1920 700V1080H0Z" fill="#7dbb62" /><Sheep x={420} y={690} s={0.36} ph={0.4} /><path d="M0 900Q700 800 1920 880V1080H0Z" fill="#62a350" />
    {ra(120, (i) => { const x = i * 131 % 1920, y = 790 + (i * 67 % 280); return <path key={i} d={`M${x} ${y}l${6 + wave(t, 2, x / 900) * 5} -24M${x + 8} ${y}l${12 + wave(t, 2, x / 900) * 5} -18`} stroke={i % 3 ? '#4d8a3f' : '#a6d77f'} strokeWidth={5} strokeLinecap="round" />; })}
    <Sheep x={1290} y={730} s={1.25} ph={0} />{ra(7, (i) => <g key={i} transform={`translate(${[240, 520, 720, 860, 1560, 1750, 400][i]} ${[930, 1000, 880, 990, 1010, 940, 860][i]}) rotate(${(i % 3 - 1) * 14 + wave(t, 2, i * 0.2) * 3})`}><path d="M0 30V70" stroke="#3f7a36" strokeWidth={8} /><Ap s={0.6} k={i + 2} c={['#ff8f7a', '#ffc145', '#7fb2ff', '#ff9fc0'][i % 4]} r={50} /></g>)}
  </Sv><Gr a={0.13} n={42000} c={['#fff', '#2b4a26']} s={2.4} /></>; };
