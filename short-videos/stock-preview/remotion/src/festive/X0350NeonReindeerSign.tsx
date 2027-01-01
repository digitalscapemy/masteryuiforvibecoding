import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** papan neon rusa melompat | tiub menyala bergilir tiga pose | dinding bata | depan | neon | merah jambu, biru | kiri */
export const X0350NeonReindeerSign: React.FC = () => {
  const t = useT();
  const n = 3, st = Math.floor(t * 12) % n, fk = Math.floor(t * 120), on = (c: number) => (c ? 1 : 0.1) * (fk % 97 === 40 ? 0.5 : 1);
  const PO = ['M-170 60Q-180 -30 -80 -40H40Q110 -46 140 -130L170 -160L230 -144L216 -116L176 -106Q160 -20 90 20Q-20 50 -110 40L-150 110L-210 140M-90 42L-120 120L-170 160M90 20L150 60L220 50M70 28L120 90L190 96', 'M-180 20Q-170 -60 -70 -60H40Q110 -66 140 -150L170 -180L230 -164L216 -136L176 -126Q160 -40 90 0Q-20 30 -110 20L-180 40L-250 30M-100 24L-160 70L-230 76M90 0L170 -10L240 -40M70 8L150 30L220 10', 'M-170 0Q-180 -80 -80 -84H40Q110 -90 140 -170L170 -200L230 -184L216 -156L176 -146Q160 -60 90 -20Q-20 10 -110 4L-120 80L-80 130M-90 4L-70 90L-20 130M90 -20L100 60L60 110M70 -12L60 80L10 110'], AN = [-130, -150, -170].map((y) => `M160 ${y - 30}Q120 ${y - 90} 160 ${y - 150}M140 ${y - 80}L96 ${y - 104}M150 ${y - 112}L196 ${y - 150}M182 ${y - 26}Q206 ${y - 80} 256 ${y - 100}M208 ${y - 72}L204 ${y - 128}`);
  const Tb = (d: string, c: string, o: number, k: string, w = 11) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#1a1420" strokeWidth={w + 6} opacity={0.7} transform="translate(7 11)" />{o > 0.2 ? <><path d={d} stroke={c} strokeWidth={w * 5} opacity={0.07 * o} /><path d={d} stroke={c} strokeWidth={w * 3} opacity={0.14 * o} /><path d={d} stroke={c} strokeWidth={w * 1.7} opacity={0.5 * o} /><path d={d} stroke={mix(c, '#ffffff', 0.72)} strokeWidth={w * 0.8} opacity={o} /></> : <path d={d} stroke={mix(c, '#2a2030', 0.72)} strokeWidth={w * 0.8} />}</g>;
  const sf = (r: number) => N(6).map((i) => { const a = (i * Math.PI) / 3, p = (q: number, b: number) => `${(q * Math.cos(a + b)).toFixed(1)} ${(q * Math.sin(a + b)).toFixed(1)}`; return `M0 0L${p(r, 0)}M${p(r * 0.55, 0)}L${p(r * 0.82, 0.32)}M${p(r * 0.55, 0)}L${p(r * 0.82, -0.32)}`; }).join('');
  return <Sv bg="#1c1422"><defs><R id="g1" u x={1290} y={500} r={900} s="0 #ff4fa0 .36, .5 #a03fd0 .16, 1 #000 0" /><R id="v" x={0.66} y={0.45} r={0.9} s=".2 #000 0, 1 #000 .7" /></defs>{N(16).map((j) => N(14).map((i) => <rect key={`${i}${j}`} x={i * 148 - (j % 2) * 74} y={j * 70} width={142} height={64} rx={4} fill={['#3a2634', '#33202e', '#422c3a', '#2f1d2b', '#3d2836'][(i * 3 + j * 7) % 5]} />))}<rect width={W} height={H} fill="url(#g1)" opacity={0.85 + 0.15 * (st === 1 ? 1 : 0.4)} /><rect width={W} height={H} fill="url(#v)" />
    <path d="M1290 0V120M1000 0V200M1580 0V200" stroke="#120c18" strokeWidth={6} /><g transform="translate(1290 560)">{N(3).map((i) => <g key={i} transform={`translate(${(i - 1) * 90} ${(1 - i) * -40 + [70, -40, 50][i]}) scale(1.16)`}>{Tb(PO[i], ['#ff4f9a', '#b06fff', '#3fc8ff'][i], on(st === i ? 1 : 0), `p${i}`)}{Tb(AN[i], '#ffd25e', on(st === i ? 1 : 0), `a${i}`, 8)}</g>)}</g>
    {[[900, 250, 80, 0], [1690, 300, 66, 1], [960, 860, 56, 2], [1720, 800, 74, 0], [1310, 150, 60, 1]].map(([x, y, r, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 11})`}>{Tb(sf(r), '#5fd8ff', on((Math.floor(t * 6) + k) % 3 ? 1 : 0), `s${i}`, 6)}</g>)}{Tb('M940 960Q1110 910 1290 950T1640 940', '#3fe0b0', on(1), 'gr', 10)}
    <Snow p={fall(t, 6, 50)} o={0.5} />
  </Sv>;
};
