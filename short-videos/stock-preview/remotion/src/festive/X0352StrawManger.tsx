import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** palungan kosong berjerami bercahaya | cahaya bernafas, habuk emas naik | kandang | depan | cahaya chiaroscuro | emas, coklat tua | kiri */
export const X0352StrawManger: React.FC = () => {
  const t = useT();
  const br = 0.82 + 0.18 * wave(t, 1), cx = 1270;
  return <Sv bg="#0d0806"><defs><R id="b" u x={cx} y={620} r={1150} s="0 #a8692c, .22 #6b3f1c, .55 #2b180d, 1 #0b0605" /><R id="g" s="0 #fffbe6, .14 #ffe9a8 .8, .4 #ffc45a .3, 1 #ffb03a 0" /><G id="w" v s="0 #a86f3c, .5 #7a4a24, 1 #3a200f" /><G id="w2" s="0 #4a2a14, .5 #9a6230, 1 #3a200f" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(13).map((i) => <path key={i} d={`M${i * 160} 0V860`} stroke="#070403" strokeWidth={9} opacity={0.6} />)}<path d="M0 0L760 0L0 420ZM1920 0H1500L1920 260Z" fill="#070403" opacity={0.7} /><path d="M300 0L-40 220M1690 0L1960 170" stroke="#3a200f" strokeWidth={44} /><path d="M0 860H1920V1080H0Z" fill="#1f1209" /><ellipse cx={cx} cy={930} rx={820} ry={130} fill="#ffb84a" opacity={0.2 * br} />
    {rnd(5, 220, 4).map((q, i) => { const x = q[0] * 1920, d = Math.abs(x - cx) / 1100; return <path key={i} d={`M${x} ${880 + q[1] * 190}l${30 + q[2] * 60} ${(q[3] - 0.5) * 34}`} stroke={mix('#f0c060', '#3a2410', cl(d * 1.1))} strokeWidth={5} strokeLinecap="round" />; })}<ellipse cx={cx} cy={948} rx={430} ry={30} fill="#050302" opacity={0.6} />
    {N(18).map((i) => { const a = -Math.PI * (0.06 + 0.88 * (i / 17)), l = 620 + 90 * wave(t, 1, i * 0.17); return <path key={i} d={P([[cx, 600], [cx + l * Math.cos(a - 0.035), 600 + l * Math.sin(a - 0.035)], [cx + l * Math.cos(a + 0.035), 600 + l * Math.sin(a + 0.035)]])} fill="#ffdf9a" opacity={0.05 + 0.035 * wave(t, 2, i * 0.29)} />; })}<circle cx={cx} cy={590} r={560} fill="url(#g)" opacity={0.75 * br} />
    <path d={`M${cx - 250} 940L${cx + 130} 560M${cx - 130} 560L${cx + 250} 940`} stroke="#2b170b" strokeWidth={44} strokeLinecap="round" /><path d={`M${cx - 250} 934L${cx + 130} 554M${cx - 130} 554L${cx + 250} 934`} stroke="url(#w2)" strokeWidth={34} strokeLinecap="round" />
    <path d={`M${cx - 360} 560Q${cx - 260} 480 ${cx} 470Q${cx + 260} 480 ${cx + 360} 560L${cx + 300} 640H${cx - 300}Z`} fill="#e0aa4a" />{rnd(9, 170, 5).map((q, i) => { const x = cx - 340 + q[0] * 680, u = (x - cx) / 340, y = 590 - 100 * (1 - u * u) * q[1] - 10; return <path key={i} d={`M${x} ${y}q${(q[2] - 0.5) * 80} ${-20 - q[3] * 36} ${(q[2] - 0.5) * 150} ${-6 + q[4] * 30}`} stroke={['#ffe9a8', '#f0c25a', '#c98f34', '#a8702a'][i % 4]} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    <path d={`M${cx - 210} 560Q${cx - 150} 490 ${cx - 20} 494Q${cx + 130} 486 ${cx + 210} 556Q${cx + 140} 590 ${cx} 584Q${cx - 130} 594 ${cx - 210} 560Z`} fill="#fffaf0" /><path d={`M${cx - 170} 556Q${cx - 60} 520 ${cx + 40} 548T${cx + 180} 552M${cx - 110} 530Q${cx} 506 ${cx + 110} 528`} stroke="#e0c99a" strokeWidth={6} fill="none" /><path d={`M${cx + 120} 560Q${cx + 170} 640 ${cx + 140} 720Q${cx + 176} 740 ${cx + 206} 716Q${cx + 216} 620 ${cx + 200} 556Z`} fill="#f3e6cc" /><path d={`M${cx + 160} 580Q${cx + 186} 650 ${cx + 172} 720`} stroke="#c9b083" strokeWidth={5} fill="none" /><ellipse cx={cx} cy={530} rx={170} ry={50} fill="#fffbe6" opacity={0.5 * br} />
    {[0, 1, 2].map((i) => <g key={i}><path d={`M${cx - 380 + i * 32} ${584 + i * 64}H${cx + 380 - i * 32}L${cx + 362 - i * 32} ${640 + i * 64}H${cx - 362 + i * 32}Z`} fill="url(#w)" stroke="#2b170b" strokeWidth={5} /><path d={`M${cx - 350 + i * 32} ${598 + i * 64}H${cx + 350 - i * 32}`} stroke="#e0aa6a" strokeWidth={4} opacity={0.7} /><path d={`M${cx - 200 + i * 60} ${616 + i * 64}q90 -12 200 2`} stroke="#3a200f" strokeWidth={4} fill="none" /></g>)}{[-1, 1].map((s) => <path key={s} d={`M${cx + s * 372} 560L${cx + s * 296} 800L${cx + s * 250} 800L${cx + s * 324} 560Z`} fill="url(#w2)" stroke="#2b170b" strokeWidth={5} />)}<path d={`M${cx + 130} 570Q${cx + 176} 640 ${cx + 150} 716Q${cx + 176} 734 ${cx + 200} 712Q${cx + 210} 620 ${cx + 196} 566Z`} fill="#f3e6cc" />
    {rnd(12, 80, 5).map((q, i) => { const k = fr(q[1] + t * (1 + (i % 2))); return <circle key={i} cx={cx + (q[0] - 0.5) * 760 * (0.4 + k) + 24 * wave(t, 1, q[2])} cy={600 - 560 * k} r={1.5 + q[3] * 4} fill="#ffe9a8" opacity={Math.sin(k * Math.PI) * 0.9} />; })}
  </Sv>;
};
