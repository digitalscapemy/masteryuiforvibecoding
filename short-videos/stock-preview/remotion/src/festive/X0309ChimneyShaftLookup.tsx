import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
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

/** dalam cerobong dilihat ke atas | hadiah berpayung turun, langit bintang | lorong bata | bawah ke atas | perspektif satu titik | bata, biru | tengah */
export const X0309ChimneyShaftLookup: React.FC = () => {
  const t = useT();
  const cx = 960, cy = 470, sqz = (k: number) => { const s = Math.pow(1.34, k); return [300 * s, 220 * s]; }, n = 11, k0 = t, gz = t, gs = 0.25 + 1.9 * Math.pow(gz, 2.2), gx = cx + 130 * Math.sin(TAU * 2 * t) * gz, gy = cy + 90 * gz + 20 * Math.sin(TAU * 3 * t) * gz, op = cl(gz * 12) * cl((1 - gz) * 9), ta = 10 * Math.cos(TAU * 2 * t);
  return <Sv bg="#1a0f12"><defs><R id="sk" s="0 #3f6fc0, 1 #12265c" /><R id="v" x={0.5} y={0.435} r={0.75} s="0 #000 0, .3 #0a0508 .1, 1 #0a0508 .88" /><R id="mg" s="0 #dff0ff .6, 1 #dff0ff 0" /></defs><rect width={W} height={H} fill="#3a1f1c" />
    {N(n).reverse().map((i) => { const [a, b] = sqz(i), [c, d] = sqz(i + 1), sh = i / n; return <g key={i}>{[[[-a, -b], [a, -b], [c, -d], [-c, -d], 0], [[a, -b], [a, b], [c, d], [c, -d], 1], [[-a, b], [a, b], [c, d], [-c, d], 2], [[-a, -b], [-a, b], [-c, d], [-c, -d], 3]].map((q, f) => { const [p1, p2, p3, p4] = q as number[][], m = f % 2 ? 4 : 6, off = i % 2 ? 0.5 : 0; return <g key={f}>{N(m + 1).map((j) => { const u0 = cl((j - off) / m), u1 = cl((j + 1 - off) / m); if (u1 <= u0) return null; const L = (s: number[], e: number[], u: number) => [cx + lp(s[0], e[0], u), cy + lp(s[1], e[1], u)], g = 0.06 / m * 1.6, h = ((i * 7 + j * 13 + f * 5) % 6) / 6, A = L(p1, p2, u0 + g), B = L(p1, p2, u1 - g), C = L(p4, p3, u1 - g), D = L(p4, p3, u0 + g), sp = 0.1, mx = (P1: number[], P2: number[], w: number) => [lp(P1[0], P2[0], w), lp(P1[1], P2[1], w)]; return <path key={j} d={P([mx(A, D, sp), mx(B, C, sp), C, D])} fill={mix(mix('#a8503c', '#7a3428', h), '#1a0c10', sh * 0.55 + (f === 0 ? 0.25 : f === 2 ? 0 : 0.14))} />; })}</g>; })}</g>; })}
    <g><path d={`M${cx - 300} ${cy - 220}H${cx + 300}V${cy + 220}H${cx - 300}Z`} fill="url(#sk)" />{rnd(4, 34, 4).map((q, i) => <path key={i} d={P(star(cx - 290 + q[0] * 580, cy - 210 + q[1] * 420, 4 + q[2] * 9, 1.8, 4))} fill="#fff" opacity={0.55 + 0.45 * wave(t, 1 + (i % 3), q[3])} />)}<circle cx={cx + 150} cy={cy - 90} r={170} fill="url(#mg)" /><circle cx={cx + 150} cy={cy - 90} r={50} fill="#fff8dc" /><path d={S([[cx - 306, cy - 226], [cx - 150, cy - 196], [cx, cy - 212], [cx + 160, cy - 192], [cx + 306, cy - 226], [cx + 320, cy - 246], [cx - 320, cy - 246]])} fill="#fff" /><path d={S([[cx - 306, cy + 226], [cx - 160, cy + 200], [cx + 20, cy + 212], [cx + 170, cy + 196], [cx + 306, cy + 226], [cx + 320, cy + 250], [cx - 320, cy + 250]])} fill="#dfeaf8" /></g>
    <rect width={W} height={H} fill="url(#v)" />{rnd(7, 44, 4).map((q, i) => { const k = fr(q[1] + t), a = q[0] * TAU, d = 60 + 1000 * k * k; return <circle key={i} cx={cx + d * Math.cos(a) * 1.2} cy={cy + d * Math.sin(a)} r={2 + 9 * k * k} fill="#fff" opacity={0.8 * Math.sin(k * Math.PI)} />; })}
    <g transform={`translate(${gx} ${gy}) scale(${gs * 0.72}) rotate(${ta})`} opacity={op}><path d="M-46 30L-120 -96M46 30L120 -96M-20 30L-44 -90M20 30L44 -90" stroke="#f3e2c8" strokeWidth={4} /><path d="M-130 -92Q-130 -220 0 -224Q130 -220 130 -92Q108 -118 88 -92Q66 -120 44 -90Q22 -116 0 -90Q-22 -116 -44 -90Q-66 -120 -88 -92Q-108 -118 -130 -92Z" fill="#e5383b" /><path d="M-44 -90Q-50 -190 0 -224Q50 -190 44 -90Q22 -116 0 -90Q-22 -116 -44 -90ZM-130 -92Q-130 -200 -30 -222Q-90 -170 -88 -92Q-108 -118 -130 -92ZM130 -92Q130 -200 30 -222Q90 -170 88 -92Q108 -118 130 -92Z" fill="#fff6e6" /><rect x={-60} y={28} width={120} height={104} fill="#2f8f7a" /><path d="M-13 28H13V132H-13ZM-60 68H60V92H-60Z" fill="#ffd76b" /><path d="M0 28q-54 -50 -48 -8q8 18 48 8q54 -50 48 -8q-8 18 -48 8" fill="#ffd76b" /></g>
  </Sv>;
};
