import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** ayam belanda panggang atas pinggan berherba | kilau bergerak, wap, daun rosmari | meja jamuan | depan | cahaya realistik | jingga, emas | atas */
export const X0206RoastTurkeyPlatter: React.FC = () => {
  const t = useT();
  const cx = 960, sh = (p: number) => 0.45 + 0.35 * wave(t, 2, p);
  const bodyD = 'M560 770C520 640 600 470 800 420C900 392 1060 392 1150 430C1330 500 1400 640 1360 770Z';
  return <Sv bg="#2a0f0a"><defs><R id="b" x={0.5} y={0.62} r={0.75} s="0 #a8481c, .4 #632112, 1 #1f0a0a" /><R id="sk" x={0.42} y={0.3} r={0.8} s="0 #f7b652, .35 #dd8127, .7 #a84c14, 1 #6a2609" /><R id="lg" x={0.4} y={0.3} r={0.75} s="0 #f9bd5c, .45 #d67722, 1 #7d2f0c" /><G id="pl" v s="0 #f3f1ee, .4 #b9b6b6, .7 #7e7a7e, 1 #d8d4d2" /><R id="gl" s="0 #ffd894 .75, .4 #ffb04a .2, 1 #ffb04a 0" /><R id="or" s="0 #ffd27a, .8 #f79a26, .82 #fff0cf, .9 #f08a1c, 1 #e07410" /></defs>
    <rect width={W} height={H} fill="url(#b)" />
    {rnd(3, 26, 4).map((r, i) => <circle key={i} cx={r[0] * 1920} cy={80 + r[1] * 520} r={26 + r[2] * 60} fill={r[3] > 0.5 ? '#ffb454' : '#ff7d3a'} opacity={0.06 + 0.05 * wave(t, 1 + (i % 3), r[3])} />)}
    <rect y={860} width={W} height={220} fill="#3c120d" /><rect y={860} width={W} height={8} fill="#7c2f1b" />
    {[210, 1710].map((x, i) => <g key={x}><circle cx={x} cy={500} r={270} fill="url(#gl)" opacity={0.7 + 0.16 * wave(t, 5 + i, i / 2)} /><rect x={x - 26} y={600} width={52} height={280} fill="#f3e3c6" /><path d={`M${x - 26} 600q14 26 10 60q12 8 12 -20q16 10 30 -40z`} fill="#fff6e0" /><path d={`M${x - 60} 880h120l-20 34h-80z`} fill="#c69a52" /><path d={`M${x} 606Q${x - 24} 570 ${x + 5 * wave(t, 6, i)} 504Q${x + 26} 568 ${x} 606Z`} fill="#ffd56a" /><path d={`M${x} 606Q${x - 11} 584 ${x + 2 * wave(t, 6, i)} 552Q${x + 12} 584 ${x} 606Z`} fill="#fff6d8" /></g>)}
    <ellipse cx={cx} cy={890} rx={720} ry={60} fill="#150505" opacity={0.6} /><ellipse cx={cx} cy={850} rx={690} ry={84} fill="url(#pl)" /><ellipse cx={cx} cy={838} rx={640} ry={66} fill="#8d8788" /><ellipse cx={cx} cy={834} rx={600} ry={56} fill="#c9c3c0" />
    {N(26).map((i) => { const a = (i / 26) * TAU, x = cx + 560 * Math.cos(a), y = 812 + 44 * Math.sin(a); return <g key={i} transform={tr(x, y, 1, 30 * Math.sin(i * 3) + 3 * wave(t, 1, i / 9))}><path d="M-70 0Q0 -12 70 -4" stroke="#31572f" strokeWidth={6} fill="none" />{N(11).map((k) => <path key={k} d={`M${-60 + k * 12} -4l10 -26M${-60 + k * 12} -4l12 20`} stroke={k % 2 ? '#4d8148' : '#6aa05a'} strokeWidth={6} strokeLinecap="round" />)}</g>; })}
    <g><path d="M1290 560C1400 470 1540 540 1530 660C1520 760 1380 800 1290 760Z" fill="url(#lg)" /><path d="M1500 620L1620 560" stroke="#f3e4c8" strokeWidth={34} strokeLinecap="round" /><circle cx={1628} cy={544} r={24} fill="#fff3da" /><circle cx={1638} cy={574} r={22} fill="#f5e3c2" /></g>
    <path d={bodyD} fill="url(#sk)" />
    <path d="M700 500Q860 420 1060 440" stroke="#ffe3a0" strokeWidth={26} strokeLinecap="round" fill="none" opacity={sh(0)} /><path d="M640 610Q660 560 700 530" stroke="#ffe3a0" strokeWidth={18} strokeLinecap="round" fill="none" opacity={sh(0.3)} />
    {rnd(8, 90, 3).map((r, i) => { const a = r[0] * Math.PI, d = Math.sqrt(r[1]); return <circle key={i} cx={960 + 370 * d * Math.cos(a)} cy={770 - 330 * d * Math.sin(a)} r={2 + r[2] * 5} fill={r[2] > 0.6 ? '#ffd27a' : '#7d330e'} opacity={0.35} />; })}
    <path d="M540 690C500 560 640 500 760 580C860 650 850 760 740 790C640 812 560 770 540 690Z" fill="url(#lg)" /><path d="M560 720Q600 800 740 790" stroke="#6a2609" strokeWidth={10} fill="none" opacity={0.6} /><path d="M566 742L430 800" stroke="#f3e4c8" strokeWidth={36} strokeLinecap="round" /><circle cx={414} cy={790} r={25} fill="#fff3da" /><circle cx={424} cy={820} r={24} fill="#f5e3c2" /><path d="M590 610Q640 556 720 580" stroke="#ffe9b4" strokeWidth={18} strokeLinecap="round" fill="none" opacity={sh(0.6)} />
    <path d="M920 560C1010 500 1190 540 1230 640C1180 720 1020 720 940 660Z" fill="#c4631b" /><path d="M960 580Q1060 530 1170 590" stroke="#ffdb8e" strokeWidth={14} strokeLinecap="round" fill="none" opacity={sh(0.8)} /><path d="M940 660C1020 720 1180 720 1230 640" stroke="#6a2609" strokeWidth={9} fill="none" opacity={0.7} />
    {[[590, 850, 62], [1330, 846, 66], [1000, 872, 58]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) scale(1 .62)`}><circle r={r} fill="url(#or)" />{N(9).map((k) => <path key={k} d={`M0 0L${r * 0.76 * Math.cos((k * TAU) / 9)} ${r * 0.76 * Math.sin((k * TAU) / 9)}`} stroke="#ffe7b8" strokeWidth={4} />)}</g>)}
    {rnd(12, 30, 3).map((r, i) => { const x = 440 + (i / 30) * 1060 + r[0] * 20, y = 846 + 34 * Math.sin((i / 30) * Math.PI) + r[1] * 16; return <g key={i}><circle cx={x} cy={y} r={15} fill="#b3121f" /><circle cx={x - 5} cy={y - 5} r={4} fill="#ffb8b0" opacity={0.5 + 0.4 * wave(t, 2, i / 7)} /></g>; })}
    {N(5).map((i) => <path key={i} d={S(N(9).map((k) => [720 + i * 125 + 46 * Math.sin(k * 0.8 - TAU * (t * (i % 2 ? 1 : 2) + i * 0.23)) * (k / 8), 430 - k * 46]), false)} stroke="#ffe9cf" strokeWidth={34 - i * 3} fill="none" strokeLinecap="round" opacity={0.055} />)}
  </Sv>;
};
