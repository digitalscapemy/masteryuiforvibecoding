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

/** plag gergasi dan soket bertemu dengan cahaya. */
export const U0765PlugSocketSpark: React.FC = () => { const t = useT(); const c = hold(t, 0.1, 0.24, 0.62, 0.78), on = c > 0.995 ? 1 : 0, bp = pulse(t, 0.245, 0.03) * 16, d = lp(230, 0, c), K = '#17171c', cy = 540; const wv = (x: N, s: N) => `M${x} ${cy}` + ra(16, (i) => `L${x + s * (i + 1) * 60} ${cy + Math.sin(TAU * (t * 2 - i * 0.12)) * 30 * Math.min(1, i / 4)}`).join('');
  return <Sv bg="#ffcf1f">{ra(24, (i) => <path key={i} d={pg([[960, cy], [960 + Math.cos(i / 24 * TAU + t * TAU / 12) * 1500, cy + Math.sin(i / 24 * TAU + t * TAU / 12) * 1500], [960 + Math.cos((i + 0.5) / 24 * TAU + t * TAU / 12) * 1500, cy + Math.sin((i + 0.5) / 24 * TAU + t * TAU / 12) * 1500]])} fill="#ffdd5a" opacity={0.25 + c * 0.75} />)}{on ? ra(3, (i) => { const q = md(t * 4 + i / 3); return <circle key={i} cx={960} cy={cy} r={200 + q * 700} fill="none" stroke="#fff" strokeWidth={26 * (1 - q)} opacity={(1 - q) * 0.9} />; }) : null}
    {[[-1, '#2a5cff'], [1, '#ff4f5e']].map(([s, col], k) => { const X = 960 + (s as N) * (d + 8 - bp); return <g key={k}><path d={wv(X + (s as N) * 420, s as N)} stroke={K} strokeWidth={70} fill="none" strokeLinecap="round" /><path d={wv(X + (s as N) * 420, s as N)} stroke="#fff" strokeWidth={44} fill="none" strokeLinecap="round" />{on ? <path d={wv(X + (s as N) * 420, s as N)} stroke={col as string} strokeWidth={22} fill="none" strokeDasharray="60 90" strokeDashoffset={(s as N) * 150 * 6 * t} strokeLinecap="round" /> : null}</g>; })}
    <g transform={`translate(${960 + d + 8 - bp} ${cy})`}><path d="M0 -190H200Q330 -190 330 -60H430V60H330Q330 190 200 190H0Z" fill="#ff4f5e" stroke={K} strokeWidth={22} strokeLinejoin="round" /><rect x={0} y={-190} width={54} height={380} fill={K} />{[-88, 88].map((y) => <rect key={y} x={-4} y={y - 30} width={150} height={60} rx={12} fill={K} />)}<path d="M90 -140H200Q262 -140 276 -80" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" /><path d="M230 -40l-36 48h34l-18 44l60 -64h-36l20 -28Z" fill="#fff" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /></g>
    <g transform={`translate(${960 - d - 8 + bp} ${cy})`}>{[-88, 88].map((y) => <rect key={y} x={-20} y={y - 22} width={lp(160, 130, c)} height={44} rx={9} fill="#dfe5f2" stroke={K} strokeWidth={17} />)}<path d="M0 -190H-200Q-330 -190 -330 -60H-430V60H-330Q-330 190 -200 190H0Z" fill="#2a5cff" stroke={K} strokeWidth={22} strokeLinejoin="round" /><rect x={-54} y={-190} width={54} height={380} fill={K} /><path d="M-100 -140H-200Q-262 -140 -276 -80" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" /><path d="M-250 -34L-284 0L-250 34M-180 -34L-146 0L-180 34M-206 -46L-224 46" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    {on ? ra(12, (i) => { const a = i / 12 * TAU + 0.26, q = md(t * 6 + (i % 3) / 3); return <path key={i} d={`M${Math.cos(a) * (230 + q * 90)} ${Math.sin(a) * (230 + q * 90)}l${Math.cos(a) * 74} ${Math.sin(a) * 74}`} transform={`translate(960 ${cy})`} stroke={K} strokeWidth={22 * (1 - q * 0.6)} strokeLinecap="round" opacity={1 - q} />; }) : null}{!on && c > 0.55 && ra(3, (i) => <path key={i} d={`M${960 - d + 130} ${cy - 88 + i * 88}l${d * 0.3} -26l${d * 0.2} 44l${d * 0.3} -30`} stroke="#fff" strokeWidth={13} fill="none" strokeLinejoin="round" opacity={wave(t, 40, i * 0.3) > 0 ? 1 : 0} />)}
  </Sv>; };
