import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Kapsul pneumatik melesat dalam rangkaian tiub kaca pada dinding hospital. */
type Pt = [number, number];
const PATHS: {p: Pt[]; c: string; n: number; k: number}[] = [
  {p: [[-200, 230], [760, 230], [760, 520], [1500, 520], [1500, 180], [2120, 180]], c: '#f08a4b', n: 3, k: 2},
  {p: [[2120, 700], [1120, 700], [1120, 380], [380, 380], [380, 760], [-200, 760]], c: '#2aa583', n: 3, k: 2},
  {p: [[1760, -200], [1760, 380], [1300, 380], [1300, 1280]], c: '#4a8fd0', n: 2, k: 2}];
const RAD = 74;
const build = (pts: Pt[]) => { const out: Pt[] = []; pts.forEach((q, i) => { if (!i || i === pts.length - 1) { out.push(q); return; } const a = pts[i - 1], b = pts[i + 1], u = (m: Pt): Pt => { const d = Math.hypot(m[0] - q[0], m[1] - q[1]); return [q[0] + ((m[0] - q[0]) / d) * RAD, q[1] + ((m[1] - q[1]) / d) * RAD]; }, A = u(a), B = u(b); for (let k = 0; k <= 12; k++) { const s = k / 12; out.push([(1 - s) ** 2 * A[0] + 2 * s * (1 - s) * q[0] + s * s * B[0], (1 - s) ** 2 * A[1] + 2 * s * (1 - s) * q[1] + s * s * B[1]]); } }); const acc = [0]; for (let i = 1; i < out.length; i++) acc.push(acc[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1])); return {out, acc, tot: acc[acc.length - 1]}; };
const TB = PATHS.map((q) => ({...q, ...build(q.p)}));
export const D030TubeCapsule: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#eaf5f4">
      <defs><G id="wl" v s="0 #f8fdfc, 1 #cfe6e4" /><G id="ds" v s="0 #fff, .1 #e3efef, 1 #a8c5c6" /></defs>
      <rect width={W} height={H} fill="url(#wl)" />{N(13).map((i) => N(7).map((j) => <rect key={`${i}${j}`} x={i * 160 - 60 + (j % 2) * 80} y={j * 130} width={154} height={124} rx={6} fill={(i * 3 + j * 5) % 7 === 0 ? '#c3e4de' : '#fff'} opacity={0.6} />))}
      <rect y={896} width={W} height={184} fill="url(#ds)" /><rect y={896} width={W} height={7} fill="#fff" />
      {TB.map((q, i) => { const d = 'M' + q.out.map((m) => m.map((z) => z.toFixed(1)).join(' ')).join('L'); return (
        <g key={i}>
          <path d={d} stroke="#3f6c74" strokeOpacity={0.16} strokeWidth={76} fill="none" transform="translate(16 24)" />
          <path d={d} stroke="#8ec5cc" strokeOpacity={0.6} strokeWidth={76} fill="none" /><path d={d} stroke="#e4f7f8" strokeOpacity={0.9} strokeWidth={66} fill="none" /><path d={d} stroke={q.c} strokeOpacity={0.12} strokeWidth={60} fill="none" />
          {N(q.n).map((k) => { const u = mod(t * q.k + k / q.n), at = (dist: number): [number, number, number] => { const e = Math.max(0, Math.min(q.tot, dist)); let j = 1; while (j < q.acc.length - 1 && q.acc[j] < e) j++; const s = (e - q.acc[j - 1]) / (q.acc[j] - q.acc[j - 1]), a = q.out[j - 1], b = q.out[j]; return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI]; }, D = u * q.tot, [x, y, g] = at(D), tr = N(14).map((m) => at(D - 70 - m * 26));
            return <g key={k}>{tr.map(([a, b], m) => <circle key={m} cx={a} cy={b} r={26 - m * 1.7} fill={q.c} opacity={0.24 * (1 - m / 14)} />)}<g transform={`translate(${x} ${y}) rotate(${g})`}><rect x={-72} y={-26} width={144} height={52} rx={24} fill={q.c} /><rect x={-40} y={-26} width={80} height={52} fill="#fff" opacity={0.9} /><rect x={-40} y={-26} width={80} height={52} fill="#d9f0f4" opacity={0.6} /><g transform={`rotate(${-g})`}><path d={plus(0, 0, 17)} fill={q.c} /></g><rect x={-60} y={-20} width={120} height={9} rx={4} fill="#fff" opacity={0.6} /><rect x={-50} y={-30} width={10} height={60} rx={4} fill="#3b525a" /><rect x={40} y={-30} width={10} height={60} rx={4} fill="#3b525a" /></g></g>; })}
          <path d={d} stroke="#fff" strokeOpacity={0.75} strokeWidth={9} fill="none" transform="translate(-13 -17)" /><path d={d} stroke="#6fa9b2" strokeOpacity={0.35} strokeWidth={6} fill="none" transform="translate(16 20)" />
          {q.out.length > 0 && q.p.slice(1).map((b, j) => { const a = q.p[j], v = a[0] === b[0], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return <g key={j} transform={`translate(${mx} ${my}) rotate(${v ? 90 : 0})`}><rect x={-17} y={-49} width={34} height={98} rx={9} fill="#9ab5ba" /><rect x={-17} y={-49} width={34} height={30} rx={9} fill="#dfecee" /><circle cy={0} r={6} fill="#54747b" /></g>; })}
        </g>); })}
      <g transform="translate(180 760)"><rect x={-80} y={-70} width={250} height={210} rx={22} fill="#fff" stroke="#a9c7ca" strokeWidth={4} /><rect x={-54} y={-46} width={198} height={76} rx={10} fill="#16343d" />{N(6).map((i) => <rect key={i} x={-42 + i * 30} y={14 - 46 * (0.5 + 0.4 * wave(t, 4, i / 6))} width={18} height={46 * (0.5 + 0.4 * wave(t, 4, i / 6))} rx={4} fill={['#2aa583', '#f08a4b', '#4a8fd0'][i % 3]} />)}{N(6).map((i) => <circle key={i} cx={-32 + (i % 3) * 78} cy={62 + Math.floor(i / 3) * 44} r={15} fill={mix('#d5e6e8', ['#f08a4b', '#2aa583', '#4a8fd0'][i % 3], pulse(mod(t * 2), i / 6, 0.14))} />)}</g>
    </Sv>
  );
};
