import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint sian: kotak bijirin mengecil di dalam garis asalnya; dimensi, mangkuk dan kisi ukuran mengikut. */
const L = '#eafcff', C = 0.866, OX = 1240, OY = 640;
const P = (x: number, y: number, z: number) => [OX + (x - y) * C, OY + (x + y) * 0.5 - z];
const pg = (...q: number[][]) => 'M' + q.map((a) => P(a[0], a[1], a[2]).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Bx: React.FC<{k: number; g?: boolean}> = ({k, g}) => { const a = 200 * k, b = 78 * k, z0 = -300, h = 640 * k, p = g ? {fill: 'none', stroke: L, strokeWidth: 4, strokeDasharray: '20 13', opacity: 0.75} : {stroke: L, strokeWidth: 6, strokeLinejoin: 'round' as const}; return <g><path d={pg([-a, b, z0], [a, b, z0], [a, b, z0 + h], [-a, b, z0 + h])} fill="#7fe3f2" fillOpacity={0.3} {...p} /><path d={pg([a, -b, z0], [a, b, z0], [a, b, z0 + h], [a, -b, z0 + h])} fill="#0b7390" fillOpacity={0.65} {...p} /><path d={pg([-a, -b, z0 + h], [a, -b, z0 + h], [a, b, z0 + h], [-a, b, z0 + h])} fill="#bff3fa" fillOpacity={0.5} {...p} /></g>; };

export const W173BoxShrinkBlueprint: React.FC = () => {
  const t = useT(), s = 1 - 0.13 * (ss(0.06, 0.13, t) + ss(0.22, 0.29, t) + ss(0.38, 0.45, t)) + 0.39 * ss(0.74, 0.94, t), z0 = -300, h = 640 * s, a = 200 * s, b = 78 * s;
  const Ln: React.FC<{d: string; w?: number; o?: number; da?: string; off?: number}> = ({d, w = 4, o = 1, da, off}) => <path d={d} stroke={L} strokeWidth={w} opacity={o} strokeDasharray={da} strokeDashoffset={off} fill="none" strokeLinecap={da ? 'butt' : 'round'} strokeLinejoin="round" />;
  const f = (u: number, v: number) => P(-a + u * 2 * a, b + 0.5, z0 + v * h), fp = (...q: number[][]) => 'M' + q.map((k) => f(k[0], k[1]).map((v) => v.toFixed(1)).join(' ')).join('L'), circ = (cu: number, cv: number, R: number, a0 = 0, a1 = TAU) => 'M' + Array.from({length: 33}, (_, i) => { const q = a0 + ((a1 - a0) * i) / 32; return P(-a + cu * 2 * a + Math.cos(q) * R * s, b + 0.5, z0 + cv * h + Math.sin(q) * R * s).map((v) => v.toFixed(1)).join(' '); }).join('L');
  const ar = (p: number[], q: number[]) => { const an = Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3; return <g><path d={`M${p.join(' ')}L${q.join(' ')}`} stroke={L} strokeWidth={4} /><path d="M0 0L-24 -9V9Z" fill={L} transform={`translate(${q.join(' ')}) rotate(${an})`} /><path d="M0 0L-24 -9V9Z" fill={L} transform={`translate(${p.join(' ')}) rotate(${an + 180})`} /></g>; };
  return (
    <AbsoluteFill style={{background: '#0f8fae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".62" cy=".45" r=".85"><stop offset="0" stopColor="#22b1cf" /><stop offset=".6" stopColor="#1191b0" /><stop offset="1" stopColor="#08647f" /></radialGradient><pattern id="iso" width="103.92" height="60" patternUnits="userSpaceOnUse"><path d="M0 0L103.92 60M103.92 0L0 60M51.96 0V60M0 0V60" stroke="#eafcff" strokeWidth="1.4" fill="none" opacity=".17" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#iso)" /><Ln d={`M36 36H${W - 36}V${H - 36}H36Z`} w={6} />{Array.from({length: 23}, (_, i) => <path key={i} d={`M${36 + i * 84} 36v${i % 5 ? 14 : 28}`} stroke={L} strokeWidth={4} />)}
        <path d={pg([-330, 200, z0], [300, 200, z0], [300, -190, z0], [-330, -190, z0])} fill="none" stroke={L} strokeWidth={2.5} opacity={0.6} />
        <Bx k={1} g /><Bx k={s} />
        {/* muka depan */}
        <Ln d={fp([0, 0.86], [1, 0.86])} w={4} /><path d={fp([0.12, 0.9], [0.62, 0.9], [0.62, 0.955], [0.12, 0.955]) + 'Z'} fill={L} /><Ln d={circ(0.5, 0.54, 118)} w={5} /><Ln d={circ(0.5, 0.54, 100, Math.PI, TAU) + 'Z'} w={5} />{Array.from({length: 9}, (_, i) => <path key={i} d={circ(0.5 + (((i * 37) % 9) - 4) * 0.052, 0.555 + (i % 3) * 0.024, 13)} stroke={L} strokeWidth={4} fill="#7fe3f2" fillOpacity={0.5} />)}<Ln d={fp([0.12, 0.2], [0.78, 0.2])} w={8} o={0.8} /><Ln d={fp([0.12, 0.14], [0.56, 0.14])} w={8} o={0.5} />
        {[0, 1, 2, 3, 4].map((i) => { const q = (v: number, yy: number) => P(a + 0.5, b - yy * 2 * b, z0 + v * h).join(' '); return <path key={i} d={`M${q(0.3 + i * 0.09, 0.2)}L${q(0.3 + i * 0.09, 0.8)}`} stroke={L} strokeWidth={5} opacity={0.65} />; })}
        {/* dimensi */}
        {(() => { const x = 200 + 90, p0 = P(x, 78, z0), p1 = P(x, 78, z0 + h), pO = P(x, 78, z0 + 640); return <g><path d={`M${P(a, b, z0 + h).join(' ')}L${P(x + 40, 78, z0 + h).join(' ')}M${P(200, 78, z0 + 640).join(' ')}L${P(x + 130, 78, z0 + 640).join(' ')}M${P(200, 78, z0).join(' ')}L${P(x + 130, 78, z0).join(' ')}`} stroke={L} strokeWidth={2.5} opacity={0.7} strokeDasharray="10 8" />{ar(p0, p1)}{ar(P(x + 90, 78, z0), P(x + 90, 78, z0 + 640))}<rect x={pO[0] + 96} y={(p0[1] + pO[1]) / 2 - 20} width={80} height={16} fill={L} /><rect x={pO[0] + 96} y={(p0[1] + pO[1]) / 2 + 8} width={80 * s} height={16} fill="#ffd84a" /></g>; })()}{ar(P(-a, 78 + 90, z0), P(a, 78 + 90, z0))}
        {/* anak panah mengecut */}
        {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1, k = s < 0.99 ? 1 : 0.3; const p = P(0, 0, z0 + 640 + 90 - u * 80); return <path key={i} d={`M${p[0] - 34} ${p[1] - 24}L${p[0]} ${p[1]}L${p[0] + 34} ${p[1] - 24}`} stroke="#ffd84a" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(Math.PI * u) * k} />; })}
        {/* pandangan sisi kecil: 4 saiz */}
        <g transform="translate(130 720)">{[1, 0.87, 0.74, 0.61].map((k, i) => { const on = Math.abs(s - k) < 0.05; return <g key={i} transform={`translate(${i * 128} 0)`}><rect x={0} y={200 - 200 * k} width={96 * k} height={200 * k} fill={on ? '#ffd84a' : '#7fe3f2'} fillOpacity={on ? 0.75 : 0.2} stroke={L} strokeWidth={5} /><rect x={0} y={0} width={96} height={200} fill="none" stroke={L} strokeWidth={2.5} strokeDasharray="9 8" opacity={0.6} /></g>; })}<Ln d="M-20 212H520" w={5} /><Ln d={`M0 236H500`} w={3} da="4 12" off={-t * 16 * 10} /></g>
        <circle r={0} cx={wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
