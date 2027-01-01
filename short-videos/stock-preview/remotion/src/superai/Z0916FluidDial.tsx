// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 690, Y = 540;
/** dail sentuh besar dengan gelang warna cair: dail berputar, gelang beralun. */
export const Z0916FluidDial: React.FC = () => {
  const t = useT();
  const a = 210 + 130 * wave(t, 1), A0 = -225, A1 = A0 + 270 * (0.5 + 0.42 * wave(t, 1)), rd = Math.PI / 180, ring = (R, am, n, p) => rg(121, (i) => { const q = A0 + (A1 - A0) * i / 120, e = Math.min(1, i / 8, (120 - i) / 8); return pol(X, Y, R + am * e * Math.sin(q * rd * n + p), q * rd); }), LQ = (ro, ri, am, n, p) => pl([...ring(ro, am, n, TAU * p * t), ...ring(ri, am * 0.5, n, TAU * p * t + 1).reverse()]), tip = pol(X, Y, 356, A1 * rd), nb = pol(X, Y, 196, A1 * rd);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#f7f8fb'], [1, '#e2e6ee']]} /><LG id="up" u={[X - 300, Y - 300, X + 300, Y + 300]} s={[[0, '#ffffff'], [1, '#dbe0ea']]} /><LG id="dn" u={[X - 400, Y - 400, X + 400, Y + 400]} s={[[0, '#cfd5e1'], [1, '#ffffff']]} /><LG id="lq" u={[X - 360, Y + 300, X + 360, Y - 300]} s={[[0, '#ffb35c'], [0.5, '#ff6f61'], [1, '#e83f7a']]} /><RG id="s1" u={[X + 46, Y + 56, 560]} s={[[0.6, '#8f9bb5', 0.5], [1, '#8f9bb5', 0]]} /><RG id="s2" u={[X - 46, Y - 50, 540]} s={[[0.6, '#ffffff', 1], [1, '#ffffff', 0]]} /><RG id="s3" u={[X + 24, Y + 32, 320]} s={[[0.7, '#7f8cab', 0.55], [1, '#7f8cab', 0]]} /><RG id="tg" s={[[0, '#ff6f61', 0.6], [1, '#ff6f61', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={X} cy={Y} r={620} fill="url(#s1)" /><circle cx={X} cy={Y} r={600} fill="url(#s2)" /><circle cx={X} cy={Y} r={430} fill="url(#up)" /><circle cx={X} cy={Y} r={404} fill="url(#dn)" /><circle cx={X} cy={Y} r={398} fill="#eceff5" />
        {rg(55, (i) => { const q = A0 + i * 5, on = q <= A1, p = pol(X, Y, 458, q * rd), s = pol(X, Y, i % 9 ? 474 : 486, q * rd); return <path key={i} d={`M${p[0]} ${p[1]}L${s[0]} ${s[1]}`} stroke={on ? '#ff6f61' : '#b9c2d2'} strokeWidth={i % 9 ? 4 : 7} strokeLinecap="round" />; })}
        <path d={LQ(396, 304, 9, 7, 2)} fill="url(#lq)" opacity={0.35} /><path d={LQ(386, 312, 8, 9, -3)} fill="url(#lq)" />{rg(18, (i) => { const k = fr(t * 2 + i / 18), q = lp(A0 + 6, A1 - 4, k), p = pol(X, Y, 330 + 40 * hs(i, 2), q * rd); return <circle key={i} cx={p[0]} cy={p[1]} r={(4 + 7 * hs(i, 3)) * Math.sin(Math.PI * k)} fill="#fff" opacity={0.45} />; })}
        <circle cx={tip[0]} cy={tip[1]} r={90} fill="url(#tg)" /><circle cx={tip[0]} cy={tip[1]} r={40} fill="#fff" /><circle cx={tip[0]} cy={tip[1]} r={20} fill="#ff6f61" />
        <circle cx={X} cy={Y} r={340} fill="url(#s3)" /><circle cx={X} cy={Y} r={276} fill="url(#up)" /><circle cx={X} cy={Y} r={276} fill="none" stroke="#fff" strokeWidth={5} /><circle cx={X} cy={Y} r={232} fill="url(#dn)" opacity={0.55} /><circle cx={X} cy={Y} r={226} fill="#f1f3f8" />
        <circle cx={nb[0]} cy={nb[1]} r={17} fill="#d3d9e5" /><circle cx={nb[0]} cy={nb[1]} r={11} fill="#ff6f61" />{rg(4, (i) => { const h = 40 + 74 * (0.5 + 0.5 * wave(t, 2, i * 0.16)); return <rect key={i} x={X - 78 + i * 44} y={Y - h / 2} width={24} height={h} rx={12} fill={i % 2 ? '#ffb35c' : '#ff6f61'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
