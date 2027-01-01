import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** kesan kuku dan luncur giring | tapak muncul satu demi satu | salji bulan | tepat atas | top-down bertekstur | biru, putih | kanan */
export const X0331TracksInSnow: React.FC = () => {
  const t = useT();
  const pth = (u: number) => [420 + 210 * Math.sin(u * 5.2 + 0.5) + u * 260, 1180 - u * 1300], tan = (u: number) => { const a = pth(u - 0.004), b = pth(u + 0.004), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; }, hd = lp(-0.05, 1.15, seg(t, 0, 0.62) * 0.3 + cl(t / 0.62) * 0.7), fd = seg(t, 0.82, 0.98);
  const off = (u: number, o: number) => { const p = pth(u), d = tan(u); return [p[0] - d[1] * o, p[1] + d[0] * o]; }, rail = (o: number) => N(120).filter((i) => i / 119 < hd).map((i) => off(i / 119, o));
  return <Sv bg="#a9c3e6"><defs><R id="b" x={0.72} y={0.3} r={1} s="0 #f0f6ff, .45 #c3d7f0, 1 #5f80b8" /></defs><rect width={W} height={H} fill="url(#b)" />{N(20).map((i) => <path key={i} d={S(N(8).map((k) => [-60 + k * 300, i * 60 - 20 + 22 * Math.sin(k * 0.9 + i * 0.5)]), false)} stroke={i % 2 ? '#fff' : '#8fadd6'} strokeWidth={i % 2 ? 8 : 12} fill="none" opacity={0.25} />)}{rnd(5, 260, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1080} r={1.2 + q[2] * 2.6} fill="#fff" opacity={0.35 + 0.6 * Math.max(0, wave(t, 2, q[2] * 3))} />)}
    {[[1560, 230, 1.2], [1780, 420, 0.8], [1690, 880, 1.3], [1420, 980, 0.8]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s)}><path d="M0 0L-250 170L-120 40Z" fill="#6f90c4" opacity={0.5} />{[70, 50, 30].map((r, k) => <path key={r} d={P(star(0, 0, r, r * 0.6, 9, k * 0.35))} fill={k === 2 ? '#fff' : ['#3f7486', '#5a95a0'][k]} />)}</g>)}
    <g opacity={1 - fd}>{[-74, 74].map((o) => { const r = rail(o); return r.length > 1 && <g key={o} fill="none" strokeLinecap="round"><path d={P(r.map((p) => [p[0] + 5, p[1] + 5]), false)} stroke="#fff" strokeWidth={17} /><path d={P(r, false)} stroke="#6686bd" strokeWidth={14} /><path d={P(r.map((p) => [p[0] - 3, p[1] - 3]), false)} stroke="#4f6fa8" strokeWidth={5} opacity={0.7} /></g>; })}
      {N(34).map((i) => { const u = i / 34, k = cl((hd + 0.06 - u) / 0.03), p = off(u, i % 2 ? 26 : -26), d = tan(u), a = (Math.atan2(d[1], d[0]) * 180) / Math.PI + 90; return k > 0 ? <g key={i} transform={tr(p[0], p[1], 0.5 + 0.5 * k, a)} opacity={k}><path d="M-3 20Q-24 16 -19 -8Q-14 -28 -4 -30ZM3 20Q24 16 19 -8Q14 -28 4 -30Z" fill="#fff" transform="translate(4 4)" /><path d="M-3 20Q-24 16 -19 -8Q-14 -28 -4 -30ZM3 20Q24 16 19 -8Q14 -28 4 -30Z" fill="#55749f" /><path d="M-3 20Q-24 16 -19 -8Q-14 -28 -4 -30" fill="#47648f" opacity={0.6} /><circle cx={-10} cy={30} r={5} fill="#55749f" /><circle cx={10} cy={30} r={5} fill="#55749f" /></g> : null; })}</g>
    {hd < 1.1 && N(16).map((i) => { const p = pth(cl(hd + 0.03, 0, 1.1)), k = fr(i / 16 + t * 8), a = i * 2.4; return <circle key={i} cx={p[0] + 120 * k * Math.cos(a)} cy={p[1] + 120 * k * Math.sin(a)} r={11 * (1 - k)} fill="#fff" opacity={0.9 * (1 - k)} />; })}<Snow p={fall(t, 9, 60)} k={1.1} />
  </Sv>;
};
