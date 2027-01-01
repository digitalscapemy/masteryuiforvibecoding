import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** buah-buahan marzipan mini | berputar atas pinggan tingkat | kedai manisan Sicily | depan | porselin pastel | pastel | kanan */
export const X0217MarzipanFruits: React.FC = () => {
  const t = useT();
  const cx = 640, F = [
    <g key="l"><path d="M-38 0Q-30 -34 0 -34Q30 -34 40 0Q30 34 0 34Q-30 34 -38 0Z" fill="#f6d53f" /><path d="M36 -6l16 4l-14 10z" fill="#e3b92b" /><ellipse cx={-10} cy={-14} rx={14} ry={7} fill="#fff6b8" /></g>,
    <g key="s"><path d="M0 40Q-42 6 -34 -22Q0 -40 34 -22Q42 6 0 40Z" fill="#ef4f5f" />{N(9).map((i) => <circle key={i} cx={-18 + (i % 3) * 18} cy={-12 + Math.floor(i / 3) * 14} r={2.6} fill="#ffe9a8" />)}<path d="M-26 -26L0 -18L26 -26L12 -36L0 -46L-12 -36Z" fill="#56a65c" /></g>,
    <g key="p"><path d="M0 -44Q18 -40 18 -14Q40 4 34 26Q20 44 0 42Q-20 44 -34 26Q-40 4 -18 -14Q-18 -40 0 -44Z" fill="#b9cf52" /><path d="M14 4Q32 16 22 34" stroke="#e98a6a" strokeWidth={12} opacity={0.5} fill="none" strokeLinecap="round" /><path d="M0 -44l6 -16" stroke="#6b4424" strokeWidth={6} /><ellipse cx={-14} cy={10} rx={7} ry={13} fill="#eaf3a8" /></g>,
    <g key="c"><circle r={38} fill="#f9a56b" /><path d="M0 -38Q-18 0 4 38" stroke="#d9743f" strokeWidth={5} fill="none" /><circle cx={16} cy={6} r={20} fill="#f0705f" opacity={0.4} /><path d="M2 -36q14 -20 38 -14q-10 18 -38 14z" fill="#6db36a" /></g>,
    <g key="g">{[[-18, -14], [6, -18], [26, -8], [-8, 6], [16, 10], [4, 28]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill="#9b6bc4" /><circle cx={x - 4} cy={y - 5} r={4} fill="#e6d2f6" /></g>)}<path d="M2 -30v-16" stroke="#6b4424" strokeWidth={6} /></g>,
    <g key="o"><circle r={37} fill="#ff9a35" />{N(8).map((i) => <circle key={i} cx={22 * Math.cos(i * 2.4)} cy={22 * Math.sin(i * 1.7)} r={2.4} fill="#e27a17" />)}<ellipse cx={-12} cy={-14} rx={12} ry={7} fill="#ffd9a0" /><path d="M0 -36q-12 -18 -34 -14q8 18 34 14z" fill="#5fae62" /></g>];
  const tier = (y: number, rx: number, n: number, sgn: number, o: number) => { const it = N(n).map((i) => { const a = TAU * (i / n + sgn * t); return {i, x: cx + rx * 0.8 * Math.sin(a), z: Math.cos(a)}; }).sort((a, b) => a.z - b.z); const fr0 = (w: number) => it.filter((q) => (w ? q.z >= 0 : q.z < 0)).map((q) => <g key={q.i}><ellipse cx={q.x} cy={y + q.z * rx * 0.16 + 8} rx={34} ry={9} fill="#a98aa0" opacity={0.35} /><g transform={tr(q.x, y - 30 + q.z * rx * 0.16, 0.92 + q.z * 0.16, 5 * Math.sin(q.i * 3))}>{F[(q.i + o) % 6]}</g></g>); return <g><ellipse cx={cx} cy={y + 16} rx={rx} ry={rx * 0.23} fill="#d9b7c6" /><ellipse cx={cx} cy={y} rx={rx} ry={rx * 0.23} fill="#fffdfb" /><ellipse cx={cx} cy={y} rx={rx * 0.9} ry={rx * 0.2} fill="#f7ebf0" stroke="#e7b64f" strokeWidth={4} />{N(Math.round(rx / 11)).map((i, _, A) => { const a = (i / A.length) * Math.PI; return <circle key={i} cx={cx - rx * Math.cos(a)} cy={y + 13 + rx * 0.23 * Math.sin(a)} r={11} fill="#fffdfb" stroke="#e9cbd6" strokeWidth={2} />; })}{fr0(0)}<rect x={cx - 11} y={y - 210} width={22} height={212} fill="url(#rod)" />{fr0(1)}</g>; };
  return <Sv bg="#fbdfe0"><defs><G id="b" v s="0 #fdeee4, .6 #fbd9dc, 1 #e9b6c6" /><G id="rod" s="0 #c98f2c, .4 #fbe6ab, 1 #b97c1e" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(12).map((i) => <path key={i} d={`M${i * 180} 0h90v1080h-90z`} fill="#fff" opacity={0.25} />)}<path d={`M0 0H1920V70${N(16).map((i) => `q-60 90 -120 0`).join('')}Z`} fill="#8ccab8" /><path d={`M1920 70${N(16).map(() => `q-60 90 -120 0`).join('')}`} stroke="#fff" strokeWidth={8} fill="none" />
    <path d="M0 940H1920V1080H0Z" fill="#b2d8cc" /><path d="M0 940H1920V956H0Z" fill="#d6efe5" /><ellipse cx={cx} cy={962} rx={280} ry={26} fill="#6f9c8e" opacity={0.4} /><path d={`M${cx - 180} 958Q${cx - 30} 930 ${cx - 26} 850H${cx + 26}Q${cx + 30} 930 ${cx + 180} 958Q${cx} 984 ${cx - 180} 958Z`} fill="#fffdfb" stroke="#e7b64f" strokeWidth={4} />
    {tier(830, 430, 9, 1, 0)}{tier(600, 300, 7, -1, 3)}{tier(390, 180, 4, 1, 1)}<circle cx={cx} cy={170} r={22} fill="#e7b64f" /><circle cx={cx} cy={170} r={11} fill="#fbdfe0" />
    {rnd(3, 30, 4).map((q, i) => { const k = fr(q[1] + t); return <circle key={i} cx={q[0] * 1920} cy={1080 - k * 1000} r={3 + q[2] * 6} fill="#fff" opacity={0.7 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
