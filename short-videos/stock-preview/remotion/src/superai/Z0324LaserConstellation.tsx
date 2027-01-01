// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';


const r = mulberry32(324), L0 = Array.from({length: 150}, (_, i) => { const k = i % 7, b = (k * 0.618 % 1) * TAU / 16, q0 = 0.985 - ((k * 0.37) % 1) * 0.22, d = r() * r() * 0.07, a = r() * TAU; return [b + Math.cos(a) * d, Math.min(0.992, q0 + Math.sin(a) * d * 0.5), r() * 3.6 + 1.6, r()]; }), LT = Array.from({length: 7}, (_, s) => L0.map(([a, q, z, p]) => [(s + 8) * TAU / 16 + a, q, z, p])).flat(), STR = Array.from({length: 130}, () => [r() * W, r() * 760, r() * 1.8 + 0.6, r()]);
/** Satelit mengorbit dan bertukar pancaran laser atas malam Bumi, neon. */
export const Z0324LaserConstellation: React.FC = () => {
  const t = useT();
  const CX = 960, CY = 2230, R = 1500, N = 16, rot = t * TAU / N, sat = (l, i) => { const a = -Math.PI / 2 + (i + (l ? 0.5 : 0)) * TAU / N + (l ? -1 : 1) * rot, q = R + 150 + l * 330; return [CX + Math.cos(a) * q * 1.0, CY + Math.sin(a) * q, a]; };
  const near = []; for (let i = -3; i < 4; i++) for (const l of [0, 1]) near.push([...sat(l, i), l, i]); const LK = []; for (let i = -3; i < 3; i++) for (const l of [0, 1]) { LK.push([sat(l, i), sat(l, i + 1), l, 1]); } for (let i = -4; i < 5; i++) for (let j = -5; j < 5; j++) { const A = sat(0, i), B = sat(1, j), da = Math.abs(A[2] - B[2]), s = 1 - da / 0.34; if (s > 0) LK.push([A, B, 2, Math.min(1, s * 1.7)]); }
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#01030c" /><stop offset="1" stopColor="#04102a" /></linearGradient><radialGradient id="ea" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={R}><stop offset="0.72" stopColor="#020712" /><stop offset="0.95" stopColor="#061530" /><stop offset="1" stopColor="#0d3566" /></radialGradient><radialGradient id="at" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={R + 130}><stop offset="0.918" stopColor="#35e0ff" stopOpacity="0.85" /><stop offset="0.94" stopColor="#1a8cff" stopOpacity="0.36" /><stop offset="1" stopColor="#1040ff" stopOpacity="0" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor="#8affd0" stopOpacity="0.8" /><stop offset="1" stopColor="#22ffa0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#bg)" />{STR.map(([x, y, q, p], i) => <circle key={i} cx={x} cy={y} r={q} fill="#cfe6ff" opacity={0.25 + 0.6 * (0.5 + 0.5 * wave(t, 1 + (i % 3), p))} />)}<circle cx={CX} cy={CY} r={R + 130} fill="url(#at)" /><circle cx={CX} cy={CY} r={R} fill="url(#ea)" />
{LT.map(([a0, q, s, p], i) => { const A = a0 + rot; let a = ((A % TAU) + TAU) % TAU; if (a < Math.PI * 1.1 || a > Math.PI * 1.9) return null; return <ellipse key={i} cx={CX + Math.cos(a) * R * q} cy={CY + Math.sin(a) * R * q} rx={s} ry={s * 0.6} fill={p > 0.6 ? '#ffd98a' : p > 0.3 ? '#ffb45c' : '#9fe8ff'} opacity={0.55 + 0.4 * p} />; })}
<g fill="none" strokeLinecap="round">{[150, 480].map((q, i) => <circle key={q} cx={CX} cy={CY} r={R + q} stroke="#1c5fb0" strokeWidth={1.6} opacity={0.45} strokeDasharray="4 14" />)}{LK.map(([A, B, l, o], i) => { const c = l === 2 ? '#3dff9e' : l ? '#4aa8ff' : '#35e0ff', d = `M${A[0]} ${A[1]}L${B[0]} ${B[1]}`; return <g key={i} opacity={o}><path d={d} stroke={c} strokeWidth={15} opacity={0.12} /><path d={d} stroke={c} strokeWidth={6} opacity={0.3} /><path d={d} stroke={c} strokeWidth={2.6} /><path d={d} stroke="#fff" strokeWidth={5} pathLength={100} strokeDasharray="5 45" strokeDashoffset={(l === 1 ? 1 : -1) * t * 400} /></g>; })}</g>
{near.map(([x, y, a, l], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90}) scale(${l ? 1.25 : 1.6})`}><circle r={44} fill="url(#g)" opacity={0.6 + 0.3 * wave(t, 4, l * 0.5)} /><g stroke="#bff4ff" strokeWidth={3} fill="#082448"><rect x={-74} y={-13} width={50} height={26} /><rect x={24} y={-13} width={50} height={26} /><path d="M-57 -13V13M-41 -13V13M41 -13V13M57 -13V13M-24 0H24" /><rect x={-15} y={-20} width={30} height={40} rx={5} fill="#0d3a6e" /><path d="M-11 20Q0 36 11 20" /></g><circle r={6} fill="#eafff6" /></g>)}
    </svg></AbsoluteFill>
  );
};
