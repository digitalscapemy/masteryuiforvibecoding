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
const ell = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** biskut sandwic linzer bertingkap jem | jem berkilau, biskut berputar bertindan | latar merah jambu | depan | flat retro | merah raspberi, krim | kiri */
export const X0231LinzerJam: React.FC = () => {
  const t = useT();
  const C = (x: number, y: number, s: number, ty: number, a: number, key: number) => <g key={key} transform={tr(x, y, s, a)}><path d={S(N(32).map((i) => { const b = (i / 32) * TAU, q = i % 2 ? 172 : 154; return [q * Math.cos(b), q * Math.sin(b)]; }))} fill="#c7873d" transform="translate(8 12)" /><path d={S(N(32).map((i) => { const b = (i / 32) * TAU, q = i % 2 ? 172 : 154; return [q * Math.cos(b), q * Math.sin(b)]; }))} fill="#f0c27a" /><circle r={138} fill="#fffaf0" opacity={0.85} /><path d={ty === 0 ? 'M0 84C-96 14 -84 -66 -38 -66C-12 -66 0 -44 0 -30C0 -44 12 -66 38 -66C84 -66 96 14 0 84Z' : ty === 1 ? P(star(0, 0, 92, 44, 6)) : ell(0, 0, 70)} fill="#8f0f2e" strokeLinejoin="round" stroke="#c7873d" strokeWidth={9} /><path d={ty === 0 ? 'M0 66C-76 8 -68 -52 -34 -52C-10 -52 0 -30 0 -18C0 -30 10 -52 34 -52C68 -52 76 8 0 66Z' : ty === 1 ? P(star(0, 0, 74, 35, 6)) : ell(0, 0, 56)} fill="#d91f4c" /><ellipse cx={-22 + 10 * wave(t, 2)} cy={-24} rx={18} ry={9} fill="#ffc2cf" opacity={0.9} transform={rot(-30 - a, -22, -24)} /></g>;
  const Side = (y: number, o: number, sq: number, i: number, dx: number) => <g key={i} transform={`translate(${1370 + dx} ${y}) scale(${1 + sq * 0.06} ${1 - sq * 0.16})`} opacity={o}><path d="M-196 0Q-196 30 -170 32H170Q196 30 196 0Q196 -26 170 -28H-170Q-196 -26 -196 0Z" fill="#dda155" /><path d="M-184 -38Q0 -26 184 -38V-24Q0 -12 -184 -24Z" fill="#d91f4c" /><path d="M-176 -24q14 30 30 2M60 -22q16 34 34 0" fill="#d91f4c" /><path d="M-196 -62Q-196 -36 -170 -34H170Q196 -36 196 -62Q196 -88 170 -90H-170Q-196 -88 -196 -62Z" fill="#f0c27a" /><path d="M-168 -90Q0 -104 168 -90Q150 -74 110 -82Q60 -70 10 -82Q-50 -68 -100 -82Q-150 -74 -168 -90Z" fill="#fffaf0" /></g>;
  return <Sv bg="#ff9fb5"><defs><R id="b" x={0.7} y={0.5} r={0.8} s="0 #ffc9d4, .6 #ffa3b7, 1 #f07f9b" /></defs><rect width={W} height={H} fill="url(#b)" />{N(14).map((i) => <path key={i} d={`M${i * 160 - 300} 0h60L${i * 160 + 60} 1080h-60Z`} fill="#fff" opacity={0.1} />)}
    <rect y={900} width={W} height={180} fill="#c93a63" /><path d="M0 900H1920V914H0Z" fill="#e8668a" /><ellipse cx={1370} cy={916} rx={250} ry={22} fill="#7c1738" opacity={0.45} /><path d="M1120 912Q1370 950 1620 912L1590 938Q1370 966 1150 938Z" fill="#fff6ea" /><ellipse cx={1370} cy={908} rx={252} ry={18} fill="#fffdf6" />
    {N(5).map((i) => { const s = 0.02 + i * 0.1, e = 0.74 + (4 - i) * 0.035, k = cl((t - s) / 0.09), l = cl((t - e) / 0.07), sq = Math.sin(cl((t - s - 0.085) / 0.07) * Math.PI), dx = [0, 16, -14, 10, -6][i]; return t > s && l < 1 ? Side(874 - i * 124 - (1 - k * k) * 900, 1, sq, i, dx + l * l * 800) : null; })}
    {[[820, 200, 0.62, 1, 1], [690, 560, 0.5, 0, -1], [900, 790, 0.58, 2, 1], [1780, 170, 0.5, 0, 1], [1800, 640, 0.56, 1, -1]].map(([x, y, s, ty, d], i) => C(x, y + 22 * wave(t, 1, i * 0.27), s, ty, d * 360 * t + i * 40, i))}
    {rnd(3, 60, 4).map((q, i) => { const k = fr(q[1] + t * (1 + (i % 2))); return <circle key={i} cx={q[0] * 1920} cy={k * 900} r={2 + q[2] * 4} fill="#fff" opacity={0.7 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
