import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** kotak coklat kalendar berpintu kecil | pintu terbuka bergilir menunjukkan coklat | dinding malam | depan | grid kad retro | hijau botol, emas | kiri */
export const X0234AdventChocolate: React.FC = () => {
  const t = useT();
  const cols = 5, rows = 4, X = 880, Y = 130, cw = 180, ch = 200, SH = ['M-30 30V-4L0 -36L30 -4V30Z', P(star(0, 2, 42, 18)), 'M0 36C-46 2 -40 -32 -18 -32C-4 -32 0 -20 0 -14C0 -20 4 -32 18 -32C40 -32 46 2 0 36Z', 'M-32 24Q-32 -34 0 -36Q32 -34 32 24L38 32H-38Z', 'M0 -42L26 -8H14L34 22H8V38H-8V22H-34L-14 -8H-26Z'];
  const ic = [(c: string) => <path d={P(star(0, 0, 34, 14, 6))} fill={c} />, (c: string) => <path d="M0 -36L24 -4H12L30 24H6V36H-6V24H-30L-12 -4H-24Z" fill={c} />, (c: string) => <><circle cy={6} r={28} fill={c} /><rect x={-9} y={-34} width={18} height={14} fill={c} /></>, (c: string) => <g stroke={c} strokeWidth={6} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} d="M0 -34V34M-10 -26L0 -16L10 -26M-10 26L0 16L10 26" transform={rot(a)} fill="none" />)}</g>, (c: string) => <><rect x={-28} y={-16} width={56} height={46} fill={c} /><path d="M0 -16Q-34 -42 -24 -14M0 -16Q34 -42 24 -14" stroke={c} strokeWidth={7} fill="none" /></>];
  const pal = ['#c9a04a', '#b3352f', '#1f5a46', '#efe0bd', '#2d7a5c'];
  return <Sv bg="#123b30"><defs><R id="b" x={0.35} y={0.45} r={0.9} s="0 #1f5d4b, .6 #134033, 1 #09231c" /><R id="ck" x={0.35} y={0.3} r={0.9} s="0 #9a6038, .5 #5f3118, 1 #341708" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(9).map((i) => N(8).map((j) => <path key={`${i}${j}`} d={`M${i * 220 + (j % 2) * 110} ${j * 150 - 14}l12 14l-12 14l-12 -14z`} fill="#c9a04a" opacity={0.16} />))}
    <rect x={X - 52} y={Y - 62} width={cols * cw + 104} height={rows * ch + 124} rx={18} fill="#04140f" opacity={0.5} transform="translate(18 24)" /><rect x={X - 52} y={Y - 62} width={cols * cw + 104} height={rows * ch + 124} rx={18} fill="#0e4636" stroke="#c9a04a" strokeWidth={6} /><rect x={X - 34} y={Y - 44} width={cols * cw + 68} height={rows * ch + 88} rx={10} fill="none" stroke="#c9a04a" strokeWidth={2.5} />
    {N(cols * rows).map((i) => { const c = i % cols, r = Math.floor(i / cols), ord = (i * 7) % 20, s = 0.03 + ord * 0.032, o = win(t, s, s + 0.07, s + 0.24, s + 0.31), x = X + c * cw + 8, y = Y + r * ch + 8, w = cw - 16, h = ch - 16, a = o * 2.2, cs = Math.cos(a), sn = Math.sin(a), pc = pal[(i * 3 + r) % 5], fg = pc === '#efe0bd' ? '#b3352f' : pc === '#c9a04a' ? '#123b30' : '#efe0bd';
      return <g key={i}><rect x={x} y={y} width={w} height={h} fill="#2a0f06" /><path d={`M${x} ${y}h${w}l-14 16H${x + 14}V${y + h - 12}L${x} ${y + h}Z`} fill="#160602" />{o > 0.02 && <g transform={tr(x + w / 2, y + h / 2, 1.05 + 0.1 * Math.sin(cl((t - s - 0.05) / 0.1) * Math.PI))}><path d={SH[i % 5]} fill="#1a0803" transform="translate(5 8)" stroke="#1a0803" strokeWidth={12} strokeLinejoin="round" /><path d={SH[i % 5]} fill="url(#ck)" stroke="#6f3c20" strokeWidth={10} strokeLinejoin="round" /><path d={SH[i % 5]} fill="none" stroke="#c48a5c" strokeWidth={3} transform="scale(.74)" /></g>}
        <path d={P([[x, y], [x + w * cs, y - sn * 26], [x + w * cs, y + h + sn * 26], [x, y + h]])} fill={cs > 0 ? mix(pc, '#000000', sn * 0.25) : '#d9c8a0'} stroke="#c9a04a" strokeWidth={2.5} />{cs > 0.04 && <g transform={`translate(${x + (w / 2) * cs} ${y + h / 2}) scale(${cs * 1.1} 1.1)`}>{ic[(i + r) % 5](fg)}</g>}</g>; })}
    {rnd(3, 34, 4).map((q, i) => <path key={i} d={P(star(q[0] * 780 + 20, q[1] * 1060, 6 + q[2] * 12, 2, 4))} fill="#e9c877" opacity={0.45 + 0.45 * wave(t, 1 + (i % 2), q[3])} />)}
  </Sv>;
};
