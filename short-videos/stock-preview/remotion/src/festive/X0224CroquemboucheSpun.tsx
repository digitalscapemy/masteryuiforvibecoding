import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** menara choux karamel | benang gula berpusar membalut menara | majlis Paris | depan | line art halus | emas, biru gelap | sisi */
export const X0224CroquemboucheSpun: React.FC = () => {
  const t = useT();
  const cx = 960, rows = [7, 6, 6, 5, 5, 4, 3, 2, 1], puffs: number[][] = []; rows.forEach((n, j) => N(n).forEach((i) => puffs.push([cx + (i - (n - 1) / 2) * 74, 850 - j * 76, 42 - j * 0.6])));
  const th = (s: number, f: boolean) => N(9).map((k) => { const L: number[][] = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * TAU * 2.5 + k * 0.7 + s * TAU * t * (1 + (k % 2)), y = lp(900, 190, u), r = lp(330, 46, u) * (1 + 0.1 * Math.sin(u * 9 + k * 2 + TAU * t)); L.push([cx + r * Math.cos(a), y + r * 0.2 * Math.sin(a), Math.sin(a)]); } const seg0: number[][][] = [[]]; L.forEach((p) => { if (p[2] > 0 === f) seg0[seg0.length - 1].push(p); else if (seg0[seg0.length - 1].length) seg0.push([]); }); return <path key={k} d={seg0.filter((q) => q.length > 1).map((q) => P(q, false)).join('')} stroke={['#ffdf9a', '#e9b04f', '#fff3cf'][k % 3]} strokeWidth={f ? 2.6 : 1.6} opacity={f ? 0.85 : 0.35} fill="none" strokeLinecap="round" />; });
  return <Sv bg="#0e1c3f"><defs><R id="b" y={0.52} r={0.7} s="0 #26417e, .5 #142650, 1 #091229" /><R id="p" x={0.4} y={0.3} r={0.8} s="0 #3a4a78, 1 #152349" /><R id="g" s="0 #ffd98a .4, 1 #ffd98a 0" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={cx} cy={540} r={560} fill="url(#g)" />
    <g stroke="#3e5793" strokeWidth={2.5} fill="none" opacity={0.7}>{[-1, 1].map((s) => N(3).map((i) => <path key={`${s}${i}`} d={`M${cx + s * (620 + i * 24)} 960V${300 + i * 24}Q${cx + s * (620 + i * 24)} ${150 + i * 24} ${cx + s * (770)} ${150 + i * 24}T${cx + s * (920 - i * 24)} ${300 + i * 24}V960`} />))}<path d="M0 960H1920M0 974H1920" /></g>
    {th(1, false)}
    <g stroke="#ffd98a" strokeWidth={4} fill="#152349"><path d={`M${cx - 120} 1000Q${cx} 980 ${cx + 120} 1000L${cx + 30} 960V930H${cx - 30}V960Z`} /><ellipse cx={cx} cy={912} rx={370} ry={34} /><ellipse cx={cx} cy={904} rx={350} ry={26} fill="#1b2c5a" /></g>
    {puffs.map((p, i) => <g key={i} transform={tr(p[0], p[1], 1 + 0.02 * wave(t, 2, i / 9))}><path d={S(N(9).map((k) => { const a = (k / 9) * TAU + i, q = p[2] * (1 + 0.07 * Math.sin(k * 4 + i)); return [q * Math.cos(a), q * 0.94 * Math.sin(a)]; }))} fill="url(#p)" stroke="#ffd98a" strokeWidth={3.5} /><path d={`M${-p[2] * 0.6} ${-p[2] * 0.3}Q${-p[2] * 0.3} ${-p[2] * 0.75} ${p[2] * 0.24} ${-p[2] * 0.66}`} stroke="#fff3cf" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * wave(t, 2, i * 0.17)} /><path d={`M${-p[2] * 0.2} ${p[2] * 0.2}q${p[2] * 0.3} ${p[2] * 0.24} ${p[2] * 0.66} ${-p[2] * 0.14}`} stroke="#c9913c" strokeWidth={2.5} fill="none" /></g>)}
    <path d={P(star(cx, 176, 44, 16, 5, 0))} fill="#ffe9b0" stroke="#fff6dc" strokeWidth={3} />{th(1, true)}
    {rnd(8, 60, 4).map((q, i) => <path key={i} d={P(star(cx + (q[0] - 0.5) * 1100, 90 + q[1] * 860, 5 + q[2] * 11, 2, 4))} fill="#ffe9b0" opacity={0.5 + 0.5 * wave(t, 1 + (i % 3), q[3])} />)}
  </Sv>;
};
