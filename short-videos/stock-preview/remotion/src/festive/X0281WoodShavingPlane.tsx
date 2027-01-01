import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** ketam kayu menyerut papan di bengkel mainan | menyerut, serutan bergulung | bangku bengkel | sisi | woodcut dua ton | kayu, hitam | atas */
export const X0281WoodShavingPlane: React.FC = () => {
  const t = useT();
  const s = 0.5 - 0.5 * Math.cos(TAU * 2 * t), fw = Math.sin(TAU * 2 * t) > 0, cut = fr(t * 2), x = lp(560, 1260, s), L = cut < 0.5 ? cut * 2 : 1, by = 700, c1 = '#2a150c', c2 = '#e9b06a', c3 = '#f6e2bd';
  const curl = (x0: number, y0: number, l: number, n: number) => { const T = 1.1 + l * 2.6; return N(50).map((i) => { const u = (i / 49), a = -0.4 - u * TAU * T, r = (20 + 62 * l) * (1 - u * 0.72); const cx = x0 - 30 - 62 * l, cy = y0 - 40 - 74 * l; return [cx + r * Math.cos(a) + 18 * n, cy + r * Math.sin(a)]; }); };
  const cp = curl(x + 8, by - 150, L, 0), fo = cut < 0.5 ? 1 : 1 - seg(cut, 0.5, 0.66), fl = cut > 0.5 ? seg(cut, 0.5, 0.95) : 0;
  return <Sv bg="#f6e2bd"><defs><clipPath id="d"><circle cx={960} cy={430} r={400} /></clipPath></defs><g clipPath="url(#d)"><circle cx={960} cy={430} r={400} fill="#eec48a" />{N(40).map((i) => <path key={i} d={`M540 ${40 + i * 20}H1380`} stroke="#d99a50" strokeWidth={2 + i * 0.22} />)}</g>
    <g transform="translate(0 30)">{[[190, 0], [330, 1], [1560, 2], [1700, 0], [1820, 1]].map(([px, k], i) => <g key={i} transform={`translate(${px} 250)`} stroke={c1} strokeWidth={8} strokeLinejoin="round"><path d="M0 -40V0" />{k === 0 ? <path d="M-34 0H34V60H10V230H-10V60H-34Z" fill={c2} /> : k === 1 ? <path d="M-14 0H14V120L26 220H-26L-14 120Z" fill={c2} /> : <path d="M-40 0H40L28 60H-28ZM-10 60H10V200L0 240L-10 200Z" fill={c2} />}{N(4).map((q) => <path key={q} d={`M-8 ${80 + q * 30}h16`} strokeWidth={4} />)}</g>)}<path d="M100 240H440M1480 240H1900" stroke={c1} strokeWidth={14} strokeLinecap="round" /></g>
    <rect y={by + 90} width={W} height={120} fill={c1} /><rect y={by + 90} width={W} height={18} fill={c2} /><path d="M120 910V1080H300V910M1620 910V1080H1800V910" fill={c1} />{N(7).map((i) => <path key={i} d={P(N(49).map((q) => [q * 40, by + 124 + i * 12 + 3 * Math.sin(q * 0.7 + i * 2)]), false)} stroke="#a8622c" strokeWidth={3} fill="none" />)}
    <g stroke={c1} strokeWidth={9} strokeLinejoin="round"><path d={`M300 ${by}H1620V${by + 90}H300Z`} fill={c2} />{N(6).map((i) => <path key={i} d={P(N(34).map((q) => [310 + q * 40, by + 20 + i * 12 + 4 * Math.sin(q * 0.5 + i * 1.3) * (i % 2 ? 1 : -1)]), false)} strokeWidth={3} fill="none" />)}<path d={`M1500 ${by + 44}q40 -24 70 0q-30 24 -70 0z`} strokeWidth={4} fill={c3} /><path d={`M1640 ${by + 90}V${by - 10}H1720V${by + 90}Z`} fill={c3} /></g>
    {fo > 0.01 && L > 0.02 && <g opacity={fo} fill="none" strokeLinecap="round"><g transform={`translate(${-120 * fl} ${-60 * Math.sin(fl * 3) + 120 * fl * fl}) rotate(${-90 * fl} ${x - 60} ${by - 220})`}><path d={P(cp, false)} stroke={c1} strokeWidth={34} /><path d={P(cp, false)} stroke={c3} strokeWidth={20} /><path d={P(cp, false)} stroke="#d99a50" strokeWidth={4} /></g></g>}
    <g transform={`translate(${x} ${by - (fw ? 0 : 14 * Math.sin(s * Math.PI))})`} stroke={c1} strokeWidth={9} strokeLinejoin="round"><path d="M-240 0V-84Q-236 -106 -200 -106H-60L-20 -60L30 -106H240Q280 -100 290 -50V0Z" fill="#c7772f" />{N(5).map((i) => <path key={i} d={`M-226 ${-18 - i * 16}H${-70 + i * 4}M60 ${-18 - i * 16}H${280 - i * 6}`} strokeWidth={3.5} />)}<path d="M-34 -10L40 -190L74 -178L6 -4Z" fill={c3} /><path d="M20 -100L66 -84" strokeWidth={6} /><path d="M-190 -106Q-210 -210 -150 -230Q-110 -232 -126 -190Q-140 -150 -112 -106Z" fill="#a8531f" /><path d="M180 -106Q160 -150 196 -170Q240 -170 226 -130L222 -106Z" fill="#a8531f" /></g>
    {N(9).map((i) => { const a = i * 1.7, px = 380 + ((i * 271) % 1180), q = by + 88 + (i % 3) * 3; return <path key={i} d={P(N(20).map((k) => { const u = k / 19, r = 26 * (1 - u * 0.7); return [px + r * Math.cos(a + u * 9), q - 20 + r * Math.sin(a + u * 9)]; }), false)} stroke={c1} strokeWidth={10} fill="none" />; })}{N(9).map((i) => { const a = i * 1.7, px = 380 + ((i * 271) % 1180), q = by + 88 + (i % 3) * 3; return <path key={i} d={P(N(20).map((k) => { const u = k / 19, r = 26 * (1 - u * 0.7); return [px + r * Math.cos(a + u * 9), q - 20 + r * Math.sin(a + u * 9)]; }), false)} stroke={c3} strokeWidth={5} fill="none" />; })}
  </Sv>;
};
