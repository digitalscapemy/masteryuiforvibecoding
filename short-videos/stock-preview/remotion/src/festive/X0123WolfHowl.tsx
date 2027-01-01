import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const K = '#12182b', P = '#dfeaf3', MX = 1290, MY = 430;
const FU = rg(7, 130, (r) => { const u = r(), v = r(); return {x: -120 + u * 270, y: -250 + v * 360, L: 18 + r() * 24, a: 1.9 + r() * 0.7}; }).filter((f) => { const u = (f.x + 120) / 270; return f.y > -40 - u * 230 && f.y < 150 - u * 130; });
export const X0123WolfHowl: React.FC = () => {
  const t = useT();

  const hw = hold(t, 0.1, 0.22, 0.66, 0.8), a = -46 * hw, mo = hw * (0.8 + 0.2 * wave(t, 8)), br = wave(t, 2) * 3;
  return (
    <Svg bg={K}>
      <defs><clipPath id="m"><circle cx={MX} cy={MY} r={330} /></clipPath></defs>
      {rg(3, 80, (r, i) => { const s = 3 + r() * 7, x = r() * W, y = r() * 760; return Math.hypot(x - MX, y - MY) > 380 && <path key={i} d={star(x, y, s * (0.7 + 0.5 * (0.5 + 0.5 * wave(t, 2, r()))), s * 0.3, 4)} fill={P} />; })}
      {seq(60).map((i) => { const b = (i / 60) * TAU + (TAU / 60) * 2 * t, r0 = 362 + (i % 2) * 20, r1 = r0 + 56 + 40 * Math.abs(Math.sin(i * 1.3)) , w = 0.014; return <path key={i} d={poly([[MX + Math.cos(b - w) * r0, MY + Math.sin(b - w) * r0], [MX + Math.cos(b) * (i % 2 ? r0 + 60 : r0 + 100), MY + Math.sin(b) * (i % 2 ? r0 + 60 : r0 + 100)], [MX + Math.cos(b + w) * r0, MY + Math.sin(b + w) * r0]])} fill={P} opacity={r1 > 0 ? 0.85 : 0} />; })}
      <circle cx={MX} cy={MY} r={330} fill={P} /><g clipPath="url(#m)">{[[-120, -140, 70], [110, -60, 96], [-40, 110, 60], [170, 150, 50], [-200, 40, 44], [40, -210, 40]].map(([x, y, r], i) => <g key={i}>{seq(5).map((k) => <path key={k} d={`M${MX + x - r * (1 - k * 0.14)} ${MY + y + k * 11 - 20}q${r * (1 - k * 0.14)} ${26 - k * 3} ${2 * r * (1 - k * 0.14)} 0`} stroke="#9db8d0" strokeWidth={7 - k} fill="none" strokeLinecap="round" />)}</g>)}</g>
      {[[0, 300, 1.2], [0.5, 560, 1.5], [0.27, 170, 0.9]].map(([p, y, s], i) => { const x = mod(p + t) * 3000 - 560; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-260 30C-240 -6 -190 -14 -150 0C-130 -44 -60 -56 -20 -24C20 -60 110 -50 130 -4C180 -20 240 -4 250 30Z" fill={K} stroke={P} strokeWidth={7} />{seq(4).map((k) => <path key={k} d={`M${-200 + k * 20} ${18 - k * 12}q${120 - k * 12} ${-10} ${330 - k * 70} 0`} stroke={P} strokeWidth={4} fill="none" strokeDasharray="60 14 30 12" />)}</g>; })}
      <path d="M0 800L180 690L330 760L520 640L700 770L900 700L1100 800V1080H0Z" fill={K} stroke={P} strokeWidth={6} />{rg(9, 60, (r, i) => { const x = r() * 1080, y = 770 + r() * 260; return <path key={i} d={`M${x} ${y}l${30 + r() * 60} ${-14 - r() * 20}l${-8} ${12}Z`} fill={P} opacity={0.75} />; })}
      {[[90, 900, 1.1], [300, 930, 0.9], [500, 900, 1.2], [690, 950, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -240L40 -170H24L64 -100H40L90 -10H-90L-40 -100H-64L-24 -170H-40Z" fill={K} stroke={P} strokeWidth={6} strokeLinejoin="round" />{seq(6).map((k) => <path key={k} d={`M${-10 - k * 9} ${-190 + k * 32}q${10 + k * 9} 12 ${20 + k * 18} 0l-8 14q${-k * 6} 6 ${-6 - k * 14} -2Z`} fill={P} />)}</g>)}
      <path d="M760 1080C800 1000 880 980 930 900C980 850 1060 850 1120 806C1200 776 1320 790 1420 780C1520 770 1560 810 1640 850C1740 880 1840 900 1920 940V1080Z" fill={K} stroke={P} strokeWidth={8} /><path d="M930 900C980 850 1060 850 1120 806C1200 776 1320 790 1420 780C1520 770 1560 810 1640 850C1740 880 1840 900 1920 940V976C1820 930 1700 916 1620 890C1540 840 1480 816 1400 826C1300 836 1200 820 1130 850C1060 890 990 880 930 900Z" fill={P} />{rg(12, 50, (r, i) => { const x = 940 + r() * 940, y = 920 + r() * 150; return <path key={i} d={`M${x} ${y}l${-16 - r() * 30} ${40 + r() * 40}l${14} -6Z`} fill={P} opacity={0.8} />; })}
      <g transform="translate(1300 690)"><path d="M-96 100C-170 110 -230 90 -250 40C-210 50 -180 40 -150 20C-130 50 -110 70 -84 76Z" fill={K} stroke={P} strokeWidth={6} /><path d={`M-110 110C-130 40 -110 -20 -70 -60C-20 -110 20 -150 60 -190L150 -150C160 -90 150 -40 134 0L142 104H170V118H112L96 20C80 40 60 50 40 54L44 104H74V118H6L-4 60C-20 80 -30 96 -24 104H0V118H-80C-100 118 -108 116 -110 110Z`} fill={K} stroke={P} strokeWidth={6} strokeLinejoin="round" transform={`translate(0 ${br * 0.2})`} />
        {FU.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.L} ${Math.sin(f.a) * f.L}l6 -4Z`} fill={P} />)}
        <g transform={`translate(104 -176) rotate(${a})`}><path d="M-70 40C-76 -10 -50 -50 -14 -62L-30 -112L16 -82L36 -116L48 -66C66 -56 90 -40 130 -30Q142 -16 124 -6L70 6C60 30 20 60 -20 66Z" fill={K} stroke={P} strokeWidth={6} strokeLinejoin="round" /><path d={`M68 4L${122 - mo * 18} ${2 + mo * 40}L${96 - mo * 16} ${14 + mo * 40}L40 26Z`} fill={K} stroke={P} strokeWidth={5} strokeLinejoin="round" /><path d="M26 -36L50 -32L34 -24Z" fill={P} /><path d="M-22 -96L-6 -66L8 -74ZM-50 20q14 -30 40 -40M-40 40q20 -20 46 -24M-60 0q10 -24 30 -34M70 -36l40 10" stroke={P} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        {hw > 0.5 && seq(4).map((i) => { const p = mod(t * 3 + i / 4), R = 60 + p * 260; return <path key={i} d={`M${180 + Math.cos(-1.15) * R} ${-310 + Math.sin(-1.15) * R}A${R} ${R} 0 0 1 ${180 + Math.cos(-0.35) * R} ${-310 + Math.sin(-0.35) * R}`} stroke={K} strokeWidth={9 * (1 - p) + 2} fill="none" strokeLinecap="round" opacity={(hw - 0.5) * 2 * (1 - p) * 0.8} />; })}</g>
      {rg(5, 90, (r, i) => { const s = 4 + r() * 8; return <path key={i} transform={`translate(${r() * W + 20 * wave(t, 1, r())} ${mod(r() + t * (1 + (i % 2))) * 1120 - 20}) rotate(${r() * 90})`} d={`M${-s} 0L0 ${-s * 0.5}L${s} 0L0 ${s * 0.6}Z`} fill={P} stroke={K} strokeWidth={2.5} />; })}
      <path d={`M0 0H${W}V${H}H0ZM28 30L${W - 34} 24L${W - 26} ${H - 32}L34 ${H - 26}Z`} fill={P} fillRule="evenodd" />
    </Svg>
  );
};
