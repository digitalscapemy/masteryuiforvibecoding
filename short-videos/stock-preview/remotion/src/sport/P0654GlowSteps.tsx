import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {cam, clamp, fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: 0, y: 5.2, z: -7.5, pitch: 0.44, f: 1000, cy: 470}), NX = 13, NZ = 15, S = 1.55;
const STEP = seq(12, (i) => ({x: (i % 2 ? 0.95 : -0.95) * S + S * 0.5 * Math.sin((i / 12) * TAU), z: i * S * 1.05 - 3.2}));
/** Jubin LED menyala ikut langkah kasut tanpa pemakai. */
export const P0654GlowSteps: React.FC = () => {
  const t = useT(), hit = (i: number) => fr(t * 2 - i / 12);
  const glow = (x: number, z: number) => STEP.reduce((b, s, i) => { const u = hit(i), d = Math.hypot(x - s.x, z - s.z), rg = Math.exp(-(((d - u * 9) / 0.9) ** 2)) * (1 - u) ** 2 * 1.1, c = Math.exp(-((d / 1.05) ** 2)) * Math.exp(-u * 2.2) * clamp(u * 22); return {g: b.g + rg + c, h: c > b.c ? i : b.h, c: Math.max(b.c, c)}; }, {g: 0, h: 0, c: 0});
  const sole = (x: number, z: number, f: number, a: number) => seq(28, (i) => { const q = (i / 28) * TAU, v = Math.sin(q), u = 1.5 * Math.cos(q) * (v > 0.2 ? 0.3 : v < -0.45 ? 0.24 : 0.2) + 0.05 * f * v, w = v * 1.02, ca = Math.cos(a), sa = Math.sin(a); return C(x + u * ca - w * sa, 0.03, z + u * sa + w * ca); });
  return (
    <Sv bg="#07051a">
      <defs><G id="b" s={[[0, '#0d0730'], [0.38, '#2b1266'], [0.4, '#0b0724'], [1, '#05030f']]} /><G id="v" r a={[0.5, 0.55, 0.75]} s={[[0.4, '#05030f', 0], [1, '#05030f', 0.9]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(21, (i) => { const k = 0.3 + 0.7 * Math.abs(wave(t, 2, i * 0.09)), x = 60 + i * 90; return <g key={i}><path d={`M${x} ${390}V${390 - 230 * k}`} stroke="#b56bff" strokeWidth={26} opacity={0.14} strokeLinecap="round" /><path d={`M${x} ${390}V${390 - 230 * k}`} stroke={i % 2 ? '#c6ff3d' : '#a957ff'} strokeWidth={7} strokeLinecap="round" opacity={0.8} /></g>; })}
      {seq(NZ, (j) => NZ - 1 - j).flatMap((j) => seq(NX, (i) => { const x = (i - (NX - 1) / 2) * S, z = j * S - 5.2, g = glow(x, z), a = S * 0.46, k = clamp(g.g), far = 1 - j / (NZ + 3), c = (i + j) % 2 ? '#b6f52e' : '#a957ff'; const q = [C(x - a, 0, z - a), C(x + a, 0, z - a), C(x + a, 0, z + a), C(x - a, 0, z + a)]; return <g key={`${i}${j}`}><path d={pl(q)} fill="#1a1040" opacity={far} /><path d={pl(q)} fill={c} opacity={far * k} /><path d={pl(q)} fill="none" stroke={mix('#4b2a9c', '#eaffb0', k)} strokeWidth={2.5} opacity={far * (0.5 + 0.5 * k)} /></g>; }))}
      {STEP.map((s, i) => ({s, i})).reverse().map(({s, i}) => { const u = hit(i), o = Math.exp(-u * 1.15) * clamp(u * 22) * clamp((1 - u) * 6), n = STEP[(i + 2) % 12], a = i > 9 ? 0 : -Math.atan2(n.x - s.x, n.z - s.z), f = i % 2 ? 1 : -1, d = pl(sole(s.x, s.z, f, a)); return o > 0.03 ? <g key={i} opacity={o}><path d={d} fill="none" stroke="#c6ff3d" strokeWidth={34} opacity={0.16} strokeLinejoin="round" /><path d={d} fill="none" stroke="#d9ff7a" strokeWidth={16} opacity={0.35} strokeLinejoin="round" /><path d={d} fill="#dcff74" />{seq(4, (k) => { const w = 0.72 - k * 0.44, ca = Math.cos(a), sa = Math.sin(a), A = C(s.x - 0.27 * ca - w * sa, 0.04, s.z - 0.27 * sa + w * ca), B = C(s.x + 0.27 * ca - w * sa, 0.04, s.z + 0.27 * sa + w * ca); return <path key={k} d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke="#6fa30f" strokeWidth={5} />; })}</g> : null; })}
      {STEP.map((s, i) => { const u = hit(i); return u < 0.35 ? seq(6, (k) => { const a = (k / 6) * TAU + i, q = C(s.x + Math.cos(a) * (0.5 + u * 3), 0.2 + u * 5 * (1 - u * 1.6), s.z + Math.sin(a) * (0.4 + u * 2)); return <circle key={`${i}${k}`} cx={q[0]} cy={q[1]} r={6 * (1 - u / 0.35)} fill="#eaffb0" />; }) : null; })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
