import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** tart bintang jem prun Finland | sudut doh melipat jadi kincir, mengembang | dulang | atas | lampu kontras | jingga, ungu prun | kanan */
export const X0236PinwheelTarts: React.FC = () => {
  const t = useT();
  const T1: React.FC<{x: number; y: number; s: number; d: number}> = ({x, y, s, d}) => { const f = (i: number) => win(t, 0.06 + d + i * 0.05, 0.14 + d + i * 0.05, 0.86 + d * 0.5, 0.95 + d * 0.5), g = win(t, 0.4 + d, 0.56 + d, 0.8 + d * 0.5, 0.9 + d * 0.5), puff = 1 + 0.1 * g, c1 = mix('#f9ecc8', '#eda63a', g), c2 = mix('#ecd9a6', '#b9681a', g), c3 = mix('#fffaea', '#ffd277', g), a = 130; return <g transform={tr(x, y, s * puff)}><g transform={rot(0)}><path d={`M${-a} ${-a}H${a}V${a}H${-a}Z`} fill="#1a0d12" opacity={0.0} />{[0, 90, 180, 270].map((q, i) => { const k = f(i), tx = lp(a, 6, k), ty = lp(-a, -6, k); return <g key={q} transform={rot(q)}><path d={P([[0, 0], [a, -a], [a, a * 0.02]])} fill="#14080c" opacity={0.35} transform="translate(8 16)" /><path d={P([[0, 0], [30, -30], [a, -a * 0.02], [a, a]])} fill={c1} stroke={c2} strokeWidth={5} strokeLinejoin="round" /><path d={P([[28, 10], [a - 14, 10], [a - 14, a - 34]])} fill={c3} opacity={0.35} /></g>; })}<circle r={54} fill="#3d1030" />{[0, 90, 180, 270].map((q, i) => { const k = f(i), tp = [lp(a, 2, k), lp(-a, -2, k)]; return <g key={q} transform={rot(q)}><path d={P([[26, -26], [a, -a * 0.02], tp])} fill={k > 0.5 ? c3 : c1} stroke={c2} strokeWidth={5} strokeLinejoin="round" />{k > 0.5 && <path d={P([[50, -24], [a - 34, -12], [lp(a, 26, k), -12]])} fill="#fff" opacity={0.25} />}</g>; })}</g><circle r={lp(30, 36, g)} fill="#5b1747" /><path d={S(N(9).map((i) => { const b = (i / 9) * TAU, q = 26 + 5 * Math.sin(i * 3); return [q * Math.cos(b), q * Math.sin(b)]; }))} fill="#8a2465" /><ellipse cx={-9} cy={-11} rx={10} ry={6} fill="#f0a5d2" opacity={0.8} />{rnd(Math.round(x), 30, 3).map((q, i) => <circle key={i} cx={(q[0] - 0.5) * 230} cy={(q[1] - 0.5) * 230} r={2 + q[2] * 3} fill="#fff" opacity={win(t, 0.58 + d, 0.64 + d, 0.76 + d * 0.5, 0.82 + d * 0.5)} />)}</g>; };
  return <Sv bg="#2a1420"><defs><R id="b" x={0.3} y={0.5} r={0.8} s="0 #7a3a22, .5 #45202a, 1 #1c0d18" /><R id="o" x={0.3} y={0.5} r={0.6} s="0 #ff9f3c .5, 1 #ff9f3c 0" /></defs><rect width={W} height={H} fill="url(#b)" />
    <rect x={80} y={80} width={1080} height={920} rx={44} fill="#120810" opacity={0.6} transform="translate(16 24)" /><rect x={80} y={80} width={1080} height={920} rx={44} fill="#3a3f4c" stroke="#6c7385" strokeWidth={10} /><rect x={110} y={110} width={1020} height={860} rx={30} fill="#f4ead6" /><path d="M110 300L1130 260M110 700L1130 730M420 110L400 970M830 110L850 970" stroke="#e0d0b0" strokeWidth={4} /><rect x={80} y={80} width={1080} height={920} rx={44} fill="url(#o)" opacity={0.6 + 0.2 * wave(t, 3)} />
    {[[360, 320], [880, 320], [360, 760], [880, 760]].map(([x, y], i) => <T1 key={i} x={x} y={y} s={1.28} d={i * 0.02} />)}
    {rnd(5, 40, 4).map((q, i) => { const k = fr(q[1] + t); return <circle key={i} cx={1180 + q[0] * 720} cy={1080 - k * 1080} r={4 + q[2] * 26} fill={i % 2 ? '#ffb765' : '#e0628a'} opacity={0.13 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
