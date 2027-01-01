import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
const YR = [2, 0, 2, 8];
const LX = 560;
const wy = (x: number, t: number) => 410 + (30 + (x - LX) * 0.05) * Math.sin(TAU * (t * 3 - (x - LX) / 620)) + (x - LX) * 0.02;
const SPOT = [[330, 690, 34], [410, 650, 30], [380, 760, 36], [470, 720, 32], [300, 780, 26], [520, 800, 28], [440, 810, 30], [545, 715, 22]];
const NECK = [[468, 560, 22], [500, 500, 20], [520, 610, 18], [512, 330, 17], [538, 262, 14], [490, 626, 18]];
/** Zirafah mengunyah daun dengan selendang sangat panjang bercetak 2028 berkibar ditiup angin savana. */
export const N0602GiraffeScarf: React.FC = () => {
  const t = useT();
  const sl = Array.from({length: 62}, (_, i) => LX - 20 + i * 20), top = sl.map((x) => [x, wy(x, t) - 92]), bot = sl.map((x) => [x, wy(x, t) + 92]).reverse();
  const warp = (d: number, n: number) => pt(dig(d, 44).map(([x, y]) => { const X = 700 + n * 250 + x * 1.55; return [X, wy(X, t) + (y - 80) * 0.78]; })) + (d === 2 ? '' : 'Z');
  const chew = wave(t, 8), nod = wave(t, 1) * 2;
  return (
    <AbsoluteFill style={{background: '#ffd27a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb95e" /><stop offset="0.7" stopColor="#ffe6a8" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={1500} cy={690} r={170} fill="#fff3cf" />
<path d="M0 800Q400 740 900 790T1920 760V1080H0Z" fill="#e9a04a" />
{[[1180, 790, 1], [1700, 780, 0.7], [60, 800, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.3) * 1.2})`}><path d="M-8 0Q0 -80 -30 -140M0 -60Q20 -110 50 -140" stroke="#8a5a2b" strokeWidth={14} fill="none" /><path d="M-170 -130Q-120 -210 10 -205T190 -130Q90 -150 10 -140T-170 -130Z" fill="#5d8a4a" /></g>)}
<path d="M0 880Q500 820 1100 880T1920 860V1080H0Z" fill="#c97a35" />
<ellipse cx={430} cy={1010} rx={260} ry={22} fill="#8f4f22" opacity={0.5} />
{[330, 372, 520, 562].map((x, i) => <path key={x} d={`M${x - 17} 800L${x - 11} 1000h26L${x + 19} 800Z`} fill={i % 3 ? '#d9913c' : '#f2b457'} />)}{[330, 372, 520, 562].map((x) => <rect key={x} x={x - 13} y={990} width={30} height={22} fill="#5b3418" />)}
<path d={`M262 700Q${200 + wave(t, 3) * 26} 780 ${226 + wave(t, 3, -0.1) * 40} 880`} stroke="#d9913c" strokeWidth={9} fill="none" /><circle cx={226 + wave(t, 3, -0.1) * 40} cy={884} r={14} fill="#5b3418" />
<path d="M262 850C240 720 300 640 400 640C440 640 450 600 462 520L486 300L556 300L560 560C600 680 600 800 580 852Z" fill="#f5bb5d" />
{SPOT.concat(NECK).map(([x, y, s], i) => <path key={i} d={`M${x - s} ${y - s * 0.3}L${x - s * 0.2} ${y - s}L${x + s * 0.9} ${y - s * 0.5}L${x + s * 0.7} ${y + s * 0.7}L${x - s * 0.5} ${y + s * 0.8}Z`} fill="#b8692a" strokeLinejoin="round" stroke="#b8692a" strokeWidth={6} />)}
<g transform={`rotate(${nod} 520 300)`}><path d="M500 150L492 100M540 146L546 98" stroke="#b8692a" strokeWidth={11} strokeLinecap="round" /><circle cx={491} cy={96} r={12} fill="#5b3418" /><circle cx={547} cy={93} r={12} fill="#5b3418" /><path d="M480 170L420 140Q430 190 482 196Z" fill="#e9a84a" />
  <path d="M474 320C456 220 470 146 524 142C580 142 620 190 668 226C700 250 690 292 650 296C610 300 580 296 556 330Z" fill="#f5bb5d" /><path d={`M640 ${262 + chew * 4}C690 250 706 ${290 + chew * 8} 656 ${304 + chew * 8}C620 ${310 + chew * 8} 600 300 606 280Z`} fill="#ffe0a6" /><circle cx={556} cy={196} r={13} fill="#2c1a10" /><circle cx={560} cy={191} r={4.5} fill="#fff" /><circle cx={668} cy={252} r={5} fill="#8a5a2b" />
  <path d={`M676 ${288 + chew * 7}q40 ${-10 + chew * 10} 76 -30M700 ${280 + chew * 6}q10 -30 30 -34M720 ${272 + chew * 6}q24 6 40 16`} stroke="#4c7f3c" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
<path d={`M${pt(top)}L${pt(bot)}Z`} fill="#0f7f86" />
<path d={`M${pt(top.map(([x, y]) => [x, y + 15]))}M${pt(bot.map(([x, y]) => [x, y - 15]))}`} stroke="#ffcf4a" strokeWidth={9} fill="none" />
{sl.filter((_, i) => i % 6 === 0).map((x, i) => <path key={i} d={`M${x} ${wy(x, t) - 92}V${wy(x, t) + 92}`} stroke="#0a5f66" strokeWidth={26} opacity={0.18 + 0.14 * wave(t, 3, -(x - LX) / 620)} />)}
{YR.map((d, n) => <path key={n} d={`M${warp(d, n)}`} fill="none" stroke="#fff6dc" strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />)}
{Array.from({length: 12}, (_, i) => { const x = LX + 1200, y = wy(x, t) - 86 + i * 15.6; return <path key={i} d={`M${x - 2} ${y}q24 ${wave(t, 3, i * 0.05 - 1.95) * 14} 52 ${wave(t, 3, i * 0.06 - 2.05) * 20}`} stroke={i % 2 ? '#0f7f86' : '#ffcf4a'} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
<path d="M456 400Q520 440 586 396L590 500Q520 540 448 498Z" fill="#12929a" /><path d="M454 424Q520 462 588 420M450 476Q520 516 590 478" stroke="#ffcf4a" strokeWidth={9} fill="none" />
{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 50} 1080q${wave(t, 2, i * 0.08) * 20 + 10} -50 ${wave(t, 2, i * 0.08) * 34 + 8} ${-90 - (i % 3) * 24}q4 50 14 ${90 + (i % 3) * 24}z`} fill={i % 2 ? '#a35c26' : '#8f4f22'} />)}
      </svg>
    </AbsoluteFill>
  );
};
