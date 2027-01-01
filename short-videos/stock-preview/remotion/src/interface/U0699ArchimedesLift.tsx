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

/** skru Archimedes mengangkat bola data ke tangki atas. */
export const U0699ArchimedesLift: React.FC = () => { const t = useT(); const K = '#3a2a1a', A = -28 * Math.PI / 180, L = 1150, x0 = 420, y0 = 880, P = (u: N, v: N) => [x0 + Math.cos(A) * u - Math.sin(A) * v, y0 + Math.sin(A) * u + Math.cos(A) * v]; const n = 9, pit = L / n, ph = md(t * 6); const C = ['#4fb3e8', '#7fd0c0', '#ffb84a']; const Sp: React.FC<{x: N; y: N; c: string; r?: N}> = ({x, y, c, r = 30}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={mx(c, '#1a2a3a', 0.25)} /><circle r={r * 0.9} cx={-2} cy={-3} fill={c} /><circle r={r * 0.3} cx={-r * 0.34} cy={-r * 0.38} fill="#fff" opacity={0.85} /></g>;
  return <><Sv bg="#ecdcb4"><defs><LG id="w" c={['#d9a45f', '#a8713a']} /><RG id="g" c="#4fb3e8" a={0.5} /></defs>{ra(24, (i) => <path key={i} d={`M${i * 80} 0V1080M0 ${i * 80}H1920`} stroke="#d9c48f" strokeWidth={2} />)}
    <path d="M0 960H900V1080H0Z" fill="#b98a4f" stroke={K} strokeWidth={8} /><path d="M100 800V1000H640V800" fill="#8fc6d9" stroke={K} strokeWidth={12} opacity={0.0} /><path d="M90 820H600V1010H90Z" fill="#9fd0dc" opacity={0.6} /><path d="M80 790V1020H610V790" fill="none" stroke={K} strokeWidth={16} />{ra(15, (i) => <Sp key={i} x={134 + (i % 5) * 62 + (Math.floor(i / 5) % 2) * 30} y={990 - Math.floor(i / 5) * 52 + wave(t, 2, i * 0.17) * 3} c={C[i % 3]} />)}
    <path d={pg([P(-60, 20), P(-60, 92), P(L + 50, 92), P(L + 50, 20)])} fill="url(#w)" stroke={K} strokeWidth={9} /><path d={pg([P(-90, -10), P(L + 110, -10), P(L + 110, 10), P(-90, 10)])} fill="#8a5a2c" stroke={K} strokeWidth={6} />
    {ra(n + 1, (i) => { const u = (i - 1 + ph) * pit + pit * 0.5, q = u / L; return q > -0.02 && q < 1.0 && <g key={'s' + i} opacity={Math.min(1, (q + 0.02) * 20)}>{(() => { const p = P(u + 30, 32); return <Sp x={p[0]} y={p[1]} c={C[md(i - Math.floor(t * 6), 3)]} />; })()}</g>; })}
    {ra(n + 1, (i) => { const u = (i - 1 + ph) * pit; if (u < -30 || u > L) return null; const hh = 84; return <g key={i}><path d={pg(ra(17, (k) => { const a = k / 16 * Math.PI, z = P(u + (k / 16) * pit * 0.5 - 6, -Math.cos(a) * hh); return z; }), false)} stroke={K} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={pg(ra(17, (k) => { const a = k / 16 * Math.PI, z = P(u + (k / 16) * pit * 0.5 - 6, -Math.cos(a) * hh); return z; }), false)} stroke="#d9a45f" strokeWidth={17} fill="none" strokeLinecap="round" /></g>; })}
    <g transform={`translate(${P(-80, 0).join(' ')})`}><circle r={80} fill="url(#w)" stroke={K} strokeWidth={10} /><g transform={`rotate(${t * 360 * 2})`}>{ra(3, (i) => <path key={i} d="M0 -74V74" stroke={K} strokeWidth={9} transform={`rotate(${i * 60})`} />)}<circle cy={-54} r={15} fill="#4fb3e8" stroke={K} strokeWidth={6} /></g><circle r={18} fill="#ecdcb4" stroke={K} strokeWidth={8} /></g>
    <path d="M1470 430H1880V800H1470Z" fill="#9fd0dc" opacity={0.45} /><path d="M1450 400V810H1890V400" stroke={K} strokeWidth={16} fill="none" />{ra(24, (i) => <Sp key={i} x={1502 + (i % 6) * 64 + (Math.floor(i / 6) % 2) * 26} y={776 - Math.floor(i / 6) * 54 + wave(t, 2, i * 0.13) * 2} c={C[(i * 2) % 3]} />)}{ra(3, (i) => { const q = md(i / 3 + t * 6), p = P(L + 30, 32); return <Sp key={i} x={p[0] + q * 170} y={p[1] + q * 20 + q * q * 130} c={C[i]} r={30 * Math.min(1, (1 - q) * 6)} />; }).slice(0, 1)}<path d="M1500 818V1080M1840 818V1080" stroke={K} strokeWidth={24} /><path d="M1500 1040L1840 860" stroke={K} strokeWidth={12} /><path d="M980 650V1080M940 1080L980 820L1020 1080" stroke={K} strokeWidth={16} fill="none" />
    <path d="M700 240Q820 130 960 190" stroke={K} strokeWidth={7} fill="none" strokeDasharray="18 12" strokeDashoffset={-30 * 4 * t} /><path d="M940 160L972 194L926 208" stroke={K} strokeWidth={7} fill="none" /><g transform="translate(620 300)">{ra(3, (i) => <rect key={i} x={-130} y={-60 + i * 26} width={[150, 110, 130][i]} height={10} rx={5} fill={K} opacity={0.45} />)}</g>
  </Sv><Gr a={0.12} s={2.2} n={34000} /></>; };
