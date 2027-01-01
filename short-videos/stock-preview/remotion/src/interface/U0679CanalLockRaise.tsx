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

/** kunci terusan menaikkan bot bermuatan versi. */
export const U0679CanalLockRaise: React.FC = () => { const t = md(useT() + 0.42); const lo = 780, hi = 520, up = hold(t, 0.26, 0.5, 0.8, 0.96), lv = lp(lo, hi, up); const gL = 1 - hold(t, 0.17, 0.23, 0.97, 1.0), gR = hold(t, 0.53, 0.59, 0.73, 0.79); const bx = t < 0.17 ? lp(-420, 900, es(t / 0.17)) : t < 0.6 ? 900 : lp(900, 2400, Math.pow(cl((t - 0.6) / 0.22), 1.6)); const by = bx < 640 ? lo : t > 0.55 ? hi : lv; const wy = (y: N, x0: N, x1: N, o: N) => `M${x0} 960V${y}` + ra(13, (i) => { const x = lp(x0, x1, i / 12); return `L${x} ${y + Math.sin(TAU * (i / 4 - t * 4 + o)) * 5}`; }).join('') + `V960Z`;
  return <><Sv><defs><LG id="s" c={['#cfe9f7', '#f6f3e4']} /><LG id="w" c={['#3aa3dc', '#1b6fb0']} /><pattern id="b" width="80" height="48" patternUnits="userSpaceOnUse"><rect width="80" height="48" fill="#c56a4a" /><path d="M0 0H80M0 24H80M20 0V24M60 24V48" stroke="#a04f34" strokeWidth="5" /></pattern></defs><rect width={W} height={H} fill="url(#s)" />{ra(4, (i) => <path key={i} d={cd(300, 76, 5, i + 6)} fill="#fff" opacity={0.9} transform={`translate(${md(i * 0.27 + t) * 2500 - 300} ${150 + i * 60})`} />)}<path d="M1240 520Q1500 380 1960 460V560H1240Z" fill="#8cc777" /><path d="M-20 700Q240 560 640 740V800H-20Z" fill="#a5d48a" />
    <path d={wy(lo, -20, 640, 0)} fill="url(#w)" /><path d={wy(lv, 560, 1280, 0.3)} fill="url(#w)" /><path d={wy(hi, 1240, 1960, 0.6)} fill="url(#w)" />
    <g transform={`translate(${bx} ${by + wave(t, 4) * 3})`}><path d="M-250 -46H250L216 40H-216Z" fill="#274063" /><path d="M-250 -46H250L243 -28H-243Z" fill="#f2b233" /><rect x={-226} y={-128} width={86} height={82} rx={8} fill="#fff" /><rect x={-210} y={-112} width={52} height={30} rx={4} fill="#3aa3dc" /><rect x={-236} y={-142} width={106} height={16} rx={6} fill="#e0573c" />{ra(3, (i) => ra(i === 1 ? 2 : 1, (j) => <g key={i + '-' + j} transform={`translate(${-76 + i * 104} ${-96 - j * 92})`}><rect x={-44} y={-40} width={88} height={88} rx={8} fill={['#4fb58a', '#f2b233', '#e0573c'][(i + j) % 3]} /><path d={['M-16 0L-4 13L18 -13', 'M0 -18V18M-18 0H18', 'M-16 12L0 -14L16 12Z'][(i + j) % 3]} transform="translate(0 4)" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>))}</g>
    <path d={wy(lo + 16, -20, 640, 0.5)} fill="#1b6fb0" opacity={0.55} /><path d={wy(lv + 16, 560, 1280, 0.8)} fill="#1b6fb0" opacity={0.55} /><path d={wy(hi + 16, 1240, 1960, 0.1)} fill="#1b6fb0" opacity={0.55} />
    <path d="M-20 950H1960V1100H-20Z" fill="url(#b)" /><path d="M1270 800H1960V960H1270Z" fill="url(#b)" /><path d="M-20 944H1280M1270 796H1960" stroke="#7d3b26" strokeWidth={10} />
    {[[600, 440, gL, 510], [1255, 380, gR, 420]].map(([x, y, o, h], i) => <g key={i}><rect x={x - 34} y={y - 30} width={68} height={60} fill="#6f4327" /><g transform={`translate(0 ${-o * 0})`}><rect x={x - 17} y={y + (i ? 0 : 0) - o * (h - 90)} width={34} height={h} fill="#8a5a34" stroke="#4d2c17" strokeWidth={6} />{ra(7, (k) => <path key={k} d={`M${x - 17} ${y + 40 + k * 62 - o * (h - 90)}h34`} stroke="#4d2c17" strokeWidth={6} />)}</g><path d={`M${x - 60} ${y - 30}H${x + 60}`} stroke="#4d2c17" strokeWidth={20} strokeLinecap="round" /><path d={`M${x - 54} ${y - 30}V${y - h + 30}M${x + 54} ${y - 30}V${y - h + 30}M${x - 70} ${y - h + 30}H${x + 70}`} stroke="#4d2c17" strokeWidth={12} /><circle cx={x + 84} cy={y - 10} r={20} fill={o > 0.5 ? '#35c27a' : '#e0573c'} stroke="#fff" strokeWidth={6} /></g>)}
    {t > 0.26 && t < 0.52 && ra(14, (i) => { const p = md(i / 14 + t * 8); return <circle key={i} cx={1210 - p * 190 - i % 3 * 16} cy={900 - p * (900 - lv) * 0.8} r={6 + i % 3 * 4} fill="#dff3ff" opacity={Math.sin(Math.PI * p) * 0.9} />; })}
    <g transform="translate(700 0)">{ra(6, (i) => <path key={i} d={`M-40 ${500 + i * 60}h${i % 2 ? 16 : 30}`} stroke="#274063" strokeWidth={6} />)}<path d={`M0 ${lv}l-26 -14v28Z`} fill="#e0573c" /></g>
  </Sv><Gr a={0.05} /></>; };
