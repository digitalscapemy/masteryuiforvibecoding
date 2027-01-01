import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const ell = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** batang gula-gula bengkok gergasi | jalur berpusing sepanjang batang | studio merah | makro | 3D-look gradient | merah, putih | kiri */
export const X0204CandyCaneTwist: React.FC = () => {
  const t = useT();
  const R0 = 78, path = (u: number) => { const L1 = 760, r = 210, arc = Math.PI * r; const s = u * (L1 + arc + 120); if (s < L1) return [1610, 1130 - s, 0]; if (s < L1 + arc) { const a = (s - L1) / r; return [1610 - r + r * Math.cos(a), 370 - r * Math.sin(a), a]; } return [1610 - 2 * r, 370 + (s - L1 - arc), Math.PI]; };
  const q = (u: number, v: number) => { const [x, y, a] = path(u), b = v * Math.PI - Math.PI / 2, o = Math.sin(b) * R0; return [x + o * Math.cos(a), y - o * Math.sin(a)]; };
  const n = 15, strip = (u0: number, w: number) => { const L: number[][] = [], M: number[][] = []; for (let i = 0; i <= 10; i++) { const v = i / 10, sl = 0.062 * v; L.push(q(cl(u0 + sl), v)); M.unshift(q(cl(u0 + w + sl), v)); } return P([...L, ...M]); };
  const side = (v: number) => N(80).map((i) => q(i / 79, v));
  const end = path(1);
  return <Sv bg="#b3121f"><defs><R id="b" x={0.62} y={0.4} r={0.85} s="0 #e8383f, .55 #b9141f, 1 #6d0711" /><clipPath id="c"><path d={P([...side(0), ...side(1).reverse()])} /><path d={ell(end[0], end[1], R0, R0 * 0.9)} /></clipPath><R id="sp" s="0 #fff .35, 1 #fff 0" /></defs>
    <rect width={W} height={H} fill="url(#b)" />
    {N(9).map((i) => <path key={i} d={`M${-400 + i * 300} 1080L${100 + i * 300} 0h70L${-330 + i * 300} 1080Z`} fill="#ff6a6a" opacity={0.045 + 0.03 * wave(t, 1, i / 9)} />)}
    <g transform="translate(-70 44)" opacity={0.35}><path d={P(side(0.5), false)} stroke="#3b0208" strokeWidth={R0 * 2} fill="none" strokeLinecap="round" /></g>
    <g clipPath="url(#c)"><path d={P(side(0.5), false)} stroke="#fdf6f2" strokeWidth={R0 * 2 + 12} fill="none" strokeLinecap="round" />
      {N(n + 3).map((i) => { const u = (i - 2 + fr(t * 3)) / n; return <g key={i}><path d={strip(u, 0.029)} fill="#d5101d" /><path d={strip(u + 0.041, 0.006)} fill="#e6404a" /></g>; })}
      <path d={P(side(0.04), false)} stroke="#7d0a14" strokeWidth={46} opacity={0.28} fill="none" /><path d={P(side(0.97), false)} stroke="#7d0a14" strokeWidth={70} opacity={0.3} fill="none" /><path d={P(side(0.9), false)} stroke="#7d0a14" strokeWidth={50} opacity={0.15} fill="none" />
      <path d={P(side(0.3), false)} stroke="#fff" strokeWidth={26} opacity={0.55} fill="none" strokeLinecap="round" /><path d={P(side(0.3), false)} stroke="#fff" strokeWidth={10} opacity={0.9} fill="none" strokeLinecap="round" />
      <path d={P(side(0.99), false)} stroke="#ff9a9a" strokeWidth={10} opacity={0.6} fill="none" /></g>
    {N(3).map((i) => { const p = q(fr(t + i / 3), 0.3), k = Math.sin(fr(t + i / 3) * Math.PI); return <circle key={i} cx={p[0]} cy={p[1]} r={70} fill="url(#sp)" opacity={k} />; })}
    {rnd(4, 40, 5).map((r, i) => { const k = fr(r[1] + t * (r[4] > 0.5 ? 2 : 1)), x = r[0] * 1920 + 30 * wave(t, 1, r[2]); return <rect key={i} x={-4} y={-4} width={5 + r[2] * 8} height={5 + r[2] * 8} fill="#ffe9e6" opacity={0.5 * Math.sin(k * Math.PI)} transform={`translate(${x} ${1100 - k * 1140}) rotate(${360 * t + r[3] * 90})`} />; })}
  </Sv>;
};
