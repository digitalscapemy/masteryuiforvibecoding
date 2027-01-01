import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** penunjuk angin bentuk rusa | berputar oleh angin, awan bergerak | puncak bumbung | bawah | siluet tembaga | hijau tembaga, senja | kiri */
export const X0349ReindeerWeathervane: React.FC = () => {
  const t = useT();
  const ya = 62 * Math.sin(TAU * t) + 22 * Math.sin(TAU * 3 * t + 0.6) + 20, c = Math.cos((ya * Math.PI) / 180), cx = 1290, cp = ['#1f5f5a', '#4fa898', '#a8dccb'], sx = Math.sign(c) * Math.max(0.12, Math.abs(c));
  return <Sv bg="#f0a07a"><defs><G id="b" v s="0 #3a3f78, .35 #8f6a9f, .65 #f0946f, .85 #ffcf98, 1 #ffe6c0" /><G id="cu" v s="0 #a8dccb, .35 #4fa898, .8 #1f5f5a, 1 #8a5a3a" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={460} cy={760} r={130} fill="#fff0cc" opacity={0.9} /><circle cx={460} cy={760} r={220} fill="#fff0cc" opacity={0.25} />
    {[[0.05, 200, 1.5, 2], [0.4, 330, 1.1, 2], [0.7, 150, 1.2, 3], [0.2, 500, 1.3, 1], [0.66, 600, 1, 1]].map(([p, y, s, v], i) => <g key={i} transform={tr(-500 + fr(p + t * v) * 2920, y, s)} opacity={0.75}><path d="M-300 20Q-260 -10 -180 -10Q-160 -46 -90 -40Q-40 -76 30 -44Q110 -60 130 -18Q240 -24 300 6Q200 14 120 22Q-80 38 -300 20Z" fill={i < 3 ? '#b58fb8' : '#ffdcc0'} /><path d="M-300 20Q-120 8 30 14T300 6Q200 14 120 22Q-80 38 -300 20Z" fill={i < 3 ? '#7f5f96' : '#f0a88a'} /></g>)}
    {N(8).map((i) => { const k = fr(i / 8 + t * 3), x = -100 + k * 2200, y = 300 + (i % 4) * 130 + 40 * Math.sin(k * 7 + i); return <path key={i} d={`M${x} ${y}q40 -24 80 0t80 0q30 -14 24 -34`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5 * Math.sin(k * Math.PI)} />; })}
    <path d="M640 1090L1290 760L1960 1090Z" fill="#4a3348" />{N(8).map((r) => N(24).map((i) => { const y = 800 + r * 40, w = (y - 760) * 1.97, x = 1290 - w + i * 62 + (r % 2) * 31; return x < 1290 + w - 20 ? <path key={`${r}${i}`} d={`M${x} ${y}q31 26 62 0`} stroke="#33213a" strokeWidth={6} fill="none" /> : null; }))}<path d="M620 1100L1290 744L1980 1100L1900 1100Q1840 1030 1780 1046Q1740 990 1660 1000Q1620 930 1540 940Q1500 870 1420 880Q1370 810 1290 820Q1200 816 1160 880Q1080 872 1040 940Q950 930 920 1000Q840 990 800 1050Q740 1036 690 1100Z" fill="#fff6ee" />
    <path d={`M${cx} 790V240`} stroke="#1f4f4c" strokeWidth={17} /><path d={`M${cx} 790V240`} stroke="#7fc8b6" strokeWidth={4} /><circle cx={cx} cy={690} r={30} fill="url(#cu)" /><g stroke="url(#cu)" strokeWidth={11}><path d={`M${cx - 190} 606H${cx + 190}`} stroke="#2f7f76" />{[[-190, 1], [190, 1]].map(([x]) => <g key={x} fill="#2f7f76" stroke="none"><path d={P(star(cx + x, 606, 32, 12, 4))} /></g>)}<path d={`M${cx - 80} 636L${cx + 80} 576`} stroke="#4fa898" strokeWidth={8} /><circle cx={cx - 84} cy={638} r={12} fill="#4fa898" stroke="none" /><circle cx={cx + 84} cy={574} r={9} fill="#4fa898" stroke="none" /></g><circle cx={cx} cy={606} r={19} fill="#2f7f76" />
    <g transform={`translate(${cx} 420) scale(${sx} 1)`}><path d="M-330 40H300" stroke="#2f7f76" strokeWidth={15} /><path d="M290 8L390 40L290 72L310 40Z" fill="url(#cu)" /><path d="M-330 40L-400 -6H-350L-300 40L-350 86H-400Z" fill="url(#cu)" />
      <path d="M-170 -40Q-176 -116 -80 -116H60Q110 -124 130 -190L150 -222L196 -236Q232 -226 244 -204Q236 -184 200 -184Q190 -110 130 -60L150 -20L196 6L190 24L134 2L100 -40Q0 -24 -90 -40L-120 0L-170 26L-178 8L-142 -22L-150 -46Z" fill="url(#cu)" stroke="#1f4f4c" strokeWidth={6} strokeLinejoin="round" /><path d="M70 -40L120 34M-60 -40L-100 34" stroke="#2f7f76" strokeWidth={17} strokeLinecap="round" /><path d="M160 -226Q120 -290 160 -350M142 -280L96 -306M190 -232Q214 -296 262 -318M216 -286L212 -344" stroke="#1f4f4c" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M160 -226Q120 -290 160 -350M142 -280L96 -306M190 -232Q214 -296 262 -318M216 -286L212 -344" stroke="#7fc8b6" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-140 -86Q-40 -104 70 -92Q120 -100 150 -170" stroke="#c9efe2" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /><circle cx={198} cy={-212} r={6} fill="#1f3f3c" /></g><circle cx={cx} cy={236} r={0} fill="#fff" />
    {rnd(8, 60, 4).map((q, i) => { const k = fr(q[0] + t * (2 + (i % 2))); return <circle key={i} cx={-60 + k * 2040} cy={q[1] * 1000 + 140 * k} r={2 + q[2] * 4.5} fill="#fff" opacity={0.85 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
