import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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

const M0 = ['M-70 20Q-60 -44 0 -40Q16 -78 50 -70Q66 -66 62 -50L84 -44L60 -34Q58 30 0 44Q-40 50 -96 66L-84 40L-104 32ZM-30 0Q0 -24 24 4Q-4 22 -30 0ZM-10 46V74M8 44V74', 'M0 74C-84 12 -74 -60 -32 -60C-10 -60 0 -40 0 -28C0 -40 10 -60 32 -60C74 -60 84 12 0 74ZM0 46C-46 10 -42 -32 -24 -32C-8 -32 0 -14 0 -4', 'M0 -14Q24 -50 0 -78Q-24 -50 0 -14ZM0 -14Q44 -30 70 -6Q40 14 0 -14ZM0 -14Q-44 -30 -70 -6Q-40 14 0 -14ZM0 -10V76M0 46Q34 20 56 40Q30 62 0 46ZM0 46Q-34 20 -56 40Q-30 62 0 46Z', 'M0 -76L20 -24L76 -24L32 10L48 66L0 32L-48 66L-32 10L-76 -24L-20 -24Z'];
const Rel: React.FC<{i: number; d: string; l: string; w?: number}> = ({i, d, l, w = 8}) => <g fill="none" strokeWidth={w} strokeLinejoin="round" strokeLinecap="round"><path d={M0[i]} stroke={l} transform="translate(3 4)" /><path d={M0[i]} stroke={d} /></g>;
/** acuan kayu springerle bermotif | acuan menekan doh, motif burung dan bunga muncul | bengkel roti Swabia | atas | ukiran kayu timbul | kayu, gading | kanan */
export const X0230SpringerleMold: React.FC = () => {
  const t = useT();
  const n = 4, c = Math.floor(t * n) % n, u = fr(t * n), pr = win(u, 0.06, 0.26, 0.42, 0.66), mv = seg(u, 0.7, 1), pos = [[330, 320], [790, 320], [790, 760], [330, 760]], a = pos[c], b = pos[(c + 1) % n], x = lp(a[0], b[0], mv), y = lp(a[1], b[1], mv), up = 1 - pr;
  return <Sv bg="#8a5d3b"><defs><R id="b" x={0.3} y={0.45} r={0.9} s="0 #b58456, .6 #8f5f3b, 1 #5d3a22" /><G id="w" d="0 0 1 1" s="0 #d9a468, .5 #b57a42, 1 #85522a" /></defs><rect width={W} height={H} fill="url(#b)" />{N(20).map((i) => <path key={i} d={S(N(7).map((k) => [k * 330 - 20, 20 + i * 56 + 12 * Math.sin(k * 1.7 + i * 1.3)]), false)} stroke={i % 2 ? '#4d2f1a' : '#d9a877'} strokeWidth={3} opacity={0.28} fill="none" />)}
    <path d={S([[90, 110], [560, 84], [1040, 110], [1070, 540], [1046, 980], [560, 1004], [84, 976], [62, 540]])} fill="#3a2212" opacity={0.4} transform="translate(14 22)" /><path d={S([[90, 110], [560, 84], [1040, 110], [1070, 540], [1046, 980], [560, 1004], [84, 976], [62, 540]])} fill="#f6ead0" stroke="#dcc79c" strokeWidth={8} />
    {pos.map((p, i) => { const cov = i === c; const age = fr((t * n - i - 0.26) / n), k = cov && u < 0.26 ? 0 : 1, fade = k * (1 - seg(age, 0.8, 0.93)); return <g key={i} transform={tr(p[0], p[1])} opacity={fade}><rect x={-178} y={-178} width={356} height={356} rx={20} fill="#efdfbd" /><path d="M-178 158V-158Q-178 -178 -158 -178H158" stroke="#c9ae7c" strokeWidth={8} fill="none" /><path d="M178 -158V158Q178 178 158 178H-158" stroke="#fffaf0" strokeWidth={8} fill="none" /><rect x={-154} y={-154} width={308} height={308} rx={12} fill="none" stroke="#c9ae7c" strokeWidth={5} strokeDasharray="2 14" strokeLinecap="round" /><g transform="scale(1.55)"><Rel i={i} d="#c4a672" l="#fffdf6" /></g></g>; })}
    <rect x={x - 190 + up * 46} y={y - 190 + up * 70} width={380} height={380} rx={26} fill="#3a2212" opacity={0.38 - 0.14 * up} />
    <g transform={tr(x, y - up * 30, 1 + up * 0.12)}><rect x={-190} y={-190} width={380} height={380} rx={26} fill="url(#w)" stroke="#6d4220" strokeWidth={6} /><path d="M-176 160V-160Q-176 -178 -158 -178H160" stroke="#f2cb94" strokeWidth={6} fill="none" opacity={0.8} />{N(9).map((i) => <path key={i} d={S(N(5).map((k) => [-180 + k * 90, -160 + i * 40 + 8 * Math.sin(k * 1.4 + i)]), false)} stroke="#7b4a24" strokeWidth={4} opacity={0.4} fill="none" />)}<circle r={96} fill="#9a6233" /><circle r={96} fill="none" stroke="#6d4220" strokeWidth={6} /><circle cx={-6} cy={-8} r={70} fill="#c58c52" /><ellipse cx={-26} cy={-32} rx={26} ry={14} fill="#f2cb94" opacity={0.7} transform="rotate(-36 -26 -32)" /></g>
    {rnd(7, 120, 3).map((q, i) => <circle key={i} cx={40 + q[0] * 1160} cy={q[1] * 1080} r={1.5 + q[2] * 5} fill="#fffaf0" opacity={0.5} />)}
    {[[1250, 900], [1330, 960], [1420, 900], [1520, 980], [1610, 930]].map(([x0, y0], i) => <g key={i} transform={tr(x0, y0, 1, i * 50)}>{N(8).map((k) => <path key={k} d="M0 -4Q16 -24 0 -48Q-16 -24 0 -4Z" fill="#6b3a1c" stroke="#3a1d0c" strokeWidth={2} transform={rot(k * 45)} />)}<circle r={6} fill="#d99a5a" /></g>)}
  </Sv>;
};
