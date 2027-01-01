import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** permainan memancing magnet | kolam berputar, mulut ikan terbuka, pancing turun | meja | atas serong | vektor retro | biru, koral | kanan */
export const X0294MagnetFishing: React.FC = () => {
  const t = useT();
  const cx = 660, cy = 640, sq = 0.5, R0 = 470, H0 = [[0, 300, 0], [0.166, 300, 1], [0.333, 300, 2], [0.5, 300, 3], [0.666, 300, 4], [0.833, 300, 5], [0.05, 140, 2], [0.383, 140, 4], [0.716, 140, 0]], col = ['#ff5f5f', '#ffb52e', '#4fc07a', '#a86fe0', '#ff8fc0', '#3f8fe0'];
  const th = Math.PI * 0.36, catchU = win(t, 0.3, 0.42, 0.46, 0.58), fi = H0.map(([p, r, c], i) => { const a = TAU * (p + t); return {i, c, x: cx + r * Math.cos(a), y: cy + r * sq * Math.sin(a), z: Math.sin(a), o: Math.max(0, wave(t, 5, p * 3))}; }).sort((a, b) => a.y - b.y);
  const tg = fi.find((f) => f.i === 0)!, lx = lp(1080, tg.x, seg(t, 0.14, 0.28) - seg(t, 0.68, 0.84)), ly = lp(330, tg.y - 70, win(t, 0.28, 0.38, 0.42, 0.5) + win(t, 0.53, 0.61, 0.64, 0.74)), got = t > 0.385 && t < 0.62 ? 1 : 0, rel = seg(t, 0.62, 0.66);
  const Fi = (c: string, o: number, s = 1) => <g transform={`scale(${s})`}><path d="M-44 20Q-56 -60 0 -84Q56 -60 44 20Q0 40 -44 20Z" fill={c} /><path d="M10 -82Q56 -60 44 20Q26 32 10 34Z" fill="#000" opacity={0.12} /><path d={`M-34 -44Q0 ${-44 - 34 - 20 * o} 34 -44Q0 ${-44 + 14 + 16 * o} -34 -44Z`} fill="#5c1830" /><path d={`M-38 -44Q0 ${-50 - 34 - 20 * o} 38 -44`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cy={-42} r={8} fill="#c9ced8" /><circle cx={-28} cy={-16} r={11} fill="#fff" /><circle cx={28} cy={-16} r={11} fill="#fff" /><circle cx={-28} cy={-16} r={5} fill="#241430" /><circle cx={28} cy={-16} r={5} fill="#241430" /><path d="M-44 0L-68 -14L-64 20ZM44 0L68 -14L64 20Z" fill={c} /><path d="M-20 10q10 8 20 0t20 0" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} /></g>;
  return <Sv bg="#ffd9c2"><defs><R id="b" x={0.34} y={0.5} r={0.9} s="0 #fff1e4, .6 #ffdcc4, 1 #f2a98a" /></defs><rect width={W} height={H} fill="url(#b)" />{N(15).map((i) => N(8).map((j) => <circle key={`${i}${j}`} cx={i * 140 + (j % 2) * 70} cy={j * 140 + 40} r={11} fill="#fff" opacity={0.45} />))}
    <ellipse cx={cx + 20} cy={cy + 230} rx={560} ry={120} fill="#b0604a" opacity={0.35} /><path d={`M${cx - 540} ${cy}V${cy + 110}A540 270 0 0 0 ${cx + 540} ${cy + 110}V${cy}Z`} fill="#e5484f" /><path d={`M${cx - 540} ${cy + 46}A540 270 0 0 0 ${cx + 540} ${cy + 46}V${cy + 70}A540 270 0 0 1 ${cx - 540} ${cy + 70}Z`} fill="#ffd25e" /><ellipse cx={cx} cy={cy} rx={540} ry={270} fill="#ff6f6a" /><ellipse cx={cx} cy={cy} rx={R0 + 16} ry={(R0 + 16) * sq} fill="#b32f3c" /><ellipse cx={cx} cy={cy + 8} rx={R0} ry={R0 * sq} fill="#3f9fe0" /><ellipse cx={cx} cy={cy + 12} rx={R0 - 20} ry={(R0 - 20) * sq} fill="#5fb8f0" />
    {N(10).map((i) => { const a = TAU * (i / 10 + t), r = i % 2 ? 400 : 220, p = (b: number) => `${cx + r * Math.cos(a + b)} ${cy + 10 + r * sq * Math.sin(a + b)}`; return <path key={i} d={`M${p(0)}A${r} ${r * sq} 0 0 1 ${p(0.36)}`} stroke="#bfe6ff" strokeWidth={8} fill="none" strokeLinecap="round" />; })}<g transform={`translate(${cx} ${cy})`}>{N(8).map((i) => { const a = TAU * (i / 8 + t); return <ellipse key={i} cx={40 * Math.cos(a)} cy={20 * Math.sin(a)} rx={26} ry={14} fill={i % 2 ? '#7fd08a' : '#5cba70'} />; })}<circle cy={-10} r={17} fill="#ffd25e" /></g>
    {fi.map((f) => { const ht = f.i === 0 && got ? 1 : 0; return <g key={f.i}><ellipse cx={f.x} cy={f.y + 14} rx={62} ry={26} fill="#2a78b8" />{!(ht) && <g transform={tr(f.x, f.y - 8 * f.o)}>{Fi(col[f.c], f.i === 0 && t > 0.3 && t < 0.4 ? 1 : f.o)}</g>}<path d={`M${f.x - 62} ${f.y + 14}A62 26 0 0 0 ${f.x + 62} ${f.y + 14}V${f.y + 34}A62 26 0 0 1 ${f.x - 62} ${f.y + 34}Z`} fill="#5fb8f0" /></g>; })}
    {got ? <g transform={tr(lx, ly + 62 + 0 * rel, 1, 10 * wave(t, 6))}>{Fi(col[0], 0.9)}</g> : null}<path d={`M${lx + 210} ${ly - 380 + 60}Q${lx + 90} ${ly - 360} ${lx} ${ly - 330}`} stroke="#8a5a30" strokeWidth={0} fill="none" /><path d={`M${lx + 520} ${40 + (ly - 330) * 0.3}L${lx} ${ly - 330 + 60}`} stroke="#8a4f28" strokeWidth={20} strokeLinecap="round" /><path d={`M${lx + 520} ${34 + (ly - 330) * 0.3}L${lx} ${ly - 276}`} stroke="#e0a868" strokeWidth={7} strokeLinecap="round" /><path d={`M${lx} ${ly - 270}V${ly - 16}`} stroke="#fff" strokeWidth={5} /><path d={`M${lx - 24} ${ly - 20}h48v26q0 22 -24 22t-24 -22z`} fill="#e5383b" /><path d={`M${lx - 24} ${ly - 20}h48v12h-48z`} fill="#c9ced8" />
  </Sv>;
};
