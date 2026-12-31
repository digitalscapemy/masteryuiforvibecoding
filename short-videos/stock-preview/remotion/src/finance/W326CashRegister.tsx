import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cetakan ukiran kayu: mesin daftar tunai lama, tuil diputar dan laci terbuka kosong dengan sarang labah-labah, kemudian tertutup. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const K = '#1a1513', C = '#f1e4c6', R = '#b3422c', r = mulberry32(326);
const NICK = Array.from({length: 170}, () => ({x: r() * W, y: r() * H, w: 8 + r() * 40, h: 1.5 + r() * 3}));
const hatch = (x0: number, y0: number, w: number, n: number, dy: number, tp: number, c: string, k = 1) => Array.from({length: n}, (_, i) => <path key={`${x0}${y0}${i}`} d={`M${x0} ${y0 + i * dy}L${x0 + w * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 * k)))} ${y0 + i * dy + tp / 2}L${x0} ${y0 + i * dy + tp}Z`} fill={c} />);
export const W326CashRegister: React.FC = () => {
  const t = useT(), op = ss((t - 0.18) / 0.12) * (1 - ss((t - 0.8) / 0.12)), cr = ss((t - 0.04) / 0.12) * (1 - ss((t - 0.2) / 0.16)), D = op * 150, bell = Math.exp(-(((t - 0.22) / 0.09) ** 2)), sh = bell * 5 * wave(t, 40);
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={C} />
      <g transform={`translate(1270 470) rotate(${t * 10})`}>{Array.from({length: 72}, (_, i) => <path key={i} transform={`rotate(${i * 5})`} d={`M0 -${440 + (i % 2) * 40}L${i % 2 ? 9 : 15} -1700H-${i % 2 ? 9 : 15}Z`} fill={i % 2 ? R : K} opacity={i % 2 ? 0.75 : 0.9} />)}</g>
      <rect width={760} height={H} fill={C} /><path d="M760 0L700 60L770 130L710 210L768 300L706 390L770 480L712 570L766 660L708 750L764 860H780V0Z" fill={C} />
      <path d="M-10 860H1930V1090H-10Z" fill={K} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-20 + (i % 3) * 200} ${884 + i * 22}Q900 ${872 + i * 23} 1940 ${882 + i * 22}L1940 ${886 + i * 22}Q900 ${880 + i * 23} ${-20 + (i % 3) * 200} ${890 + i * 22}Z`} fill={C} opacity={0.8} />)}
      <g transform={`translate(${1270 + sh} 860)`}>
        {/* badan */}
        <path d="M-400 0V-190H400V0Z" fill={K} /><path d="M-386 -14V-176H386V-14Z" fill={R} />{hatch(-386, -170, 120, 12, 13, 8, K)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M386 ${-170 + i * 13}L${240 + (i % 3) * 30} ${-166 + i * 13}L386 ${-161 + i * 13}Z`} fill={K} />)}
        {/* laci */}
        <g transform={`translate(0 ${D * 0.36})`}>{op > 0.01 && <g><path d={`M-330 ${-150 - D * 0.36}H330L${330 + D * 0.32} -150H${-330 - D * 0.32}Z`} fill={K} />{[-165, 0, 165].map((x) => <path key={x} d={`M${x} ${-146 - D * 0.36}L${x * (1 + D * 0.001)} -152`} stroke={C} strokeWidth={6} />)}
          {D > 60 && <g stroke={C} strokeWidth={2.6} fill="none" opacity={(D - 60) / 90}>{[0, 18, 38, 62, 90].map((a, i) => <path key={a} d={`M-352 -154L${-352 + 200 - i * 26} ${-154 - 4 - i * 9}`} />)}{[50, 90, 130].map((q) => <path key={q} d={`M${-352 + q} -155Q${-352 + q * 0.8} ${-160 - q * 0.05} ${-352 + q * 0.62} ${-158 - q * 0.22}`} />)}</g>}</g>}
          <path d={`M${-340 - D * 0.32} -150H${340 + D * 0.32}V-34H${-340 - D * 0.32}Z`} fill={C} stroke={K} strokeWidth={9} />{hatch(-332 - D * 0.32, -142, 150, 8, 13, 6, K, 2)}<path d="M-70 -106H70V-84C70 -66 -70 -66 -70 -84Z" fill={K} /><path d="M-54 -98H54" stroke={C} strokeWidth={6} /></g>
        {/* bahagian kekunci */}
        <path d="M-360 -190L-300 -430H300L360 -190Z" fill={K} /><path d="M-340 -202L-288 -418H288L340 -202Z" fill={C} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-334 + i * 4} ${-214 - i * 15.6}l${70 - i * 2} -5l${-66 + i * 2} -6Z`} fill={K} />)}
        {[0, 1, 2, 3].map((y) => Array.from({length: 7}, (_, x) => { const p = Math.max(0, wave(t, 1, -0.02 + ((x * 3 + y * 5) % 7) / 70 + 0.17)) ** 20 * 10, X = (x - 3) * (80 - y * 4), Y = -232 - y * 50 + p; return <g key={`${y}${x}`}><circle cx={X} cy={Y + 7 - p} r={21} fill={K} /><circle cx={X} cy={Y} r={18} fill={(x + y) % 4 ? '#fff6df' : R} stroke={K} strokeWidth={4} /><path d={`M${X - 9} ${Y - 5}a12 12 0 0 1 16 -3`} stroke={K} strokeWidth={3} fill="none" /></g>; }))}
        {/* paparan atas berhias */}
        <path d="M-300 -430V-560C-300 -650 -210 -640 -190 -690C-150 -740 150 -740 190 -690C210 -640 300 -650 300 -560V-430Z" fill={K} /><path d="M-280 -444V-556C-280 -624 -196 -626 -174 -678C-140 -716 140 -716 174 -678C196 -626 280 -624 280 -556V-444Z" fill={R} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${-276 + i * 1.5} ${-452 - i * 11}l${60 - i} -3l${-58 + i} -5Z`} fill={K} />)}
        <rect x={-200} y={-600} width={400} height={118} rx={10} fill={K} /><rect x={-186} y={-586} width={372} height={90} rx={6} fill={C} />{[-140, -50, 40, 130].map((x, i) => { const v = (((t * 1 > 0.2 ? 1 : 0) + i) % 2); return <g key={x} transform={`translate(${x} ${-541 + (bell > 0.05 ? bell * 16 * wave(t, 20, i * 0.2) : 0)})`}><rect x={-32} y={-34} width={64} height={68} fill={v ? '#fff6df' : '#fff6df'} stroke={K} strokeWidth={5} /><path d="M-18 0H18" stroke={R} strokeWidth={10} /></g>; })}
        <path d="M-60 -690C-40 -650 40 -650 60 -690C40 -706 -40 -706 -60 -690Z" fill={C} stroke={K} strokeWidth={5} /><circle cy={-684} r={12} fill={K} />
        <path d="M-160 -452C-120 -472 -80 -432 -40 -452S40 -472 80 -452S140 -440 160 -456" stroke={C} strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* loceng */}
        <g transform={`rotate(${bell * 16 * wave(t, 16)} 0 -720)`}><path d="M-34 -730C-34 -780 34 -780 34 -730Z" fill={C} stroke={K} strokeWidth={8} /><circle cy={-782} r={7} fill={K} /></g>{bell > 0.05 && [-1, 1].map((s) => [0, 1].map((i) => <path key={`${s}${i}`} d={`M${s * (56 + i * 26)} ${-784 - i * 8}q${s * 18} 26 0 54`} stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" opacity={bell} />))}
        {/* tuil */}
        <g transform={`translate(386 -290) rotate(${cr * 150})`}><path d="M0 0L70 -150" stroke={K} strokeWidth={26} strokeLinecap="round" /><path d="M4 -8L66 -142" stroke={C} strokeWidth={8} strokeLinecap="round" /><path d="M70 -150H124" stroke={K} strokeWidth={34} strokeLinecap="round" /><path d="M76 -152H118" stroke={R} strokeWidth={18} strokeLinecap="round" /></g><circle cx={386} cy={-290} r={30} fill={K} /><circle cx={386} cy={-290} r={16} fill={C} />
      </g>
      {NICK.map((n, i) => <rect key={i} x={n.x} y={n.y} width={n.w} height={n.h} fill={i % 3 ? C : K} opacity={i % 3 ? 0.5 : 0.18} />)}
    </svg></AbsoluteFill>
  );
};
