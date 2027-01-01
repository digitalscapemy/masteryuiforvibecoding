import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

/** bentangan kotak melipat jadi kubus | enam muka melipat dan membuka | pelan | aksonometrik | blueprint | biru, putih, kuning | kiri */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Putaran 3D (paksi y kemudian x). */
const rp = (p: number[], ay: number, ax: number) => { const x = p[0] * Math.cos(ay) + p[2] * Math.sin(ay), z = -p[0] * Math.sin(ay) + p[2] * Math.cos(ay); return [x, p[1] * Math.cos(ax) - z * Math.sin(ax), p[1] * Math.sin(ax) + z * Math.cos(ax)]; };


export const C0285BoxNetPlan: React.FC = () => {
  const t = (useT() + .5) % 1;
const f = hold(t, 0.1, 0.42, 0.62, 0.92) * (Math.PI / 2), S = 225, ay = 0.62 + wave(t, 1) * 0.22, ax = -0.62;
  const rot = (p: number[]) => { const q = rp(p, ay, ax); return [1230 + q[0], 600 + q[1], q[2]]; };
  const C = Math.cos(f), Sn = Math.sin(f);
  const side = (dx: number, dz: number, u: number, v: number) => { const e = S / 2 + v * C, h = v * Sn; return [dx * e + (dz ? u : 0), S / 2 - h, dz * e + (dx ? u : 0)]; };
  const h2 = (v: number) => { const a = 2 * f, e = S / 2 + S * C + v * Math.cos(a), h = S * Sn + v * Math.sin(a); return [e, h]; };
  const F: {p: number[][]; c: string; id: number}[] = [];
  F.push({id: 0, c: '#2f86d8', p: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => rot([(a * S) / 2, S / 2, (b * S) / 2]))});
  ([[1, 0], [-1, 0], [0, 1], [0, -1]] as number[][]).forEach(([dx, dz], i) => F.push({id: i + 1, c: ['#3f96e8', '#2878c8', '#4aa2f0', '#2470bc'][i], p: [[-S / 2, 0], [S / 2, 0], [S / 2, S], [-S / 2, S]].map(([u, v]) => rot(side(dx, dz, u, v)))}));
  F.push({id: 5, c: '#58aef8', p: [[-S / 2, 0], [S / 2, 0], [S / 2, S], [-S / 2, S]].map(([u, v]) => { const q = h2(v); return rot([q[0], S / 2 - q[1], u]); })});
  const ord = F.map((q) => ({...q, z: q.p.reduce((a, b) => a + b[2], 0) / 4})).sort((a, b) => a.z - b.z);
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#0f4c92" /><Gl x={1230} y={560} r={900} c="#3a8ae0" o={0.5} /><g stroke="#fff">{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V1080M0 ${i * 40}H1920`} strokeOpacity={i % 5 ? 0.07 : 0.17} strokeWidth={1.5} />)}</g><rect x={36} y={36} width={1848} height={1008} fill="none" stroke="#bfe0ff" strokeWidth={3} />
    {ord.map((q) => { const P = (u: number, v: number) => [0, 1].map((k) => (q.p[0][k] * (1 - u) + q.p[1][k] * u) * (1 - v) + (q.p[3][k] * (1 - u) + q.p[2][k] * u) * v); return <g key={q.id}><path d={pl(q.p)} fill={q.c} fillOpacity={0.82} stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><path d={pl([P(0.42, 0), P(0.58, 0), P(0.58, 1), P(0.42, 1)])} fill="#ffd34a" fillOpacity={q.id ? 0.85 : 0.4} />{q.id === 5 && <path d={pl([P(0, 0.42), P(1, 0.42), P(1, 0.58), P(0, 0.58)])} fill="#ffd34a" fillOpacity={0.85} />}<path d={pl([P(0.07, 0.07), P(0.93, 0.07), P(0.93, 0.93), P(0.07, 0.93)])} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="9 8" opacity={0.7} />{q.id > 0 && q.p.map((v, i) => <circle key={i} cx={v[0]} cy={v[1]} r={6.5} fill="#fff" />)}</g>; })}
    <g transform="translate(250 820)" stroke="#dff0ff" strokeWidth={3.5} fill="none">{[[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0]].map((p, i) => <g key={i}><rect x={p[0] * 62 - 31} y={p[1] * 62 - 31} width={62} height={62} fill="#ffd34a" fillOpacity={0.12 + 0.4 * pulse(t, md(0.1 + i * 0.07), 0.06)} /></g>)}<path d="M-93 -70H155M-93 -80V-60M155 -80V-60M-130 -93V93M-140 -93H-120M-140 93H-120" strokeWidth={2} /></g>
    <g transform="translate(1680 210)" stroke="#dff0ff" strokeWidth={3} fill="none"><circle r={90} /><path d="M0 0V-90" stroke="#ffd34a" strokeWidth={5} /><path d={`M0 0L${Math.sin(Math.PI / 2 - f) * 90} ${-Math.cos(Math.PI / 2 - f) * 90}`} stroke="#ffd34a" strokeWidth={5} /><path d={`M0 -46A46 46 0 0 1 ${Math.sin(Math.PI / 2 - f) * 46} ${-Math.cos(Math.PI / 2 - f) * 46}`} stroke="#ffd34a" /><path d="M-90 0H90M0 90V0" strokeDasharray="8 8" /></g>
  </Svg></AbsoluteFill>;
};
