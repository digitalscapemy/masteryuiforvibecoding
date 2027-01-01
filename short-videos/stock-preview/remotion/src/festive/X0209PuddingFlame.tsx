import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** puding Christmas kukus berhias holly | api biru menjilat kubah puding | bilik makan gelap | sisi | realistik gelap | ungu tua, biru | kiri */
export const X0209PuddingFlame: React.FC = () => {
  const t = useT();
  const cx = 1290, cy = 790, tong = (i: number, n: number, s: number) => { const a = Math.PI * (0.04 + (0.92 * i) / (n - 1)), bx = cx - 300 * Math.cos(a), by = cy - 290 * Math.sin(a) + 20, hh = (60 + 120 * Math.sin(a)) * s * (0.72 + 0.28 * Math.sin(TAU * (t * (3 + (i % 3)) + i * 0.37))), sw = 24 * Math.sin(TAU * (t * (2 + (i % 2)) + i * 0.21)), w = 46 * s; return `M${bx - w} ${by + 24}C${bx - w} ${by - hh * 0.3} ${bx + sw - 18} ${by - hh * 0.5} ${bx + sw} ${by - hh}C${bx + sw + 14} ${by - hh * 0.5} ${bx + w} ${by - hh * 0.3} ${bx + w} ${by + 24}Z`; };
  const fl = 0.8 + 0.1 * wave(t, 7) + 0.1 * wave(t, 11, 0.3);
  const leaf = 'M0 0C10 -18 24 -20 36 -46C50 -30 62 -34 84 -58C88 -34 104 -32 134 -34C118 -16 120 -6 136 14C110 10 98 14 86 32C74 14 60 12 38 24C34 10 18 8 0 0Z';
  return <Sv bg="#0b0916"><defs><R id="b" x={0.67} y={0.62} r={0.7} s="0 #2a2a6a, .45 #17133a, 1 #08060f" /><R id="pd" x={0.38} y={0.3} r={0.8} s="0 #6a3a24, .5 #3a1c12, 1 #160a08" /><G id="f1" v s="0 #2a4dff 0, .3 #2f6bff .55, .8 #4aa8ff .6, 1 #2a4dff .05" /><G id="f2" v s="0 #7ad0ff 0, .5 #9fe0ff .7, 1 #5a8cff .05" /><R id="gl" s="0 #4a86ff .7, .5 #3050d8 .2, 1 #2030a0 0" /><G id="lf" s="0 #1d6b3c, 1 #49a968" /></defs>
    <rect width={W} height={H} fill="url(#b)" />
    {N(7).map((i) => <rect key={i} x={i * 300 - 40} y={0} width={280} height={760} fill="none" stroke="#3b3676" strokeWidth={5} opacity={0.22} />)}
    <ellipse cx={cx} cy={cy - 120} rx={720} ry={600} fill="url(#gl)" opacity={fl * 0.8} />
    <path d="M0 900H1920V1080H0Z" fill="#150d1c" /><ellipse cx={cx} cy={940} rx={640} ry={70} fill="#4a7dff" opacity={0.16 * fl} />
    <ellipse cx={cx} cy={880} rx={500} ry={70} fill="#b9b3c9" /><ellipse cx={cx} cy={868} rx={490} ry={64} fill="#e9e4ef" /><ellipse cx={cx} cy={862} rx={380} ry={44} fill="#9d97b8" />
    {N(28).map((i) => { const a = (i / 28) * TAU; return <ellipse key={i} cx={cx + 440 * Math.cos(a)} cy={868 + 54 * Math.sin(a)} rx={9} ry={5} fill="#5a6bb8" />; })}
    <path d={`M${cx - 310} 830C${cx - 330} 600 ${cx - 190} 490 ${cx} 490C${cx + 190} 490 ${cx + 330} 600 ${cx + 310} 830C${cx + 200} 880 ${cx - 200} 880 ${cx - 310} 830Z`} fill="url(#pd)" />
    {rnd(6, 90, 4).map((q, i) => { const a = q[0] * Math.PI, d = Math.sqrt(q[1]) * 0.93; return <ellipse key={i} cx={cx + 300 * d * Math.cos(a)} cy={838 - 330 * d * Math.sin(a)} rx={6 + q[2] * 15} ry={5 + q[2] * 9} fill={['#8b4a26', '#120706', '#a8582a', '#5b1a1a'][i % 4]} opacity={0.75} transform={rot(q[3] * 180, cx + 300 * d * Math.cos(a), 838 - 330 * d * Math.sin(a))} />; })}
    <path d={`M${cx - 290} 770C${cx - 270} 610 ${cx - 180} 520 ${cx - 40} 506`} stroke="#6fa4ff" strokeWidth={14} fill="none" opacity={0.5 * fl} strokeLinecap="round" /><path d={`M${cx + 296} 770C${cx + 280} 640 ${cx + 220} 560 ${cx + 120} 520`} stroke="#6fa4ff" strokeWidth={10} fill="none" opacity={0.4 * fl} strokeLinecap="round" />
    <path d={`M${cx - 210} 560C${cx - 160} 460 ${cx + 150} 450 ${cx + 214} 560C${cx + 220} 640 ${cx + 180} 640 ${cx + 160} 590C${cx + 130} 560 ${cx + 110} 700 ${cx + 70} 690C${cx + 40} 680 ${cx + 50} 590 ${cx + 10} 590C${cx - 30} 590 ${cx - 30} 740 ${cx - 76} 730C${cx - 110} 720 ${cx - 90} 600 ${cx - 130} 590C${cx - 170} 580 ${cx - 200} 640 ${cx - 210} 560Z`} fill="#f4ecdf" /><path d={`M${cx - 180} 540C${cx - 120} 486 ${cx + 40} 480 ${cx + 110} 498`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" />
    <g transform={`translate(${cx} 498)`}><path d={leaf} fill="url(#lf)" transform="rotate(-16)" /><path d={leaf} fill="url(#lf)" transform="scale(-1 1) rotate(-12)" /><path d="M0 0L120 -44M0 0L-120 -36" stroke="#a5d9a7" strokeWidth={4} opacity={0.6} />{[[-16, -10], [18, -14], [2, -36]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={20} fill="#c51d2a" /><circle cx={x - 6} cy={y - 7} r={5} fill="#ffc9c9" /></g>)}</g>
    {N(13).map((i) => <path key={i} d={tong(i, 13, 1)} fill="url(#f1)" />)}{N(10).map((i) => <path key={`b${i}`} d={tong(i, 10, 0.55)} fill="url(#f2)" />)}
    {rnd(31, 34, 4).map((q, i) => { const k = fr(q[1] + t * (1 + (i % 3))); return <circle key={i} cx={cx + (q[0] - 0.5) * 560 + 26 * wave(t, 2, q[2])} cy={600 - k * 500} r={2 + q[3] * 3} fill={i % 4 ? '#8fc6ff' : '#ffb45a'} opacity={Math.sin(k * Math.PI) * 0.8} />; })}
  </Sv>;
};
