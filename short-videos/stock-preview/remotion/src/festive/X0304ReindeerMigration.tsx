import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** kawanan rusa kutub dari udara | kawanan mengalir melintasi tundra | tundra | tepat atas | top-down minimal | putih, kelabu | kanan */
export const X0304ReindeerMigration: React.FC = () => {
  const t = useT();
  const hd = rnd(12, 96, 5).sort((a, b) => a[1] - b[1]);
  return <Sv bg="#eef4f8"><defs><R id="b" x={0.35} y={0.4} r={0.95} s="0 #ffffff, .6 #edf3f8, 1 #c9d9e6" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(16).map((i) => <path key={i} d={S(N(8).map((k) => [-60 + k * 300, i * 76 - 30 + 26 * Math.sin(k * 0.9 + i * 0.6)]), false)} stroke="#d5e2ec" strokeWidth={5} fill="none" opacity={0.8} />)}<path d={S([[1330, -40], [1260, 200], [1420, 460], [1340, 740], [1500, 1120]], false)} stroke="#bcd3e2" strokeWidth={70} fill="none" opacity={0.55} /><path d={S([[1330, -40], [1260, 200], [1420, 460], [1340, 740], [1500, 1120]], false)} stroke="#d9e8f2" strokeWidth={38} fill="none" />
    {[[1640, 200], [1760, 300], [1690, 820], [1560, 930], [150, 90]].map(([x, y], i) => <g key={i} transform={tr(x, y)}><path d="M0 0L130 96L60 20Z" fill="#9db8cc" opacity={0.5} /><path d={P(star(0, 0, 34, 17, 7))} fill="#4f7f78" /><path d={P(star(0, 0, 17, 9, 7))} fill="#eef6f8" /></g>)}
    {hd.map((q, i) => { const k = fr(q[1] + t * 1), y = 1200 - k * 1320, lane = (q[0] - 0.5) * (420 + 120 * Math.sin(k * 5)), x = 560 + 190 * Math.sin(k * 4.2 + 0.4) + lane, dx = 190 * 4.2 * Math.cos(k * 4.2 + 0.4) + (q[0] - 0.5) * 600 * Math.cos(k * 5), a = (Math.atan2(dx, 1320) * 180) / Math.PI, g = Math.sin(TAU * (t * 14 + q[2])), s = 0.78 + q[3] * 0.4, c = ['#7a5238', '#8f6446', '#65432e', '#a88464', '#d9cbb8'][Math.floor(q[4] * 5)]; return <g key={i}><path d={`M${x} ${y}l${92 * s} ${62 * s}`} stroke="#8fabc2" strokeWidth={20 * s} strokeLinecap="round" opacity={0.5} /><path d={`M${x + 70 * s} ${y + 46 * s}l${30 * s} ${2}m${-24 * s} 0l${14 * s} ${22 * s}`} stroke="#8fabc2" strokeWidth={4} strokeLinecap="round" opacity={0.5} /><g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={`M-9 -14V${-24 - 8 * g}M9 -14V${-24 + 8 * g}M-9 22V${32 + 8 * g}M9 22V${32 - 8 * g}`} stroke="#4a3020" strokeWidth={6} strokeLinecap="round" /><ellipse cy={4} rx={15} ry={31} fill={c} /><ellipse cx={-4} cy={2} rx={6} ry={22} fill="#fff" opacity={0.2} /><ellipse cy={33} rx={6} ry={6} fill="#f6efe6" /><path d="M-7 -22L-6 -46Q0 -56 6 -46L7 -22Z" fill={c} /><path d="M-4 -42Q-24 -48 -28 -66M-16 -48L-30 -48M4 -42Q24 -48 28 -66M16 -48L30 -48" stroke="#5c4028" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g></g>; })}
    {rnd(5, 50, 4).map((q, i) => { const k = fr(q[0] + t * 2); return <path key={i} d={`M${k * 2200 - 140} ${q[1] * 1080}h${40 + q[2] * 90}`} stroke="#fff" strokeWidth={2 + q[3] * 3} opacity={0.6 * Math.sin(k * Math.PI)} strokeLinecap="round" />; })}
  </Sv>;
};
