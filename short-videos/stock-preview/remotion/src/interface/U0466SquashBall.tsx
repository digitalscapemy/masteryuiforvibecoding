// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** bola memicit dan meregang melompat | lompatan dengan picit regang atas pentas | pentas | sisi | claymation | kuning, biru | atas */
export const U0466SquashBall: React.FC = () => {
  const t = useT();
  const N = 4, D = 460, q = t * N * 1, n = Math.floor(q + 1e-6), f = q - n, HH = [300, 210, 360, 250], C = ['#ff7f5c', '#8b6cf0', '#ffb8cf', '#3fc2a8'], h = (i) => HH[((i % N) + N) % N], X = 900;
  const a = 0.13, e = cl((f - a) / (1 - 2 * a)), cam = n + (f < a ? 0 : f > 1 - a ? 1 : e), z0 = h(n), z1 = h(n + 1), z = mx(z0, z1, cl(e)) + 4 * 320 * e * (1 - e), v = Math.abs(1 - 2 * e), air = f > a && f < 1 - a;
  const gr = f < a ? Math.cos(f / a * Math.PI / 2) : f > 1 - a ? Math.sin((f - 1 + a) / a * Math.PI / 2) : 0, sy = air ? 1 + 0.3 * v * v : 1 + 0.3 * (1 - gr) - 0.34 * gr, sx = 1 / Math.sqrt(sy), tilt = air ? Math.atan2((1 - 2 * e) * 1.0, 1) * 20 : 0;
  return (
    <AbsoluteFill style={{background: '#5b9be8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.45" cy="0.4" r="0.9" c="#9cc8ff,#5b9be8,#3a71c2" /><RG id="b" cx="0.35" cy="0.28" r="0.9" c="#fff3a6,#ffcf33,#e09a12,#a86c08" />{C.map((c, i) => <LG key={i} id={`c${i}`} h c={`${['#ffa488', '#b09aff', '#ffd9e5', '#74e0ca'][i]},${c},${['#c44d2e', '#5b3fc0', '#e0809f', '#1f8c78'][i]}`} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(6, (i) => { const x = (fr(i / 6 - cam / N) * 1.3 - 0.15) * W; return <g key={i} transform={`translate(${x} ${170 + (i % 3) * 90}) scale(${0.8 + (i % 3) * 0.3})`} fill="#fff" opacity={0.5}><circle cx={-44} r={34} /><circle cy={-16} r={46} /><circle cx={50} r={36} /><rect x={-76} width={160} height={34} rx={17} /></g>; })}
        <ellipse cx={960} cy={1090} rx={1300} ry={120} fill="#2f5fa8" opacity={0.6} />
        {A(8, (j) => { const i = n - 3 + j, x = X + (i - cam) * D, k = ((i % N) + N) % N, pr = (i === n ? (f < a ? gr : 0) : i === n + 1 ? (f > 1 - a ? gr : 0) : 0), y = 1020 - h(i) + 16 * pr; return <g key={i}><ellipse cx={x + 30} cy={1030} rx={200} ry={38} fill="#173a73" opacity={0.3} /><path d={`M${x - 150} ${y}V1020A150 46 0 0 0 ${x + 150} 1020V${y}Z`} fill={`url(#c${k})`} /><ellipse cx={x} cy={y} rx={150} ry={46} fill={['#ffb29b', '#bfaeff', '#ffe6ee', '#8beddb'][k]} /><ellipse cx={x} cy={y} rx={118} ry={33} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} />{(i === n || i === n + 1) && <ellipse cx={X + (i - cam) * D * 0} cy={y} rx={70} ry={20} fill="#000" opacity={0.22 * cl(1 - Math.abs(i - cam) * 2)} />}</g>; })}
        <g transform={`translate(${X} ${1020 - z + 16 * gr}) rotate(${tilt * 0.6}) scale(${sx} ${sy})`}><circle cy={-82} r={84} fill="url(#b)" /><ellipse cx={-30} cy={-118} rx={22} ry={14} fill="#fff" opacity={0.75} /></g>
      </svg>
    </AbsoluteFill>
  );
};
