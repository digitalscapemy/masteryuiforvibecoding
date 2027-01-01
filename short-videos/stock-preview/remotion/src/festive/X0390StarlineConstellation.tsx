import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** buruj membentuk kandang dan palungan | garis bintang bersambung | langit | depan | line art bintang | navy, putih | sisi */
export const X0390StarlineConstellation: React.FC = () => {
  const t = useT();
  const Ps: number[][] = [[620, 560], [960, 330], [1300, 560], [700, 508], [1220, 508], [700, 850], [1220, 850], [840, 690], [1080, 690], [880, 770], [1040, 770], [860, 850], [1060, 850], [960, 640], [780, 620], [1140, 620]], E: number[][] = [[0, 3], [3, 1], [1, 4], [4, 2], [3, 5], [5, 11], [11, 12], [12, 6], [6, 4], [7, 9], [9, 10], [10, 8], [7, 13], [13, 8], [9, 12], [10, 11], [3, 14], [14, 15], [15, 4]], n = E.length, out = seg(t, 0.84, 0.95);
  return <Sv bg="#081030"><defs><R id="b" x={0.5} y={0.5} r={0.75} s="0 #1f3272, .5 #101c4a, 1 #060b22" /><R id="g" s="0 #dfe9ff .9, .2 #8fb0ff .4, 1 #6f90ff 0" /><R id="n" s="0 #5a6ad8 .35, 1 #5a6ad8 0" /><R id="y" s="0 #fff3c4 .95, .2 #ffe08a .45, 1 #ffd27a 0" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(3, 30, 4).map((q, i) => { const u = q[0]; return <ellipse key={i} cx={u * 2000 - 40 + 20 * wave(t, 1, q[2])} cy={980 - u * 860 + (q[1] - 0.5) * 240} rx={170 + q[2] * 170} ry={80 + q[3] * 90} fill="url(#n)" transform={`rotate(-24 ${u * 2000 - 40} ${980 - u * 860})`} />; })}{rnd(4, 420, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1080} r={0.8 + q[2] ** 3 * 2.8} fill={i % 6 ? '#e6edff' : '#ffe9b8'} opacity={0.4 + 0.4 * wave(t, 1 + (i % 4), q[3])} />)}
    {[330, 430].map((r, i) => <circle key={r} cx={960} cy={600} r={r + 60} fill="none" stroke="#8fa6e6" strokeWidth={2} strokeDasharray={i ? '3 15' : '24 12'} opacity={0.35} transform={rot((i ? -1 : 1) * ((t * 360) / 12) * 0 + 3 * wave(t, 1, i / 2), 960, 600)} />)}
    {E.map(([a, b], i) => { const k = seg(t, 0.03 + (i / n) * 0.5, 0.03 + ((i + 1.6) / n) * 0.5), A = Ps[a], B = Ps[b]; return k > 0 ? <g key={i} opacity={1 - out}><path d={`M${A[0]} ${A[1]}L${lp(A[0], B[0], k)} ${lp(A[1], B[1], k)}`} stroke="#6f90ff" strokeWidth={13} strokeLinecap="round" opacity={0.25} /><path d={`M${A[0]} ${A[1]}L${lp(A[0], B[0], k)} ${lp(A[1], B[1], k)}`} stroke="#e6edff" strokeWidth={4} strokeLinecap="round" />{k < 1 && <circle cx={lp(A[0], B[0], k)} cy={lp(A[1], B[1], k)} r={9} fill="#fff" />}</g> : null; })}
    {Ps.map(([x, y], i) => { const h = E.findIndex((e) => e.includes(i)), k = pulse(t, 0.04 + (h / n) * 0.5, 0.05), s = 1 + 0.18 * wave(t, 2, i / 7) + 0.9 * k; return <g key={i}><circle cx={x} cy={y} r={52 * s} fill="url(#g)" opacity={0.75} /><path d={P(star(x, y, 21 * s, 5, 4))} fill="#fff" /></g>; })}
    {(() => { const k = win(t, 0.54, 0.68, 0.84, 0.95), s = 0.45 + 0.55 * k; return <g><circle cx={960} cy={190} r={260 * s} fill="url(#y)" opacity={0.5 + 0.5 * k} />{N(8).map((i) => { const a = (i / 8) * TAU; return <path key={i} d={P([[960 - 5 * Math.sin(a), 190 + 5 * Math.cos(a)], [960 + (i % 2 ? 90 : 170) * s * Math.cos(a), 190 + (i % 2 ? 90 : 170) * s * Math.sin(a)], [960 + 5 * Math.sin(a), 190 - 5 * Math.cos(a)]])} fill="#fff3c4" />; })}<circle cx={960} cy={190} r={13} fill="#fff" /><path d={`M955 210L960 ${210 + 100 * k}L965 210Z`} fill="#fff3c4" opacity={k} /></g>; })()}
    {(() => { const k = cl((t - 0.7) / 0.07); return k > 0 && k < 1 ? <path d={`M${300 - 220 * k} ${200 + 130 * k}l130 -76`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={Math.sin(k * Math.PI)} /> : null; })()}
  </Sv>;
};
