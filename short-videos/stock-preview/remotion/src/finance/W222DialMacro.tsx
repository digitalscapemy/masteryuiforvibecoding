import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro tombol kombinasi krom: berpusing kiri kanan mengikut langkah, kilau konik bergerak, penunjuk merah. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const seg = (t: number) => { const K = [[0.04, 0.24, 210], [0.3, 0.46, -130], [0.52, 0.64, 95], [0.72, 0.94, -175]]; return K.reduce((a, [p, q, d]) => a + d * ss(p, q, t), 0); };
const BR = many(9, 220, (r) => ({y: r() * H, x: r() * W, l: 200 + r() * 900, o: r() * 0.09, w: 0.8 + r() * 1.6}));
const KN = 64;

export const W222DialMacro: React.FC = () => {
  const t = useT();
  const rot = seg(t), CX = 1420, CY = 610;
  const Cone = ({r, n, o, a}: {r: number; n: number; o: number; a: number}) => <g transform={`translate(${CX} ${CY}) rotate(${a})`} opacity={o}>{seq(n).map((i) => { const w = Math.PI / n * 0.92, a0 = i / n * TAU - w, a1 = i / n * TAU + w; return <path key={i} d={`M0 0L${Math.cos(a0) * r} ${Math.sin(a0) * r}A${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r}Z`} fill={`url(#c${i % 2})`} />; })}</g>;
  return (
    <AbsoluteFill style={{background: '#0c0d10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#24262c', '#15171b .5', '#08090b')}{G('c0', '#ffffff 0 .1', '#ffffff 1 .55')}{G('c1', '#000000 0 .1', '#000000 1 .5')}{L('ch', 2, '#ffffff', '#8d949e .35', '#3b4048 .6', '#c9d0d8')}{L('kn', 1, '#eef1f5', '#6b727c .5', '#23262c')}{G('sd', '#000 0 .9', '#000 .75 .6', '#000 1 0')}{G('hl', '#fff 0 .75', '#fff 1 0')}{L('rd', 1, '#ff7a63', '#c4200f')}{L('tk', 0, '#1a1c21', '#34373e')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{BR.map((b, i) => <path key={i} d={`M${b.x - 300} ${b.y}h${b.l}`} stroke={i % 3 ? '#fff' : '#000'} strokeWidth={b.w} opacity={b.o} />)}
        <ellipse cx={380 + wave(t, 1) * 160} cy={120} rx={760} ry={300} fill="url(#hl)" opacity={0.12} />
        <circle cx={CX + 26} cy={CY + 44} r={720} fill="url(#sd)" /><circle cx={CX} cy={CY} r={600} fill="url(#ch)" /><circle cx={CX} cy={CY} r={582} fill="#101216" />
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`}><circle r={566} fill="url(#tk)" />{seq(100).map((i) => <path key={i} transform={`rotate(${i * 3.6})`} d={`M${i % 10 ? (i % 5 ? 508 : 484) : 452} 0H548`} stroke={i % 10 ? '#cfd5dc' : '#ffffff'} strokeWidth={i % 10 ? (i % 5 ? 5 : 7) : 13} strokeLinecap="round" />)}{seq(10).map((i) => <circle key={i} cx={Math.cos(i * TAU / 10) * 416} cy={Math.sin(i * TAU / 10) * 416} r={i ? 10 : 17} fill={i ? '#8d949e' : '#ff4a35'} />)}</g>
        <circle cx={CX + 14} cy={CY + 26} r={392} fill="#000" opacity={0.55} />
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`}><circle r={360} fill="#4b515a" />{seq(KN).map((i) => { const a = i / KN * 360, li = 0.5 + 0.5 * Math.cos((a + rot + 125) * Math.PI / 180); return <path key={i} transform={`rotate(${a})`} d="M318 -13L376 -10Q384 0 376 10L318 13Z" fill={mix('#2a2e35', '#f4f7fa', li)} />; })}<circle r={322} fill="#767d87" /></g>
        <circle cx={CX} cy={CY} r={318} fill="#a9b0b9" /><Cone r={318} n={10} o={0.8} a={rot * 0.18 + wave(t, 1) * 14} /><circle cx={CX} cy={CY} r={318} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />
        <circle cx={CX} cy={CY} r={196} fill="#1b1e23" /><circle cx={CX} cy={CY} r={186} fill="url(#kn)" /><Cone r={186} n={8} o={0.55} a={-rot * 0.12 + 20 - wave(t, 1) * 18} />
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`}><rect x={-26} y={-176} width={52} height={120} rx={26} fill="#1b1e23" /><rect x={-17} y={-168} width={34} height={100} rx={17} fill="url(#rd)" /></g>
        <path d={`M${CX - 700} ${CY - 46}L${CX - 588} ${CY}L${CX - 700} ${CY + 46}Z`} fill="#000" opacity={0.6} transform="translate(8 14)" /><path d={`M${CX - 700} ${CY - 46}L${CX - 588} ${CY}L${CX - 700} ${CY + 46}Z`} fill="url(#rd)" stroke="#ffb3a4" strokeWidth={3} />
        <ellipse cx={CX - 150} cy={CY - 190} rx={190} ry={90} transform={`rotate(-35 ${CX - 150} ${CY - 190})`} fill="url(#hl)" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
