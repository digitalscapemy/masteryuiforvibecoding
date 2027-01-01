// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

const N = 15, M = 8, SH = A(6, (i) => ({f: ['#f6c915', '#f4efe2', '#e5532d', '#f6c915', '#3aa6a0', '#f4efe2'][i], d: ['M50 14A36 36 0 1 1 49.9 14Z', 'M14 14H86V86H14Z', 'M50 12L88 84H12Z', 'M14 14H86L14 86Z', 'M50 14L86 50L50 86L14 50Z', 'M14 50A36 36 0 0 1 86 50ZM14 86V58H86V86Z'][i]}));
const SQ = A(N * M, (i) => { const r = mulberry32(i + 9); return A(3, () => Math.floor(r() * 6)); });

/** papan kepak stesen berbentuk ikon warna | kepingan berselak bergelombang | dewan stesen | depan | retro mekanikal | hitam, kuning | penuh */
export const U0410FlapBoard: React.FC = () => {
  const t = useT();
  const S = 118, ox = (W - N * 126) / 2, oy = (H - M * 132) / 2;
  const half = (c, top, k) => <g><rect x={0} y={top ? 0 : 51} width={100} height={49} rx={5} fill={top ? 'url(#u)' : 'url(#l)'} /><g clipPath={top ? 'url(#ct)' : 'url(#cb)'}><path d={SH[c].d} fill={SH[c].f} /></g>{k > 0 && <rect x={0} y={top ? 0 : 51} width={100} height={49} rx={5} fill="#000" opacity={k} />}</g>;
  return (
    <AbsoluteFill style={{background: '#0d0e10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="u" c="#2c2e33,#1e1f23" /><LG id="l" c="#26282d,#17181b" /><clipPath id="ct"><rect width={100} height={49} /></clipPath><clipPath id="cb"><rect y={51} width={100} height={49} /></clipPath><LG id="vg" c="#000a,#0000,#0000,#000a" /></defs>
        <rect width={W} height={H} fill="#0d0e10" />
        {A(N * M, (i) => { const x = i % N, y = Math.floor(i / N), q = fr(t - (x + y * 0.6) / 44) * 3, n = Math.floor(q), f = cl((q - n - 0.1) / 0.3), a = SQ[i][n], b = SQ[i][(n + 1) % 3], e = f * f * (3 - 2 * f), s = Math.cos(e * Math.PI);
          return <g key={i} transform={`translate(${ox + x * 126 + 4} ${oy + y * 132 + 7}) scale(1.18)`}><rect x={-3} y={-3} width={106} height={106} rx={8} fill="#050506" />{half(e > 0 ? b : a, true, 0)}{half(a, false, e > 0.5 ? 0.3 * (1 - e) : 0)}{e > 0 && e < 1 && (s > 0 ? <g transform={`translate(0 50) scale(1 ${Math.max(0.02, s)}) translate(0 -50)`}>{half(a, true, 0.45 * e)}</g> : <g transform={`translate(0 50) scale(1 ${Math.max(0.02, -s)}) translate(0 -50)`}>{half(b, false, 0.45 * (1 - e))}</g>)}{e === 1 && half(b, false, 0)}<rect y={49} width={100} height={2} fill="#000" /><rect x={-3} y={42} width={5} height={16} fill="#6c7078" /><rect x={98} y={42} width={5} height={16} fill="#6c7078" /></g>; })}
        <rect width={W} height={H} fill="url(#vg)" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
