import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Minimal seni bina: lorong gerbang nyahkuman satu titik; muncung menyembur kabus ke dalam, gelombang bergerak ke hadapan. */
const r = mulberry32(324), VX = 960, VY = 470;
const N = 7, Z = Array.from({length: N}, (_, i) => 1 / (1 + i * 0.62)); // skala setiap gerbang
const arch = (s: number, w: number, top: number) => `M${VX - w * s} ${VY + 520 * s}V${VY - top * s}A${w * s} ${w * s} 0 0 1 ${VX + w * s} ${VY - top * s}V${VY + 520 * s}`;
const PF = Array.from({length: 17}, () => ({p: r(), d: r()}));

export const D324MistArch: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f5f6" /><stop offset="1" stopColor="#c8d4d8" /></linearGradient>
        <radialGradient id="e"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c9f3f2" /><stop offset="1" stopColor="#8fd4d8" /></radialGradient>
        <radialGradient id="m"><stop offset="0" stopColor="#fff" stopOpacity="0.62" /><stop offset="0.5" stopColor="#eefcfc" stopOpacity="0.3" /><stop offset="1" stopColor="#eefcfc" stopOpacity="0" /></radialGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b5e0e2" /><stop offset="1" stopColor="#8a9da4" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      <path d={`M0 ${H}L${VX - 60} ${VY + 60}H${VX + 60}L${W} ${H}Z`} fill="url(#fl)" />
      {/* dinding luar kiri kanan */}
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${VX} ${VY}L${i * 192} ${H}`} stroke="#fff" strokeWidth={2.5} opacity={0.35} />)}
      {Array.from({length: 8}, (_, i) => { const z = 1 / (0.55 + (i + 1 - ((t * 0) % 1)) * 0.55), y = VY + 520 * z * 0.8; return y < H ? <path key={i} d={`M0 ${y}H${W}`} stroke="#fff" strokeWidth={3 * z} opacity={0.4} /> : null; })}
      {Z.map((_, q) => N - 1 - q).map((i) => {
        const s = Z[i] * 0.98, on = Math.max(0, Math.sin(Math.PI * 2 * (t * 2 + i / N))) ** 1.2, wO = 660, wI = 500;
        return (
          <g key={i}>
            {i === N - 1 && <path d={`${arch(s, wI, 40)}Z`} fill="url(#e)" />}
            <path d={`${arch(s, wO, 40)}L${VX + wI * s} ${VY + 520 * s}V${VY - 40 * s}A${wI * s} ${wI * s} 0 0 0 ${VX - wI * s} ${VY - 40 * s}V${VY + 520 * s}Z`} fill={['#e8eef0', '#dde7ea'][i % 2]} />
            <path d={arch(s, wI, 40)} fill="none" stroke="#9fb4bb" strokeWidth={26 * s} transform={`translate(0 0)`} /><path d={arch(s, wI - 14, 40)} fill="none" stroke="#2fb3b8" strokeWidth={9 * s} opacity={0.35 + 0.65 * on} /><path d={arch(s, wO, 40)} fill="none" stroke="#fff" strokeWidth={7 * s} />
            {/* muncung + semburan */}
            {[-75, -45, -15, 15, 45, 75].map((a, k) => { const c = (a * Math.PI) / 180, x = VX + Math.sin(c) * (wI - 26) * s, y = VY - 40 * s - Math.cos(c) * (wI - 26) * s; return <g key={k} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-14 -16H14L9 16H-9Z" fill="#5f7982" /><path d={`M-6 18L${-90 * on - 6} ${300 * on + 18}H${90 * on + 6}L6 18Z`} fill="#fff" opacity={0.34 * on} />{[0, 1, 2].map((m) => { const q = (t * 6 + m / 3 + k * 0.13) % 1; return <ellipse key={m} cy={20 + q * 330} rx={(20 + 90 * q)} ry={(16 + 60 * q)} fill="url(#m)" opacity={on * (1 - q)} />; })}</g>; })}
            {[-1, 1].map((d) => [0, 1].map((k) => <g key={`${d}${k}`} transform={`translate(${VX + d * (wI - 26) * s} ${VY + (110 + k * 210) * s}) rotate(${d * 90}) scale(${s})`}><path d="M-14 -16H14L9 16H-9Z" fill="#5f7982" />{[0, 1, 2].map((m) => { const q = (t * 6 + m / 3 + k * 0.4) % 1; return <ellipse key={m} cy={20 + q * 300} rx={20 + 80 * q} ry={16 + 56 * q} fill="url(#m)" opacity={on * (1 - q)} />; })}</g>))}
            {PF.map((p, k) => <ellipse key={k} cx={VX + (p.p - 0.5) * 900 * s + 40 * s * wave(t, 1, p.d)} cy={VY + (430 + p.d * 90) * s} rx={210 * s} ry={64 * s} fill="url(#m)" opacity={0.24 + 0.2 * on} />)}
          </g>
        );
      })}
      {/* tumbuhan tepi */}
      {[150, 1770].map((x, i) => <g key={i} transform={`translate(${x} 1000)`}><ellipse cx={0} cy={60} rx={130} ry={20} fill="#5f7982" opacity={0.35} />{[-52, -30, -10, 12, 34, 55].map((a, k) => <path key={k} d="M0 -40C-34 -170 -24 -300 0 -390C24 -300 34 -170 0 -40Z" transform={`rotate(${a + 3 * wave(t, 1, k * 0.14 + i * 0.3)} 0 -30)`} fill={['#3f8f86', '#57aba0', '#2f766f'][k % 3]} />)}<path d="M-72 -60H72L54 60H-54Z" fill="#f7fafb" /><path d="M30 -60H72L54 60H24Z" fill="#c8d4d8" /></g>)}
    </svg>
  );
};
