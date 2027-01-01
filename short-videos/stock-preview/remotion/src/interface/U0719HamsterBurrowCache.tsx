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

/** hamster menyimpan biji dalam bilik lubang bawah tanah. */
export const U0719HamsterBurrowCache: React.FC = () => { const t = useT(); const RM: [N, N, N, N][] = [[380, 560, 190, 120], [1000, 690, 230, 140], [1580, 560, 200, 125], [560, 900, 210, 105], [1420, 920, 230, 105]]; const path: N[][] = [[960, 330], [900, 440], [780, 560], [560, 580], [400, 600]]; const C = ['#f2c14e', '#e88a4a', '#9ccf6a', '#e0604f'];
  const Sd: React.FC<{x: N; y: N; s?: N; a?: N; c: string}> = ({x, y, s = 1, a = 0, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 -24C18 -8 18 14 0 22C-18 14 -18 -8 0 -24Z" fill={mx(c, '#3a1f10', 0.3)} transform="translate(2 4)" /><path d="M0 -24C18 -8 18 14 0 22C-18 14 -18 -8 0 -24Z" fill={c} /><path d="M0 -16V12" stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" /></g>; const hq = hold(t, 0.05, 0.42, 0.55, 0.92), dir = t < 0.48 ? -1 : 1, hx = lp(1230, 640, hq), hy = 590 + 110 * Math.sin(Math.PI * (1 - hq)) * 0.9 - 0, run = (t > 0.05 && t < 0.42) || (t > 0.55 && t < 0.92), b = run ? Math.abs(wave(t, 20)) * 9 : 0; const push = t < 0.44;
  const gy = 330; return <><Sv><defs><LG id="s" c={['#ffd9a0', '#ffe9c6']} /><RG id="g" c="#ffdf9a" a={0.6} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1560} cy={160} r={80} fill="#ff9f5a" />{ra(3, (i) => <path key={i} d={cd(260, 70, 5, i + 2)} fill="#fff6e6" transform={`translate(${md(i * 0.35 + t) * 2400 - 250} ${120 + i * 50})`} />)}<path d={`M0 ${gy}Q480 ${gy - 40} 960 ${gy}T1920 ${gy}V1080H0Z`} fill="#8a5a3a" />{ra(90, (i) => <ellipse key={i} cx={i * 197 % 1920} cy={gy + 50 + (i * 103 % 700)} rx={9 + i % 12} ry={6 + i % 7} fill={i % 2 ? '#9c6a47' : '#74492d'} />)}<path d={`M0 ${gy}Q480 ${gy - 40} 960 ${gy}T1920 ${gy}V${gy + 30}Q1440 ${gy + 60} 960 ${gy + 30}T0 ${gy + 34}Z`} fill="#7fb35a" />{ra(50, (i) => <path key={i} d={`M${i * 39} ${gy + 2 - 26 * Math.sin(i * 39 / 960 * Math.PI)}l${6 + wave(t, 2, i * 0.06) * 5} -30`} stroke={i % 2 ? '#6a9f48' : '#9fce76'} strokeWidth={7} strokeLinecap="round" />)}
    <g fill="none" stroke="#4a2c1a" strokeLinecap="round"><path d="M1260 340C1250 460 1200 560 1100 650M1000 690C840 600 700 580 400 560M1000 700C1200 760 1380 620 1580 560M940 760C820 860 720 900 560 900M1080 760C1200 880 1300 920 1420 920" strokeWidth={96} /></g>{RM.map(([x, y, a, c], i) => <g key={i}><ellipse cx={x} cy={y} rx={a} ry={c} fill="#4a2c1a" /><ellipse cx={x} cy={y - 10} rx={a * 0.9} ry={c * 0.84} fill="url(#g)" opacity={0.55} /><path d={`M${x} ${y - c}v26`} stroke="#2b180d" strokeWidth={5} /><circle cx={x} cy={y - c + 36} r={12} fill="#ffe9a8" /></g>)}
    {RM.map(([x, y, a, c], r) => r === 1 ? null : ra(11, (i) => { const row = i < 5 ? 0 : i < 9 ? 1 : 2, k = i - [0, 5, 9][row]; return <Sd key={r + '-' + i} x={x + (k - [2, 1.5, 0.5][row]) * 46} y={y + c - 34 - row * 38} a={(i * 47 % 50) - 25} c={C[(r + (r % 2 ? i : 0)) % 4]} s={r === 0 && i === 10 ? Math.max(0.01, t > 0.44 ? 1 - seg(t, 0.94, 1) : 0) : 1} />; }))}
    <g transform={`translate(1000 790)`}><path d="M-120 10Q0 -50 120 10Q60 44 -120 10Z" fill="#e9c98a" />{ra(9, (i) => <path key={i} d={`M${-90 + i * 22} 16l${-10 + i % 3 * 10} -40`} stroke="#d1a862" strokeWidth={6} strokeLinecap="round" />)}</g>
    <g transform={`translate(${hx} ${hy - b + 40}) scale(${(() => { const f = -1 + 2 * hold(t, 0.45, 0.5, 0.95, 1); return Math.abs(f) < 0.1 ? 0.1 : f; })()} 1)`}>{push && <g transform={`translate(112 20) rotate(${hq * 900 * 1})`}><Sd x={0} y={0} s={Math.max(0.01, 1.3 * seg(t, 0, 0.04))} c={C[0]} /></g>}<ellipse cy={56 + b} rx={100} ry={10} fill="#23130a" opacity={0.4} />{[-44, -14, 30, 54].map((x, i) => <ellipse key={i} cx={x + (run ? wave(t, 20, i * 0.25) * 14 : 0)} cy={50} rx={14} ry={9} fill="#f2a9a0" />)}<path d="M-96 20C-100 -40 -50 -74 10 -70C40 -96 90 -84 98 -40C112 -20 104 20 78 38C30 58 -60 58 -96 20Z" fill="#e0a05f" /><path d="M-60 40C-20 20 40 30 84 30C40 56 -30 58 -60 40Z" fill="#fdf0dc" /><path d="M58 -10C84 -24 108 -10 104 10C94 30 66 26 58 -10Z" fill="#fdf0dc" /><circle cx={38} cy={-74} r={19} fill="#e0a05f" /><circle cx={38} cy={-74} r={10} fill="#f2a9a0" /><circle cx={70} cy={-34} r={9} fill="#2b180d" /><circle cx={73} cy={-37} r={3} fill="#fff" /><circle cx={107} cy={-12} r={7} fill="#e0705f" /><path d="M92 4h26M90 12l24 8" stroke="#8a5a3a" strokeWidth={2.5} /><circle cx={-98} cy={10} r={12} fill="#f2c48a" /><path d="M-70 -30q14 -14 30 -14M-50 -6q14 -14 30 -14" stroke="#c98544" strokeWidth={6} strokeLinecap="round" fill="none" /></g>
  </Sv><Gr a={0.14} n={44000} c={['#fff', '#3a1f10']} s={2.5} /></>; };
