import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');

export const P0314HoleDrilling = () => {
  const t = useT(), n = 8, q = t * n, i = Math.floor(q), u = q % 1, a = ((i + ease(cl((u - 0.55) / 0.35))) * TAU) / n, d = Math.sin(Math.PI * cl(u / 0.52)) ** 0.8, CX = 1240, CY = 560, R0 = 230, W1 = '#e9f5ff', Y = '#ffd34a';
  const bit = (g: number, k: A) => <g key={k} transform={`translate(${CX} ${CY}) rotate(${g})`}><g transform={`translate(0 ${-R0 - 150 + d * 130})`}><path d="M-13 0L0 22L13 0V-96H-13Z" fill="#14589e" stroke={Y} strokeWidth={4} /><path d={arr(6, (j: number) => `M-13 ${-8 - j * 16 - fr(-t * 48) * 16}l26 -12`).join('')} stroke={Y} strokeWidth={3} /><rect x={-34} y={-150} width={68} height={56} rx={6} fill="#14589e" stroke={W1} strokeWidth={4.5} /><rect x={-54} y={-252} width={108} height={104} rx={10} fill="#14589e" stroke={W1} strokeWidth={4.5} /><path d="M-38 -230H38M-38 -212H38M-38 -194H38M-38 -176H38" stroke={W1} strokeWidth={2} /></g></g>;
  return <S bg="#0d4584"><defs><RG id="bg" s={['#1c6cb8', '#0f4f92', '#0a3766']} c={[0.64, 0.5, 0.75]} /></defs><R f="url(#bg)" /><path d={arr(65, (k: number) => `M${k * 30} 0V1080`).join('') + arr(37, (k: number) => `M0 ${k * 30}H1920`).join('')} stroke="#8fc8ff" strokeWidth={1} opacity={0.16} /><path d={arr(13, (k: number) => `M${k * 150} 0V1080`).join('') + arr(8, (k: number) => `M0 ${k * 150}H1920`).join('')} stroke="#a9d5ff" strokeWidth={1.5} opacity={0.3} />
    <g fill="none" stroke={W1} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round"><path d={`M${CX - 620} 1000H${CX + 620}`} strokeWidth={6} /><path d={arr(32, (k: number) => `M${CX - 600 + k * 39} 1004l-20 22`).join('')} strokeWidth={2} /><path d={`M${CX - 150} 1000L${CX - 96} 876H${CX + 96}L${CX + 150} 1000`} fill="#14589e" /><path d={`M${CX - 96} 876V846H${CX + 96}V876`} fill="#14589e" /><path d={`M${CX - 70} 846Q${CX} ${CY + R0 + 4} ${CX + 70} 846`} />
      <circle cx={CX} cy={CY} r={R0} fill="#14589e" /><g transform={`rotate(${(a * 180) / Math.PI} ${CX} ${CY})`}>{arr(8, (k: number) => { const b = (k / 8) * TAU - Math.PI / 2; return <g key={k}>{<path d={`M${CX + Math.cos(b) * (R0 - 26)} ${CY + Math.sin(b) * (R0 - 26)}L${CX + Math.cos(b) * (R0 + 3)} ${CY + Math.sin(b) * (R0 + 3)}`} strokeWidth={26} stroke={Y} strokeLinecap="butt" opacity={0.85} />}<path d={ell(CX + Math.cos(b + 0.39) * R0 * 0.62, CY + Math.sin(b + 0.39) * R0 * 0.62, 20, 26, b + 0.39)} /></g>; })}<path d={ell(CX, CY, 27, 27)} /></g><circle cx={CX} cy={CY} r={R0 - 26} strokeWidth={2} strokeDasharray="10 8" /><path d={`M${CX - R0 - 60} ${CY}H${CX + R0 + 60}M${CX} ${CY - R0 - 30}V${CY + R0 + 30}`} strokeWidth={1.8} strokeDasharray="26 8 5 8" opacity={0.8} />
      <path d={`M${CX - R0} ${CY + 70}V940M${CX + R0} ${CY + 70}V940M${CX - R0} 926H${CX + R0}M${CX - R0 + 16} 916L${CX - R0} 926L${CX - R0 + 16} 936M${CX + R0 - 16} 916L${CX + R0} 926L${CX + R0 - 16} 936`} strokeWidth={2.2} stroke={Y} /></g>
    {bit(0, 'a')}{bit(-90, 'b')}{bit(90, 'c')}{u < 0.52 && d > 0.75 && arr(9, (k: number) => { const r = mulberry32(k + i * 9), b = -Math.PI / 2 + (r() - 0.5) * 2, v = fr(t * 48 + r()); return <circle key={k} cx={CX + Math.cos(b) * v * 90} cy={CY - R0 + Math.sin(b) * v * 90} r={4} fill={Y} opacity={1 - v} />; })}
    <g transform="translate(330 320)" fill="none" stroke={W1} strokeWidth={4}><circle r={130} /><path d={holesD(0, 0, 128, a, 0.4, 40, 0.11)} fill={W1} fillOpacity={0.25} strokeWidth={2.4} /><path d="M-170 0H170M0 -170V170" strokeWidth={1.6} strokeDasharray="20 7 4 7" opacity={0.7} /></g></S>;
};
