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

/** tolok laju laman dengan jarum menyapu. */
export const U0711SiteSpeedGauge: React.FC = () => { const t = md(useT() + 0.4); const q = hold(t, 0.06, 0.34, 0.74, 0.94), v = cl(q * 0.9 + 0.04 + (q > 0.9 ? 0.012 * wave(t, 9) : 0)), a = -125 + v * 250, col = v < 0.5 ? mx('#ff5a5f', '#ffb84a', v * 2) : mx('#ffb84a', '#3fe08f', v * 2 - 1); const arc = (r: N, f: N, e: N) => { const A = (f * 250 - 215) * Math.PI / 180, B = (e * 250 - 215) * Math.PI / 180; return `M${Math.cos(A) * r} ${Math.sin(A) * r}A${r} ${r} 0 ${(e - f) * 250 > 180 ? 1 : 0} 1 ${Math.cos(B) * r} ${Math.sin(B) * r}`; };
  const Nm: React.FC<{x: N; y: N; w: N; h: N; r?: N; children?: React.ReactNode}> = ({x, y, w, h, r = 40, children}) => <g transform={`translate(${x} ${y})`}>{ra(7, (i) => <rect key={i} x={10 + i * 4} y={10 + i * 4} width={w} height={h} rx={r} fill="#0f1115" opacity={0.12} />)}{ra(6, (i) => <rect key={i} x={-4 - i * 3} y={-4 - i * 3} width={w} height={h} rx={r} fill="#4a505c" opacity={0.06} />)}<rect width={w} height={h} rx={r} fill="url(#p)" />{children}</g>;
  return <><Sv bg="#23262d"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2d3139" /><stop offset="1" stopColor="#1f2228" /></linearGradient><linearGradient id="q" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#191b20" /><stop offset="1" stopColor="#31353e" /></linearGradient><linearGradient id="ar" x1="0" x2="1"><stop stopColor="#ff5a5f" /><stop offset=".5" stopColor="#ffb84a" /><stop offset="1" stopColor="#3fe08f" /></linearGradient><RG id="g" c={col} a={0.5} /></defs><rect width={W} height={H} fill="#262a31" />
    <g transform="translate(700 570)">{ra(9, (i) => <circle key={i} cx={10 + i * 4} cy={12 + i * 4} r={420} fill="#0f1115" opacity={0.1} />)}{ra(8, (i) => <circle key={i} cx={-5 - i * 3} cy={-5 - i * 3} r={420} fill="#4a505c" opacity={0.055} />)}<circle r={420} fill="url(#p)" /><circle r={350} fill="url(#q)" /><circle r={250} fill="url(#p)" /><circle r={330} fill="url(#g)" opacity={0.5} />
      <path d={arc(300, 0, 1)} stroke="#15171b" strokeWidth={44} fill="none" strokeLinecap="round" /><path d={arc(300, 0, Math.max(0.001, v))} stroke="url(#ar)" strokeWidth={30} fill="none" strokeLinecap="round" />{ra(26, (i) => { const A = (i / 25 * 250 - 215) * Math.PI / 180, on = i / 25 <= v; return <path key={i} d={`M${Math.cos(A) * 384} ${Math.sin(A) * 384}L${Math.cos(A) * (i % 5 ? 372 : 362)} ${Math.sin(A) * (i % 5 ? 372 : 362)}`} stroke={on ? col : '#4b515d'} strokeWidth={i % 5 ? 4 : 8} strokeLinecap="round" />; })}
      <g transform={`rotate(${a})`}><path d="M-13 30L-5 -236Q0 -250 5 -236L13 30Z" fill="#0f1115" opacity={0.5} transform="translate(9 8)" /><path d="M-13 30L-5 -236Q0 -250 5 -236L13 30Z" fill="#f2f4f8" /></g><circle r={54} fill="url(#p)" /><circle r={40} fill="url(#q)" /><circle r={16} fill={col} /><path d="M-44 190L-12 222L52 158" stroke={mx('#3a3f49', '#3fe08f', cl((v - 0.8) * 10))} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    {ra(3, (i) => { const p = hold(t, 0.06 + i * 0.07, 0.26 + i * 0.08, 0.74, 0.94), c = ['#3fe08f', '#4fb0ff', '#ffb84a'][i]; return <Nm key={i} x={1250} y={170 + i * 250} w={540} h={200}><circle cx={88} cy={100} r={52} fill="url(#q)" /><path d={GL[[0, 2, 3][i]]} transform="translate(88 100) scale(.9)" fill={c} fillRule="evenodd" /><rect x={172} y={56} width={[190, 150, 220][i]} height={16} rx={8} fill="#59606e" /><rect x={170} y={104} width={326} height={34} rx={17} fill="#15171b" /><rect x={176} y={110} width={Math.max(22, 314 * p)} height={22} rx={11} fill={c} /><circle cx={480} cy={64} r={14} fill={p > 0.97 ? c : '#3a3f49'} /></Nm>; })}
  </Sv><Gr a={0.04} /></>; };
