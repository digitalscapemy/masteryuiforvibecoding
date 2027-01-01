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

/** dua tin bertali menghantar bentuk gelombang. */
export const U0745CanPhoneString: React.FC = () => { const t = useT(); const wb = (d: string, c: string, w: N, k = 3) => <>{ra(k, (i) => <path key={i} d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} transform={`translate(${[0, 2.5, -2][i]} ${[0, -2, 2.5][i]})`} strokeDasharray={i ? `${34 + i * 13} ${3 + i * 2}` : undefined} />)}</>; const sc = (x: N, y: N, w: N, h: N, n: N, c: string, sw: N, o = 0.75) => <path d={`M${x} ${y}` + ra(n, (i) => `L${x + (i % 2 ? 0 : w) + ((i * 37) % 13) - 6} ${y + (i + 1) * h / n}`).join('')} stroke={c} strokeWidth={sw} fill="none" strokeLinejoin="round" opacity={o} />;
  const A = [520, 560], B = [1400, 560]; const str = ra(67, (i) => { const u = i / 66, x = lp(A[0], B[0], u); let y = 560 + Math.sin(Math.PI * u) * 26; for (const [d, o] of [[1, 0], [-1, 0.5]]) { const q = md(t * 2 + o) * 1.5 - 0.25, e = Math.exp(-(((d > 0 ? u : 1 - u) - q) ** 2) / 0.012); y += e * Math.sin((u - q * d) * 90) * 34; } return [x, y]; }); const wa = pulse(md(t * 2), 0.14, 0.06), wb2 = pulse(md(t * 2), 0.64, 0.06);
  const Hs: React.FC<{x: N; c: string; r: string; f: N}> = ({x, c, r, f}) => <g transform={`translate(${x} 0) scale(${f} 1)`}>{sc(-200, 300, 400, 640, 46, c, 15)}{wb('M-200 940V300H200V940', '#3b3550', 9)}{sc(-210, 196, 420, 100, 8, r, 15, 0.0)}<path d="M-236 306L0 130L236 306Z" fill={r} opacity={0.85} />{wb('M-236 306L0 130L236 306Z', '#3b3550', 9)}<rect x={-20} y={440} width={170} height={210} fill="#fff8d6" />{wb('M-20 440H150V650H-20Z', '#3b3550', 8)}<rect x={-150} y={440} width={90} height={110} fill="#fff8d6" />{wb('M-150 440H-60V550H-150ZM-105 440V550M-150 495H-60', '#3b3550', 6)}<path d="M-90 940V740H30V940Z" fill="#fff" />{sc(-84, 750, 110, 184, 15, '#b46be0', 10)}{wb('M-90 940V740H30V940', '#3b3550', 8)}<circle cx={10} cy={846} r={8} fill="#3b3550" /></g>; const Cn: React.FC<{x: N; f: N; w: N}> = ({x, f, w}) => <g transform={`translate(${x} 560) scale(${f} 1) rotate(${w * 7})`}><path d="M-110 -54H0V54H-110Z" fill="#dfe6ee" /><path d="M-110 -18H0M-110 18H0" stroke="#a9b5c4" strokeWidth={6} />{sc(-108, -50, 106, 100, 9, '#8fa3bd', 8, 0.5)}{wb('M-110 -54H0V54H-110Z', '#3b3550', 8)}<ellipse cx={-110} rx={15} ry={54} fill="#8fa3bd" stroke="#3b3550" strokeWidth={7} />{w > 0.1 && ra(3, (i) => <g key={i} opacity={w}>{wb(`M${26 + i * 30} ${-40 - i * 16}Q${50 + i * 34} 0 ${26 + i * 30} ${40 + i * 16}`, ['#ff6b5e', '#ffb21f', '#57a845'][i], 8, 2)}</g>)}</g>;
  return <><Sv bg="#fbf7ec">{sc(-20, 0, 1960, 900, 74, '#a9d8f5', 17, 0.55)}<circle cx={960} cy={190} r={74} fill="#ffd23f" opacity={0.9} />{ra(12, (i) => <path key={i} d="M0 -98V-136" stroke="#ffb21f" strokeWidth={13} strokeLinecap="round" transform={`translate(960 190) rotate(${i * 30 + t * 30})`} />)}{ra(3, (i) => <g key={i} transform={`translate(${md(i * 0.36 + t) * 2300 - 200} ${120 + i * 90})`}><path d={cd(230, 80, 5, i + 3)} fill="#fff" />{wb(cd(230, 80, 5, i + 3), '#7fb0d9', 7, 2)}</g>)}
    <path d="M0 930H1920V1080H0Z" fill="#b5e08a" />{sc(-20, 936, 1960, 160, 14, '#57a845', 15)}<Hs x={290} c="#ffb3c0" r="#e2486b" f={1} /><Hs x={1630} c="#ffe08a" r="#3f8fd9" f={-1} />
    {wb(pg(str, false), '#3b3550', 5, 2)}<Cn x={A[0]} f={1} w={wa} /><Cn x={B[0]} f={-1} w={wb2} />
    {[[1, 0], [-1, 0.5]].map(([d, o], k) => { const q = md(t * 2 + o) * 1.5 - 0.25; if (q < 0.03 || q > 0.97) return null; const x = d > 0 ? lp(A[0], B[0], q) : lp(B[0], A[0], q); return <g key={k} transform={`translate(${x} ${470 + Math.sin(Math.PI * q) * -20}) rotate(${wave(t, 8) * 6})`}>{k ? <><path d="M0 22C-34 -4 -22 -28 -7 -24C-2 -23 0 -18 0 -14C0 -18 2 -23 7 -24C22 -28 34 -4 0 22Z" fill="#ff6b5e" />{wb('M0 22C-34 -4 -22 -28 -7 -24C-2 -23 0 -18 0 -14C0 -18 2 -23 7 -24C22 -28 34 -4 0 22Z', '#3b3550', 5, 2)}</> : <><path d="M0 -30L9 -9L32 -8L14 7L20 30L0 17L-20 30L-14 7L-32 -8L-9 -9Z" fill="#ffd23f" />{wb('M0 -30L9 -9L32 -8L14 7L20 30L0 17L-20 30L-14 7L-32 -8L-9 -9Z', '#3b3550', 5, 2)}</>}</g>; })}
    {ra(15, (i) => { const x = 560 + i * 58, y = 980 + (i * 43 % 70); return <g key={i}>{wb(`M${x} ${y + 40}V${y}`, '#2f7a35', 5, 2)}<circle cx={x + wave(t, 2, i * 0.1) * 4} cy={y} r={13} fill={['#ff6b5e', '#ffd23f', '#b46be0'][i % 3]} /></g>; })}
  </Sv><Gr a={0.3} n={56000} c={['#fbf7ec', '#fbf7ec', '#00000000']} s={2.6} /></>; };
