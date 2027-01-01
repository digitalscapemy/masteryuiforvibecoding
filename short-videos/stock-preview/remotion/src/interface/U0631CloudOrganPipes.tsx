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

const Fo: React.FC<{x?: N; y?: N; s?: N; a?: N; c?: string; b?: string; st?: string; sw?: N}> = ({x = 0, y = 0, s = 1, a = 0, c = '#ffc145', b = '#e09a1f', st, sw = 4}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round"><path d="M-50 32V-34a7 7 0 0 1 7 -7H-14l11 12H43a7 7 0 0 1 7 7V32Z" fill={b} /><rect x={-40} y={-30} width={80} height={44} rx={3} fill="#fff" /><path d="M-50 -12H50V33a7 7 0 0 1 -7 7H-43a7 7 0 0 1 -7 -7Z" fill={c} /></g>;
/** Rak pelayan hadapan w x h dari kiri atas; lampu berkelip ikut t. */
const Rk: React.FC<{x?: N; y?: N; w?: N; h?: N; n?: N; t: N; c?: string; u?: string; l?: string[]; st?: string; sw?: N}> = ({x = 0, y = 0, w = 150, h = 240, n = 5, t, c = '#2b3358', u = '#3f4a7d', l = ['#5ef2b0', '#ffd166'], st, sw = 4}) => { const k = (h - 16) / n; return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={10} fill={c} stroke={st} strokeWidth={st ? sw : 0} />{ra(n, (i) => <g key={i}><rect x={9} y={10 + i * k} width={w - 18} height={k - 6} rx={5} fill={u} />{ra(3, (j) => <circle key={j} cx={w - 24 - j * k * 0.42} cy={7 + (i + 0.5) * k} r={k * 0.11} fill={l[(i + j) % l.length]} opacity={0.35 + 0.65 * (wave(t, 3 + ((i * 2 + j) % 4), i * 0.31 + j * 0.17) > 0 ? 1 : 0.15)} />)}<path d={`M${20} ${7 + (i + 0.5) * k}h${w * 0.36}`} stroke={c} strokeWidth={k * 0.14} strokeLinecap="round" strokeDasharray={`${k * 0.02} ${k * 0.24}`} /></g>)}</g>; };
/** Komputer riba hadapan, tapak di y=0. */
const Lt: React.FC<{x?: N; y?: N; s?: N; c?: string; k?: string; e?: string; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, c = '#3a4268', k = '#c9d2ea', e = '#eef3ff', children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={218} rx={16} fill={c} /><rect x={-156} y={-216} width={312} height={190} rx={6} fill={e} />{children}<path d="M-215 -12H215L226 6a12 12 0 0 1 -10 12H-216a12 12 0 0 1 -10 -12Z" fill={k} /><path d="M-36 -12h72l-6 10h-60Z" fill={c} opacity={0.5} /></g>;

/** awan yang meniup fail melalui corong gramofon. */
export const U0631CloudOrganPipes: React.FC = () => { const t = useT(); const K = '#1c1714', R = '#b8402c', P = '#f2e6cc'; const puff = Math.max(0, wave(t, 4));
  return <><Sv bg={P}><g>{ra(34, (i) => <path key={i} d={pg([[620, 560], [620 + Math.cos(i / 34 * TAU) * 1700, 560 + Math.sin(i / 34 * TAU) * 1700], [620 + Math.cos((i + 0.45) / 34 * TAU) * 1700, 560 + Math.sin((i + 0.45) / 34 * TAU) * 1700]])} fill="#e6d3ad" />)}</g><rect y={900} width={W} height={180} fill={K} />{ra(26, (i) => <path key={i} d={`M${i * 80 - 40} ${930 + (i % 3) * 44}h${90 + i % 4 * 30}`} stroke={P} strokeWidth={6} />)}
    <path d="M330 900L370 760H770L810 900Z" fill={R} stroke={K} strokeWidth={10} /><path d="M310 900H830V930H310Z" fill={K} />{ra(9, (i) => <path key={i} d={`M${385 + i * 44} 786L${374 + i * 47} 876`} stroke={K} strokeWidth={9} />)}<ellipse cx={570} cy={752} rx={236} ry={40} fill={K} /><g>{ra(3, (i) => <ellipse key={i} cx={570} cy={748} rx={200 - i * 46} ry={31 - i * 7} fill="none" stroke={P} strokeWidth={4} />)}{ra(6, (i) => { const a = TAU * (i / 6 + t * 3); return <path key={i} d={`M${570 + Math.cos(a) * 60} ${748 + Math.sin(a) * 9}L${570 + Math.cos(a) * 190} ${748 + Math.sin(a) * 29}`} stroke={P} strokeWidth={4} />; })}</g><ellipse cx={570} cy={747} rx={48} ry={9} fill={R} />
    <path d={`M830 860h60v${Math.cos(TAU * t * 2) * 40}h40`} stroke={K} strokeWidth={14} fill="none" /><path d="M360 740C300 620 360 520 470 520L640 700" stroke={K} strokeWidth={24} fill="none" />
    <g transform={`translate(420 540) rotate(${-4 + wave(t, 4) * 1.2})`}><path d="M0 20C140 0 300 -60 420 -230L560 130C400 90 200 80 0 60Z" fill={R} stroke={K} strokeWidth={12} strokeLinejoin="round" />{ra(9, (i) => <path key={i} d={`M60 ${26 + i * 3}C200 ${10 + i * 8} 330 ${-30 + i * 14} ${436 + i * 13} ${-200 + i * 38}`} stroke={K} strokeWidth={7} fill="none" />)}<ellipse cx={490} cy={-50} rx={64} ry={196} fill={K} stroke={P} strokeWidth={6} transform="rotate(-21 490 -50)" /></g>
    <g transform={`translate(${1420 + puff * 10} ${560}) scale(${1 + puff * 0.025})`}><path d={cd(800, 360, 7, 32)} fill={K} transform="translate(14 20)" /><path d={cd(800, 360, 7, 32)} fill={P} stroke={K} strokeWidth={12} />{ra(18, (i) => <path key={i} d={`M${-360 + i * 42} -16q26 ${-50 - i % 3 * 22} 60 ${-30 - i % 4 * 12}`} stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" />)}{ra(5, (i) => <path key={i} d={`M${-230 + i * 110} ${-180 - (i % 2) * 60}q40 -44 84 -6`} stroke={R} strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
    {ra(9, (i) => { const p = md(i / 9 + t * 2), x = 960 + p * 960, y = 470 - Math.sin(p * 2.6) * 300 + (i % 3) * 110 * p; return <Fo key={i} x={x} y={y} s={0.3 + p * 0.95} a={p * 90 - 30 + i * 12} c={i % 2 ? R : P} b={K} st={K} sw={7} />; })}
  </Sv><Gr a={0.3} n={30000} c={['#f2e6cc', '#1c1714']} s={2} /></>; };
