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

/** kereta kabel membawa cakera keras ke puncak awan. */
export const U0635AlpineGondolas: React.FC = () => { const t = useT(); const A = [-120, 960], M1 = [860, 560], Z = [1690, 210]; const at = (q: N, o: N) => { const k = q * 2; const [a, b, u] = k < 1 ? [A, M1, k] : [M1, Z, k - 1]; return [lp(a[0], b[0], u), lp(a[1], b[1], u) + o + Math.sin(Math.PI * u) * 46]; };
  const Gd: React.FC<{q: N; o: N; c: string; i: N}> = ({q, o, c, i}) => { const p = at(q, o), s = lp(1.35, 0.55, q); return <g transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><g transform={`rotate(${wave(t, 3, i * 0.21) * 2.4})`}><path d="M-22 -6H22M0 0V64" stroke="#16302c" strokeWidth={8} strokeLinecap="round" /><rect x={-82} y={62} width={164} height={130} rx={22} fill={c} /><rect x={-82} y={62} width={164} height={22} rx={11} fill="#16302c" /><rect x={-66} y={94} width={132} height={64} rx={8} fill="#fdf1d6" />{[0, 1].map((k) => <g key={k} transform={`translate(${-32 + k * 64} 128)`}><rect x={-24} y={-26} width={48} height={54} rx={6} fill="#3d5a66" /><circle r={16} cy={-4} fill="#d6e2e0" /><circle r={5} cy={-4} fill="#3d5a66" /><path d="M14 18L2 0" stroke="#e2583e" strokeWidth={4} transform={`rotate(${wave(t, 8, k * 0.3) * 10})`} /></g>)}<rect x={-82} y={166} width={164} height={9} fill="#fdf1d6" /></g></g>; };
  return <><Sv><defs><LG id="s" c={['#f6b48c', '#fbd9b0', '#fdf1d6']} /><LG id="c" c={['#fff', '#f2dccb']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={560} cy={270} r={110} fill="#fdf1d6" />
    <path d="M-20 700L260 420L420 560L700 330L960 620L1200 470L1940 760V1080H-20Z" fill="#e0a08c" /><path d="M1000 1080L1180 640L1420 420L1690 150L1940 480V1080Z" fill="#3f7f78" /><path d="M1690 150L1940 480V1080H1800L1700 700L1760 480Z" fill="#245650" /><path d="M1690 150L1560 280L1610 330L1650 290L1690 380L1740 300L1780 360L1830 335Z" fill="#fdf1d6" />
    <path d="M700 330L620 396L672 430L704 396L740 460L790 430Z" fill="#fdf1d6" /><path d="M-20 860L300 690L620 830L860 680L1120 870L1500 800L1940 900V1080H-20Z" fill="#4f9486" /><path d="M-20 1000L400 880L900 980L1400 900L1940 1000V1080H-20Z" fill="#1f4a44" />{ra(40, (i) => { const x = i * 50 - 10, h = 90 + i * 37 % 80, y = 1000 - Math.sin(i * 0.7) * 26; return <path key={i} d={`M${x} ${y}l-28 0l18 -${h * 0.35}h-10l16 -${h * 0.32}h-8l16 -${h * 0.4}l16 ${h * 0.4}h-8l16 ${h * 0.32}h-10l18 ${h * 0.35}Z`} fill={i % 3 ? '#16302c' : '#2b6158'} />; })}
    {[0, 34].map((o) => <path key={o} d={pg(ra(41, (i) => at(i / 40, o)), false)} stroke="#16302c" strokeWidth={4} fill="none" />)}<path d="M860 560L820 800H900Z" fill="#16302c" /><path d="M820 560H900" stroke="#16302c" strokeWidth={14} strokeLinecap="round" />
    {ra(3, (i) => { const q = md(1 - i / 3 - t); return <Gd key={'b' + i} q={q} o={0} c="#f2c14e" i={i} />; })}{ra(3, (i) => <Gd key={i} q={md(i / 3 + t + 0.1)} o={34} c="#e2583e" i={i + 4} />)}
    <g transform={`translate(1680 ${350 + wave(t, 1) * 6})`}><path d={cd(620, 190, 7, 25)} fill="#d9a08c" opacity={0.6} transform="translate(-14 16)" /><path d={cd(620, 190, 7, 25)} fill="url(#c)" /></g><path d={cd(420, 100, 5, 9)} fill="url(#c)" transform={`translate(${1260 + wave(t, 1, 0.3) * 24} 520)`} opacity={0.95} />
    <rect x={14} y={14} width={1892} height={1052} fill="none" stroke="#fdf1d6" strokeWidth={28} />
  </Sv><Gr a={0.12} s={2} /></>; };
