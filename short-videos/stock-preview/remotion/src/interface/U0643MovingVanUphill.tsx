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

/** lori pindah membawa rak pelayan mendaki jalan ke awan. */
export const U0643MovingVanUphill: React.FC = () => { const t = useT(); const A = -11, K = '#33302f'; const wh = (x: N) => <g transform={`translate(${x} 0)`}><circle r={62} fill={K} /><circle r={36} fill="#f7ead0" /><g transform={`rotate(${t * 360 * 6})`}>{ra(4, (i) => <path key={i} d="M0 -32V32" stroke={K} strokeWidth={7} transform={`rotate(${i * 45})`} />)}</g><circle r={12} fill="#e2503f" /></g>; const b = Math.abs(wave(t, 12)) * 5;
  return <><Sv bg="#f7ead0"><defs><clipPath id="c"><rect width={W} height={H} /></clipPath></defs><circle cx={360} cy={320} r={190} fill="#f6c453" /><path d="M0 0H1920V1080H0Z" fill="#8fd0bd" opacity={0.35} />
    {ra(6, (i) => { const x = W + 300 - md(i * 0.173 + t) * 2600, y = 130 + (i * 0.618 % 1) * 420; return <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + (i % 3) * 0.3})`}><path d={cd(330, 90, 5, i + 3)} fill="#fff" /><path d="M-130 24H60M-60 44H130" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>; })}
    <g transform={`rotate(${A} 960 800)`}>{ra(9, (i) => { const x = 2500 - md(i / 9 + t * 2) * 3000, h = 130 + (i % 3) * 50; return <g key={i} transform={`translate(${x} 850)`}><path d={`M0 0V${-h}`} stroke={K} strokeWidth={8} /><path d={i % 2 ? `M-46 ${-h * 0.35}L0 ${-h - 70}L46 ${-h * 0.35}Z` : `M0 ${-h - 60}a54 66 0 1 0 .1 0Z`} fill={i % 2 ? '#4fa58c' : '#e98a4f'} /><path d={`M0 ${-h * 0.5}l20 -20M0 ${-h * 0.75}l-20 -20`} stroke={K} strokeWidth={5} /></g>; })}
      <rect x={-500} y={846} width={3000} height={900} fill="#4fa58c" /><rect x={-500} y={846} width={3000} height={120} fill="#5b5652" />{ra(18, (i) => <rect key={i} x={2500 - md(i / 18 + t * 4 / 3 * 3, 1) * 3000} y={900} width={90} height={12} rx={6} fill="#f6c453" />)}{ra(26, (i) => <path key={i} d="M0 0q14 -34 28 0q14 -24 24 0Z" fill="#3b8a73" transform={`translate(${2500 - md(i / 26 + t * 3) * 3000} ${1010 + (i % 4) * 46})`} />)}
      <g transform={`translate(900 ${850 - b})`}><ellipse cx={0} cy={2 + b} rx={480} ry={14} fill={K} opacity={0.35} /><rect x={-440} y={-96} width={880} height={40} rx={10} fill={K} /><rect x={-450} y={-130} width={580} height={50} fill="#c83f30" /><path d="M-450 -130V-170M130 -130V-420" stroke={K} strokeWidth={12} />{ra(4, (i) => <g key={i} transform={`translate(${-430 + i * 138} ${-420 + Math.abs(wave(t, 12, i * 0.1)) * 4}) rotate(${wave(t, 6, i * 0.15) * 0.9})`}><Rk w={124} h={290} n={7} t={t} c={['#3b4a5c', '#4fa58c', '#3b4a5c', '#e98a4f'][i]} u={['#56697f', '#7cc4ae', '#56697f', '#f4ad7b'][i]} l={['#f6c453', '#fff']} /></g>)}<path d="M-450 -330Q-170 -280 130 -330" stroke="#f6c453" strokeWidth={10} fill="none" />
        <path d="M150 -80V-330Q150 -360 180 -360H290Q320 -360 334 -330L380 -220Q440 -210 446 -170V-80Z" fill="#e2503f" /><path d="M196 -326H280Q296 -326 304 -308L334 -224H196Z" fill="#cfeee6" /><path d="M216 -240L270 -310" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><path d="M150 -180H446" stroke="#f7ead0" strokeWidth={16} /><circle cx={430} cy={-140} r={20} fill="#f6c453" stroke={K} strokeWidth={5} /><path d="M176 -200V-100M340 -200V-100" stroke="#a93225" strokeWidth={5} /><rect x={210} y={-164} width={40} height={9} rx={4} fill={K} /><g transform="translate(-300 -40)">{wh(0)}</g><g transform="translate(-130 -40)">{wh(0)}</g><g transform="translate(300 -40)">{wh(0)}</g>
        {ra(6, (i) => { const p = md(i / 6 + t * 4); return <circle key={i} cx={-480 - p * 220} cy={-70 - p * 90} r={14 + p * 40} fill="#fff" opacity={(1 - p) * Math.min(1, p * 6) * 0.9} />; })}</g></g>
    <g transform={`translate(1740 ${420 + wave(t, 1) * 8})`}><path d={cd(760, 280, 7, 23)} fill="#bfe3d6" transform="translate(-20 20)" /><path d={cd(760, 280, 7, 23)} fill="#fff" /></g>
  </Sv><Gr a={0.12} s={2} /></>; };
