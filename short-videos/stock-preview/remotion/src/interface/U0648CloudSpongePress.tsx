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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** span awan diperah mengeluarkan titis data ke kiub ais. */
export const U0648CloudSpongePress: React.FC = () => { const t = useT() + 0.11; const s = Math.pow(0.5 - 0.5 * Math.cos(TAU * t * 2), 1.4), K = '#14141c'; const drops = ra(12, (i) => { const p = md(t * 2 - 0.42 - (i % 4) * 0.035) , x = 430 + i * 76; return {p, x}; });
  return <><Sv bg="#ffdb2e"><defs><pattern id="h" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="13" cy="13" r="6" fill="#ff9f1c" /></pattern><pattern id="b" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="9" cy="9" r="5" fill="#21b7e8" /></pattern></defs>{ra(20, (i) => <path key={i} d={pg([[850, 470], [850 + Math.cos(i / 20 * TAU) * 1900, 470 + Math.sin(i / 20 * TAU) * 1900], [850 + Math.cos((i + 0.5) / 20 * TAU) * 1900, 470 + Math.sin((i + 0.5) / 20 * TAU) * 1900]])} fill="url(#h)" opacity={0.75} />)}
    <path d="M0 900H1920V1080H0Z" fill="#ff5a4e" stroke={K} strokeWidth={10} />
    {drops.map((d, i) => d.p < 0.34 && <path key={i} d="M0 -44C20 -10 26 2 26 14A26 26 0 0 1 -26 14C-26 2 -20 -10 0 -44Z" fill="#21b7e8" stroke={K} strokeWidth={7} transform={`translate(${d.x} ${600 + (d.p / 0.34) ** 2 * 220}) scale(${Math.min(1, d.p * 14)})`} />)}
    <g><path d="M370 820H1330L1290 960H410Z" fill="#fff" stroke={K} strokeWidth={10} strokeLinejoin="round" />{ra(12, (i) => { const k = drops[i].p, f = 0.55 + 0.45 * (k > 0.34 ? 1 - 0.3 * seg(k, 0.7, 1) * 1.5 : 0.1 + k * 0); const g = k > 0.34 ? 1 - seg(k, 0.72, 1) : 0; return <g key={i} transform={`translate(${398 + i * 75} 834)`}><rect width={64} height={64} rx={9} fill="#cfd6e2" stroke={K} strokeWidth={7} /><rect x={5} y={59 - 54 * g} width={54} height={54 * g} rx={5} fill="#21b7e8" /><path d="M14 18h16" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={g} /></g>; })}</g>
    <g transform={`translate(850 600) scale(${1 + s * 0.13} ${1 - s * 0.36})`}><path d={cd(900, 380, 7, 16)} fill="#fff" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d={cd(900, 380, 7, 16)} fill="url(#b)" opacity={0.55} transform="scale(.93 .5)" />{ra(11, (i) => <ellipse key={i} cx={-320 + i * 64} cy={-70 - (i * 53 % 170)} rx={20 + i % 3 * 9} ry={14 + i % 3 * 6} fill="#bfe9f7" stroke={K} strokeWidth={6} />)}</g>
    <g transform={`translate(850 ${600 - 380 * (1 - s * 0.36) * 1.12 - 20})`}><rect x={-50} y={-420} width={100} height={390} fill="#ff5a4e" stroke={K} strokeWidth={10} /><path d="M-50 -340H50M-50 -260H50M-50 -180H50M-50 -100H50" stroke={K} strokeWidth={7} /><rect x={-330} y={-50} width={660} height={56} rx={14} fill="#ff5a4e" stroke={K} strokeWidth={10} /><path d="M-300 -32H120" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>
    {[1, -1].map((q) => <g key={q} opacity={s}>{ra(3, (i) => <path key={i} d={`M${850 + q * (560 + s * 30)} ${420 + i * 70}l${q * 80} ${(i - 1) * 34}`} stroke={K} strokeWidth={14} strokeLinecap="round" />)}</g>)}
  </Sv></>; };
