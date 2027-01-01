import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };

export const P0306GripWrap = () => {
  const t = fr(useT() + 0.58), k = win(t, 0.04, 0.72), un = win(t, 0.84, 0.99), K = '#1d1a1e', n = 11, X0 = 700, PX = 88, hgt = 176, CY = 560, ed = X0 + 40 + k * n * PX, tr = k * n, sl = 46;
  const loop = (i: number) => { const a = X0 + 30 + i * PX; return `M${a} ${CY + hgt / 2}L${a + sl} ${CY - hgt / 2}H${a + sl + PX + 16}L${a + PX + 16} ${CY + hgt / 2}Z`; };
  return <S bg="#fdf4e7"><path d={speckD(6, 900, 1, 2.2)} fill="#c9b48f" opacity={0.3} /><ellipse cx={1040} cy={880} rx={760} ry={40} fill="#f0e0c6" /><path d="M140 880H1800" stroke={K} strokeWidth={6} strokeLinecap="round" />
    <g stroke={K} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"><path d={`M${X0} ${CY - 80}C640 ${CY - 96} 600 ${CY - 200} 520 ${CY - 270}C470 ${CY - 320} 120 ${CY - 330} -40 ${CY - 320}V${CY + 320}C120 ${CY + 330} 470 ${CY + 320} 520 ${CY + 270}C600 ${CY + 200} 640 ${CY + 96} ${X0} ${CY + 80}Z`} fill="#2f6fd0" /><path d={`M-20 ${CY + 120}L360 ${CY - 290}H480L-20 ${CY + 250}Z`} fill="#fdf4e7" strokeWidth={0} /><path d={`M${X0 - 10} ${CY - 84}H${X0 + 26}V${CY + 84}H${X0 - 10}Z`} fill="#fff" />
      <path d={`M${X0 + 20} ${CY - 82}H1706V${CY + 82}H${X0 + 20}Z`} fill="#4b4650" /><path d={`M1700 ${CY - 100}H1744Q1762 ${CY - 100} 1762 ${CY - 82}V${CY + 82}Q1762 ${CY + 100} 1744 ${CY + 100}H1700Z`} fill="#fff" />
      <clipPath id="hg"><rect x={X0 + 22} y={CY - 90} width={Math.max(0.1, ed - X0 + 30)} height={180} /></clipPath><g clipPath="url(#hg)" opacity={1 - un}>{arr(n + 1, (i: number) => <g key={i}><path d={loop(i)} fill={i % 2 ? '#ff8a73' : '#ff7a62'} /><path d={arr(5, (j: number) => { const a = X0 + 48 + i * PX + j * 15, y = CY + 52 - ((j * 37 + Math.round(0)) % 3) * 44; return ell(a + (CY + hgt / 2 - y) * 0.26, y, 3.5, 3.5); }).join('')} fill={K} stroke="none" /></g>)}</g>
      {k < 0.999 && k > 0.001 && un === 0 && (() => { const q = tr % 1, x = ed, lx = x + 130, ly = 190 - 20 * Math.sin(TAU * q), yy = CY - hgt / 2; return <g><path d={`M${x - 20} ${yy + 6}C${x + 40} ${yy - 130} ${lx - 90} ${ly + 30} ${lx} ${ly + 64}L${lx + 86} ${ly + 50}C${x + 130} ${yy - 90} ${x + 104} ${yy - 60} ${x + PX} ${yy + 6}Z`} fill="#ff8a73" /><circle cx={lx + 60} cy={ly} r={78 - 30 * k} fill="#ff7a62" /><g transform={`rotate(${-tr * 90} ${lx + 60} ${ly})`}>{[0.72, 0.5, 0.28].map((f) => <path key={f} d={`M${lx + 60 - (78 - 30 * k) * f} ${ly}A${(78 - 30 * k) * f} ${(78 - 30 * k) * f} 0 1 1 ${lx + 60} ${ly + (78 - 30 * k) * f}`} fill="none" strokeWidth={4} />)}</g></g>; })()}
      {t > 0.72 && t < 0.86 && arr(6, (i: number) => { const a = -Math.PI / 2 + (i - 2.5) * 0.4, q = (t - 0.72) / 0.14; return <path key={i} d={`M${1540 + Math.cos(a) * (130 + 50 * q)} ${CY - 60 + Math.sin(a) * (110 + 50 * q)}l${Math.cos(a) * 44} ${Math.sin(a) * 44}`} opacity={1 - q} />; })}</g>
    <g stroke={K} strokeWidth={6} fill="none" transform={`translate(300 800)`}><g strokeLinejoin="round"><path d="M-110 76V10Q-110 -10 -90 -10H90Q110 -10 110 10V76Z" fill="#ffd35c" /><ellipse cy={-10} rx={108} ry={20} fill="#fff" /><ellipse cy={-10} rx={44} ry={8} fill="#ffd35c" /></g></g></S>;
};
