// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** cakera ganti membina semula data | blok disalin dari tiga cakera ke cakera baru | diagram | depan | infografik | merah bata, pudina | atas */
export const U0528StripeRebuild: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const X = [330, 690, 1050, 1410], N = 6, y = (i) => 900 - i * 82, C = ['#c6543c', '#e0906a', '#4fa38c', '#8fcbb6'], swp = hump(t, 0.06, 0.16, 2, 3) , dn = 1 - ss(0.94, 1, t), th = (i) => 0.2 + i * 0.105, k = (i) => ss(th(i), th(i) + 0.09, t);
  const cyl = (x, c, o = 1, h = 560) => <g opacity={o}><path d={`M${x - 120} 430V${430 + h}A120 40 0 0 0 ${x + 120} ${430 + h}V430Z`} fill={c} /><ellipse cx={x} cy={430} rx={120} ry={40} fill={sh(c.startsWith('#') ? c : '#dddddd', 0.25)} /></g>;
  const blk = (x, yy, c, s = 1) => <g transform={`translate(${x} ${yy}) scale(${s})`}><path d="M-104 -56V4A104 34 0 0 0 104 4V-56A104 34 0 0 1 -104 -56Z" fill={c} /><path d="M-88 -44V-4" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /></g>;
  return (
    <AbsoluteFill style={{background: '#f3efe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.5" cy="0.6" r="0.8" c="#fffdf8,#f3efe6,#e0d8c6" /></defs><rect width={W} height={H} fill="url(#bg)" /><ellipse cx={870} cy={1000} rx={800} ry={40} fill="#8a7a5a" opacity={0.2} />
        {[0, 1, 2].map((j) => <g key={j}>{cyl(X[j], '#d8d2c4')}{A(N, (i) => <g key={i}>{blk(X[j], y(i), C[(i + j) % 4])}</g>)}<g transform={`translate(${X[j]} 430)`}><ellipse rx={120} ry={40} fill="#f7f3ea" stroke="#b9b09c" strokeWidth={4} /><circle r={0} /><ellipse rx={38} ry={13} fill="#b9b09c" /></g><circle cx={X[j] + 92} cy={960} r={9} fill="#4fa38c" opacity={0.6 + 0.4 * wave(t, 3, j / 3)} /></g>)}
        <g transform={`translate(0 ${-1100 * (1 - ss(0.04, 0.17, t))})`} opacity={dn}>{cyl(X[3], '#e6e1d5')}{A(N, (i) => k(i) > 0.85 ? <g key={i}>{blk(X[3], y(i), C[(i + 3) % 4], 1)}</g> : null)}<g transform={`translate(${X[3]} 430)`}><ellipse rx={120} ry={40} fill="#f7f3ea" stroke="#4fa38c" strokeWidth={6} /><ellipse rx={38} ry={13} fill="#4fa38c" /></g><circle cx={X[3] + 92} cy={960} r={10} fill={t > 0.86 ? '#4fa38c' : '#e8a23a'} opacity={0.6 + 0.4 * wave(t, 8)} /></g><path d={`M${X[3] - 120} 990H${X[3] + 120}`} stroke="#4fa38c" strokeWidth={6} strokeDasharray="14 12" />
        {A(N, (i) => [0, 1, 2].map((j) => { const u = cl((t - th(i) - j * 0.008) / 0.08), e = u * u * (3 - 2 * u), x = mx(X[j], X[3], e), yy = mx(y(i), y(i), e) - 4 * (300 - j * 50) * e * (1 - e) * 0.9; return u > 0 && u < 1 ? <g key={`${i}${j}`}>{blk(x, yy - 0, C[(i + j) % 4], 1 - 0.66 * Math.sin(Math.PI * e) ** 0.5)}</g> : null; }))}
        <g opacity={dn}>{A(N, (i) => <rect key={i} x={1600} y={y(i) - 48} width={190 * k(i)} height={20} rx={10} fill="#4fa38c" />)}{A(N, (i) => <rect key={i} x={1600} y={y(i) - 48} width={190} height={20} rx={10} fill="none" stroke="#b9b09c" strokeWidth={4} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
