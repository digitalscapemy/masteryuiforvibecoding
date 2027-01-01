// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const PC = 10, PR = 5, CP = ['#e5484d', '#f2703a', '#f5a524', '#f0d03c', '#8ac44a', '#37a36b', '#2fa3b5', '#3d78d8', '#6a5be0', '#c44bb0'], SF = (() => { const r = mulberry32(77), a = Array.from({length: PC * PR}, (_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();

/** papan berlubang dengan pasak warna tema | pasak bertukar lubang tersusun gradien | dinding studio | depan | kayu skeumorf | kayu, pelangi | atas */
export const U0477SwatchPegs: React.FC = () => {
  const t = useT();
  const pos = (i) => [420 + (i % PC) * 120, 400 + Math.floor(i / PC) * 120], lt = (i) => sh(CP[i % PC], [0.34, 0.18, 0, -0.14, -0.28][Math.floor(i / PC)]);
  return (
    <AbsoluteFill style={{background: '#e8c99b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bd" c="#efd3a6,#dfb981" /><pattern id="gr" width="600" height="90" patternUnits="userSpaceOnUse"><path d="M0 20Q150 8 300 22T600 20M0 48Q150 60 300 46T600 48M0 74Q150 66 300 76T600 74" stroke="#a87438" strokeWidth="3" fill="none" opacity=".25" /></pattern><RG id="hl" cx="0.5" cy="0.4" r="0.6" c="#4a2b10,#7d5226" /><RG id="sn" cx="0.35" cy="0.3" r="0.8" c="#ffffff90,#ffffff00,#00000055" /></defs>
        <rect width={W} height={H} fill="#cfd6d4" /><rect y={0} width={W} height={H} fill="#c2cac8" opacity={0.5} /><rect x={290} y={250} width={1340} height={740} rx={34} fill="#3b2a18" opacity={0.35} transform="translate(18 26)" /><rect x={290} y={250} width={1340} height={740} rx={34} fill="url(#bd)" /><rect x={290} y={250} width={1340} height={740} rx={34} fill="url(#gr)" /><rect x={296} y={256} width={1328} height={728} rx={30} fill="none" stroke="#fff3d8" strokeWidth={4} opacity={0.7} />
        {A(PC * PR, (i) => { const [x, y] = pos(i); return <circle key={i} cx={x} cy={y} r={20} fill="url(#hl)" />; })}{[[330, 290], [1590, 290], [330, 950], [1590, 950]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={13} fill="#b9b3a4" /><path d={`M${x - 8} ${y - 3}l16 6`} stroke="#5f5a4e" strokeWidth={4} /></g>)}
        {A(PC * PR, (i) => { const a = pos(SF[i]), b = pos(i), d = 0.06 + 0.16 * (i % PC) / PC + 0.02 * Math.floor(i / PC), d2 = 0.56 + 0.16 * (1 - (i % PC) / PC) + 0.02 * Math.floor(i / PC), k = ss(d, d + 0.14, t) - ss(d2, d2 + 0.14, t), z = 4 * k * (1 - k); return {z, e: <g key={i}><ellipse cx={mx(a[0], b[0], k) + 8 + 34 * z} cy={mx(a[1], b[1], k) + 14 + 56 * z} rx={38} ry={36} fill="#4a2b10" opacity={0.35 - 0.12 * z} /><g transform={`translate(${mx(a[0], b[0], k)} ${mx(a[1], b[1], k) - 60 * z}) scale(${1 + 0.28 * z})`}><circle r={38} fill={sh(lt(i).startsWith('#') ? lt(i) : CP[i % PC], 0)} /><circle r={38} fill={lt(i)} /><circle r={26} fill="#fff" opacity={0.16} /><circle r={38} fill="url(#sn)" /></g></g>}; }).sort((p, q) => p.z - q.z).map((v) => v.e)}
      </svg>
    </AbsoluteFill>
  );
};
