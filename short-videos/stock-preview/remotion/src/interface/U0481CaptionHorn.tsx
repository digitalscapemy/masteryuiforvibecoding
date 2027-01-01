// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** corong gramofon mengeluarkan bar kapsyen | piring berputar, bar mengalir dari corong | bilik | sisi | kolaj vintaj | sepia, teal | atas */
export const U0481CaptionHorn: React.FC = () => {
  const t = useT();
  const bar = (j) => A(7, (i) => { const r = mulberry32(j * 11 + i), u = fr(i / 7 + t + j * 0.05), s = u, w = (90 + r() * 120) * (0.35 + 0.65 * ss(0, 0.35, s)), x = 800 + 1180 * s, y = 330 + (j - 1.5) * (34 + 92 * ss(0, 0.5, s)) + 14 * Math.sin(TAU * (t * 2 + s + j * 0.2)), h = 20 + 26 * ss(0, 0.4, s), c = ['#1f6f70', '#c9502f', '#2b2420', '#e0a63a'][(i + j) % 4]; return <g key={`${j}${i}`} opacity={Math.min(1, s * 14)}><rect x={x + 6} y={y + 8} width={w} height={h} rx={h * 0.3} fill="#5a4630" opacity={0.25} /><rect x={x} y={y} width={w} height={h} rx={h * 0.3} fill={c} /></g>; });
  return (
    <AbsoluteFill style={{background: '#eadcc0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="ht" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><circle cx="6" cy="6" r="2.6" fill="#2b2420" opacity=".3" /></pattern><pattern id="pp" width="160" height="160" patternUnits="userSpaceOnUse">{A(34, (i) => <path key={i} d={`M${(i * 61) % 160} ${(i * 43) % 160}l${8 - i % 9} ${i % 4}`} stroke="#8a6f44" strokeWidth="1.3" opacity=".25" />)}</pattern><LG id="hn" h c="#8a5a20,#e9bd62,#b8812f" /><LG id="wd" c="#8a4f2a,#5e3218" /></defs>
        <rect width={W} height={H} fill="#eadcc0" /><path d="M0 0H760L640 1080H0Z" fill="#dcc79f" /><circle cx={470} cy={470} r={390} fill="#1f6f70" /><circle cx={470} cy={470} r={390} fill="url(#ht)" /><path d="M0 900L1920 850V1080H0Z" fill="#c9502f" /><path d="M0 900L1920 850V1080H0Z" fill="url(#ht)" opacity={0.6} />
        {[3, 0, 2, 1].map((j) => bar(j))}
        <g transform={`translate(0 ${3 * wave(t, 4)})`}><path d="M500 640Q520 480 640 420L860 180Q900 330 850 500L660 480Q580 530 560 650Z" fill="#fff8e8" stroke="#fff8e8" strokeWidth={26} strokeLinejoin="round" /><path d="M500 640Q520 480 640 420L860 180Q900 330 850 500L660 480Q580 530 560 650Z" fill="url(#hn)" />{A(6, (i) => <path key={i} d={`M${632 + i * 5} ${424 + i * 11}L${866 + (i < 3 ? i * 8 : (5 - i) * 8)} ${190 + i * 62}`} stroke="#7a4d16" strokeWidth={4} opacity={0.55} />)}<ellipse cx={862} cy={342} rx={44} ry={166} fill="#5c3810" transform="rotate(-3 862 342)" /><ellipse cx={862} cy={342} rx={44} ry={166} fill="none" stroke="#f4d58a" strokeWidth={10} transform="rotate(-3 862 342)" /></g>
        <path d="M190 760H750V940H190Z" fill="#fff8e8" stroke="#fff8e8" strokeWidth={26} strokeLinejoin="round" /><path d="M190 760H750V930H190Z" fill="url(#wd)" /><path d="M170 740H770V780H170Z" fill="#a5653a" /><path d="M170 926H770V952H170Z" fill="#a5653a" />{[0, 1, 2].map((i) => <rect key={i} x={220 + i * 176} y={804} width={150} height={96} rx={10} fill="none" stroke="#c98a56" strokeWidth={6} />)}
        <ellipse cx={440} cy={716} rx={230} ry={54} fill="#14110f" /><g>{[200, 170, 140, 112].map((r) => <ellipse key={r} cx={440} cy={712} rx={r} ry={r * 0.235} fill="none" stroke="#4a423c" strokeWidth={3} />)}{[0, 1].map((i) => { const a = TAU * (t * 5 + i / 2); return <path key={i} d={`M${440 + 80 * Math.cos(a)} ${712 + 19 * Math.sin(a)}L${440 + 220 * Math.cos(a)} ${712 + 51 * Math.sin(a)}`} stroke="#8d8178" strokeWidth={10} opacity={0.6} strokeLinecap="round" />; })}<ellipse cx={440} cy={712} rx={74} ry={17} fill="#c9502f" /><ellipse cx={440} cy={710} rx={9} ry={4} fill="#fff8e8" /></g>
        <path d={`M530 650Q520 690 560 ${702 + 2 * wave(t, 8)}`} stroke="#8a5a20" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={560} cy={700} r={17} fill="#e9bd62" /><g transform={`translate(770 850) rotate(${360 * t * 3})`}><path d="M0 0L46 0V34" stroke="#3a2a1c" strokeWidth={12} fill="none" strokeLinejoin="round" /><circle cx={46} cy={40} r={13} fill="#c9502f" /></g>
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
