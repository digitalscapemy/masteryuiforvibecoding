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

/** dua set jadual bergabung jadi kawasan bersama. */
export const U0755JoinOverlap: React.FC = () => { const t = md(useT() + 0.35); const k = 0.5 - 0.5 * Math.cos(TAU * t), d = lp(400, 190, k), R = 330, cx = 960, cy = 540, B = '#2a53c9', O = '#ff7a3a', P = '#f6eedd', M = '#5a2a5f'; const ang = Math.acos(Math.min(1, d / R)), yy = Math.sqrt(Math.max(0, R * R - d * d)); const lens = d < R ? `M${cx} ${cy - yy}A${R} ${R} 0 0 1 ${cx} ${cy + yy}A${R} ${R} 0 0 1 ${cx} ${cy - yy}Z` : ''; const rows = (x: N, c: string, s: N) => ra(6, (i) => { const y = -175 + i * 70, w = 2 * Math.sqrt(Math.max(0, (R - 50) ** 2 - y * y)) * 0.62, X = x - s * 44; return <g key={i}><rect x={X - w / 2} y={cy + y - 19} width={w} height={38} rx={6} fill={c} opacity={0.95} />{ra(3, (q) => <rect key={q} x={X - w / 2 + 14 + q * w / 3} y={cy + y - 6} width={w / 3 - 30} height={12} rx={6} fill={P} opacity={(i * 3 + q + Math.floor(t * 12)) % 7 === 0 ? 1 : 0.6} />)}</g>; });
  return <><Sv bg={P}><defs><pattern id="a" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="7.5" cy="7.5" r="4.5" fill={B} /></pattern><pattern id="b" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(65)"><circle cx="7.5" cy="7.5" r="4.5" fill={O} /></pattern><clipPath id="c">{lens && <path d={lens} />}</clipPath></defs>{ra(13, (i) => <path key={i} d={`M${i * 160} 0V1080`} stroke={B} strokeWidth={2} opacity={0.14} />)}<circle cx={190} cy={170} r={80} fill="url(#b)" /><path d="M1640 830h180v180h-180Z" fill="url(#a)" /><path d="M120 860q40 -50 80 0t80 0t80 0" stroke={O} strokeWidth={14} fill="none" strokeDasharray="1 24" strokeLinecap="round" strokeDashoffset={-25 * 6 * t} /><path d="M1620 200l60 -60l60 60l-60 60Z" fill={O} transform={`rotate(${t * 90} 1680 200)`} />
    <circle cx={cx - d + 8} cy={cy + 7} r={R} fill={B} opacity={0.22} /><circle cx={cx - d} cy={cy} r={R} fill="url(#a)" /><circle cx={cx - d} cy={cy} r={R} fill="none" stroke={B} strokeWidth={9} /><circle cx={cx + d + 8} cy={cy - 6} r={R} fill={O} opacity={0.22} /><circle cx={cx + d} cy={cy} r={R} fill="url(#b)" /><circle cx={cx + d} cy={cy} r={R} fill="none" stroke={O} strokeWidth={9} />{rows(cx - d, B, 1)}{rows(cx + d, O, -1)}
    {lens && <><path d={lens} fill={M} /><g clipPath="url(#c)">{ra(7, (i) => <g key={i} opacity={cl(k * 2 - 0.8)}><rect x={cx - 110} y={cy - 222 + i * 68} width={220} height={38} rx={6} fill={P} /><rect x={cx - 92} y={cy - 209 + i * 68} width={54} height={12} rx={6} fill={B} /><rect x={cx - 26} y={cy - 209 + i * 68} width={50} height={12} rx={6} fill={M} /><rect x={cx + 36} y={cy - 209 + i * 68} width={54} height={12} rx={6} fill={O} /></g>)}</g><path d={lens} fill="none" stroke={P} strokeWidth={6} strokeDasharray="18 14" strokeDashoffset={-32 * 5 * t} /></>}
  </Sv><Gr a={0.25} n={46000} c={[P, P, M]} s={2.1} /></>; };
