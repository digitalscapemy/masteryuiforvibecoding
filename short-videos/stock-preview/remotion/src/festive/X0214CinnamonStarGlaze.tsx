import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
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

const SQ = 0.56, pt = (x: number, y: number) => [x, y * SQ];
/** biskut bintang kayu manis berglasir | glasir cair merebak dan menitis | rak dawai | makro serong | makro lilin | coklat, putih | kanan */
export const X0214CinnamonStarGlaze: React.FC = () => {
  const t = useT();
  const Star: React.FC<{x: number; y: number; r: number; k: number; a: number}> = ({x, y, r, k, a}) => { const o = star(0, 0, r, r * 0.52, 6, a).map((p) => pt(p[0], p[1])), g = star(0, 0, r * 0.9 * k, r * 0.5 * k, 6, a).map((p) => pt(p[0], p[1] )); const h = 46;
    return <g transform={tr(x, y)}><path d={P(o)} fill="#1f1512" opacity={0.35} stroke="#1f1512" strokeWidth={26} strokeLinejoin="round" transform="translate(16 92)" />{[h, h * 0.66, h * 0.33].map((d, i) => <path key={i} d={P(o)} fill={['#5a2f16', '#6f3b1c', '#7d4522'][i]} stroke={['#5a2f16', '#6f3b1c', '#7d4522'][i]} strokeWidth={24} strokeLinejoin="round" transform={`translate(0 ${d})`} />)}<path d={P(o)} fill="#a5622f" stroke="#a5622f" strokeWidth={24} strokeLinejoin="round" />{rnd(r, 30, 3).map((q, i) => <ellipse key={i} cx={(q[0] - 0.5) * r * 1.2} cy={(q[1] - 0.5) * r * 0.66} rx={5} ry={3} fill={i % 2 ? '#6f3b1c' : '#d08c4e'} />)}
      {k > 0.02 && <><path d={P(g)} fill="#cdbfb6" stroke="#cdbfb6" strokeWidth={30 * k} strokeLinejoin="round" transform="translate(0 7)" />{[3, 4, 5, 6, 2].map((i, q) => { const p = o[i * 2 % 12], l = cl((k - 0.86) / 0.14) * (26 + q * 9); return p[1] > 0 && l > 1 ? <path key={i} d={`M${p[0] * 0.92} ${p[1] * 0.92}v${l + 20}`} stroke="#fbf6f0" strokeWidth={24} strokeLinecap="round" /> : null; })}<path d={P(g)} fill="#fffaf4" stroke="#fffaf4" strokeWidth={30 * k} strokeLinejoin="round" /><path d={S([[-r * 0.5 * k, -r * 0.16 * k], [-r * 0.2 * k, -r * 0.27 * k], [r * 0.16 * k, -r * 0.28 * k]], false)} stroke="#fff" strokeWidth={14 * k} strokeLinecap="round" fill="none" /><ellipse cx={r * 0.25 * k} cy={r * 0.16 * k} rx={r * 0.3 * k} ry={r * 0.07 * k} fill="#e6dcd6" opacity={0.7} /></>}</g>; };
  const k = win(t, 0.14, 0.5, 0.8, 0.97), on = win(t, 0.08, 0.14, 0.42, 0.48), cx = 700, cy = 600, sx = cx + 46 * Math.cos(TAU * 3 * t), sy = 250 + 18 * Math.sin(TAU * 3 * t) - 260 * (1 - win(t, 0, 0.08, 0.5, 0.62));
  return <Sv bg="#5b2b2a"><defs><G id="b" v s="0 #7c3f36, .5 #63302d, 1 #3a1a1d" /><R id="h" x={0.36} y={0.4} r={0.6} s="0 #f2b27a .5, 1 #f2b27a 0" /><G id="sp" v s="0 #f4f1ee, 1 #8f8a8c" /></defs>
    <rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#h)" />
    {N(9).map((i) => <path key={i} d={`M-40 ${330 + i * i * 9 + i * 30}H1960`} stroke="#2a1214" strokeWidth={6 + i} opacity={0.55} transform="translate(0 22)" />)}
    {N(9).map((i) => <g key={i}><path d={`M-40 ${330 + i * i * 9 + i * 30}H1960`} stroke="#9a9092" strokeWidth={6 + i} /><path d={`M-40 ${328 + i * i * 9 + i * 30}H1960`} stroke="#e9e2df" strokeWidth={2 + i * 0.3} /></g>)}{N(13).map((i) => <path key={i} d={`M${960 + (i - 6) * 130} 320L${960 + (i - 6) * 330} 1100`} stroke="#b5abac" strokeWidth={8} />)}
    <Star x={250} y={400} r={130} k={1} a={0.2} /><Star x={1010} y={380} r={122} k={1} a={0.4} /><Star x={1430} y={430} r={134} k={1} a={0.1} />
    <Star x={cx} y={cy} r={270} k={k} a={0.05} /><Star x={130} y={860} r={210} k={1} a={0.3} /><Star x={1240} y={880} r={200} k={1} a={0} />
    {on > 0.02 && <path d={`M${sx - 16} ${sy + 60}Q${cx - 14 * on} ${sy + 160} ${cx - 15 * on} ${cy - 10}Q${cx} ${cy + 8} ${cx + 15 * on} ${cy - 10}Q${cx + 14 * on} ${sy + 160} ${sx + 18} ${sy + 60}Z`} fill="#fffaf4" opacity={cl(on * 3)} />}
    <g transform={tr(sx, sy, 1, -8)}><path d="M60 10Q260 -110 520 -190" stroke="#8f8a8c" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M60 4Q260 -116 520 -196" stroke="#f4f1ee" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-110 0Q-90 84 0 84Q90 80 110 0Z" fill="url(#sp)" /><ellipse rx={110} ry={30} fill="#d5cfcd" /><ellipse cy={2} rx={96} ry={23} fill="#fffaf4" /></g>
    <g transform={tr(1650, 770)}><path d="M-60 60L150 -60" stroke="#6b3217" strokeWidth={40} strokeLinecap="round" /><path d="M-62 50L146 -70" stroke="#b5682f" strokeWidth={14} strokeLinecap="round" /><path d="M-90 10L120 40" stroke="#7a3b1b" strokeWidth={38} strokeLinecap="round" /><path d="M-90 2L118 30" stroke="#c57a3c" strokeWidth={12} strokeLinecap="round" /></g>
  </Sv>;
};
