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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** gelembung kaca cair ditiup menjadi awan di hujung paip berputar. */
export const U0633GlassblowCloud: React.FC = () => { const t = useT(); const g = 0.5 - 0.5 * Math.cos(TAU * t), hot = 1 - g;
  return <><Sv bg="#0d0b12"><defs><RG id="f" c="#ff7a1f" a={0.9} m="#ffe2a0" /><RG id="a" c="#ff9a3d" a={0.6} /><LG id="p" c={['#4a5266', '#c9d3e6', '#39405a']} /><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff3d0" stopOpacity={0.55} /><stop offset=".5" stopColor={mx('#ff8a2a', '#7cc4ff', g)} stopOpacity={0.35 + hot * 0.45} /><stop offset="1" stopColor={mx('#ff5a10', '#3c6ce0', g)} stopOpacity={0.6} /></linearGradient></defs>
    <circle cx={40} cy={720} r={820} fill="url(#a)" opacity={0.7 + wave(t, 5) * 0.04 + wave(t, 7) * 0.04} /><rect x={-20} y={440} width={250} height={560} rx={30} fill="#1f1a22" /><path d="M0 560H130q50 0 50 60V800q0 60 -50 60H0Z" fill="url(#f)" />{ra(7, (i) => <path key={i} d={`M0 ${590 + i * 42}H190`} stroke="#1f1a22" strokeWidth={3} opacity={0.3} />)}<rect y={980} width={W} height={100} fill="#17131b" /><path d="M0 980H1920" stroke="#4b3526" strokeWidth={4} />
    <path d="M1500 980L1560 700M1640 980L1580 700M1540 700q30 34 60 0" stroke="#3b4258" strokeWidth={18} fill="none" /><g transform="rotate(-3 1600 690)"><rect x={960} y={678} width={1000} height={20} fill="url(#p)" />{ra(5, (i) => <rect key={i} x={1120 + i * 200} y={678 + md(t * 6 + i * 0.4) * 16} width={110} height={4} fill="#fff" opacity={0.5} />)}</g>
    <circle cx={720} cy={650} r={lp(300, 560, g)} fill="url(#a)" opacity={0.35 + hot * 0.5} /><ellipse cx={720} cy={1000} rx={lp(180, 420, g)} ry={26} fill="#ff9a3d" opacity={0.25} />
    <g transform={`translate(${lp(880, 730, g)} ${lp(722, 800, g)}) scale(${lp(0.3, 1, g)} ${lp(0.38, 1 + wave(t, 6) * 0.01, g)})`}><path d={cd(640, 330, 6, 33)} fill="url(#gl)" stroke={mx('#ffe0a8', '#e9f6ff', g)} strokeWidth={6} strokeLinejoin="round" />{ra(5, (i) => <path key={i} d={cd(560 - i * 90, 280 - i * 46, 6, 33)} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={4} transform={`translate(${wave(t, 2, i * 0.1) * 12} -14)`} />)}<path d="M-230 -110q20 -60 80 -80M-60 -268q50 -40 110 -24" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.85} /><path d="M-220 -24H180" stroke={mx('#fff0c0', '#a9dcff', g)} strokeWidth={9} strokeLinecap="round" opacity={0.6} /></g><path d={`M${lp(900, 1040, g)} ${lp(700, 690, g)}h60v22h-60Z`} fill={mx('#ffd890', '#9cc9ff', g)} opacity={0.8} /></Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(2); for (let i = 0; i < 110; i++) { const p = md(r() + t * (1 + Math.floor(r() * 3))), a = -r() * 1.5 - 0.1, v = 300 + r() * 900, x = 150 + Math.cos(a) * v * p, y = 700 + Math.sin(a) * v * p * 0.8 + p * p * 160; c.globalAlpha = Math.sin(Math.PI * p) * (1 - p * 0.4); c.fillStyle = r() > 0.5 ? '#ffc46b' : '#ff7a2a'; c.beginPath(); c.arc(x, y, 2 + r() * 3.5, 0, TAU); c.fill(); } }} /></>; };
