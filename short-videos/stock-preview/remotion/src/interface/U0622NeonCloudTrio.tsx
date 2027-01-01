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

/** tiga awan neon menghantar cahaya mentol berderet. */
export const U0622NeonCloudTrio: React.FC = () => { const t = useT(); const C = ['#ff4fa3', '#37e6ff', '#ffd84a'], X = [430, 960, 1490], Yy = [460, 400, 460]; const Nn: React.FC<{d: string; c: string; on: N; w?: N}> = ({d, c, on, w = 9}) => <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={c} strokeWidth={w * 5} opacity={0.09 * on} /><path d={d} stroke={c} strokeWidth={w * 2.8} opacity={0.2 * on} /><path d={d} stroke={mx('#2b2233', c, 0.25 + 0.75 * on)} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.15 + 0.8 * on} /></g>;
  return <><Sv bg="#1a1220"><defs>{C.map((c, i) => <RG key={i} id={'g' + i} c={c} a={0.5} />)}</defs>{ra(23, (j) => ra(14, (i) => { const x = i * 150 - (j % 2) * 75, y = j * 48; return <rect key={i + '-' + j} x={x} y={y} width={144} height={42} rx={3} fill={['#2b1c2b', '#33202e', '#261827'][(i * 3 + j * 5) % 3]} />; }))}
    {X.map((x, i) => { const on = 0.35 + 0.65 * cl(pulse(t, i / 3 + 0.08, 0.17) * 1.3); return <g key={i}><circle cx={x} cy={Yy[i] - 40} r={470} fill={`url(#g${i})`} opacity={on} /><g transform={`translate(${x} ${Yy[i] + 90})`}><Nn d={cd(380, 220, 5, [5, 12, 24][i])} c={C[i]} on={on} /><g transform="translate(0 -74)">{[<Nn key="a" d="M0 44V-30M-30 0L0 -32L30 0" c="#fff" on={on} w={8} />, <Nn key="b" d="M-34 -26H34V4H-34ZM-34 12H34V42H-34ZM-20 -11h2M-20 27h2" c="#fff" on={on} w={7} />, <Nn key="c" d="M0 -36V36M-30 8L0 40L30 8" c="#fff" on={on} w={8} />][i]}</g></g></g>; })}
    {[0, 1].map((k) => ra(11, (i) => { const q = (i + 0.5) / 11, x = lp(X[k] + 170, X[k + 1] - 170, q), y = 590 + Math.sin(Math.PI * q) * 90, on = pulse(t, (k + q) / 3 + 0.12, 0.03); return <g key={k + '-' + i}><circle cx={x} cy={y} r={34} fill="#ffdf9a" opacity={on * 0.3} /><circle cx={x} cy={y} r={11} fill={mx('#5a4038', '#fff3c9', on)} /></g>; }))}
    {ra(25, (i) => { const q = (i + 0.5) / 25, x = lp(X[2], X[0], q), y = 640 + Math.sin(Math.PI * q) * 190, on = pulse(t, 2 / 3 + q / 3 + 0.12, 0.03); return <g key={i}><circle cx={x} cy={y} r={34} fill="#ffdf9a" opacity={on * 0.3} /><circle cx={x} cy={y} r={11} fill={mx('#5a4038', '#fff3c9', on)} /></g>; })}
    <path d="M430 260V60M960 180V0M1490 260V60M430 60H1490" stroke="#0d080f" strokeWidth={8} fill="none" />
  </Sv><Gr a={0.12} s={2} /></>; };
