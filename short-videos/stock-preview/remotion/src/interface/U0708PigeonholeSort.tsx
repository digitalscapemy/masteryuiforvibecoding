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

/** rak pos kayu dengan surat terbang ke petak betul. */
export const U0708PigeonholeSort: React.FC = () => { const t = useT(); const nx = 5, ny = 4, x0 = 800, y0 = 130, w = 200, h = 200; const C = ['#d9533f', '#2f76a8', '#e0a93c', '#4f8f5f', '#8a5fa0']; const Ev: React.FC<{x: N; y: N; s: N; a: N; c: string}> = ({x, y, s, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-66} y={-42} width={132} height={88} fill="#2b170a" opacity={0.35} transform="translate(7 11)" /><rect x={-66} y={-44} width={132} height={88} rx={5} fill="#fdf5e1" stroke="#a88f5f" strokeWidth={4} /><path d="M-66 -40L0 12L66 -40" fill="none" stroke="#a88f5f" strokeWidth={5} /><circle cy={10} r={15} fill={c} /></g>; const n = 10; const tgt = [[1, 0], [3, 2], [0, 3], [4, 1], [2, 2], [1, 3], [4, 3], [0, 1], [3, 0], [2, 1]];
  return <><Sv><defs><LG id="s" c={['#e6d3a8', '#cfae74']} /><LG id="w" c={['#9a5f35', '#7a4523']} /><LG id="in" c={['#2f180b', '#5a341a']} /><RG id="g" c="#ffe7a8" a={0.7} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(13, (i) => <path key={i} d={`M${i * 160 + 40} 0V900`} stroke="#c49f60" strokeWidth={5} opacity={0.5} />)}<rect y={960} width={W} height={120} fill="#6b3d20" /><rect y={952} width={W} height={12} fill="#9a5f35" /><circle cx={360} cy={250} r={430} fill="url(#g)" />
    <rect x={x0 - 44} y={y0 - 44} width={nx * w + 88} height={ny * h + 88} fill="#4a2812" opacity={0.35} transform="translate(18 24)" /><rect x={x0 - 44} y={y0 - 44} width={nx * w + 88} height={ny * h + 88} rx={10} fill="url(#w)" /><path d={`M${x0 - 66} ${y0 - 44}H${x0 + nx * w + 66}V${y0 - 74}H${x0 - 66}Z`} fill="#b57a48" />{ra(9, (i) => <path key={i} d={`M${x0 - 40} ${y0 - 34 + i * 108}q520 ${-14 + i % 3 * 14} ${nx * w + 80} 4`} stroke="#6b3a1a" strokeWidth={3} fill="none" opacity={0.6} />)}
    {ra(ny, (j) => ra(nx, (i) => { const k = i + j * nx, c = C[(i + j * 2) % 5], x = x0 + i * w, y = y0 + j * h, hit = Math.max(0, ...tgt.map((g, q) => g[0] === i && g[1] === j ? pulse(md(t * 1 - q / n), 0.215, 0.022) : 0)); return <g key={k}><rect x={x + 9} y={y + 9} width={w - 18} height={h - 40} fill="url(#in)" /><path d={`M${x + 9} ${y + 9}h${w - 18}v22h${-(w - 18)}Z`} fill="#1c0d05" opacity={0.6} />{ra(1 + (k * 7) % 4, (q) => <rect key={q} x={x + 24 + q * 5} y={y + h - 50 - q * 15} width={140} height={13} rx={2} fill={q % 2 ? '#e9dcb9' : '#fdf5e1'} stroke="#a88f5f" strokeWidth={2} />)}<rect x={x + 58} y={y + h - 27} width={84} height={22} rx={5} fill={mx('#e0b45a', '#fff6cf', hit)} stroke="#6b4a14" strokeWidth={3} /><circle cx={x + 100} cy={y + h - 16} r={7 + hit * 3} fill={c} /></g>; }))}
    <g transform="translate(330 960)"><path d="M-190 0L-160 -230H160L190 0Z" fill="#8a5a30" stroke="#4a2812" strokeWidth={9} /><path d="M-172 -140H172M-182 -70H182" stroke="#4a2812" strokeWidth={6} opacity={0.6} />{ra(11, (i) => <Ev key={i} x={-120 + (i * 53 % 240)} y={-236 - i % 3 * 26} s={0.9} a={(i * 37 % 60) - 30} c={C[i % 5]} />)}<path d="M-190 0L-164 -200H164L190 0Z" fill="#a06b3a" stroke="#4a2812" strokeWidth={9} /><path d="M-60 -130a60 40 0 0 1 120 0" stroke="#4a2812" strokeWidth={12} fill="none" /></g>
    {ra(n, (i) => { const q = md(t - i / n) / 0.25; if (q > 1) return null; const g = tgt[i], X = x0 + (g[0] + 0.5) * w, Yy = y0 + (g[1] + 0.5) * h + 10, e = es(q), x = lp(330, X, e), y = lp(680, Yy, e) - Math.sin(Math.PI * e) * 210; return <Ev key={i} x={x} y={y} s={Math.sin(Math.PI * Math.min(0.5, q * 3)) * lp(1.15, 0.86, e) * Math.min(1, (1 - q) * 9)} a={(1 - e) * (i % 2 ? 200 : -160)} c={C[(g[0] + g[1] * 2) % 5]} />; })}
  </Sv><Gr a={0.13} s={2.2} n={36000} c={['#4a2812', '#fff']} /></>; };
