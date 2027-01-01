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

/** guli keluar dari awan menuruni landasan ke komputer riba. */
export const U0626MarbleCloudRun: React.FC = () => { const t = useT(); const R = [[700, 330, 1240, 410], [1330, 500, 620, 600], [560, 690, 1180, 780]]; const C = ['#e8423f', '#2f6fd6', '#23a98a', '#f4f1ea']; const T = [[640, 235], [700, 302], [1265, 386], [1330, 410], [1330, 472], [590, 578], [540, 600], [540, 662], [1170, 753], [1290, 800], [1330, 930]]; const L = T.slice(1).map((p, i) => Math.hypot(p[0] - T[i][0], p[1] - T[i][1])), S = L.reduce((a, b) => a + b); const at = (q: N) => { let d = q * S, i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const k = cl(d / L[i]); return [lp(T[i][0], T[i + 1][0], k), lp(T[i][1], T[i + 1][1], k)]; };
  return <><Sv bg="#ffcf3f"><defs><LG id="w" c={['#e9bf86', '#c98f4f']} /><LG id="cl" c={['#fff', '#dfe7f4']} /></defs>{ra(14, (i) => <rect key={i} x={i * 140} width={70} height={H} fill="#ffc62b" opacity={0.6} />)}<rect y={980} width={W} height={100} fill="#d9702f" />
    {R.map((r, i) => <g key={i}><path d={`M${r[0]} ${r[1]}L${r[2]} ${r[3]}`} stroke="#9a6a1e" strokeOpacity={0.3} strokeWidth={26} strokeLinecap="round" transform="translate(14 26)" /><path d={`M${r[0]} ${r[1]}L${r[2]} ${r[3]}`} stroke="url(#w)" strokeWidth={26} strokeLinecap="round" /><path d={`M${r[0]} ${r[1] + 10}L${r[2]} ${r[3] + 10}`} stroke="#8a5a2b" strokeWidth={6} strokeLinecap="round" />{[0.15, 0.85].map((k) => <circle key={k} cx={lp(r[0], r[2], k)} cy={lp(r[1], r[3], k)} r={9} fill="#2f6fd6" stroke="#1b4690" strokeWidth={3} />)}</g>)}
    <path d="M1390 380V520M500 560V700" stroke="#e8423f" strokeWidth={22} strokeLinecap="round" />
    {ra(16, (i) => { const q = md(i / 16 + t * 2), p = at(q), v = Math.min(1, q * 30, (1 - q) * 30); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${v})`}><ellipse cx={12} cy={30} rx={24} ry={7} fill="#7a4f12" opacity={0.3} /><circle r={27} fill={C[i % 4]} /><path d="M-20 0a20 20 0 0 1 40 0" stroke={mx(C[i % 4], '#1a1440', 0.3)} strokeWidth={8} fill="none" transform={`rotate(${q * 2400})`} /><circle cx={-9} cy={-10} r={7} fill="#fff" opacity={0.85} /></g>; })}
    <g transform={`translate(620 ${268 + Math.abs(wave(t, 8)) * 4})`}><path d={cd(600, 220, 6, 19)} fill="#9a6a1e" opacity={0.3} transform="translate(16 28)" /><path d={cd(600, 220, 6, 19)} fill="#b9c9e2" transform="translate(6 9)" /><path d={cd(600, 220, 6, 19)} fill="url(#cl)" /><rect x={-20} y={-42} width={130} height={44} rx={22} fill="#1b4690" /></g>
    <Lt x={1330} y={990} s={0.98} c="#2a2f45" k="#f4f1ea" e="#2f6fd6"><rect x={-60} y={-214} width={120} height={26} rx={13} fill="#1b2850" />{ra(4, (i) => <circle key={i} cx={-96 + i * 64} cy={-66} r={22 + 5 * pulse(md(t * 2), i / 4, 0.1)} fill={C[i]} stroke="#fff" strokeWidth={5} />)}</Lt>
  </Sv><Gr a={0.05} /></>; };
