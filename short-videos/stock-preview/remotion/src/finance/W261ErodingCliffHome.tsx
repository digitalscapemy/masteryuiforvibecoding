import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lukisan palet: rumah di hujung tebing, ombak memukul kaki tebing dan ketulan batu gugur ke laut. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const DAB = (seed: number, n: number, f: (r: () => number) => {x: number; y: number; a: number; l: number; w: number; c: string}) => many(seed, n, (r) => f(r));
const pk = (a: string[], v: number) => a[Math.floor(v * a.length) % a.length];
const SKY = DAB(3, 260, (r) => { const y = r() * 640; return {x: r() * W, y, a: -14 + r() * 20, l: 90 + r() * 190, w: 18 + r() * 34, c: y < 220 ? pk(['#34506e', '#44648a', '#2a4260', '#5a7a9a'], r()) : y < 420 ? pk(['#7f98ac', '#a3b3b8', '#5f7f9a', '#c2bfae'], r()) : pk(['#d9c39a', '#e8d2a4', '#b9b49e', '#f0ddb4'], r())}; });
const CLF = (y: number) => 1010 + Math.sin(y / 60) * 26 + Math.sin(y / 23) * 10 - (y > 760 ? (y - 760) * 0.36 : 0);
const RCK = DAB(7, 300, (r) => { const y = 560 + r() * 530, x = -30 + Math.pow(r(), 0.8) * (CLF(y) - 10); return {x, y, a: 66 + r() * 40, l: 40 + r() * 90, w: 16 + r() * 26, c: x > CLF(y) - 150 ? pk(['#6b4a34', '#8a5f3c', '#54382a'], r()) : pk(['#b98a52', '#d0a262', '#a3733f', '#8a5f3c', '#e0b878'], r())}; });
const GRS = DAB(9, 150, (r) => ({x: r() * 1030 - 20, y: 520 + r() * 46, a: -30 + r() * 60, l: 22 + r() * 40, w: 9 + r() * 12, c: pk(['#6f8a3a', '#8fa04a', '#55702e', '#b8b05a'], r())}));
const SEA = many(12, 230, (r) => ({x: r() * W, y: 660 + Math.pow(r(), 1.2) * 420, l: 70 + r() * 150, w: 9 + r() * 15, p: r(), c: pk(['#1d4a66', '#2a6480', '#123850', '#3f8296', '#6fa8ae'], r()), k: r()}));
const SPR = many(5, 80, (r) => ({a: -Math.PI * (0.18 + r() * 0.6), v: 90 + r() * 280, s: 5 + r() * 15, q: r()}));
const FAL = [{x: 985, y: 575, s: 34, p: 0.12}, {x: 1000, y: 640, s: 22, p: 0.3}, {x: 960, y: 600, s: 27, p: 0.62}, {x: 1005, y: 690, s: 18, p: 0.8}];
const D: React.FC<{d: {x: number; y: number; a: number; l: number; w: number; c: string}}> = ({d}) => <path transform={`translate(${d.x} ${d.y}) rotate(${d.a})`} d={`M${-d.l / 2} ${-d.w * 0.3}Q0 ${-d.w * 0.7} ${d.l / 2} ${-d.w * 0.2}L${d.l / 2 - 8} ${d.w * 0.4}Q0 ${d.w * 0.6} ${-d.l / 2 + 5} ${d.w * 0.4}Z`} fill={d.c} />;
const STAT = <g><rect width={W} height={700} fill="#8fa3ae" />{SKY.map((d, i) => <D key={i} d={d} />)}</g>;
const CLI = <g><path d={pth([[-10, 540], ...seq(28).map((i) => [CLF(560 + i * 20), 540 + i * 20]), [-10, 1100]])} fill="#7a5434" />{RCK.map((d, i) => <D key={i} d={d} />)}<path d="M-10 530H1030Q1020 566 980 560T-10 575Z" fill="#6f8a3a" />{GRS.map((d, i) => <D key={i} d={d} />)}</g>;

export const W261ErodingCliffHome: React.FC = () => {
  const t = useT();
  const sm = (c: number) => { const u = fr(t - c); return u < 0.22 ? u / 0.22 : -1; };
  return (
    <AbsoluteFill style={{background: '#8fa3ae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {STAT}<circle cx={1500} cy={440} r={82} fill="#f7e6bc" /><path d="M1424 420Q1500 380 1576 424L1570 450Q1500 416 1430 450Z" fill="#fff6da" />
        <rect y={640} width={W} height={450} fill="#1d4a66" />{SEA.map((s, i) => <path key={i} transform={`translate(${s.x + wave(t, 1, s.p) * 46} ${s.y + wave(t, 2, s.p) * 9}) rotate(${wave(t, 1, s.p + 0.2) * 6})`} d={`M${-s.l / 2} 0Q${-s.l / 5} ${-s.w} 0 ${-s.w * 0.4}T${s.l / 2} 0Q0 ${s.w} ${-s.l / 2} 0Z`} fill={s.k > 0.9 ? '#e9efe6' : s.c} />)}
        {seq(7).map((i) => <path key={i} d={`M${1440 - i * 12} ${668 + i * 26}h${120 + (i * 37) % 60 + wave(t, 3, i * 0.2) * 30}q-60 14 -${120 + (i * 37) % 60} 0Z`} fill="#f0dcae" opacity={0.75 - i * 0.07} />)}
        {CLI}
        <g transform={`translate(806 540) rotate(${2.4 + wave(t, 2) * 0.35 + wave(t, 7) * 0.15})`}><path d="M-160 14L-166 -170L150 -176L158 8Z" fill="#e6d3ae" /><path d="M-160 14L-166 -170L-70 -173L-90 10ZM40 -174L150 -176L158 8L70 10Z" fill="#cbb287" opacity={0.75} /><path d="M-196 -160L-20 -318L190 -168L150 -160L-20 -286L-150 -150Z" fill="#8f3426" /><path d="M-166 -164L-20 -300L156 -170Z" fill="#b3452f" /><path d="M-120 -190L-20 -282L20 -250L-70 -178Z" fill="#cf6240" /><path d="M70 -290L76 -226L112 -200L108 -296Z" fill="#7a4a38" />{[[-118, -120], [70, -124]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}l62 -3l2 62l-62 2z`} fill="#33475a" /><path d={`M${x + 4} ${y + 4}l26 -2l1 26l-27 2z`} fill={i ? '#f5c65a' : '#6f8ea6'} /></g>)}<path d="M-26 12L-28 -90L26 -92L30 10Z" fill="#5a3426" /><path d="M-20 6L-22 -84L0 -85L2 8Z" fill="#7a4a34" /></g>
        <g stroke="#e6d3ae" strokeWidth={9} strokeLinecap="round">{seq(7).map((i) => <path key={i} d={`M${330 + i * 42} 552l${i % 2 ? 3 : -2} -50`} />)}<path d="M322 520L592 516" strokeWidth={7} /></g><g transform={`rotate(${32 + wave(t, 3) * 7} 1010 548)`} stroke="#e6d3ae" strokeWidth={9} strokeLinecap="round"><path d="M985 552V500M1010 550V496M978 520H1040" /></g>
        {FAL.map((f, i) => { const u = fr(t * 1 + 1 - f.p) / 0.2; if (u >= 1) return null; const y = f.y + u * u * (1000 - f.y), x = f.x + u * 80; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 260}) scale(${ss(0, 0.08, u)})`}><path d={`M${-f.s} ${-f.s * 0.3}L${-f.s * 0.2} ${-f.s}L${f.s} ${-f.s * 0.4}L${f.s * 0.7} ${f.s * 0.8}L${-f.s * 0.6} ${f.s * 0.7}Z`} fill="#8a5f3c" /><path d={`M${-f.s} ${-f.s * 0.3}L${-f.s * 0.2} ${-f.s}L${f.s} ${-f.s * 0.4}L0 0Z`} fill="#d0a262" /></g>; })}
        {[0.02, 0.34, 0.68].map((c, k) => { const u = sm(c); return u < 0 ? null : <g key={k}><path d={`M${880 - u * 60} 1090Q${940} ${1010 - Math.sin(u * Math.PI) * 190} ${1060} ${960 - Math.sin(u * Math.PI) * 60}T1330 1050V1090Z`} fill="#dfe9e6" opacity={(1 - u) * 0.8} />{SPR.map((s, i) => <circle key={i} cx={990 + Math.cos(s.a) * s.v * u} cy={990 + Math.sin(s.a) * s.v * u + 230 * u * u} r={s.s * (1 - u)} fill={s.q > 0.4 ? '#f4f7f2' : '#b9d3d6'} />)}</g>; })}
        {seq(12).map((i) => <path key={i} d={`M${900 + i * 90 + wave(t, 1, i * 0.17) * 34} ${1012 + (i % 3) * 22}q40 -22 90 -4t70 6q-40 20 -90 10t-70 -12Z`} fill="#eef3ee" opacity={0.75} />)}
      </svg>
    </AbsoluteFill>
  );
};
