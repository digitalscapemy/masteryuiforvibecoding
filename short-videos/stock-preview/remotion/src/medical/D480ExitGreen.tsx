import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: koridor gelap berasap nipis menuju pintu kecemasan hijau bercahaya; anak panah lantai menyala berturutan. Ruang teks dinding kiri. */
const VX = 1230, VY = 470, F = 760, P = (x: number, y: number, z: number): [number, number] => [VX + (x * F) / z, VY + (y * F) / z], D = (...a: [number, number][]) => 'M' + a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', L = (...a: [number, number][]) => 'M' + a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const X0 = -2.6, X1 = 1.9, Y0 = -1.7, Y1 = 1.5, ZB = 7.6, G = '#2dffa0', GD = '#0fae6c';
const Neon: React.FC<{d: string; o?: number; w?: number; f?: string}> = ({d, o = 1, w = 8, f = 'none'}) => <g fill={f} strokeLinejoin="round" strokeLinecap="round">{[6.5, 4.2, 2.4].map((k, i) => <path key={k} d={d} stroke={G} strokeWidth={w * k} opacity={(0.06 + i * 0.05) * o} fill="none" />)}<path d={d} stroke={G} strokeWidth={w} opacity={0.2 + 0.8 * o} /><path d={d} stroke="#eafff5" strokeWidth={w * 0.36} opacity={0.9 * o} fill="none" /></g>;
export const D480ExitGreen: React.FC = () => {
  const t = useT(), fl = 0.9 + 0.06 * wave(t, 3) + 0.04 * wave(t, 11), N = 6;
  const arrow = (z: number, k: number) => { const h = 0.42, w = 0.5, y = Y1 - 0.005; return D(P(-0.35 - w, y, z), P(-0.35, y, z + h * 1.5), P(-0.35 + w, y, z), P(-0.35 + w, y, z + 0.34 * k), P(-0.35, y, z + h * 1.5 + 0.34 * k), P(-0.35 - w, y, z + 0.34 * k)); };
  const sg = (x: number, y: number) => { const [a, b] = P(-0.35 + x, -1.3 + y, ZB - 0.3); return `${a.toFixed(1)} ${b.toFixed(1)}`; };
  return (
    <AbsoluteFill style={{background: '#030807'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="gl"><stop offset="0" stopColor={G} stopOpacity="0.62" /><stop offset="0.4" stopColor={G} stopOpacity="0.2" /><stop offset="1" stopColor={G} stopOpacity="0" /></radialGradient><linearGradient id="lw" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={P(X0, 0, ZB)[0]} y2="0"><stop offset="0" stopColor="#050c0b" /><stop offset="0.6" stopColor="#0a1c18" /><stop offset="1" stopColor="#14463a" /></linearGradient><linearGradient id="rw" gradientUnits="userSpaceOnUse" x1={W} y1="0" x2={P(X1, 0, ZB)[0]} y2="0"><stop offset="0" stopColor="#050c0b" /><stop offset="0.5" stopColor="#0b211b" /><stop offset="1" stopColor="#18523f" /></linearGradient><linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="0" y1={H} x2="0" y2={P(0, Y1, ZB)[1]}><stop offset="0" stopColor="#040a09" /><stop offset="0.6" stopColor="#0c261f" /><stop offset="1" stopColor="#1f7a5a" /></linearGradient><linearGradient id="dr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1ed488" /><stop offset="1" stopColor="#0b7a4b" /></linearGradient><radialGradient id="sm"><stop offset="0" stopColor="#8fd9bd" stopOpacity="0.2" /><stop offset="1" stopColor="#8fd9bd" stopOpacity="0" /></radialGradient></defs>
      <path d={D(P(X0, Y0, 0.7), P(X0, Y0, ZB), P(X0, Y1, ZB), P(X0, Y1, 0.7))} fill="url(#lw)" /><path d={D(P(X1, Y0, 0.7), P(X1, Y0, ZB), P(X1, Y1, ZB), P(X1, Y1, 0.7))} fill="url(#rw)" /><path d={D(P(X0, Y1, 0.7), P(X1, Y1, 0.7), P(X1, Y1, ZB), P(X0, Y1, ZB))} fill="url(#fl)" /><path d={D(P(X0, Y0, 0.7), P(X1, Y0, 0.7), P(X1, Y0, ZB), P(X0, Y0, ZB))} fill="#06100e" /><path d={D(P(X0, Y0, ZB), P(X1, Y0, ZB), P(X1, Y1, ZB), P(X0, Y1, ZB))} fill="#123f33" />
      {[1.2, 1.7, 2.3, 3, 4, 5.4].map((z) => <g key={z} stroke={GD} strokeWidth={2} fill="none"><path d={L(P(X0, Y1, z), P(X1, Y1, z))} opacity={0.24} /><path d={L(P(X0, Y0, z), P(X1, Y0, z))} opacity={0.12} /></g>)}{[-1.7, -0.8, 0.1, 1].map((x) => <path key={x} d={L(P(x, Y1, 0.7), P(x, Y1, ZB))} stroke={GD} strokeWidth={2} opacity={0.2} />)}
      {/* pintu bilik di sisi & jalur dinding */}
      {[1.55, 2.7, 4.6].map((z) => <g key={z}><path d={D(P(X1, -0.95, z), P(X1, -0.95, z + 0.6 * z / 2.4), P(X1, Y1, z + 0.6 * z / 2.4), P(X1, Y1, z))} fill="#061512" stroke={GD} strokeWidth={3} strokeOpacity={0.5} /></g>)}
      <path d={L(P(X0, 0.62, 0.7), P(X0, 0.62, ZB))} stroke={G} strokeWidth={5} opacity={0.4 * fl} /><path d={L(P(X1, 0.62, 0.7), P(X1, 0.62, ZB))} stroke={G} strokeWidth={5} opacity={0.4 * fl} />
      {/* panel pemadam dan hos di dinding kiri */}
      <path d={D(P(X0, -0.5, 3.6), P(X0, -0.5, 4.5), P(X0, 0.6, 4.5), P(X0, 0.6, 3.6))} fill="#5e1614" stroke="#d8483c" strokeWidth={3} opacity={0.8} />
      <ellipse cx={P(-0.35, 0, ZB)[0]} cy={P(0, 0.1, ZB)[1]} rx={760} ry={560} fill="url(#gl)" opacity={fl} />
      {/* pintu kecemasan */}
      <path d={D(P(-1.25, -0.85, ZB - 0.02), P(0.55, -0.85, ZB - 0.02), P(0.55, Y1, ZB - 0.02), P(-1.25, Y1, ZB - 0.02))} fill="#062018" /><path d={D(P(-1.15, -0.75, ZB - 0.03), P(-0.38, -0.75, ZB - 0.03), P(-0.38, Y1, ZB - 0.03), P(-1.15, Y1, ZB - 0.03))} fill="url(#dr)" /><path d={D(P(-0.32, -0.75, ZB - 0.03), P(0.45, -0.75, ZB - 0.03), P(0.45, Y1, ZB - 0.03), P(-0.32, Y1, ZB - 0.03))} fill="url(#dr)" />
      {[-0.95, -0.12].map((x) => <g key={x}><path d={D(P(x, -0.5, ZB - 0.05), P(x + 0.37, -0.5, ZB - 0.05), P(x + 0.37, 0.05, ZB - 0.05), P(x, 0.05, ZB - 0.05))} fill="#d9ffee" opacity={0.85 * fl} /><path d={D(P(x - 0.1, 0.42, ZB - 0.08), P(x + 0.5, 0.42, ZB - 0.08), P(x + 0.5, 0.52, ZB - 0.08), P(x - 0.1, 0.52, ZB - 0.08))} fill="#eafff5" /></g>)}
      <Neon d={D(P(-1.25, -0.85, ZB - 0.05), P(0.55, -0.85, ZB - 0.05), P(0.55, Y1, ZB - 0.05), P(-1.25, Y1, ZB - 0.05))} o={fl} w={5} />
      {/* papan tanda: pintu + anak panah, tanpa figura */}
      <path d={`M${sg(-0.72, -0.26)}L${sg(0.72, -0.26)}L${sg(0.72, 0.26)}L${sg(-0.72, 0.26)}Z`} fill="#0b7a4b" /><Neon d={`M${sg(-0.72, -0.26)}L${sg(0.72, -0.26)}L${sg(0.72, 0.26)}L${sg(-0.72, 0.26)}Z`} o={fl} w={5} /><path d={`M${sg(-0.5, 0)}L${sg(0.02, 0)}M${sg(-0.14, -0.13)}L${sg(0.03, 0)}L${sg(-0.14, 0.13)}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${sg(0.24, -0.17)}L${sg(0.52, -0.17)}L${sg(0.52, 0.17)}L${sg(0.24, 0.17)}Z`} fill="#fff" />
      {/* anak panah lantai */}
      {Array.from({length: N}, (_, i) => { const z = 1.32 * 1.34 ** i, o = Math.max(0, Math.cos(Math.PI * Math.min(1, Math.abs(((((t * 4 - i / N) % 1) + 1.5) % 1) - 0.5) * 3.2))) , on = Math.max(0.1, o); return <g key={i}><path d={arrow(z, 1 + i * 0.12)} fill={G} opacity={0.12 + 0.75 * on} /><Neon d={arrow(z, 1 + i * 0.12)} o={on} w={8 / (1 + i * 0.32)} /></g>; })}
      {/* lampu siling */}
      {[1.6, 2.7, 4.5].map((z, i) => <g key={z}><path d={D(P(-0.7, Y0, z), P(0, Y0, z), P(0, Y0, z * 1.14), P(-0.7, Y0, z * 1.14))} fill="#16352c" /><path d={D(P(-0.7, Y0, z), P(0, Y0, z), P(0, Y0, z * 1.14), P(-0.7, Y0, z * 1.14))} fill="#d9ffee" opacity={i === 1 ? 0.3 * Math.max(0, wave(t, 13)) * Math.max(0, wave(t, 2, 0.2)) : 0.05} /></g>)}
      {/* asap */}
      {Array.from({length: 18}, (_, i) => { const r = mulberry32(i + 3), u = (r() + t) % 1, y = 120 + r() * 380; return <ellipse key={i} cx={-300 + u * 2500} cy={y + Math.sin(TAU * (u * 2 + r())) * 34} rx={280 + r() * 260} ry={70 + r() * 70} fill="url(#sm)" opacity={Math.sin(Math.PI * u)} />; })}
      {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 60), u = (r() + t) % 1; return <circle key={i} cx={700 + r() * 1000 + wave(t, 1, r()) * 40} cy={900 - u * 700} r={1.4 + r() * 2.4} fill="#c9ffe6" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
