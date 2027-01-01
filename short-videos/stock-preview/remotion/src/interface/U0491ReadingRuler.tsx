// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** pembaris bacaan berwarna atas baris | jalur lutsinar turun baris demi baris | buku | atas | kertas tekstur | kuning, krim | kanan */
export const U0491ReadingRuler: React.FC = () => {
  const t = useT();
  const N = 11, q = t * N, n = Math.floor(q + 1e-6), e = ss(0.35, 0.8, q - n), pos = n < N - 1 ? n + e : (N - 1) * (1 - e), L = A(N, (i) => [0.94, 0.88, 0.96, 0.7, 0.9, 0.97, 0.85, 0.93, 0.62, 0.95, 0.8][i]), y0 = 268, dy = 54;
  const pg = (x, s) => <g>{A(N, (i) => { const on = s ? 0 : cl(1 - Math.abs(pos - i) * 1.6), w = 420 * L[(i + (s ? 4 : 0)) % N]; let u = 0; const r = mulberry32(i * 9 + s * 50 + 2), ws = []; while (u < w - 30) { const a = 24 + r() * 62; ws.push([u, Math.min(a, w - u)]); u += a + 14; } return <g key={i}>{ws.map(([a, b], k) => <rect key={k} x={x + a} y={y0 + i * dy - 8} width={b} height={17} rx={6} fill={s ? '#b9a98c' : col('#b9a98c', '#3a2d1a', on)} />)}</g>; })}</g>;
  return (
    <AbsoluteFill style={{background: '#f2e7d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.35" cy="0.3" r="1" c="#fbf3e4,#eddfc5,#cfb78d" /><LG id="pl" h c="#efe4cd,#fffaf0,#fffaf0,#e3d3b2" /><LG id="pr" h c="#e0cfac,#fffaf0,#fffaf0,#f1e6d0" /><pattern id="pp" width="140" height="140" patternUnits="userSpaceOnUse">{A(40, (i) => <path key={i} d={`M${(i * 61) % 140} ${(i * 37) % 140}l${7 - i % 7} ${i % 3}`} stroke="#8a7347" strokeWidth="1.2" opacity=".16" />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M110 130H1230V990H110Z" fill="#6b4d22" opacity={0.3} transform="translate(24 30)" /><rect x={96} y={130} width={1148} height={868} rx={18} fill="#a8452f" /><path d="M120 150Q400 120 670 160V968Q400 930 120 960Z" fill="url(#pl)" /><path d="M1220 150Q940 120 670 160V968Q940 930 1220 960Z" fill="url(#pr)" />
        <rect x={170} y={194} width={230} height={26} rx={9} fill="#a8452f" />{pg(170, 0)}{pg(730, 1)}<rect x={730} y={194} width={180} height={26} rx={9} fill="#b9a98c" />
        <g transform={`translate(0 ${y0 + pos * dy})`}><rect x={126} y={-38} width={524} height={76} rx={14} fill="#6b4d22" opacity={0.22} transform="translate(10 14)" /><rect x={126} y={-38} width={524} height={76} rx={14} fill="#ffcc1f" opacity={0.5} /><rect x={126} y={-38} width={524} height={76} rx={14} fill="none" stroke="#e5a800" strokeWidth={5} />{A(25, (i) => <path key={i} d={`M${140 + i * 20} -36v${i % 5 ? 9 : 17}`} stroke="#a87800" strokeWidth={3} />)}<path d="M140 30H636" stroke="#fff" strokeWidth={4} opacity={0.7} /><circle cx={628} cy={10} r={10} fill="#fff3c0" stroke="#e5a800" strokeWidth={4} /></g>
        <path d="M655 150Q675 560 660 968H684Q690 560 685 150Z" fill="#6b4d22" opacity={0.18} /><path d="M1130 120V60H1172V200L1151 178L1130 200Z" fill="#2f7f78" />
        <g transform="translate(1500 800) rotate(-24)"><rect x={-180} y={-18} width={320} height={36} rx={6} fill="#2f7f78" /><rect x={-180} y={-8} width={320} height={12} fill="#57a89f" /><path d="M140 -18L200 0L140 18Z" fill="#f0d8ab" /><path d="M182 -6L200 0L182 6Z" fill="#3a2d1a" /></g><rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
