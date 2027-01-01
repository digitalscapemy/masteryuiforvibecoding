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

/** lif kaca membawa kotak fail dari bilik bawah tanah ke awan. */
export const U0604GlassLiftShaft: React.FC = () => { const t = useT(); const u = hold(t, 0.08, 0.42, 0.56, 0.92), y = lp(905, 128, u), full = t > 0.02 && t < 0.49, cw = lp(190, 850, u), load = seg(t, 0, 0.05), un = seg(t, 0.46, 0.53);
  const Box: React.FC<{x: N; y: N; c: string}> = ({x, y, c}) => <g transform={`translate(${x} ${y})`}><rect x={-34} y={-46} width={68} height={46} rx={4} fill={c} /><rect x={-38} y={-54} width={76} height={14} rx={4} fill={mx(c, '#3a1f10', 0.25)} /><rect x={-14} y={-30} width={28} height={9} rx={4} fill="#fff" /></g>;
  return <><Sv><defs><LG id="s" c={['#0f5c68', '#2f9a96', '#9ed9c0']} /><LG id="e" c={['#4a3a34', '#2b211f']} /><LG id="cl" c={['#fff', '#cfeee6']} /></defs><rect width={W} height={H} fill="url(#s)" />
    {ra(5, (i) => <path key={i} d={cd(300, 70, 5, i + 8)} fill="#d8f4e8" opacity={0.3} transform={`translate(${md(i * 0.23 + t, 1) * 2500 - 300} ${250 + i * 90})`} />)}
    <rect y={760} width={W} height={320} fill="url(#e)" />{ra(40, (i) => <ellipse key={i} cx={i * 97 % 1920} cy={800 + (i * 61 % 260)} rx={10 + i % 9} ry={5 + i % 5} fill="#6b5548" opacity={0.6} />)}<rect y={752} width={W} height={14} fill="#8fce6a" />
    <rect x={250} y={330} width={900} height={422} fill="#f3e9d2" /><rect x={250} y={752} width={900} height={250} fill="#d9c8a6" /><path d="M236 330H1164L1130 292H270Z" fill="#e9b93c" />
    {[330, 470, 611, 752].map((v, i) => <rect key={i} x={236} y={v - 7} width={928} height={14} fill="#143f4a" />)}<path d="M243 330V1008H1157V330" stroke="#143f4a" strokeWidth={14} fill="none" />
    {ra(9, (i) => { const fl = Math.floor(i / 3), x = [300, 430, 950][i % 3] , b = 463 + fl * 141; return <g key={i}><rect x={x} y={b - 96} width={84} height={56} rx={6} fill={['#7cc7c0', '#ffd873', '#f08c6a'][(i + fl) % 3]} /><rect x={x - 6} y={b - 34} width={100} height={8} fill="#9b6b3f" /><path d={`M${x} ${b - 26}V${b}M${x + 88} ${b - 26}V${b}`} stroke="#9b6b3f" strokeWidth={7} /><rect x={x + 10} y={b - 84 + 8} width={lp(20, 64, 0.5 + 0.5 * wave(t, 1 + i % 3, i * 0.2))} height={7} rx={3} fill="#fff" /></g>; })}
    {ra(4, (r) => ra(3, (c) => <Box key={r + '-' + c} x={310 + c * 84} y={995 - r * 56} c={['#d79a58', '#c98a4b', '#e2b06f'][(r + c) % 3]} />))}{ra(3, (r) => ra(2, (c) => <Box key={r + 'b' + c} x={990 + c * 84} y={995 - r * 56} c={['#c98a4b', '#e2b06f'][(r + c) % 2]} />))}
    <rect x={620} y={120} width={250} height={884} fill="#bfeef0" opacity={0.38} /><path d="M620 20V1004M870 20V1004" stroke="#143f4a" strokeWidth={10} />{ra(9, (i) => <path key={i} d={`M620 ${130 + i * 98}H870`} stroke="#143f4a" strokeWidth={3} opacity={0.5} />)}
    <path d={`M704 84V${y - 90}M836 84V${cw}`} stroke="#143f4a" strokeWidth={5} /><rect x={822} y={cw} width={36} height={90} fill="#56707a" /><circle cx={770} cy={84} r={66} fill="#e9b93c" stroke="#143f4a" strokeWidth={8} /><g transform={`rotate(${u * 720} 770 84)`}>{ra(3, (i) => <path key={i} d="M770 30V138" stroke="#143f4a" strokeWidth={7} transform={`rotate(${i * 60} 770 84)`} />)}</g>
    <g transform={`translate(0 ${y})`}><rect x={634} y={-92} width={176} height={190} rx={10} fill="#e9fdff" opacity={0.75} stroke="#e9b93c" strokeWidth={9} />{full && ra(2, (i) => <g key={i} transform={`translate(${-(1 - load) * 0 + un * 190} 0)`} opacity={load * (1 - un)}><Box x={682 + i * 76} y={92} c={i ? '#e2b06f' : '#d79a58'} /><Box x={682 + i * 76} y={36} c={i ? '#d79a58' : '#c98a4b'} /></g>)}</g>
    <g transform={`translate(1310 ${300 + wave(t, 2) * 4})`}><path d={cd(860, 210, 8, 17)} fill="url(#cl)" />{ra(4, (i) => <Fo key={i} x={-190 + i * 130} y={-62} s={0.9 + 0.1 * pulse(t, 0.52 + i * 0.03, 0.04)} c={['#ffd873', '#f08c6a', '#7cc7c0', '#ffd873'][i]} b={['#d9a52f', '#c9653f', '#4a9d97', '#d9a52f'][i]} />)}</g>
  </Sv><Gr a={0.05} /></>; };
