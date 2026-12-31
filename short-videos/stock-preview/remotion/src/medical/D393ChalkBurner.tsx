import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kapur: penunu Bunsen dan kelalang atas tripod; garis kapur bergetar perlahan, buih dan coretan molekul terlukis-terpadam. */
const r = mulberry32(393);
const DU = Array.from({length: 520}, () => [r() * W, r() * H, 0.7 + r() * 1.6, r()]), SW = Array.from({length: 26}, () => [r() * W, r() * H, 260 + r() * 500, (r() - 0.5) * 26, 40 + r() * 70]);
const BB = Array.from({length: 20}, () => ({x: (r() - 0.5) * 190, p: r(), s: 8 + r() * 13, k: 2 + Math.floor(r() * 2)}));
/** Garis kapur: teras + tepi berbutir (dash rawak). */
const Ck: React.FC<{d: string; c?: string; w?: number; o?: number}> = ({d, c = '#f4f1e6', w = 7, o = 1}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke={c} strokeWidth={w} opacity={0.72} /><path d={d} stroke={c} strokeWidth={w * 1.5} opacity={0.3} strokeDasharray="3 5 9 4 2 7" /><path d={d} stroke="#26322d" strokeWidth={w * 0.34} opacity={0.5} strokeDasharray="2 9 5 13" /></g>;
const hex = (x: number, y: number, R: number) => Array.from({length: 7}, (_, i) => `${i ? 'L' : 'M'}${(x + Math.sin((i * TAU) / 6) * R).toFixed(1)} ${(y - Math.cos((i * TAU) / 6) * R).toFixed(1)}`).join('');

export const D393ChalkBurner: React.FC = () => {
  const t = (useT() + 0.62) % 1, j = (k: number) => 1.6 * wave(t, 3 + (k % 3), k * 0.21), CX = 650, dr = (p: number) => { const q = (((t - p) % 1) + 1) % 1; return q < 0.22 ? q / 0.22 : q < 0.82 ? 1 : 0; }, fd = (p: number) => { const q = (((t - p) % 1) + 1) % 1; return q < 0.7 ? 1 : Math.max(0, 1 - (q - 0.7) / 0.12); };
  const Dr: React.FC<{d: string; p: number; c: string; w?: number}> = ({d, p, c, w = 6}) => dr(p) > 0.004 ? <g opacity={fd(p)}><path d={d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - dr(p)} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} /></g> : null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.4" cy="0.45" r="0.9"><stop offset="0" stopColor="#37463f" /><stop offset="1" stopColor="#1a231f" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor="#8fd0ff" stopOpacity="0.3" /><stop offset="1" stopColor="#8fd0ff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />{SW.map(([x, y, l, a, w], i) => <path key={i} d={`M${x} ${y}q${l / 2} ${a} ${l} 0`} stroke="#fff" strokeWidth={w} opacity={0.018} fill="none" strokeLinecap="round" />)}
      <circle cx={CX} cy={760} r={380} fill="url(#g)" opacity={0.75 + 0.2 * wave(t, 5)} />
      {/* tripod + kasa */}
      <Ck d={`M${CX - 220} ${606 + j(1)}H${CX + 220}M${CX - 180} 612L${CX - 246} 985M${CX + 180} 612L${CX + 246} 985`} w={9} /><Ck d={Array.from({length: 13}, (_, i) => `M${CX - 198 + i * 33} 598l12 -16`).join('')} w={4} c="#e8b48a" />
      {/* penunu */}
      <Ck d={`M${CX - 100} 985H${CX + 100}L${CX + 74} 950H${CX - 74}ZM${CX - 22} 950V${800 + j(2)}H${CX + 22}V950M${CX - 32} 888H${CX + 32}V922H${CX - 32}ZM${CX + 74} 966C${CX + 200} 960 ${CX + 240} 1010 ${CX + 400} 1000`} />
      {[0, 1, 2].map((k) => { const h = [178, 124, 66][k] + 12 * wave(t, 7, k * 0.2) + 6 * wave(t, 11, k * 0.3), w = [44, 29, 15][k], b = 10 * wave(t, 5, k * 0.15); return <Ck key={k} d={`M${CX - w * 0.6} 792C${CX - w * 1.3} ${792 - h * 0.4} ${CX - w * 0.5 + b} ${792 - h * 0.6} ${CX + b} ${792 - h}C${CX + w * 0.5 + b} ${792 - h * 0.6} ${CX + w * 1.3} ${792 - h * 0.4} ${CX + w * 0.6} 792`} c={['#7fb8ff', '#a9d8ff', '#fff3c0'][k]} w={7} />; })}
      {/* kelalang */}
      <Ck d={`M${CX - 40} ${196 + j(3)}V330L${CX - 170} 540Q${CX - 186} 584 ${CX - 140} 588H${CX + 140}Q${CX + 186} 584 ${CX + 170} 540L${CX + 40} 330V${196 + j(4)}M${CX - 56} 192H${CX + 56}`} w={9} /><path d={`M${CX - 128} 474H${CX + 128}L${CX + 166} 544Q${CX + 178} 578 ${CX + 138} 580H${CX - 138}Q${CX - 178} 578 ${CX - 166} 544Z`} fill="#ff9fb0" opacity={0.2} /><Ck d={`M${CX - 126} ${474 + 5 * wave(t, 4)}Q${CX - 62} ${460 - 8 * wave(t, 3)} ${CX} ${474 + 6 * wave(t, 4, 0.4)}T${CX + 126} ${474 - 5 * wave(t, 4)}`} c="#ff9fb0" w={7} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${CX - 138 + i * 20} 572l24 -70`} stroke="#ff9fb0" strokeWidth={4} opacity={0.35} strokeLinecap="round" strokeDasharray="5 6 12 5" />)}
      {BB.map((b, i) => { const q = (t * b.k + b.p) % 1, y = 566 - q * 330, w = y > 474 ? 1 : 0.24, x = CX + b.x * (w + (y > 440 && y <= 474 ? 0 : 0)) + 7 * wave(t, 3, b.p); return <circle key={i} cx={x} cy={y} r={b.s * Math.min(1, q * 7) * Math.min(1, (1 - q) * 6)} fill="none" stroke={y > 474 ? '#ffd0d8' : '#f4f1e6'} strokeWidth={4} opacity={0.85} />; })}
      {[0, 1, 2].map((k) => { const q = (t * 3 + k / 3) % 1; return <Ck key={k} d={`M${CX - 26 + k * 26} ${170 - 90 * q}q18 -18 0 -36t0 -34`} w={6} o={Math.sin(Math.PI * q)} />; })}
      {/* coretan kanan: molekul terlukis */}
      <Dr d={hex(1200, 330, 78)} p={0.02} c="#a8f0c0" w={8} /><Dr d={hex(1335, 330, 78)} p={0.08} c="#a8f0c0" w={8} /><Dr d="M1200 408V486M1402 291L1470 252M1267 369L1267 369M1132 291L1066 252" p={0.14} c="#ffe08a" w={8} />{[[1200, 508, 24, '#ff9fb0', 0.18], [1492, 240, 26, '#8fd0ff', 0.2], [1044, 240, 24, '#ffe08a', 0.22]].map(([x, y, s, c, p], i) => <Dr key={i} d={`M${(x as number) - (s as number)} ${y}a${s} ${s} 0 1 1 0 1`} p={p as number} c={c as string} w={8} />)}<Dr d="M1156 306V356M1379 306V356M1222 270L1258 291" p={0.12} c="#a8f0c0" w={5} />
      <Dr d="M960 700V560M960 700H1140" p={0.3} c="#f4f1e6" w={7} /><Dr d="M968 690C1010 690 1030 670 1050 630S1090 572 1132 568" p={0.36} c="#ff9fb0" w={8} /><Dr d="M1220 610H1330M1300 586L1332 610L1300 634" p={0.42} c="#ffe08a" w={8} />
      <Dr d="M1470 560C1420 520 1400 580 1440 620C1400 650 1430 710 1480 680C1500 730 1570 710 1560 660C1610 650 1610 590 1560 586C1560 530 1490 520 1470 560Z" p={0.48} c="#8fd0ff" w={8} />
      <Ck d={`M1240 985V${890 + j(5)}M1240 985H1330V890H1240M1248 ${930}H1322`} c="#ffe08a" w={7} /><Ck d="M1390 985V820M1420 985V820M1384 818H1426M1390 985Q1405 1000 1420 985" w={7} /><path d="M1393 978V900H1417V978Q1405 992 1393 978Z" fill="#8fd0ff" opacity={0.4} />
      <Ck d="M120 1008Q700 992 1180 1006T1850 1000" w={8} />
      {DU.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.06 + 0.13 * p} />)}
    </svg>
  );
};
