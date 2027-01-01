import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

const wob = (a: number[], b: number[], n: number, h: number) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d; return N(61).map((i) => { const k = i / 60, s = Math.sin(k * n * TAU) * h; return [lp(a[0], b[0], k) + nx * s, lp(a[1], b[1], k) + ny * s]; }); };
const LN = [wob([-318, -40], [-268, 60], 2.5, 12), wob([268, 60], [318, -40], 2.5, 12), wob([225, 380], [120, 420], 2.5, 12), wob([-120, 420], [-225, 380], 2.5, 12), N(61).map((i) => { const a = Math.PI * (0.86 - (0.72 * i) / 60); return [66 * Math.cos(a), -250 + 66 * Math.sin(a)]; }), wob([-96, -138], [96, -138], 4, 13)];
const DOT = [[-46, -300], [46, -300], [0, -40], [0, 60], [0, 160]];
/** biskut halia bentuk manusia kecil dihias aising | garis aising terlukis sendiri dari corong | talam marmar hijau | atas | flat vektor | coklat, putih, hijau | kiri */
export const X0201GingerbreadIcing: React.FC = () => {
  const t = useT();
  const T0 = 0.06, D = 0.11, out = seg(t, 0.88, 0.98), cx = 1290, cy = 560;
  const i = cl(Math.floor((t - T0) / D), 0, 5), k = cl((t - T0 - i * D) / (D * 0.8)), j = cl((t - T0 - i * D - D * 0.8) / (D * 0.2));
  const at = (q: number, u: number) => { const p = LN[q], f = cl(u) * 60, a = Math.floor(f), b = Math.min(60, a + 1); return [lp(p[a][0], p[b][0], f - a), lp(p[a][1], p[b][1], f - a)]; };
  const rest = [520, -330], a = at(i, k), nx = i < 5 ? at(i + 1, 0) : rest, go = t < T0 ? seg(t, 0, T0) : 1;
  const e = j * j * (3 - 2 * j), tip = t < T0 ? [lp(rest[0], LN[0][0][0], go), lp(rest[1], LN[0][0][1], go)] : i === 5 && k >= 1 ? [lp(a[0], rest[0], seg(t, 0.7, 0.82)), lp(a[1], rest[1], seg(t, 0.7, 0.82))] : [lp(a[0], nx[0], e), lp(a[1], nx[1], e)];
  const lift = t < T0 ? 1 - go : i === 5 && k >= 1 ? seg(t, 0.7, 0.74) : Math.sin(j * Math.PI) * 0.4;
  const body = (c: string, w: number) => <g stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill={c}><path d="M-270 10L0 -30L270 10M0 -60V150L-165 390M0 150L165 390" fill="none" /><circle cy={-270} r={135 - 65 + w / 2 - 5} strokeWidth={0} /><path d="M-60 -60H60L80 180H-80Z" /></g>;
  const veins = rnd(7, 9, 5);
  return <Sv bg="#2f6b55"><defs><R id="bg" x={0.68} y={0.45} r={0.8} s="0 #4f9678, .6 #2f6b55, 1 #1b473a" /><G id="bag" d="0 0 1 1" s="0 #ffffff, .5 #e6eef2, 1 #b4c6cf" /></defs>
    <rect width={W} height={H} fill="url(#bg)" />
    {veins.map((v, n) => <path key={n} d={S([[-50, v[0] * 1100], [500, v[1] * 1100], [1100, v[2] * 1100], [1980, v[3] * 1100]], false)} stroke="#bfe3cf" strokeWidth={2 + v[4] * 6} opacity={0.1 + v[4] * 0.12} fill="none" />)}
    <g transform={tr(cx + 16, cy + 26)} opacity={0.35}>{body('#0c2a20', 152)}</g>
    <g transform={tr(cx, cy)}>{body('#8a4a1f', 152)}{body('#c97c3a', 136)}{body('#d98e4a', 104)}
      {rnd(3, 60, 3).map((r, n) => { const y = -360 + r[0] * 520, w = y < -150 ? 90 : 70; return <circle key={n} cx={(r[1] - 0.5) * 2 * w} cy={y} r={2 + r[2] * 3} fill={r[2] > 0.5 ? '#a9622c' : '#e8a766'} opacity={0.6} />; })}
      {LN.map((p, n) => { const s = cl((t - T0 - n * D) / (D * 0.8)); return <g key={n} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${(s - out).toFixed(4)} 2`} strokeDashoffset={-out}>{s - out > 0.002 && <><path d={S(p, false)} pathLength={1} stroke="#b98a62" strokeWidth={20} transform="translate(3 6)" /><path d={S(p, false)} pathLength={1} stroke="#fffdf6" strokeWidth={17} /></>}</g>; })}
      {DOT.map((p, n) => { const s = n < 2 ? 1 : 1 + 0.12 * wave(t, 2, n / 3); return <g key={n} transform={tr(p[0], p[1], s)}><circle cy={5} r={n < 2 ? 15 : 21} fill="#8a4a1f" opacity={0.5} /><circle r={n < 2 ? 15 : 21} fill={n < 2 ? '#3b1d0c' : ['#e0382f', '#2f9e5b', '#f2b632'][n - 2]} /><circle cx={-5} cy={-6} r={4.5} fill="#fff" opacity={0.8} /></g>; })}
      <ellipse cx={tip[0] + 50 + lift * 60} cy={tip[1] + 50 + lift * 60} rx={60} ry={26} fill="#000" opacity={0.16} />
      <g transform={`translate(${tip[0]} ${tip[1] - lift * 46}) rotate(${38 + 3 * wave(t, 6)})`}><path d="M-5 0L-20 -70H20L5 0Z" fill="#9aa7b0" /><path d="M-2 0L-10 -70H2Z" fill="#e6edf1" /><path d="M-22 -66L-84 -300Q0 -340 84 -300L22 -66Z" fill="url(#bag)" /><path d="M-10 -80L-36 -290M10 -80L44 -292" stroke="#9fb4bf" strokeWidth={4} /><path d="M-84 -300Q-40 -336 -30 -400Q0 -372 36 -404Q40 -334 84 -300Q0 -270 -84 -300Z" fill="#d5e0e6" /><path d="M-62 -302Q0 -276 62 -302" stroke="#d6453c" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
    </g>
    {rnd(11, 46, 4).map((r, n) => <circle key={n} cx={820 + r[0] * 1100} cy={r[1] * 1080} r={2 + r[2] * 5} fill="#fff8ea" opacity={0.25 + 0.3 * r[3]} />)}
  </Sv>;
};
