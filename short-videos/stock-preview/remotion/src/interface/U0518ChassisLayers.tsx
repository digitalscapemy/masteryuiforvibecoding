// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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

/** pelayan satu unit terurai berlapis | lapisan naik turun | studio | isometrik | exploded view | putih, biru | kanan */
export const U0518ChassisLayers: React.FC = () => {
  const t = useT();
  const I = mkIso(820, 410, 1.1), {p, m, Box} = I, e = ss(0.05, 0.95, 0.5 - 0.5 * Math.cos(TAU * t)), w = 560, d = 330, Z = (i) => -150 * e + i * 92 * e;
  return (
    <AbsoluteFill style={{background: '#e9f0f8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.42" cy="0.5" r="0.8" c="#ffffff,#e9f0f8,#c4d5e8" /></defs><rect width={W} height={H} fill="url(#bg)" /><path d={pts([p(0, 0, -190), p(w, 0, -190), p(w, d, -190), p(0, d, -190)])} fill="#6f8fb3" opacity={0.18} />
        {[[0, d], [w, d], [w, 0]].map(([x, y], i) => <path key={i} d={pts([p(x, y, Z(0)), p(x, y, Z(4) + 60)], false)} stroke="#4f86d6" strokeWidth={3} strokeDasharray="7 9" opacity={0.7 * e} />)}
        <g><Box x={0} y={0} z={Z(0)} w={w} d={d} h={10} c="#aebccb" /><Box x={0} y={0} z={Z(0) + 10} w={w} d={8} h={40} c="#c3cfdb" /><Box x={0} y={0} z={Z(0) + 10} w={8} d={d} h={40} c="#c3cfdb" /></g>
        <g><Box x={20} y={16} z={Z(1) + 10} w={w - 150} d={d - 34} h={6} c="#2f8f74" />{A(12, (i) => { const r = mulberry32(i + 9), x = 30 + r() * 360, y = 26 + r() * 230; return <path key={i} d={pts([p(x, y, Z(1) + 16), p(x + 40, y, Z(1) + 16), p(x + 54, y + 14, Z(1) + 16)], false)} stroke="#8fe0c0" strokeWidth={2.5} fill="none" opacity={0.7} />; })}{A(5, (i) => <Box key={i} x={40 + i * 28} y={24} z={Z(1) + 16} w={16} d={16} h={12} c="#2b3644" />)}<Box x={w - 120} y={16} z={Z(1) + 10} w={104} d={140} h={36} c="#4a5a6e" /><Box x={w - 120} y={168} z={Z(1) + 10} w={104} d={140} h={36} c="#4a5a6e" />{[0, 1].map((i) => <g key={i} transform={m('x', w - 120, 156 + i * 152, Z(1) + 46)}><rect x={10} y={8} width={60} height={20} rx={4} fill="#26313f" /><circle cx={88} cy={18} r={6} fill="#4fe39a" opacity={0.6 + 0.4 * wave(t, 3, i * 0.5)} /></g>)}</g>
        <g>{[0, 1].map((i) => <g key={i}><Box x={90} y={60 + i * 128} z={Z(2) + 18} w={84} d={84} h={12} c="#d5dde6" /><Box x={102} y={72 + i * 128} z={Z(2) + 30} w={60} d={60} h={10} c="#f0c65a" /></g>)}{A(8, (i) => <Box key={i} x={200 + (i % 4) * 20 + (i > 3 ? 110 : 0)} y={40} z={Z(2) + 18} w={8} d={230} h={26} c={i % 2 ? '#3a78d8' : '#4f8fee'} />)}</g>
        <g>{[0, 1].map((i) => <g key={i}>{A(9, (j) => <Box key={j} x={92 + j * 9} y={58 + i * 128} z={Z(3) + 20} w={4} d={88} h={28} c="#c3cfdb" />)}</g>)}</g>
        <g>{A(5, (i) => <g key={i}><Box x={14} y={16 + i * 60} z={Z(2.6) + 14} w={40} d={54} h={38} c="#39475a" /><g transform={m('x', 14, 70 + i * 60, Z(2.6) + 52)}><circle cx={20} cy={19} r={0} /></g></g>)}{A(5, (i) => { const [x, y] = p(34, 43 + i * 60, Z(2.6) + 52); return <g key={i} transform={`translate(${x} ${y}) scale(1 .577)`}><circle r={19} fill="#1d2733" /><g transform={`rotate(${360 * t * 8})`}>{A(5, (j) => <path key={j} d="M0 0Q12 -4 14 -16Q3 -18 0 0Z" fill="#9fb0c4" transform={`rotate(${j * 72})`} />)}</g></g>; })}</g>
        <g><Box x={0} y={d} z={Z(0) + 0 - 0} w={w} d={12} h={50} c="#39475a" /><g transform={m('x', 0, d + 12, Z(0) + 50)}>{A(8, (i) => <g key={i}><rect x={16 + i * 50} y={9} width={42} height={32} rx={4} fill="#26313f" /><rect x={22 + i * 50} y={15} width={18} height={5} rx={2} fill="#6f8299" /></g>)}{[0, 1, 2].map((i) => <circle key={i} cx={440 + i * 22} cy={25} r={6} fill={['#4fe39a', '#4fb0ff', '#ffc24a'][i]} opacity={0.6 + 0.4 * wave(t, 4, i / 3)} />)}<rect x={510} y={16} width={34} height={18} rx={5} fill="#6f8299" /></g></g>
        <g opacity={0.96}><Box x={0} y={0} z={Z(4.3) + 50} w={w} d={d} h={6} c="#d9e2ec" t="#f4f8fc" />{A(12, (i) => <path key={i} d={pts([p(60 + i * 16, 60, Z(4.3) + 56), p(60 + i * 16, 140, Z(4.3) + 56)], false)} stroke="#a9bacd" strokeWidth={5} strokeLinecap="round" />)}<path d={pts([p(330, 90, Z(4.3) + 56), p(500, 90, Z(4.3) + 56), p(500, 240, Z(4.3) + 56), p(330, 240, Z(4.3) + 56)])} fill="#4f86d6" opacity={0.25} /></g>
      </svg>
    </AbsoluteFill>
  );
};
