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

/** gudang dalam awan dengan troli robot menyusun kotak. */
export const U0612RobotStockroom: React.FC = () => { const t = useT(); const L = '#173a7a', s = {stroke: L, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const}; const Bot: React.FC<{x: N; y: N; f: N; c: string; k: N; w: boolean}> = ({x, y, f, c, k, w}) => <g transform={`translate(${x} ${y})`} {...s}>{w && <g transform="translate(0 -152)"><rect x={-38} y={-38} width={76} height={60} rx={6} fill="#ffb25e" /><path d="M-38 -14h76M-10 -38v24h20v-24" fill="none" strokeWidth={5} /></g>}<path d={`M-50 -96L-46 -126M50 -96L46 -126`} fill="none" strokeWidth={9} /><rect x={-52} y={-108} width={104} height={74} rx={22} fill={c} /><rect x={-34} y={-92} width={68} height={36} rx={14} fill="#173a7a" /><circle cx={-14 + f * 5} cy={-74} r={6} fill="#8ff5e0" stroke="none" /><circle cx={14 + f * 5} cy={-74} r={6} fill="#8ff5e0" stroke="none" /><rect x={-60} y={-34} width={120} height={18} rx={9} fill="#fff" />{[-36, 36].map((q) => <g key={q} transform={`translate(${q} -14) rotate(${k})`}><circle r={16} fill="#fff" /><path d="M-9 0H9" strokeWidth={4} /></g>)}</g>;
  const rows = [420, 610, 800];
  return <><Sv bg="#d5ecff"><defs><clipPath id="c"><path d={cd(1360, 640, 8, 22)} transform="translate(1130 850)" /></clipPath></defs>{ra(8, (i) => <path key={i} d={`M${i * 260 - 60} 0V1080`} stroke="#fff" strokeWidth={60} opacity={0.35} />)}
    <path d={cd(1360, 640, 8, 22)} transform="translate(1146 872)" fill="#8fc3f0" /><path d={cd(1360, 640, 8, 22)} transform="translate(1130 850)" fill="#fff" {...s} strokeWidth={12} />
    <g clipPath="url(#c)">{rows.map((y, r) => <g key={r} {...s}><rect x={400} y={y} width={1480} height={16} fill="#ffb25e" />{ra(13, (i) => { const x = 500 + i * 108, k = (i * 5 + r * 3) % 7; return k < 2 ? null : k < 5 ? <g key={i}><rect x={x} y={y - 84} width={84} height={84} rx={6} fill={['#7cc9ff', '#ffd58a', '#ff9a7a'][k - 2]} /><path d={`M${x + 20} ${y - 30}h44M${x + 20} ${y - 48}h26`} strokeWidth={5} /></g> : <g key={i}>{ra(4, (j) => <rect key={j} x={x + j * 21} y={y - 92 + (j % 2) * 10} width={19} height={92 - (j % 2) * 10} rx={4} fill={['#fff', '#7cc9ff', '#fff', '#ff9a7a'][j]} strokeWidth={5} />)}</g>; })}</g>)}
      {rows.map((y, r) => { const d = r % 2 ? -1 : 1, p = 0.5 - 0.5 * Math.cos(TAU * (t + r * 0.33)), v = Math.sin(TAU * (t + r * 0.33)) * d; const x = 1130 + d * (p - 0.5) * 760; return <Bot key={r} x={x} y={y} f={Math.sign(v) * Math.min(1, Math.abs(v) * 3)} c={['#6fd6c1', '#ffd15c', '#ff8f9c'][r]} k={x * 2.2} w={v * d > 0} />; })}</g>
    <path d={cd(1360, 640, 8, 22)} transform="translate(1130 850)" fill="none" {...s} strokeWidth={12} />
    {ra(4, (i) => { const p = md(i / 4 + t); return <g key={i} opacity={Math.sin(Math.PI * p)}><Ap x={90 + p * 330} y={700 - Math.sin(p * Math.PI) * 90 + i * 20} s={0.62} k={i * 2} c={['#ff9a7a', '#7cc9ff', '#ffd15c', '#6fd6c1'][i]} g={L} st={L} sw={9} /></g>; })}
  </Sv><Gr a={0.04} /></>; };
