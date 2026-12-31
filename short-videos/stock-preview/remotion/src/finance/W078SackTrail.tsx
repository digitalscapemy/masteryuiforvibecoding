import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cukilan kayu: kereta sorong roda besar membawa guni koyak; syiling tercicir sepanjang jalan kampung yang bergerak. */
const K = '#1e1712', C = '#f1e3c4', O = '#d39a35', r = mulberry32(178), PER = 1920;
const TUFT = Array.from({length: 26}, (_, i) => ({x: i * PER / 26 + r() * 40, y: 900 + r() * 26, s: 0.6 + r() * 0.8})), STO = Array.from({length: 30}, () => ({x: r() * PER, y: 950 + r() * 110, w: 20 + r() * 60}));
const TREE = [[160, 1.1], [640, 0.8], [1000, 1.25], [1460, 0.9]], HOUSE = [[420, 1], [1240, 0.85]];
const LN = Array.from({length: 90}, () => ({x: r() * W, y: r() * 520, l: 40 + r() * 150}));
const Tree: React.FC<{x: number; s: number; t: number; p: number}> = ({x, s, t, p}) => <g transform={`translate(${x} 800) scale(${s})`}><path d="M-14 0C-6 -90 -10 -150 -34 -210L-18 -216L0 -160L22 -220L36 -212C14 -150 10 -80 16 0Z" fill={K} /><g transform={`rotate(${1.6 * wave(t, 2, p)} 0 -180)`}><path d="M-120 -200C-160 -260 -110 -330 -50 -320C-20 -380 70 -370 84 -310C140 -310 150 -230 110 -200C60 -170 -70 -170 -120 -200Z" fill={K} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${-96 + (i % 6) * 36} ${-226 - Math.floor(i / 6) * 40}q14 -16 30 -4q-14 0 -26 12Z`} fill={C} />)}</g></g>;
export const W078SackTrail: React.FC = () => {
  const t = useT(), v = 2, sc = t * PER * v, bump = 5 * Math.abs(wave(t, 12)), rock = 1.4 * wave(t, 6), R = 118, wr = (PER * v) / (2 * Math.PI * R), rot = Math.round(wr) * 360 * t;
  return (
    <AbsoluteFill style={{background: C}}>
      <svg width={W} height={H}>
        <circle cx={1420} cy={250} r={132} fill={O} />{Array.from({length: 28}, (_, i) => <path key={i} transform={`rotate(${i * 12.857 + t * 12.857} 1420 250)`} d={`M1420 ${100 - (i % 2) * 16}l8 -58h-16Z`} fill={O} />)}
        {LN.map((l, i) => <path key={i} d={`M${l.x} ${l.y}q${l.l / 2} -7 ${l.l} 0q${-l.l / 2} -2 ${-l.l} 0Z`} fill={K} opacity={0.5} />)}
        {[0, 1].map((k) => <g key={k} transform={`translate(${-(t * PER) % PER + k * PER} 0)`}><path d="M0 720C200 600 340 640 520 690S860 560 1080 650S1560 580 1920 720V860H0Z" fill={O} opacity={0.55} />{Array.from({length: 34}, (_, i) => <path key={i} d={`M${i * 57} ${716 - 40 * Math.sin(i * 0.33)}l10 110l6 -108Z`} fill={K} opacity={0.6} />)}</g>)}
        <path d="M0 796H1920V910H0Z" fill={C} /><path d="M0 796H1920" stroke={K} strokeWidth={7} />
        {[0, 1].map((k) => <g key={k} transform={`translate(${-((t * PER) % PER) + k * PER} 0)`}>{HOUSE.map(([x, s], i) => <g key={i} transform={`translate(${x} 800) scale(${s})`}><path d="M-120 0V-110H120V0Z" fill={C} stroke={K} strokeWidth={9} /><path d="M-160 -104L0 -230L160 -104Z" fill={K} />{Array.from({length: 11}, (_, q) => <path key={q} d={`M${-124 + q * 25} -114l${12 - q * 2.4} ${-60 + Math.abs(q - 5) * 9}l5 ${60 - Math.abs(q - 5) * 9}Z`} fill={C} />)}<rect x={-30} y={-76} width={54} height={76} fill={K} /><rect x={52} y={-78} width={42} height={36} fill={O} stroke={K} strokeWidth={7} /></g>)}{TREE.map(([x, s], i) => <Tree key={i} x={x} s={s} t={t} p={i * 0.23} />)}</g>)}
        <path d="M0 890H1920V1080H0Z" fill={K} />
        {[0, 1].map((k) => <g key={k} transform={`translate(${-(sc % PER) + k * PER} 0)`}>{TUFT.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s})`} d="M-22 0L-26 -30L-12 -6L-4 -44L4 -8L20 -34L16 0Z" fill={i % 3 ? K : O} stroke={C} strokeWidth={3} />)}{STO.map((s, i) => <path key={i} d={`M${s.x} ${s.y}q${s.w / 2} -10 ${s.w} 0q${-s.w / 2} 8 ${-s.w} 0Z`} fill={C} opacity={0.75} />)}</g>)}
        {Array.from({length: 12}, (_, i) => { const u = (t * 3 + i / 12) % 1, T = u, f = Math.min(1, T / 0.16), land = T > 0.16, hx = 560, hy = 640, x = land ? hx - 60 - (T - 0.16) * PER * v / 3 : hx - 60 * f, y = land ? 918 - 60 * Math.abs(Math.sin(Math.min(1, (T - 0.16) / 0.12) * Math.PI)) * (T < 0.28 ? 1 : 0) + (i % 3) * 12 : hy + (918 - hy) * f * f, ry = land && T > 0.28 ? 13 : 34; return x > -60 && <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={34} ry={ry} fill={O} stroke={C} strokeWidth={5} /><ellipse rx={20} ry={ry * 0.58} fill="none" stroke={K} strokeWidth={5} /></g>; })}
        <g transform={`translate(0 ${-bump}) rotate(${rock} 900 800)`}>
          <path d="M520 740L1240 740L1500 640" fill="none" stroke={C} strokeWidth={42} strokeLinejoin="round" strokeLinecap="round" /><path d="M520 740L1240 740L1500 640" fill="none" stroke={K} strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" /><path d="M1440 662L1512 634" stroke={O} strokeWidth={26} strokeLinecap="round" />
          <path d="M560 760L600 700H1200L1160 760Z" fill={O} stroke={K} strokeWidth={9} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${612 + i * 46} 716q18 -7 34 0q-16 5 -34 0ZM${598 + i * 46} 742q18 -7 34 0q-16 5 -34 0Z`} fill={K} />)}<path d="M1090 760L1120 890" stroke={K} strokeWidth={22} strokeLinecap="round" />
          <path d="M620 700C540 620 560 460 700 410C680 370 690 340 720 320L880 316C910 336 916 372 900 410C1060 450 1120 580 1060 700Z" fill={C} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M690 408Q800 440 906 408L902 380Q800 408 692 380Z" fill={O} stroke={K} strokeWidth={8} />
          {Array.from({length: 46}, (_, i) => { const a = i % 10, b = Math.floor(i / 10); return <path key={i} d={`M${660 + a * 42 + b * 8} ${480 + b * 44}q16 ${12 + (a % 3) * 5} 28 38q-20 -14 -28 -38Z`} fill={K} />; })}
          <circle cx={830} cy={570} r={66} fill={C} stroke={K} strokeWidth={10} /><circle cx={830} cy={570} r={44} fill={O} stroke={K} strokeWidth={7} />
          <path d={`M556 600L604 570L632 606L612 660L570 668L540 640Z`} fill={K} /><circle cx={584} cy={628} r={22} fill={O} stroke={C} strokeWidth={4} /><path d="M604 570l22 -24M632 606l30 -6M612 660l24 18" stroke={K} strokeWidth={8} strokeLinecap="round" />
        </g>
        <g transform={`translate(700 ${890 - R + 16 - bump * 0.3}) rotate(${rot})`}><circle r={R} fill="none" stroke={C} strokeWidth={36} /><circle r={R - 4} fill="none" stroke={K} strokeWidth={22} />{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d={`M-6 -20L-4 ${-R + 10}H4L6 -20Z`} fill={K} stroke={C} strokeWidth={3} />)}<circle r={27} fill={O} stroke={K} strokeWidth={11} />{Array.from({length: 20}, (_, i) => <path key={i} transform={`rotate(${i * 18})`} d={`M0 ${-R + 6}l4 -14h-8Z`} fill={C} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
