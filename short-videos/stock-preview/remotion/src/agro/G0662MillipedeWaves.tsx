import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Felt: gonggok keliling bulatan; gelombang kaki bergerak; tengah kosong untuk teks. */
const CX = 960, CY = 540, RX = 560, RY = 365, N = 56, r = mulberry32(12);
const LF = R(40, (i) => { const a = (i / 40) * TAU + r() * 0.1, q = i % 2 ? 1.34 + r() * 0.3 : 0.62 + r() * 0.1; return {x: CX + Math.cos(a) * RX * q * 1.12, y: CY + Math.sin(a) * RY * q * 1.15, a: r() * 360, s: 0.7 + r() * 0.7, c: ['#c9772b', '#8f9a3c', '#a8452c', '#d9a441', '#6b7f3a'][Math.floor(r() * 5)], p: r(), k: i % 2}; }).filter((l) => l.k);
const at = (u: number) => { const a = TAU * u, x = CX + Math.cos(a) * RX, y = CY + Math.sin(a) * RY + 14 * Math.sin(a * 3), b = a + 0.002; return [x, y, Math.atan2(CY + Math.sin(b) * RY + 14 * Math.sin(b * 3) - y, CX + Math.cos(b) * RX - x)]; };
export const G0662MillipedeWaves: React.FC = () => {
  const t = useT();
  const H0 = 0.0; // badan menutup 0.86 bulatan
  return (
    <Sv bg="#24402f">
      <defs><pattern id="ft" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M4 9l7 5M26 4l-5 8M38 22l6 -5M12 32l8 3M30 38l-2 -8M3 42l5 -6M40 42l4 3" stroke="#ffffff" strokeWidth="1.6" opacity=".13" /><path d="M14 20l6 -6M34 12l5 6M22 26l7 4M8 24l-4 5" stroke="#000" strokeWidth="1.6" opacity=".16" /></pattern></defs>
      <rect width={W} height={H} fill="#2b4b37" /><rect width={W} height={H} fill="url(#ft)" /><rect x={34} y={34} width={W - 68} height={H - 68} rx={30} fill="none" stroke="#e9d9a8" strokeWidth={6} strokeDasharray="26 18" strokeLinecap="round" opacity={0.8} />
      {LF.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + 2.5 * wave(t, 1, l.p)}) scale(${l.s})`}><path d="M6 8C-50 -30 -40 -110 6 -142C52 -110 62 -30 6 8Z" fill="#0f2016" opacity={0.45} /><path d="M0 0C-56 -36 -46 -118 0 -150C46 -118 56 -36 0 0Z" fill={l.c} /><path d="M0 0C-56 -36 -46 -118 0 -150C46 -118 56 -36 0 0Z" fill="url(#ft)" /><path d="M0 -8C-44 -40 -38 -108 0 -138C38 -108 44 -40 0 -8Z" fill="none" stroke="#f5e6bf" strokeWidth={3.5} strokeDasharray="9 8" strokeLinecap="round" /><path d="M0 14V-120M0 -40L-24 -60M0 -40L24 -60M0 -78L-20 -96M0 -78L20 -96" stroke="#f5e6bf" strokeWidth={4} strokeDasharray="10 6" strokeLinecap="round" fill="none" /></g>)}
      {/* kaki */}
      {R(N, (i) => { const u = H0 + t + (i / N) * 0.88, p = at(u); return [-1, 1].map((s) => [0, 1].map((k) => { const ph = TAU * (i * 0.11 + k * 0.055 - t * 9), sw = 0.5 * Math.sin(ph), L = 62 + 9 * Math.cos(ph), a = p[2] + s * (Math.PI / 2) - s * sw, ox = (k - 0.5) * 24, x0 = p[0] + Math.cos(p[2]) * ox, y0 = p[1] + Math.sin(p[2]) * ox; return <path key={`${i}${s}${k}`} d={`M${x0} ${y0}L${(x0 + Math.cos(a) * L).toFixed(1)} ${(y0 + Math.sin(a) * L).toFixed(1)}`} stroke={k ? '#f2b04a' : '#e0962f'} strokeWidth={8} strokeLinecap="round" />; })); })}
      {/* badan */}
      {R(N, (i) => { const u = H0 + t + (i / N) * 0.88, p = at(u), tap = 1 - 0.45 * ss(8, 0, i); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${(p[2] * 180) / Math.PI})`}><ellipse cx={4} cy={6} rx={27} ry={41 * tap} fill="#0f2016" opacity={0.4} /><ellipse rx={27} ry={39 * tap} fill={i % 2 ? '#b5342c' : '#d9503c'} /><ellipse rx={27} ry={39 * tap} fill="url(#ft)" /><path d={`M6 ${-30 * tap}Q20 0 6 ${30 * tap}`} stroke="#ffd9a8" strokeWidth={4} strokeDasharray="8 7" strokeLinecap="round" fill="none" /></g>; })}
      {/* kepala */}
      {(() => { const p = at(H0 + t + 0.88); return <g transform={`translate(${p[0]} ${p[1]}) rotate(${(p[2] * 180) / Math.PI})`}><path d={`M26 -18Q66 -50 ${96 + 6 * wave(t, 6)} ${-46 + 8 * wave(t, 6)}M26 18Q66 50 ${96 + 6 * wave(t, 6, 0.2)} ${46 - 8 * wave(t, 6, 0.2)}`} stroke="#3a1a14" strokeWidth={8} fill="none" strokeLinecap="round" /><circle r={44} fill="#8f2620" /><circle r={44} fill="url(#ft)" /><circle r={36} fill="none" stroke="#ffd9a8" strokeWidth={4} strokeDasharray="9 8" strokeLinecap="round" />{[-17, 17].map((y) => <g key={y}><circle cx={18} cy={y} r={11} fill="#1a0f0c" /><circle cx={21} cy={y - 3} r={4} fill="#fff" /></g>)}</g>; })()}
    </Sv>
  );
};
