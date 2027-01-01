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

/** kren menara mengangkat rak pelayan ke pelantar awan. */
export const U0601CraneRackLift: React.FC = () => { const t = useT(); const up = hold(t, 0.06, 0.34, 0.66, 0.94), tr = hold(t, 0.34, 0.48, 0.58, 0.68), put = seg(t, 0.5, 0.53), hx = lp(1230, 980, tr), hy = lp(740, 300, up) + hold(t, 0.47, 0.51, 0.54, 0.58) * 46, sw = wave(t, 4) * 2 * up, has = put < 0.5 || t > 0.94, nx = seg(t, 0.8, 0.94), fade = t < 0.9 ? 1 - seg(t, 0.72, 0.86) : 1;
  return <><Sv><defs><LG id="s" c={['#7fb2e8', '#f7d9c4', '#ffe9d2']} /><LG id="cl" c={['#ffffff', '#d3e2f8']} /><LG id="gd" c={['#2c3f6b', '#1b2848']} /></defs><rect width={W} height={H} fill="url(#s)" />
    <circle cx={430} cy={760} r={150} fill="#fff3dc" />
    {ra(5, (i) => <path key={i} d={cd(260 + i * 50, 60 + i * 8, 5, i + 3)} fill="#fff" opacity={0.55} transform={`translate(${md(i * 0.21 + t, 1) * 2500 - 300} ${160 + i * 110})`} />)}
    {ra(16, (i) => <rect key={i} x={i * 128 - 20} y={800 - (i * 67 % 170)} width={112} height={400} fill={i % 2 ? '#b9c3de' : '#a9b6d6'} />)}
    <g transform={`translate(900 ${560 + wave(t, 2) * 5})`}><path d={cd(900, 210, 9, 5)} fill="#b9cdec" transform="translate(-40 62)" /><path d={cd(860, 180, 8, 12)} fill="url(#cl)" transform="translate(-20 50)" /><rect x={-330} y={-26} width={620} height={26} rx={8} fill="#3d5a99" />
      {ra(3, (i) => <Rk key={i} x={-310 + i * 122} y={-216} w={108} h={190} n={5} t={t} />)}
      {!has && <g opacity={fade}><Rk x={26} y={-216} w={108} h={190} n={5} t={t} /></g>}<path d="M200 -26v-110M170 -110q30 -50 60 0M150 -130q50 -84 100 0" stroke="#ff7a59" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
    <rect y={930} width={W} height={150} fill="url(#gd)" /><path d="M0 930H1920" stroke="#ffb84d" strokeWidth={8} strokeDasharray="46 46" />
    <g stroke="#f2a12e" strokeWidth={10} fill="none" strokeLinejoin="round"><path d="M1560 930V150M1640 930V150" />{ra(11, (i) => <path key={i} d={`M1560 ${930 - i * 70}L1640 ${860 - i * 70}M1560 ${860 - i * 70}H1640`} strokeWidth={6} />)}<path d="M760 180H1860M800 180L1600 60L1840 180" /><path d="M790 218H1820" />{ra(20, (i) => <path key={i} d={`M${800 + i * 52} 218l26 -38l26 38`} strokeWidth={5} />)}</g>
    <rect x={1740} y={200} width={110} height={120} rx={8} fill="#39496f" /><path d="M1552 226h96v84h-96Z" fill="#ffd27a" /><rect x={1562} y={238} width={50} height={46} fill="#7fc4e8" />
    <rect x={hx - 40} y={206} width={80} height={24} rx={8} fill="#39496f" /><g transform={`rotate(${sw} ${hx} 220)`}><path d={`M${hx - 14} 228V${hy - 60}M${hx + 14} 228V${hy - 60}`} stroke="#26345a" strokeWidth={4} /><path d={`M${hx} ${hy - 60}l-50 60M${hx} ${hy - 60}l50 60`} stroke="#26345a" strokeWidth={5} opacity={has ? 1 : 0} /><circle cx={hx} cy={hy - 58} r={14} fill="#ff7a59" />{has && <Rk x={hx - 54} y={hy} w={108} h={190} n={5} t={t} />}</g>
    {t > 0.8 && t <= 0.94 && <g transform={`translate(${1176 - (1 - nx) * 0} ${740 + (1 - nx) * 200})`}><Rk w={108} h={190} n={5} t={t} /></g>}<rect y={934} x={1100} width={260} height={146} fill="#223257" /><g transform="translate(1120 930)">{ra(3, (i) => <rect key={i} x={i * 88 - 320} y={-60 - (i % 2) * 0} width={80} height={60} rx={4} fill={['#c98a4b', '#b87a3e', '#d79a58'][i]} stroke="#8f5b2b" strokeWidth={4} />)}<path d="M330 0l26 -80l26 80Z" fill="#ff7a59" /><path d="M343 -40h26" stroke="#fff" strokeWidth={12} /></g>
  </Sv><Gr a={0.05} /></>; };
