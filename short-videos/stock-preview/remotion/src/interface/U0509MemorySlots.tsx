// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Unjuran isometrik: x ke kanan-bawah, y ke kiri-bawah, z ke atas. m = matriks satah (x: muka kiri, y: muka kanan, t: atas). */
const mkIso = (ox: number, oy: number, s = 1) => {
  const a = 0.866 * s, b = 0.5 * s, p = (x: number, y: number, z = 0) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const m = (k: string, x: number, y: number, z = 0) => `matrix(${(k === 'y' ? [a, -b, 0, s] : k === 'x' ? [a, b, 0, s] : [a, b, -a, b]).join()},${p(x, y, z).join()})`;
  const Box: any = ({x = 0, y = 0, z = 0, w, d, h, c, t, l, r, st, sw = 1.5, o}: any) => <g opacity={o} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pts([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={l ?? sh(c, -0.16)} />
    <path d={pts([p(x + w, y + d, z), p(x + w, y, z), p(x + w, y, z + h), p(x + w, y + d, z + h)])} fill={r ?? sh(c, -0.36)} />
    <path d={pts([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={t ?? sh(c, 0.12)} /></g>;
  return {p, m, Box};
};

/** modul memori masuk ke slot | modul turun berurutan, klip menutup | papan induk | isometrik | flat isometrik lembut | hijau, emas | atas */
export const U0509MemorySlots: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const I = mkIso(1120, 380, 1.1), {p, m, Box} = I, N = 6, k = (i) => { const a = 0.05 + i * 0.08; return hump(t, a, a + 0.11, 0.78 + i * 0.015, 0.88 + i * 0.015); };
  return (
    <AbsoluteFill style={{background: '#e8f3ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.55" cy="0.45" r="0.8" c="#ffffff,#e8f3ec,#c2dccc" /></defs><rect width={W} height={H} fill="url(#bg)" />
        <path d={pts([p(-70, -40), p(560, -40), p(560, 560), p(-70, 560)])} fill="#5f8f74" opacity={0.25} transform="translate(0 60)" /><Box x={-60} y={-40} z={-18} w={600} d={560} h={18} c="#2f8f63" />
        {A(20, (i) => { const r = mulberry32(i + 3), x = -40 + r() * 540, y = -20 + r() * 500, l = 40 + r() * 90; return <path key={i} d={pts([p(x, y), p(x + l, y), p(x + l + 20, y + 20), p(x + l + 20, y + 20 + l * 0.6)], false)} stroke="#7fd0a3" strokeWidth={3} fill="none" opacity={0.55} />; })}
        <Box x={-30} y={130} w={120} d={120} h={14} c="#d9e0e4" /><Box x={-14} y={146} z={14} w={88} d={88} h={16} c="#9aa8b0" /><g transform={m('t', -14, 146, 30)}><rect x={14} y={14} width={60} height={60} rx={6} fill="#c9d3d9" /></g>{A(5, (i) => <Box key={i} x={-30 + i * 24} y={290} w={14} d={14} h={26} c="#3b4650" t="#aeb9c2" />)}
        {A(N, (i) => { const x = 170 + i * 58, q = k(i), z = 22 + 250 * (1 - q), fl = 0.5 * pulse(t, 0.05 + i * 0.08 + 0.115, 0.02); return <g key={i}><Box x={x - 6} y={10} w={24} d={440} h={20} c="#37424c" t={col('#4a5762', '#8ff0b8', cl(fl * 2))} /><Box x={x - 6} y={-4} w={24} d={14} h={mx(24, 46, q)} c="#f4f7f8" />
          <g opacity={cl(q * 6)}><Box x={x} y={22} z={z} w={9} d={416} h={104} c="#1f9a6a" /><g transform={m('y', x + 9, 438, z + 104)}>{A(8, (j) => <rect key={j} x={18 + j * 49} y={18} width={38} height={44} rx={3} fill="#1b252c" />)}{A(34, (j) => <rect key={j} x={10 + j * 11.8} y={88} width={7} height={14} fill="#f2c14e" />)}<rect x={196} y={70} width={24} height={10} fill="#1b252c" /></g><Box x={x} y={22} z={z + 104} w={9} d={416} h={3} c="#7fe0b0" /></g>
          <Box x={x - 6} y={450} w={24} d={14} h={mx(24, 46, q)} c="#f4f7f8" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
