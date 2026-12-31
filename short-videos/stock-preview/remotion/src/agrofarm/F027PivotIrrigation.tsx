import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek satelit: bulatan pengairan pivot di gurun; lengan berputar dan meninggalkan jejak hijau basah. */
const R = 148, G = 312;
type C = {x: number; y: number; r: number; k: number; p: number; h: number; sec: number; tl: {a0: number; a1: number; r0: number; r1: number; v: number}[]};
const FIELDS: C[] = (() => { const r = mulberry32(27), o: C[] = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { if ((i === 4 && j !== 2 && j !== 0) || (i === 3 && j === 3)) continue; const x = 130 + i * G + (j % 2) * 0, y = 70 + j * G, rr = R * (r() > 0.85 ? 0.72 : 1), tl: C['tl'] = []; for (let q = 0; q < 6; q++) { const n = 8 + q * 7; for (let m = 0; m < n; m++) tl.push({a0: m / n, a1: (m + 1) / n, r0: (q / 6) * rr, r1: ((q + 1) / 6) * rr, v: r()}); } o.push({x, y, r: rr, k: r() > 0.7 ? 2 : 1, p: r(), h: Math.floor(r() * 4), sec: r() > 0.86 ? 0.75 : 1, tl}); } return o; })();
const PAL = [[[62, 124, 60], [120, 170, 78], [196, 190, 104]], [[38, 104, 72], [92, 156, 98], [170, 178, 110]], [[92, 138, 48], [160, 180, 70], [214, 192, 110]], [[52, 92, 60], [110, 140, 80], [186, 158, 98]]];
const SAND = (() => { const r = mulberry32(90); return Array.from({length: 520}, () => ({x: r() * W, y: r() * H, w: 26 + r() * 60, h: 12 + r() * 26, a: -18 + r() * 14, v: r()})); })();
const DRY = 'M1960 120C1840 200 1800 330 1710 380C1620 430 1600 560 1500 610C1440 650 1430 760 1340 840C1290 890 1300 990 1240 1100';

export const F027PivotIrrigation: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#d9b27c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="f27v" cx="0.45" cy="0.45" r="0.85"><stop offset="0" stopColor="#ffe9bf" stopOpacity="0.35" /><stop offset="0.6" stopColor="#ffe9bf" stopOpacity="0" /><stop offset="1" stopColor="#5a2f10" stopOpacity="0.45" /></radialGradient><linearGradient id="f27d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6c48f" /><stop offset="1" stopColor="#c48f58" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#f27d)" />
        {SAND.map((s, i) => <rect key={i} x={-s.w / 2} y={-s.h / 2} width={s.w} height={s.h} rx={3} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} fill={s.v > 0.66 ? '#f3d9a8' : s.v > 0.33 ? '#b9834c' : '#d9a86c'} opacity={0.3} />)}
        {/* alur sungai kering */}
        <path d={DRY} stroke="#a76f3e" strokeWidth={46} fill="none" opacity={0.5} /><path d={DRY} stroke="#edd2a0" strokeWidth={26} fill="none" opacity={0.75} /><path d="M1500 610C1600 700 1720 700 1800 800C1850 860 1900 870 1960 930M1710 380C1660 300 1690 200 1640 120" stroke="#a76f3e" strokeWidth={13} fill="none" opacity={0.45} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${1560 + i * 40} ${1080}C${1600 + i * 44} ${980 - i * 8} ${1700 + i * 30} ${940 - i * 6} ${1800 + i * 30} ${960 - i * 20}`} stroke="#f6dfb2" strokeWidth={5} fill="none" opacity={0.4} />)}
        {/* jalan ladang */}
        <g stroke="#f0dcb0" strokeWidth={7} opacity={0.85}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${130 + i * G - G / 2} -10V${i > 3 ? 820 : 1090}`} />)}{[0, 1, 2, 3].map((j) => <path key={j} d={`M-10 ${70 + j * G + G / 2}H${j === 1 ? 1960 : 1220}`} />)}</g>
        {FIELDS.map((f, i) => {
          const arm = (f.k * t + f.p) % 1, pal = PAL[f.h];
          return <g key={i} transform={`translate(${f.x} ${f.y})`}>
            <circle r={f.r + 6} cx={5} cy={7} fill="#6b3f1a" opacity={0.35} /><circle r={f.r + 4} fill="#a87843" />
            {f.tl.map((q, k) => { const mid = (q.a0 + q.a1) / 2; if (f.sec < 1 && mid > f.sec) return null; const d = (((arm - mid) % 1) + 1) % 1, wet = Math.exp(-d * 3.4), m = d < 0.5 ? 0 : 0; void m; const e = Math.min(1, 1.15 - wet + (q.v - 0.5) * 0.35), c0 = e < 0.5 ? pal[0] : pal[1], c1 = e < 0.5 ? pal[1] : pal[2], w = Math.max(0, e < 0.5 ? e * 2 : e * 2 - 1); const col = c0.map((v, z) => Math.round(v + (c1[z] - v) * w)); const g = 0.012, A = (a: number, rr: number) => `${(rr * Math.cos(a * TAU)).toFixed(1)} ${(rr * Math.sin(a * TAU)).toFixed(1)}`, r0 = q.r0 + 1.300, r1 = q.r1 - 1.300, ga = g * (18 / Math.max(18, q.r1)); return <path key={k} d={`M${A(q.a0 + ga, r0)}L${A(q.a0 + ga, r1)}A${r1} ${r1} 0 0 1 ${A(q.a1 - ga, r1)}L${A(q.a1 - ga, r0)}Z`} fill={`rgb(${col.join(',')})`} />; })}
            <g transform={`rotate(${arm * 360})`}><path d={`M0 0L${f.r} 0A${f.r} ${f.r} 0 0 0 ${f.r * Math.cos(0.2)} ${-f.r * Math.sin(0.2)}Z`} fill="#e9fbff" opacity={0.42} /><path d={`M0 5H${f.r}`} stroke="#22361f" strokeWidth={5} opacity={0.4} /><path d={`M0 0H${f.r - 2}`} stroke="#ffffff" strokeWidth={5} />{[0.25, 0.5, 0.75, 0.98].map((q) => <rect key={q} x={f.r * q - 5} y={-6} width={10} height={12} fill="#f4c04a" />)}{Array.from({length: 12}, (_, q) => { const u = (8 * t + q * 0.31) % 1; return <circle key={q} cx={14 + q * (f.r / 12.5)} cy={-5 - 22 * u} r={3.200 * Math.sin(Math.PI * u)} fill="#fff" opacity={0.85} />; })}</g>
            <circle r={7} fill="#fff" /><circle r={3.500} fill="#c2502e" />
          </g>; })}
        {/* bangunan ladang + kolam */}
        {[[1254, 400], [1262, 424], [1240, 1010]].map(([x, y], i) => <g key={i}><rect x={x + 5} y={y + 6} width={34} height={16} fill="#5b3413" opacity={0.4} /><rect x={x} y={y} width={34} height={16} fill={i ? '#f7f1e3' : '#c2502e'} /></g>)}
        <rect x={1180} y={396} width={48} height={42} rx={4} fill="#2f8fa6" /><path d={`M1186 ${410 + 3 * wave(t, 3)}h34M1186 ${424 + 3 * wave(t, 3, 0.3)}h34`} stroke="#bfeaf0" strokeWidth={3} />
        {/* bayang awan + awan nipis */}
        {[[300, 240, 1.2, 0], [1000, 760, 1.5, 0.4], [1660, 300, 1, 0.7]].map(([x, y, s, p], i) => { const dx = 90 * wave(t, 1, p), dy = 34 * wave(t, 1, p + 0.25), d = 'M-190 30C-220 -10 -150 -50 -100 -36C-70 -90 40 -90 70 -44C130 -66 200 -20 178 26C120 66 -130 70 -190 30Z'; return <g key={i}><path d={d} transform={`translate(${x + dx + 60} ${y + dy + 80}) scale(${s})`} fill="#3a2410" opacity={0.17} /><path d={d} transform={`translate(${x + dx} ${y + dy}) scale(${s})`} fill="#fff" opacity={0.42} /><path d={d} transform={`translate(${x + dx - 10} ${y + dy - 8}) scale(${s * 0.72})`} fill="#fff" opacity={0.5} /></g>; })}
        <rect width={W} height={H} fill="url(#f27v)" />
      </svg>
    </AbsoluteFill>
  );
};
