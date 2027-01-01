import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** balang biskut seramik | biskut melompat masuk, penutup terbuka tutup | rak dapur | depan | stop-motion clay | biru, krim | kanan */
export const X0248CookieJarHop: React.FC = () => {
  const t = useT();
  const n = 5, u = fr(t * n), cx = 560, oy = 470, lp0 = win(u, 0.28, 0.48, 0.72, 0.92), shx = 1560;
  const Co = ({q = 1}: {q?: number}) => <g><circle cy={5} r={76} fill="#9a5f2a" /><circle r={76} fill="#dc9f55" /><path d="M-52 -30Q-30 -62 14 -62" stroke="#f5cb8a" strokeWidth={12} fill="none" strokeLinecap="round" />{[[-30, -14], [20, -34], [38, 10], [-6, 20], [-40, 30], [16, 48], [-8, -46]].map(([x, y], i) => <g key={i}><path d={`M${x - 13} ${y}Q${x} ${y - 20} ${x + 13} ${y}Q${x} ${y + 12} ${x - 13} ${y}Z`} fill="#4b2412" /><circle cx={x - 4} cy={y - 5} r={3} fill="#a8704a" /></g>)}</g>;
  const J = 'M320 560Q270 620 276 740Q284 880 350 900H770Q836 880 844 740Q850 620 800 560Z';
  return <Sv bg="#f4e0c4"><defs><R id="b" x={0.3} y={0.4} r={0.95} s="0 #fff3dc, .6 #f5dfbd, 1 #d9b283" /><R id="j" x={0.34} y={0.28} r={0.85} s="0 #8fc1ea, .5 #4b86c4, 1 #25507f" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(12).map((i) => N(5).map((j) => <circle key={`${i}${j}`} cx={i * 170 + (j % 2) * 85} cy={j * 170 + 60} r={16} fill="#eec990" opacity={0.5} />))}
    <rect y={900} width={W} height={180} fill="#b57a4a" /><path d="M0 900H1920V924H0Z" fill="#d9a473" />{N(5).map((i) => <path key={i} d={S(N(6).map((k) => [k * 390 - 20, 950 + i * 28 + 8 * Math.sin(k * 2 + i)]), false)} stroke="#8f5a30" strokeWidth={5} opacity={0.5} fill="none" />)}
    <ellipse cx={cx} cy={910} rx={310} ry={24} fill="#5a3216" opacity={0.45} /><path d={`M${cx - 236} 560A236 46 0 0 0 ${cx + 236} 560A236 46 0 0 0 ${cx - 236} 560Z`} fill="#16324f" />
    {[0, 1, 2].map((i) => { const k = (i + u) / 3, st = k * 3, hop = fr(st), fromX = lp(1900, 1180, 0), xs = [1700, 1330, 960, cx], a = Math.min(2, Math.floor(st)), h = seg(hop, 0.3, 0.9), x = lp(xs[a], xs[a + 1], h), pk = a === 2 ? 560 : 190, base = a === 2 ? lp(824, 620, h) : 824, y = base - Math.sin(cl((hop - 0.3) / 0.6) * Math.PI) * pk, sq = hop < 0.3 ? 0.16 * Math.sin((hop / 0.3) * Math.PI) : 0; const ent = a === 0 ? seg(hop, 0, 0.25) : 1; return <g key={i}>{!(a === 2 && h > 0.5) && <ellipse cx={x} cy={904} rx={70 - (824 - y) * 0.06} ry={12} fill="#5a3216" opacity={0.35 * ent} />}<g transform={`translate(${x} ${y + sq * 76}) rotate(${-200 * (a + h) + 0}) `} opacity={1}><g transform={`scale(${ent})`}>{a === 2 && h > 0.97 ? null : <Co />}</g></g></g>; })}
    <path d={J} fill="url(#j)" /><path d={`M320 560A240 46 0 0 0 800 560L806 568A246 50 0 0 1 314 568Z`} fill="#9fcdf0" /><path d="M322 620Q310 720 340 830" stroke="#d6ecfc" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.7} />
    <g transform={`translate(${cx} 740)`}><path d={P(star(0, 0, 92, 42, 5))} fill="#ffd25e" stroke="#ffd25e" strokeWidth={18} strokeLinejoin="round" /><path d={P(star(-4, -6, 66, 30, 5))} fill="#ffe59a" stroke="#ffe59a" strokeWidth={8} strokeLinejoin="round" />{[-170, 170].map((x) => <circle key={x} cx={x} r={20} fill="#fff" opacity={0.85} />)}</g>
    <g transform={`translate(${lp(cx, cx - 200, lp0)} ${oy + 70 - 330 * lp0}) rotate(${-26 * lp0})`}><path d="M-250 10Q-220 -90 0 -96Q220 -90 250 10Q0 64 -250 10Z" fill="url(#j)" /><path d="M-250 10Q0 64 250 10L248 24Q0 80 -248 24Z" fill="#25507f" /><path d="M-170 -40Q-110 -74 -20 -76" stroke="#d6ecfc" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} /><circle cy={-116} r={34} fill="#ffd25e" /><circle cx={-10} cy={-126} r={10} fill="#fff3c0" /></g>
  </Sv>;
};
