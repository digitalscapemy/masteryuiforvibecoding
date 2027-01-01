import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** roti stollen Jerman | ayak menabur gula halus seperti salji | meja linen | tiga suku | cat air | krim, kelabu lembut | kiri */
export const X0208StollenSugar: React.FC = () => {
  const t = useT();
  const sx = 1290 + 190 * wave(t, 2), sugar = win(t, 0.04, 0.62, 0.8, 0.98), loaf = 'M850 760C830 640 960 540 1180 520C1400 500 1640 560 1700 690C1730 770 1680 830 1560 850C1340 880 1000 880 900 840C870 826 854 800 850 760Z';
  const pts = rnd(5, 210, 5), bl = rnd(17, 12, 5);
  return <Sv bg="#f6f1e9"><defs><R id="b" x={0.66} y={0.5} r={0.8} s="0 #fffdf9, .6 #f3ece2, 1 #dcd3cc" /><G id="lf" v s="0 #d9a264, .5 #b9763c, 1 #8b4f26" /><clipPath id="c"><path d={loaf} /></clipPath>{bl.map((_, i) => <R key={i} id={`w${i}`} s={`0 ${['#c9d6de', '#e7cdb5', '#d5dcc8'][i % 3]} .55, .75 ${['#c9d6de', '#e7cdb5', '#d5dcc8'][i % 3]} .38, .93 ${['#a9bfcb', '#d8b290', '#b9c7a5'][i % 3]} .45, 1 #fff 0`} />)}</defs>
    <rect width={W} height={H} fill="url(#b)" />{bl.map((q, i) => <ellipse key={i} cx={700 + q[0] * 1200} cy={q[1] * 1000} rx={150 + q[2] * 190} ry={110 + q[3] * 140} fill={`url(#w${i})`} opacity={0.5} />)}
    <path d={S([[640, 900], [900, 850], [1300, 905], [1760, 850], [1990, 890], [1990, 1120], [600, 1120]])} fill="#e3dccf" /><path d={S([[680, 930], [1000, 890], [1400, 935], [1920, 890]], false)} stroke="#bfb3a2" strokeWidth={4} fill="none" />{N(4).map((i) => <path key={i} d={S([[700 + i * 300, 1080], [760 + i * 290, 1000], [840 + i * 280, 930]], false)} stroke="#cabfae" strokeWidth={6} fill="none" opacity={0.6} />)}{N(2).map((i) => <path key={i} d={S([[660, 990 + i * 26], [1000, 950 + i * 26], [1420, 995 + i * 26], [1960, 950 + i * 26]], false)} stroke="#b4454a" strokeWidth={7} opacity={0.5} fill="none" />)}
    <ellipse cx={1290} cy={866} rx={450} ry={34} fill="#9d8d86" opacity={0.45} />
    <path d={loaf} fill="url(#lf)" /><path d={loaf} fill="none" stroke="#7a4421" strokeWidth={5} opacity={0.5} />
    <g clipPath="url(#c)"><path d="M860 720C1000 640 1400 600 1700 700L1700 740C1400 660 1020 700 870 790Z" fill="#6f3b1a" opacity={0.55} />{rnd(9, 46, 4).map((q, i) => <ellipse key={i} cx={880 + q[0] * 800} cy={560 + q[1] * 280} rx={9 + q[2] * 14} ry={7 + q[2] * 7} fill={['#4b2010', '#c8412f', '#e8b65a', '#6f9a4a'][i % 4]} opacity={0.75} transform={rot(q[3] * 180, 880 + q[0] * 800, 560 + q[1] * 280)} />)}
      <path d={S([[840, 790], [930, 660], [1180, 590], [1420, 590], [1660, 660], [1740, 720], [1740, 480], [840, 480]])} fill="#fffefb" opacity={0.25 + 0.72 * sugar} transform={`translate(0 ${-130 * (1 - sugar)})`} />{rnd(13, 120, 4).map((q, i) => <circle key={i} cx={850 + q[0] * 850} cy={540 + q[1] * 290} r={3 + q[2] * 9} fill="#fff" opacity={cl(sugar * 2.2 - q[3] * 1.2) * 0.85} />)}</g>
    {pts.map((q, i) => { const k = fr(q[1] + t * (2 + (i % 2))), tx = t - k / (2 + (i % 2)), x = 1290 + 190 * wave(tx, 2) + (q[0] - 0.5) * 270, on = win(fr(tx), 0.0, 0.08, 0.68, 0.76); return <circle key={i} cx={x + 10 * wave(t, 2, q[2])} cy={300 + k * 300} r={1.5 + q[3] * 3.4} fill={i % 3 ? '#fff' : '#d8dfe6'} stroke="#c9d2da" strokeWidth={0.6} opacity={on * cl((1 - k) * 6)} />; })}
    <g transform={`translate(${sx} 250) ${rot(4 * wave(t, 8))}`}><path d="M150 -6L430 -70" stroke="#8d5a38" strokeWidth={22} strokeLinecap="round" /><path d="M150 -10L420 -72" stroke="#c08a5f" strokeWidth={7} strokeLinecap="round" /><path d="M-150 0Q-130 92 0 96Q130 92 150 0Z" fill="#b9c3ca" opacity={0.75} />{N(9).map((i) => <path key={i} d={`M${-128 + i * 32} 4Q${-96 + i * 24} 70 ${-40 + i * 10} 94`} stroke="#76858f" strokeWidth={2} fill="none" opacity={0.6} />)}{N(4).map((i) => <path key={i} d={`M${-144 + i * 12} ${20 + i * 20}Q0 ${46 + i * 20} ${144 - i * 12} ${20 + i * 20}`} stroke="#76858f" strokeWidth={2} fill="none" opacity={0.6} />)}<path d="M-138 4Q-60 -44 20 -30Q90 -40 138 4Z" fill="#fff" /><ellipse rx={152} ry={17} fill="none" stroke="#8fa0ab" strokeWidth={10} /></g>
    <g transform={tr(930, 905)}>{[[0, 0, 12], [60, 14, -30], [126, -4, 50]].map(([x, y, a], i) => <g key={i} transform={tr(x, y, 1, a)}><path d="M-30 0Q0 -26 32 0Q0 26 -30 0Z" fill="#c58a52" /><path d="M-22 0Q0 -8 24 0" stroke="#8b5a30" strokeWidth={3} fill="none" /></g>)}</g>
  </Sv>;
};
