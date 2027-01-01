import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** pegas berjalan turun tangga hadiah | melengkung dan melangkah | tangga kotak | sisi | garis pegas 3D | ungu, kuning | atas */
export const X0293SpringStairs: React.FC = () => {
  const t = useT();
  const st = 300, dp = 110, n = 2, u = fr(t * 4), pan = u, bx0 = 700, by0 = 560, e = (a: number, b: number) => seg(u, a, b);
  const a1 = [bx0, by0], a2 = [bx0 + st, by0 + dp], ends = (q: number) => { const h1 = seg(u, 0, 0.55), h2 = seg(u, 0.45, 1); return q; };
  const M = 46, hd = seg(u, 0.0, 0.55), tl = seg(u, 0.45, 1), rin = M * 30;
  const P0 = [lp(a1[0], a2[0], tl), lp(a1[1], a2[1], tl)], P3 = [lp(a1[0], a2[0], hd), lp(a1[1], a2[1], hd)], hh = 150;
  const arc = Math.sin(hd * Math.PI * 0.5) * Math.sin((1 - tl) * Math.PI * 0.5), liftH = Math.sin(hd * Math.PI) * 330, liftT = Math.sin(tl * Math.PI) * 330;
  const A = [P0[0], P0[1] - liftT], B = [P3[0], P3[1] - liftH], top = Math.max(330 * arc * 1.1, 0), an0 = tl * Math.PI, an1 = Math.PI - hd * Math.PI;
  const C1 = [A[0] + Math.sin(an0) * 300 * 0.5, A[1] - 30 - (1 - tl) * 360 * (hd > 0.02 ? Math.min(1, hd * 2.4) : 0) - hh * 0.5], C2 = [B[0] - (1 - hd) * 40, B[1] - 30 - 360 * arc - hh * 0.5];
  const rest = 1 - Math.min(1, hd * 2.4) * 1, bez = (k: number) => { const m = 1 - k; return [m ** 3 * A[0] + 3 * m * m * k * C1[0] + 3 * m * k * k * C2[0] + k ** 3 * B[0], m ** 3 * A[1] + 3 * m * m * k * C1[1] + 3 * m * k * k * C2[1] + k ** 3 * B[1]]; };
  const stack = (k: number) => hd < 0.02 || tl > 0.98 ? 1 : 0, comp = Math.max(0, 1 - hd * 3) + Math.max(0, (tl - 0.67) * 3);
  const pt = (k: number) => { const b = bez(k), b2 = bez(Math.min(1, k + 0.01)), b0 = bez(Math.max(0, k - 0.01)), s = tl > 0.5 ? [a2[0], a2[1] - (1 - k) * hh] : [a1[0], a1[1] - k * hh]; let tx = b2[0] - b0[0], ty = b2[1] - b0[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; const x = lp(b[0], s[0], comp), y = lp(b[1], s[1], comp), nx = lp(-ty, 1, comp), ny = lp(tx, 0, comp); const q = Math.hypot(nx, ny) || 1; return [x, y, Math.abs(nx) / q < 0.1 ? 0.1 : nx / q, ny / q]; };
  const rings = N(M).map((i) => pt(i / (M - 1))), cs = (i0: number, i = Math.floor(t * 4) % 2 ? M - 1 - i0 : i0) => mix(i < M / 2 ? '#ff6bb5' : '#ffc93c', i < M / 2 ? '#ffc93c' : '#4fd0c0', (i % (M / 2)) / (M / 2));
  const Bo = (x: number, y: number, c: string, r: string, i: number) => <g key={i}><rect x={x - 150} y={y} width={300} height={900} fill={c} /><rect x={x - 150} y={y} width={300} height={26} fill="#fff" opacity={0.3} /><rect x={x + 120} y={y} width={30} height={900} fill="#000" opacity={0.12} /><rect x={x - 22} y={y} width={44} height={900} fill={r} /><path d={`M${x} ${y + 120}q-90 -70 -84 -14q10 30 84 14q90 -70 84 -14q-10 30 -84 14`} fill={r} stroke={c} strokeWidth={5} /></g>;
  const pal = [['#7a4fd0', '#ffc93c'], ['#9a6fe8', '#fff'], ['#5f3ab0', '#ff8fc4'], ['#b08cf2', '#ffc93c']], f4 = Math.floor(t * 4);
  return <Sv bg="#ffe9a8"><defs><R id="b" y={0.4} r={0.9} s="0 #fff8dc, .6 #ffeaac, 1 #f5c95a" /></defs><rect width={W} height={H} fill="url(#b)" />{N(6).map((i) => <circle key={i} cx={1500} cy={250} r={60 + i * 56} fill="none" stroke="#fff" strokeWidth={14} opacity={0.5} />)}
    <g transform={`translate(${-pan * st} ${-pan * dp})`}>{N(9).map((i) => { const q = ((i + f4) % 4 + 4) % 4; return Bo(bx0 + (i - 3) * st, by0 + (i - 3) * dp, pal[q][0], pal[q][1], i); })}
      <ellipse cx={P3[0]} cy={P3[1] + 6} rx={90} ry={12} fill="#2b1458" opacity={0.35} /><ellipse cx={P0[0]} cy={P0[1] + 6} rx={90} ry={12} fill="#2b1458" opacity={0.35} />
      {rings.map((r, i) => { const ang = Math.atan2(r[3], r[2]) * 57.3; return <ellipse key={i} cx={r[0]} cy={r[1] - 8} rx={80} ry={22} fill="none" stroke="#3a1c6b" strokeWidth={11} transform={rot(ang, r[0], r[1] - 8)} opacity={0.25} />; })}{rings.map((r, i) => { const ang = Math.atan2(r[3], r[2]) * 57.3; return <ellipse key={i} cx={r[0]} cy={r[1] - 10} rx={80} ry={22} fill="none" stroke={cs(i)} strokeWidth={7} transform={rot(ang, r[0], r[1] - 10)} />; })}</g>
  </Sv>;
};
