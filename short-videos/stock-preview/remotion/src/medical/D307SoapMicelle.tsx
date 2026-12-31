import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Vektor rata tebal: molekul sabun (kepala bulat + ekor) menusuk sampul virus, sampul pecah, serpihan dibawa misel. */
const r = mulberry32(307);
const CX = 660, CY = 540, N = 30;
const seg = Array.from({length: 10}, (_, i) => ({a: (i / 10) * TAU + 0.1, k: r(), s: 0.8 + r() * 0.4}));
const FREE = Array.from({length: 26}, () => ({x: r() * W, y: r() * H, a: r() * 360, p: r(), s: 0.45 + r() * 0.4}));
const BUBS = Array.from({length: 18}, () => ({x: r() * W, s: 12 + r() * 60, p: r(), k: 1}));
const Mol: React.FC<{w: number}> = ({w}) => (<g><path d={`M0 0Q${9 * w} 24 0 46T0 92`} stroke="#ffcf3f" strokeWidth={11} fill="none" strokeLinecap="round" /><circle r={21} fill="#1a4fa8" /><circle r={21} cx={-2} cy={-3} fill="#3d86f0" /><circle cx={-8} cy={-9} r={5} fill="#cfe5ff" /></g>);
const E = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

export const D307SoapMicelle: React.FC = () => {
  const t = useT();
  const att = E((t - 0.05) / 0.3), brk = E((t - 0.42) / 0.33), back = E((t - 0.84) / 0.16);
  const R = 205, arc = TAU / 10 - 0.05;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f1ff" /><stop offset="1" stopColor="#7cc4f2" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />
      <path d={`M0 ${H}V760Q300 ${680 + 24 * wave(t, 1)} 640 770T1300 790T${W} 720V${H}Z`} fill="#5fb2ea" /><path d={`M0 ${H}V900Q360 ${840 + 20 * wave(t, 1, 0.3)} 800 910T${W} 870V${H}Z`} fill="#3d95d8" />
      <circle cx={CX} cy={CY} r={490} fill="#fff" opacity={0.35} /><circle cx={CX} cy={CY} r={400} fill="#fff" opacity={0.35} />
      {BUBS.map((b, i) => { const q = (t * b.k + b.p) % 1; return <g key={i} transform={`translate(${b.x + 26 * wave(t, 2, b.p)} ${H + 90 - q * (H + 180)})`} opacity={0.75}><circle r={b.s} fill="#fff" fillOpacity={0.22} stroke="#fff" strokeWidth={5} /><path d={`M${-b.s * 0.6} ${-b.s * 0.2}A${b.s * 0.64} ${b.s * 0.64} 0 0 1 ${-b.s * 0.1} ${-b.s * 0.62}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
      {FREE.map((f, i) => { const d = Math.hypot(f.x - CX, f.y - CY); return d < 470 ? null : <g key={i} transform={`translate(${f.x + 16 * wave(t, 1, f.p)} ${f.y + 16 * wave(t, 1, f.p + 0.3)}) rotate(${f.a + 22 * wave(t, 1, f.p)}) scale(${f.s})`} opacity={0.8}><Mol w={wave(t, 4, f.p)} /></g>; })}
      <g transform={`translate(${CX} ${CY})`}>
        {/* isi RNA terlepas */}
        <g opacity={(1 - brk * 0.999) + back} transform={`scale(${back > 0 ? back : 1 - 0.35 * brk})`}><path d={Array.from({length: 70}, (_, i) => { const a = i * 0.52, d = 16 + i * 1.5 + 8 * wave(t, 3, i * 0.07); return `${i ? 'L' : 'M'}${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}`; }).join('')} fill="none" stroke="#7d2be0" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" /></g>
        {/* sampul pecah kepada 10 keping, setiap keping diapit molekul sabun */}
        {seg.map((s, i) => {
          const out = brk * (170 + s.k * 90) * (1 - back), fade = 1 - E((t - 0.72) / 0.12) + back, spin = brk * (s.k - 0.5) * 150 * (1 - back), sc = back > 0 ? 0.2 + 0.8 * back : 1;
          const ax = Math.cos(s.a + arc / 2), ay = Math.sin(s.a + arc / 2), a0 = -arc / 2, a1 = arc / 2;
          const p = (R0: number, a: number) => `${(Math.cos(a) * R0 - R).toFixed(1)} ${(Math.sin(a) * R0).toFixed(1)}`;
          return (
            <g key={i} transform={`translate(${ax * (R + out) * (back > 0 ? sc : 1)} ${ay * (R + out) * (back > 0 ? sc : 1)}) rotate(${((s.a + arc / 2) * 180) / Math.PI + spin}) scale(${sc})`} opacity={Math.min(1, fade)}>
              {[-0.19, 0.12].map((q, k) => <g key={k} transform={`translate(${Math.cos(q) * R - R} ${Math.sin(q) * R}) rotate(${(q * 180) / Math.PI})`}><rect x={14} y={-8} width={52} height={16} fill="#c22a55" /><circle cx={74} r={22} fill="#e8436d" /><circle cx={70} cy={-6} r={8} fill="#ff9db4" /></g>)}
              <path d={`M${p(R + 26, a0)}A${R + 26} ${R + 26} 0 0 1 ${p(R + 26, a1)}L${p(R - 26, a1)}A${R - 26} ${R - 26} 0 0 0 ${p(R - 26, a0)}Z`} fill="#ff6f8f" stroke="#c22a55" strokeWidth={8} strokeLinejoin="round" />
              <path d={`M${p(R + 4, a0 + 0.06)}A${R} ${R} 0 0 1 ${p(R + 4, a1 - 0.06)}`} stroke="#ffc1cf" strokeWidth={8} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        {/* molekul sabun: ekor menghadap ke dalam */}
        {Array.from({length: N}, (_, i) => {
          const a = (i / N) * TAU, s = seg[Math.floor((((a - 0.1 + TAU) % TAU) / TAU) * 10) % 10], far = 620 + 90 * Math.sin(i * 2.3), nearR = 312;
          const d = far + (nearR - far) * att + brk * (175 + s.k * 90) + back * 380, tw = (1 - att) * 60 * Math.sin(i * 1.7) + 7 * wave(t, 3, i * 0.13);
          const o = t < 0.05 ? t / 0.05 : 1 - E((t - 0.8) / 0.14);
          return <g key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${(a * 180) / Math.PI + 90 + tw})`} opacity={o}><Mol w={wave(t, 5, i * 0.17)} /></g>;
        })}
      </g>
    </svg>
  );
};
