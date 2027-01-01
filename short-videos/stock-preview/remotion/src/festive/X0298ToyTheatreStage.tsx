import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });

/** pentas teater kertas mainan | tirai terbuka, latar hutan bergerak berlapis | meja | depan | teater kertas | merah, biru | tengah */
export const X0298ToyTheatreStage: React.FC = () => {
  const t = useT();
  const o = win(t, 0.05, 0.26, 0.78, 0.97), sh = wave(t, 1), cx = 960;
  const pl = (x: number, y: number, s: number, c: string, k: number) => <path key={k} d="M0 -300L56 -190H30L90 -90H40L110 20H-110L-40 -90H-90L-30 -190H-56Z" fill={c} transform={tr(x, y, s)} />;
  const Cur: React.FC<{s: number}> = ({s}) => { const w = lp(520, 130, o), n = 9; return <g transform={`translate(${cx} 0) scale(${s} 1)`}>{N(n).map((i) => { const x0 = 512 - w + (i * w) / n, x1 = x0 + w / n + 2, sw = 10 * wave(t, 2, i / 5) * o; return <path key={i} d={`M${x0} 210H${x1}V${lp(880, 560, o)}Q${x1 + sw} ${lp(880, 720, o)} ${lp(x1, 470 + i * 5, o)} 888H${lp(x0, 462 + i * 5, o)}Q${x0 + sw} ${lp(880, 720, o)} ${x0} ${lp(880, 560, o)}Z`} fill={i % 2 ? '#b01f33' : '#d8344a'} />; })}<path d={`M${512 - w} 210V${lp(880, 560, o)}`} stroke="#f0c05a" strokeWidth={8} />{o > 0.5 && <path d="M392 640Q450 690 516 640" stroke="#f0c05a" strokeWidth={15} fill="none" opacity={(o - 0.5) * 2} />}</g>; };
  return <Sv bg="#3a1f2c"><defs><R id="b" y={0.5} r={0.8} s="0 #7a4252, .6 #46283a, 1 #1f1020" /><G id="sk" v s="0 #1c3f78, .6 #5f93c4, 1 #cfe4f2" /><clipPath id="st"><rect x={440} y={200} width={1040} height={690} /></clipPath><G id="go" v s="0 #ffe9a8, .5 #d9a23c, 1 #9a6a1c" /><R id="fl" s="0 #ffe9a8 .9, 1 #ffe9a8 0" /></defs><rect width={W} height={H} fill="url(#b)" />{N(10).map((i) => N(6).map((j) => <path key={`${i}${j}`} d={`M${i * 210 + (j % 2) * 105} ${j * 200 - 30}q40 50 0 100q-40 -50 0 -100`} fill="#8a5062" opacity={0.25} />))}
    <g clipPath="url(#st)"><rect x={440} y={200} width={1040} height={690} fill="url(#sk)" /><circle cx={960 - 14 * sh} cy={400} r={92} fill="#fff6d8" /><circle cx={960 - 14 * sh} cy={400} r={140} fill="#fff6d8" opacity={0.2} /><path d={`M${440 - 30} 700L640 480L800 640L1010 500L1190 650L1360 520L1520 690V900H410Z`} fill="#8fb4d6" transform={`translate(${-22 * sh} 0)`} />
      <g transform={`translate(${44 * sh} 0)`}>{[460, 590, 730, 1190, 1330, 1470].map((x, i) => pl(x, 760, 0.8, '#4a7ba8', i))}<path d="M380 750Q700 700 960 740T1560 740V900H380Z" fill="#a9c9e2" /></g>
      <g transform={`translate(${900 + 150 * wave(t, 1, 0.1)} 800)`}><path d="M-90 0V-90Q-100 -130 -60 -132H30Q50 -140 62 -190L50 -214Q56 -232 76 -230L112 -222L116 -210L96 -196Q92 -130 66 -96V0H50V-70H-54L-74 -70V0ZM-46 0V-60H-34V0ZM28 0V-60H40V0Z" fill="#5c3420" stroke="#fff3da" strokeWidth={6} strokeLinejoin="round" /><path d="M70 -228Q40 -270 10 -280M58 -254L60 -300M38 -272L20 -310M80 -230Q104 -276 140 -284M96 -258L90 -304M116 -274L136 -314" stroke="#fff3da" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M70 -228Q40 -270 10 -280M58 -254L60 -300M38 -272L20 -310M80 -230Q104 -276 140 -284M96 -258L90 -304M116 -274L136 -314" stroke="#8a5a30" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={88} cy={-212} r={4} fill="#fff" /></g>
      <g transform={`translate(${-80 * sh} 0)`}><path d="M330 830Q700 780 1000 824T1620 810V900H330Z" fill="#dfeefa" />{[430, 560, 1370, 1500].map((x, i) => pl(x, 860, 1.15 - (i % 2) * 0.2, '#24507a', i))}</g>{fall(t, 5, 60, 440, 1480, 190, 900).map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={q[2] * 1.1} fill="#fff" opacity={q[3]} />)}<Cur s={-1} /><Cur s={1} /><path d={`M440 200H1480V270${N(8).map(() => 'q-65 86 -130 0').join('')}Z`} fill="#c12a40" /><path d={`M1480 270${N(8).map(() => 'q-65 86 -130 0').join('')}`} stroke="#f0c05a" strokeWidth={11} fill="none" /></g>
    <path d="M340 940V200Q340 60 620 60Q760 60 820 30Q960 -40 1100 30Q1160 60 1300 60Q1580 60 1580 200V940H1480V200H440V940Z" fill="#2f6b6f" stroke="url(#go)" strokeWidth={10} />{[390, 1530].map((x) => N(9).map((i) => <circle key={`${x}${i}`} cx={x} cy={280 + i * 74} r={15} fill="url(#go)" />))}<path d={P(star(960, 92, 62, 27, 8, TAU * t / 8))} fill="url(#go)" />{[-1, 1].map((s) => <path key={s} d={`M${960 + s * 110} 120Q${960 + s * 220} 70 ${960 + s * 330} 130Q${960 + s * 420} 190 ${960 + s * 480} 120`} stroke="url(#go)" strokeWidth={13} fill="none" strokeLinecap="round" />)}
    <path d="M300 890H1620L1660 990H260Z" fill="#8a4a30" /><path d="M300 890H1620L1628 910H292Z" fill="#d08a58" /><path d="M260 990H1660V1030H260Z" fill="#5c2c1c" />{N(9).map((i) => <g key={i}><circle cx={480 + i * 120} cy={930} r={90} fill="url(#fl)" opacity={0.5 + 0.15 * wave(t, 4, i / 9)} /><path d={`M${450 + i * 120} 960q30 -56 60 0z`} fill="url(#go)" /></g>)}
  </Sv>;
};
