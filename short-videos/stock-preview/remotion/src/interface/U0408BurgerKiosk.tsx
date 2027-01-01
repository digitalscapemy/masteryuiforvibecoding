// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** kiosk pesan burger sendiri | lapisan burger jatuh bertindan pada skrin | restoran | tiga suku | pop art titik | merah, kuning | kanan */
export const U0408BurgerKiosk: React.FC = () => {
  const t = (useT() + 0.6) % 1;
  const L = [['bun2', 628], ['let', 600], ['pat', 556], ['che', 530], ['tom', 500], ['bun1', 470]];
  const Yk = (i) => { const a = 0.06 + i * 0.09; return (1 - ss(a, a + 0.09, t)) * -420 - 560 * 0 + ss(0.84, 0.95, t) * 0; };
  const out = ss(0.86, 0.97, t), op = (i) => cl((t - (0.06 + i * 0.09)) * 40);
  const sq = (i) => { const a = 0.15 + i * 0.09; return 1 - 0.18 * pulse(t, a + 0.012, 0.014); };
  const Lr = {bun1: <path d="M-130 30Q-136 -70 0 -76Q136 -70 130 30Z" fill="#f2992e" />, bun2: <path d="M-130 -8H130Q134 44 90 46H-90Q-134 44 -130 -8Z" fill="#f2992e" />, let: <path d="M-142 0Q-120 34 -96 6Q-72 36 -48 6Q-24 36 0 6Q24 36 48 6Q72 36 96 6Q120 34 142 0L132 -16H-132Z" fill="#4db04a" />, pat: <rect x={-132} y={-20} width={264} height={46} rx={22} fill="#7a3a1c" />, che: <path d="M-134 -8H134L100 8L70 34L36 8H-134Z" fill="#ffc21c" />, tom: <><rect x={-124} y={-6} width={116} height={24} rx={12} fill="#e43d30" /><rect x={8} y={-6} width={116} height={24} rx={12} fill="#e43d30" /></>};
  return (
    <AbsoluteFill style={{background: '#ffd23c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="d" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="17" cy="17" r="8" fill="#ff8f1f" /></pattern><pattern id="d2" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="3.4" fill="#e43d30" /></pattern><LG id="fd" h c="#fff0,#fff" /><mask id="mk"><rect width={W} height={H} fill="url(#fd)" /></mask></defs>
        <rect width={W} height={H} fill="#ffd23c" /><g transform="translate(640 560)">{A(18, (i) => <path key={i} d="M0 0L1500 -130V130Z" fill="#ffe27a" transform={`rotate(${i * 20 + t * 20})`} />)}</g><rect width={W} height={H} fill="url(#d)" mask="url(#mk)" opacity={0.55} />
        <g stroke="#18130f" strokeWidth={9} strokeLinejoin="round"><path d="M500 900H780L820 1100H460Z" fill="#c92c22" /><path d="M640 900L780 900L820 1100H640Z" fill="#971c17" stroke="none" /><rect x={370} y={90} width={560} height={830} rx={50} fill="#e43d30" /><path d="M930 140L990 180V850L930 890Z" fill="#971c17" /><rect x={410} y={130} width={480} height={750} rx={26} fill="#fff8e6" /></g>
        <clipPath id="kc"><rect x={415} y={135} width={470} height={740} rx={22} /></clipPath>
        <g clipPath="url(#kc)"><rect x={410} y={130} width={480} height={90} fill="#ffc21c" />{[0, 1, 2].map((i) => <rect key={i} x={440 + i * 142} y={154} width={120} height={42} rx={21} fill={i === 0 ? '#18130f' : '#fff8e6'} />)}<circle cx={650} cy={500} r={205} fill="#ffe27a" /><circle cx={650} cy={500} r={205} fill="url(#d2)" opacity={0.25} />
          <g transform={`translate(${650 + 560 * out} 20)`} stroke="#18130f" strokeWidth={7} strokeLinejoin="round">{L.map(([k, y], i) => <g key={k} opacity={op(i)} transform={`translate(0 ${y + Yk(i)}) scale(${2 - sq(i)} ${sq(i)})`}>{Lr[k]}{k === 'bun1' && A(7, (j) => <ellipse key={j} cx={-78 + j * 26} cy={-34 - 16 * Math.sin((j + 1) / 8 * Math.PI) + (j % 2) * 20} rx={8} ry={5} fill="#fff3cf" strokeWidth={3} />)}</g>)}</g>
          <rect x={450} y={738} width={400} height={16} rx={8} fill="#e9dcb8" /><rect x={450} y={738} width={400 * cl((t - 0.06) / 0.56) * (1 - out) + 0.01} height={16} rx={8} fill="#4db04a" />
          <g transform={`translate(650 808) scale(${1 + 0.06 * pulse(t, 0.8, 0.03)})`}><rect x={-200} y={-34} width={400} height={68} rx={34} fill="#e43d30" stroke="#18130f" strokeWidth={6} /><path d="M-22 -2L-4 16L30 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>
        <path d="M440 170V500" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} />
        <g stroke="#18130f" strokeWidth={8} strokeLinejoin="round"><path d="M1010 620L1180 590L1170 760L1020 780Z" fill="#fff8e6" /><path d="M1030 640h120M1030 680h110M1032 720h80" strokeWidth={7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
