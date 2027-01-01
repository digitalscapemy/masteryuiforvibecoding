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

/** kawanan angsa membentuk V membawa kiub data berikat. */
const Goose: React.FC<{x: N; y: N; s: N; f: N; c: string}> = ({x, y, s, f, c}) => { const u = f * 74, v = f * 40; return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d={`M4 -8C-10 ${-30 - u * 0.5} -34 ${-50 - u} -78 ${-26 - u * 1.25}C-52 ${-18 - v} -36 ${-6 - v * 0.4} -28 2Z`} fill={mx(c, '#ffb27a', 0.25)} />
  <path d="M-74 4C-50 -14 -10 -18 24 -8C50 -2 70 -16 96 -22C104 -30 116 -30 122 -22L140 -17L121 -13C108 -6 84 8 58 14C20 26 -30 20 -60 10L-92 14Z" fill={c} />
  <path d={`M14 -4C0 ${-26 - u * 0.6} -20 ${-40 - u} -62 ${-10 - u * 1.3}C-40 ${-6 - v} -26 ${2 - v * 0.3} -20 8Z`} fill={c} />
  <path d="M6 16L0 66M14 16L22 66" stroke={c} strokeWidth={2.5} /><g transform="translate(11 88)"><path d="M0 -26L26 -13V15L0 28L-26 15V-13Z" fill="#5fe0ff" /><path d="M0 -26L26 -13L0 0L-26 -13Z" fill="#d9fbff" /><path d="M0 0V28L26 15V-13Z" fill="#1f93c9" /></g></g>; };
export const U0602GooseMigration: React.FC = () => { const t = useT(); const pos = [[0, 0], [-170, -92], [-190, 96], [-350, -176], [-384, 186], [-540, -252], [-584, 272]];
  return <><Sv><defs><LG id="s" c={['#2b1a55', '#7a2f78', '#e0605c', '#ffb469', '#ffe0a3']} /><LG id="w" c={['#f59a63', '#7a2f78', '#22123f']} /><RG id="g" c="#fff0b8" m="#fff" /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={600} cy={700} r={330} fill="url(#g)" /><circle cx={600} cy={700} r={92} fill="#fff4cf" />
    {ra(7, (i) => <path key={i} d={cd(420 + i * 40, 46 + i * 5, 7, i + 2)} fill={mx('#5a2a72', '#ff9c70', i / 7)} opacity={0.55} transform={`translate(${md(i * 0.31 - t, 1) * 2900 - 500} ${150 + i * 74})`} />)}
    {[0, 1, 2].map((k) => <path key={k} d={`M0 ${760 + k * 30}` + ra(25, (i) => `L${i * 80} ${720 + k * 34 - Math.abs(Math.sin(i * (0.7 + k * 0.33) + k)) * (90 - k * 24)}`).join('') + `V860H0Z`} fill={['#8a3a74', '#5c2760', '#351849'][k]} />)}
    <rect y={820} width={W} height={260} fill="url(#w)" />{ra(46, (i) => { const y = 832 + (i * 37 % 240), w = 50 + (i * 53 % 190); return <rect key={i} x={600 + Math.sin(i * 7.1) * (120 + (y - 820) * 1.3) - w / 2 + wave(t, 2, i * 0.13) * 16} y={y} width={w} height={4} rx={2} fill="#ffe3ac" opacity={0.5} />; })}
    {pos.map((p, i) => <Goose key={i} x={1180 + p[0] * 1.02 + wave(t, 1, i * 0.1) * 16} y={430 + p[1] * 0.98 + wave(t, 2, i * 0.17) * 13} s={1.22 - i * 0.035} f={wave(t, 8, i * 0.11)} c="#190d33" />)}
    {ra(34, (i) => { const x = i * 62 - 20; return <path key={i} d={`M${x} 1090Q${x + 8 + wave(t, 2, i * 0.09) * 8} 990 ${x + 18 + wave(t, 2, i * 0.09) * 18} ${920 + (i * 41 % 80)}`} stroke="#12082a" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
  </Sv><Gr a={0.06} /></>; };
