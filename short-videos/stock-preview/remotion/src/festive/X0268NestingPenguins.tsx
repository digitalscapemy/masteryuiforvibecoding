import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** boneka bersusun bentuk penguin | terbuka mengeluarkan penguin lebih kecil | rak putih | depan | minimal geometri | hitam, kuning, biru | atas */
export const X0268NestingPenguins: React.FC = () => {
  const t = useT();
  const n = 5, by = 850, pos = [360, 790, 1130, 1390, 1585], sz = [1, 0.78, 0.6, 0.45, 0.33], cb = ['#22304f', '#2f5f8a', '#3f8fa8', '#58b3b0', '#f2a93c'];
  const Pg: React.FC<{i: number; op: number}> = ({i, op}) => { const s = sz[i], up = -op * 250, hw = 170, c = cb[i]; return <g transform={`translate(${pos[i]} ${by}) scale(${s})`}><ellipse cy={6} rx={170} ry={20} fill="#6fa3bd" opacity={0.5} />
      <path d={`M${-hw} -240V-70Q${-hw} 0 -110 0H110Q${hw} 0 ${hw} -70V-240Z`} fill={c} /><path d="M-112 -240V-76Q-108 -22 -60 -22H60Q108 -22 112 -76V-240Z" fill="#fff" />{op > 0.02 && <ellipse cy={-240} rx={hw} ry={26} fill="#14203a" />}<path d="M-90 0Q-90 -34 -50 -34Q-12 -34 -12 0ZM12 0Q12 -34 50 -34Q90 -34 90 0Z" fill="#f59a2c" /><path d="M0 -150L26 -124L0 -98L-26 -124Z" fill={c} opacity={0.9} /><circle cx={0} cy={-64} r={9} fill={c} /><circle cx={0} cy={-184} r={9} fill={c} />
      <g transform={`translate(${op * 60} ${up}) ${rot(op * 16)}`}><path d={`M${-hw} -236V-330Q${-hw} -520 0 -520Q${hw} -520 ${hw} -330V-236Q0 -206 ${-hw} -236Z`} fill={c} /><path d="M-112 -232V-320Q-112 -420 -50 -420Q-14 -420 0 -386Q14 -420 50 -420Q112 -420 112 -320V-232Q0 -210 -112 -232Z" fill="#fff" /><circle cx={-48} cy={-352} r={17} fill="#14203a" /><circle cx={48} cy={-352} r={17} fill="#14203a" /><circle cx={-53} cy={-358} r={6} fill="#fff" /><circle cx={43} cy={-358} r={6} fill="#fff" /><path d="M-26 -326H26L0 -288Z" fill="#f59a2c" /><circle cx={-80} cy={-308} r={15} fill="#ffb3b0" /><circle cx={80} cy={-308} r={15} fill="#ffb3b0" /><path d="M-172 -270Q0 -226 172 -270V-236Q0 -190 -172 -236Z" fill={i === 4 ? '#e2504f' : '#f2a93c'} />{i < 5 && <path d="M-60 -500Q0 -580 60 -500Z" fill="#e2504f" />}{<circle cy={-556} r={20} fill="#fff" />}</g></g>; };
  return <Sv bg="#bfe0ec"><defs><R id="b" y={0.6} r={0.8} s="0 #eaf7fb, .6 #c3e2ee, 1 #8cbfd6" /></defs><rect width={W} height={H} fill="url(#b)" /><path d={`M0 ${by - 60}Q480 ${by - 110} 960 ${by - 50}T1920 ${by - 70}V1080H0Z`} fill="#fff" /><path d={`M0 ${by + 90}Q600 ${by + 30} 1200 ${by + 100}T1920 ${by + 80}V1080H0Z`} fill="#dcedf5" />
    {N(n).map((i) => { const s = 0.05 + (i - 1) * 0.13, e = 0.66 + (4 - i) * 0.06, k = i === 0 ? 1 : seg(t, s + 0.05, s + 0.13) - seg(t, e + 0.0, e + 0.08), hop = Math.sin(cl(k) * Math.PI) * 330, pi = Math.max(0, i - 1), nx = s + 0.13, oMe = i < 4 ? win(t, nx - 0.06, nx + 0.03, nx + 0.14, nx + 0.2) + win(t, 0.66 + (3 - i) * 0.06 - 0.05, 0.66 + (3 - i) * 0.06 + 0.0, 0.66 + (3 - i) * 0.06 + 0.07, 0.66 + (3 - i) * 0.06 + 0.12) : 0; const o0 = i === 0 ? win(t, 0.02, 0.09, 0.2, 0.26) + win(t, 0.79, 0.84, 0.92, 0.97) : oMe; return {i, k, hop, pi, o: cl(o0)}; }).reverse().map(({i, k, hop, pi, o}) => i > 0 && k < 0.01 ? null : <g key={i} transform={`translate(${(pos[pi] - pos[i]) * (1 - k)} ${-hop - (1 - k) * 60})`}><g transform={`translate(${pos[i]} ${by}) scale(${i === 0 ? 1 : 0.7 + 0.3 * k}) translate(${-pos[i]} ${-by})`}><Pg i={i} op={o} /></g></g>)}
    <Snow p={fall(t, 9, 60)} k={1.4} />
  </Sv>;
};
