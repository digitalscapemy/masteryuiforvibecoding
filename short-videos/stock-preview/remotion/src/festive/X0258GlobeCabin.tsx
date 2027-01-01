import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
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

/** globe salji berisi pondok kayu | salji berpusar, asap cerobong | meja bertaplak | depan | 3D-look kaca | biru, hangat | kiri */
export const X0258GlobeCabin: React.FC = () => {
  const t = useT();
  const cx = 1290, cy = 440, r = 350;
  return <Sv bg="#1b2f55"><defs><R id="b" x={0.67} y={0.42} r={0.8} s="0 #5a86c0, .5 #2b4a80, 1 #101d3a" /><R id="g" x={0.5} y={0.5} r={0.5} s="0 #bfe0fa, .7 #7fb0e0, 1 #4a7cb8" /><R id="e" s=".78 #fff 0, .92 #cfe9ff .28, 1 #ffffff .75" /><G id="w" v s="0 #a8643a, .4 #7a4224, 1 #40200f" /><clipPath id="c"><circle cx={cx} cy={cy} r={r} /></clipPath><R id="wl" s="0 #ffd27a .8, 1 #ffd27a 0" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(7, 34, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 860} r={12 + q[2] * 44} fill={i % 3 ? '#9fc6f5' : '#ffd27a'} opacity={0.1 + 0.06 * wave(t, 1 + (i % 2), q[3])} />)}
    <rect y={880} width={W} height={200} fill="#6b3a22" /><rect y={880} width={W} height={14} fill="#a8643a" />{N(6).map((i) => <path key={i} d={S(N(7).map((k) => [k * 330, 920 + i * 30 + 6 * Math.sin(k * 2 + i)]), false)} stroke="#45210f" strokeWidth={4} opacity={0.5} fill="none" />)}<ellipse cx={cx} cy={966} rx={360} ry={34} fill="#200e06" opacity={0.6} />
    <circle cx={cx} cy={cy} r={r} fill="url(#g)" /><g clipPath="url(#c)"><path d={`M${cx - 400} 560Q${cx - 240} 420 ${cx - 90} 540Q${cx + 80} 400 ${cx + 400} 560V800H${cx - 400}Z`} fill="#d3e6f6" />
      {[[-250, 610, 0.9], [-180, 640, 1.15], [230, 620, 1.1], [290, 650, 0.8]].map(([x, y, s], i) => <g key={i} transform={tr(cx + x, y, s)}>{[0, 1, 2].map((k) => <g key={k}><path d={`M0 ${-190 + k * 44}L${46 + k * 16} ${-100 + k * 46}H${-46 - k * 16}Z`} fill={['#2f7a63', '#276a55', '#1f5a48'][k]} /><path d={`M0 ${-190 + k * 44}L${26 + k * 6} ${-142 + k * 44}L6 ${-154 + k * 44}L-12 ${-138 + k * 44}L${-26 - k * 6} ${-142 + k * 44}Z`} fill="#fff" /></g>)}<rect x={-9} y={38} width={18} height={26} fill="#5a3420" /></g>)}
      <ellipse cx={cx} cy={720} rx={400} ry={110} fill="#f6fbff" /><circle cx={cx + 20} cy={590} r={230} fill="url(#wl)" opacity={0.8 + 0.1 * wave(t, 3)} />
      <g transform={`translate(${cx + 14} 690)`}><rect x={-120} y={-130} width={240} height={130} fill="#8a4d28" />{N(5).map((i) => <g key={i}><rect x={-128} y={-130 + i * 26} width={256} height={22} rx={11} fill={i % 2 ? '#a8643a' : '#96562f'} /><circle cx={-122} cy={-119 + i * 26} r={9} fill="#d9a06a" /><circle cx={122} cy={-119 + i * 26} r={9} fill="#d9a06a" /></g>)}<rect x={-26} y={-92} width={52} height={92} rx={6} fill="#c8402f" /><circle cx={14} cy={-44} r={4} fill="#ffd27a" />{[-82, 50].map((x) => <g key={x}><rect x={x - 4} y={-98} width={44} height={44} fill="#5a3018" /><rect x={x} y={-94} width={36} height={36} fill="#ffe08a" /><path d={`M${x + 18} -94v36M${x} -76h36`} stroke="#5a3018" strokeWidth={4} /></g>)}<rect x={56} y={-256} width={38} height={90} fill="#8f4a3a" /><path d="M50 -256h50v-16q-26 -14 -50 0z" fill="#fff" /><path d="M-164 -124L0 -236L164 -124L150 -106L0 -206L-150 -106Z" fill="#dbeaf6" /><path d="M-170 -128Q-150 -150 0 -250Q150 -150 170 -128Q150 -112 128 -128Q100 -112 76 -134Q50 -120 30 -148Q0 -128 -30 -152Q-56 -128 -80 -136Q-110 -112 -132 -128Q-150 -112 -170 -128Z" fill="#fff" /></g>
      {N(5).map((i) => { const k = fr(i / 5 + t * 2); return <circle key={i} cx={cx + 88 + 20 * Math.sin(k * 5 + i) + k * 30} cy={418 - k * 200} r={10 + 30 * k} fill="#fff" opacity={0.55 * Math.sin(k * Math.PI)} />; })}
      {rnd(11, 150, 5).map((q, i) => { const a = TAU * (q[0] + t * (1 + (i % 2))), d = 60 + Math.sqrt(q[1]) * 280, x = cx + d * Math.cos(a), y = cy + 20 + d * 0.8 * Math.sin(a) + 24 * wave(t, 2, q[2]); return <circle key={i} cx={x} cy={y} r={2 + q[3] * 5} fill="#fff" opacity={0.55 + q[4] * 0.45} />; })}</g>
    <circle cx={cx} cy={cy} r={r} fill="url(#e)" /><path d={`M${cx - 270} ${cy - 90}A290 290 0 0 1 ${cx - 90} ${cy - 272}`} stroke="#fff" strokeWidth={26} opacity={0.75} fill="none" strokeLinecap="round" /><circle cx={cx - 290} cy={cy - 24} r={13} fill="#fff" opacity={0.7} /><path d={`M${cx + 200} ${cy + 240}A310 310 0 0 0 ${cx + 300} ${cy + 80}`} stroke="#fff" strokeWidth={12} opacity={0.45} fill="none" strokeLinecap="round" />
    <path d={`M${cx - 250} 760Q${cx} 820 ${cx + 250} 760L${cx + 290} 900Q${cx + 300} 950 ${cx + 260} 960H${cx - 260}Q${cx - 300} 950 ${cx - 290} 900Z`} fill="url(#w)" /><path d={`M${cx - 262} 800Q${cx} 862 ${cx + 262} 800`} stroke="#e0b060" strokeWidth={12} fill="none" /><path d={`M${cx - 288} 900Q${cx} 956 ${cx + 288} 900`} stroke="#e0b060" strokeWidth={8} fill="none" />{[-170, -85, 0, 85, 170].map((x) => <path key={x} d={P(star(cx + x, 884 + 22 - Math.abs(x) * 0.11, 22, 9))} fill="#e0b060" />)}
  </Sv>;
};
