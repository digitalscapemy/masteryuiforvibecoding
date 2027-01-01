import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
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
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** dram mainan dan dua kayu | kayu mengetuk, kulit bergetar, bintang terlompat | pentas salji | sisi | poster sirkus | biru, merah, emas | sisi */
export const X0285TinDrumRoll: React.FC = () => {
  const t = useT();
  const cx = 960, ty = 520, hL = Math.max(0, wave(t, 10)), hR = Math.max(0, wave(t, 10, 0.5)), vb = 5 * Math.sin(TAU * 20 * t) * (0.5 + 0.5 * wave(t, 20));
  return <Sv bg="#16386b"><defs><G id="bd" s="0 #8f1420, .2 #e5383b, .5 #ff5f55, .8 #d12a33, 1 #7a0f1a" /><G id="rm" s="0 #b97f1a, .3 #ffe9a0, .55 #e9b63c, 1 #8f5c0e" /><R id="hd" s="0 #fffaf0, .8 #f3e6c8, 1 #d9c498" /></defs>
    <circle cx={cx} cy={600} r={1300} fill="#1d4a8a" />{N(32).map((i) => i % 2 ? null : <path key={i} d={P([[cx, 560], [cx + 1500 * Math.cos((i * TAU) / 32 + TAU * t / 16), 560 + 1500 * Math.sin((i * TAU) / 32 + TAU * t / 16)], [cx + 1500 * Math.cos(((i + 1) * TAU) / 32 + TAU * t / 16), 560 + 1500 * Math.sin(((i + 1) * TAU) / 32 + TAU * t / 16)]])} fill="#2a5ea8" />)}
    <path d="M0 0H1920V70Q1800 190 1680 70Q1560 190 1440 70Q1320 190 1200 70Q1080 190 960 70Q840 190 720 70Q600 190 480 70Q360 190 240 70Q120 190 0 70Z" fill="#e5383b" /><path d="M0 70Q120 190 240 70Q360 190 480 70Q600 190 720 70Q840 190 960 70Q1080 190 1200 70Q1320 190 1440 70Q1560 190 1680 70Q1800 190 1920 70" stroke="#ffd76b" strokeWidth={9} fill="none" />{N(9).map((i) => <circle key={i} cx={i * 240} cy={84} r={15} fill="#ffd76b" />)}
    <ellipse cx={cx} cy={980} rx={900} ry={90} fill="#dfeaf8" /><ellipse cx={cx} cy={966} rx={860} ry={70} fill="#fff" /><ellipse cx={cx} cy={936} rx={360} ry={34} fill="#5a7fb5" opacity={0.45} />
    <path d={`M${cx - 320} ${ty}V880A320 76 0 0 0 ${cx + 320} 880V${ty}Z`} fill="url(#bd)" />{N(9).map((i) => { const a = ((i + 0.5) / 9) * Math.PI, b = ((i + 1) / 9) * Math.PI, c0 = (i / 9) * Math.PI, f = (q: number, y: number) => [cx - 316 * Math.cos(q), y + 74 * Math.sin(q)]; return <path key={i} d={P([f(c0, ty + 34), f(a, 860), f(b, ty + 34)], false)} stroke="#fff3da" strokeWidth={9} fill="none" strokeLinejoin="round" />; })}{N(10).map((i) => { const q = (i / 9) * Math.PI; return <circle key={i} cx={cx - 316 * Math.cos(q)} cy={ty + 34 + 74 * Math.sin(q)} r={12} fill="#ffd76b" />; })}
    <g transform={`translate(${cx} ${ty + 244})`}><path d={P(star(0, 0, 96, 42))} fill="#16386b" stroke="#ffd76b" strokeWidth={10} strokeLinejoin="round" /></g>
    {[ty, 850].map((y, i) => <path key={i} d={`M${cx - 332} ${y}V${y + 34}A332 80 0 0 0 ${cx + 332} ${y + 34}V${y}A332 80 0 0 1 ${cx - 332} ${y}Z`} fill="url(#rm)" />)}<ellipse cx={cx} cy={ty} rx={332} ry={80} fill="url(#rm)" /><ellipse cx={cx} cy={ty} rx={306} ry={70} fill="url(#hd)" />{[0.35, 0.65].map((k, i) => <ellipse key={i} cx={cx} cy={ty + vb * (1 - k)} rx={306 * k} ry={70 * k} fill="none" stroke="#c9b07a" strokeWidth={5} opacity={0.5} />)}
    {N(12).map((i) => { const f = fr(t * 5 + i / 12), a = -Math.PI / 2 + ((i % 6) - 2.5) * 0.24, d = 380 * f; return <path key={i} d={P(star(0, 0, 30 + (i % 3) * 9, 13 + (i % 3) * 4))} fill={['#ffd76b', '#fff', '#ff8f85'][i % 3]} transform={tr(cx + d * Math.cos(a) * 1.3, ty - 10 + d * Math.sin(a) + 260 * f * f, 1, f * 260 * (i % 2 ? 1 : -1))} opacity={Math.sin(f * Math.PI)} />; })}
    {[-1, 1].map((s) => { const h = s < 0 ? hL : hR; return <g key={s} transform={`translate(${cx + s * 420} ${ty - 190}) rotate(${s * (24 - 30 * h)})`}><path d={`M0 0L${-s * 330} 170`} stroke="#6b3d14" strokeWidth={28} strokeLinecap="round" transform="translate(5 7)" opacity={0.3} /><path d={`M${s * 40} -20L${-s * 330} 170`} stroke="#c98a45" strokeWidth={24} strokeLinecap="round" /><path d={`M${s * 40} -27L${-s * 320} 158`} stroke="#f5cd92" strokeWidth={7} strokeLinecap="round" /><ellipse cx={-s * 340} cy={175} rx={31} ry={23} fill="#e0a45c" transform={rot(-s * 27, -s * 340, 175)} /><path d={`M${s * 40} -20L${-s * 20} 10`} stroke="#e5383b" strokeWidth={26} strokeLinecap="round" /></g>; })}
    <Snow p={fall(t, 4, 70)} k={1.4} />
  </Sv>;
};
