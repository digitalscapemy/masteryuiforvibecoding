import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Lampu bedah dilihat dari bawah: tiga cincin kelopak LED berputar bersilang, cahaya bernafas. */
export const D058SurgicalLamp: React.FC = () => {
  const t = useT(), cx = 960, cy = 540, br = 0.8 + 0.2 * wave(t, 2);
  const pod = (R0: number, n: number, r: number, k: number, ph: number, hue: string) => N(n).map((i) => { const a = (i / n) * TAU + k * TAU * t / n * 2 + ph, x = cx + R0 * Math.cos(a), y = cy + R0 * Math.sin(a), on = 0.72 + 0.28 * Math.cos(TAU * t * 2 - a); return (
    <g key={`${R0}${i}`} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`}><circle r={r * 2.6} fill="url(#gw)" opacity={0.45 * on * br} /><path d={P(N(6).map((q) => [r * 1.12 * Math.cos((q / 6) * TAU), r * 1.12 * Math.sin((q / 6) * TAU)]))} fill="#d5e6ea" stroke="#fff" strokeWidth={3} /><path d={P(N(6).map((q) => [r * 0.96 * Math.cos((q / 6) * TAU), r * 0.96 * Math.sin((q / 6) * TAU)]))} fill="url(#pd)" />
      {[[0, 0], ...N(6).map((q) => [r * 0.58 * Math.cos((q / 6) * TAU), r * 0.58 * Math.sin((q / 6) * TAU)])].map(([u, v], j) => <g key={j}><circle cx={u} cy={v} r={r * 0.23} fill={hue} opacity={0.5 + 0.5 * on} /><circle cx={u} cy={v} r={r * 0.13} fill="#fff" /></g>)}</g>); });
  return (
    <Sv bg="#0c3a44">
      <defs><R id="bg" r={0.75} s="0 #a9e6e6, .3 #3f9aa3, .7 #14525f, 1 #062028" /><R id="gw" s="0 #fffef0 .9, .4 #e6fff8 .3, 1 #c9fff4 0" /><R id="pd" s="0 #f8ffff, .6 #cfe6ea, 1 #86a9b2" /><R id="ds" cx={0.42} cy={0.36} r={0.75} s="0 #ffffff, .6 #e2edf0, 1 #9fb9c1" /><G id="am" v s="0 #f4fafb, .5 #a9bfc6, 1 #5f7f88" /><R id="fl" s="0 #fff 1, .12 #fff .7, .5 #eafff8 .16, 1 #eafff8 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {N(24).map((i) => <path key={i} transform={`rotate(${i * 15 + t * 15 * 2} ${cx} ${cy})`} d={`M${cx - 12} ${cy}L${cx - 70} ${cy - 1300}H${cx + 70}L${cx + 12} ${cy}Z`} fill="#eafff8" opacity={0.045 + 0.02 * wave(t, 2)} />)}
      <path d={`M-40 -20L640 330L600 400L-40 60Z`} fill="url(#am)" /><path d="M-40 -20L640 330" stroke="#fff" strokeWidth={4} opacity={0.6} /><circle cx={610} cy={362} r={58} fill="url(#ds)" /><circle cx={610} cy={362} r={24} fill="#5f7f88" />
      <circle cx={cx + 16} cy={cy + 24} r={490} fill="#041c22" opacity={0.35} /><circle cx={cx} cy={cy} r={484} fill="url(#ds)" /><circle cx={cx} cy={cy} r={484} fill="none" stroke="#fff" strokeWidth={7} opacity={0.8} /><circle cx={cx} cy={cy} r={462} fill="#e6f1f3" />{N(48).map((i) => <circle key={i} cx={cx + 473 * Math.cos((i / 48) * TAU)} cy={cy + 473 * Math.sin((i / 48) * TAU)} r={4} fill="#3fb9ae" opacity={0.3 + 0.7 * pulse(mod(t * 2), i / 48, 0.1)} />)}
      {pod(380, 14, 66, 1, 0, '#fff8d8')}{pod(232, 8, 64, -1, 0.2, '#eafff6')}
      <circle cx={cx} cy={cy} r={150} fill="url(#gw)" opacity={br} />{pod(94, 5, 44, 1, 0.1, '#fff8d8')}
      <circle cx={cx} cy={cy} r={40} fill="url(#ds)" /><circle cx={cx} cy={cy} r={22} fill="#3fb9ae" /><circle cx={cx} cy={cy} r={620} fill="url(#fl)" opacity={0.35 + 0.18 * br} />
      {[[0, 0.36, 60], [0, 0.62, 100], [0, -0.42, 76], [0, -0.8, 130]].map(([, k, r], i) => <circle key={i} cx={cx + 900 * k} cy={cy + 380 * k} r={r} fill="#d8fff4" opacity={0.06 + 0.03 * wave(t, 2, i / 4)} />)}
    </Sv>
  );
};
