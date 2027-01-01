// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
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

/** kampus dewan data dari udara | lori lalu, kipas bumbung berputar | kampus | isometrik | isometrik | hijau, putih | atas */
export const U0551CampusTrucks: React.FC = () => {
  const t = useT();
  const I = mkIso(1120, 240, 0.9), {p, m, Box} = I;
  const fan = (x, y, z, i) => { const [a, b] = p(x, y, z); return <g key={`${x}${y}`} transform={`translate(${a} ${b}) scale(1 .577)`}><circle r={24} fill="#5d6f80" /><g transform={`rotate(${360 * t * (6 + (i % 2)) + i * 40})`}>{A(5, (j) => <path key={j} d="M0 0Q14 -4 17 -20Q4 -22 0 0Z" fill="#dfe8ee" transform={`rotate(${j * 72})`} />)}</g></g>; };
  const hall = (x, y, w, d, h, n, k) => <g key={`${x}${y}`}><path d={pts([p(x + w, y + d), p(x + w + 50, y + d - 10), p(x + w + 50, y + 10), p(x + w, y)])} fill="#3f6b38" opacity={0.18} /><Box x={x} y={y} w={w} d={d} h={h} c="#eef3f6" /><g transform={m('x', x, y + d, h)}>{A(Math.floor(w / 26), (i) => <rect key={i} x={10 + i * 26} y={18} width={15} height={h - 34} fill={i % 5 === 2 ? '#3f8fd8' : '#c3d0d9'} />)}<rect y={4} width={w} height={6} fill="#3f8fd8" /></g><g transform={m('y', x + w, y + d, h)}>{A(Math.floor(d / 30), (i) => <rect key={i} x={10 + i * 30} y={20} width={20} height={12} fill="#ffd97a" opacity={0.5 + 0.4 * wave(t, 1, i * 0.13 + k)} />)}<rect y={4} width={d} height={6} fill="#2f6fae" /></g>{A(n * 2, (i) => fan(x + 40 + (i % n) * ((w - 80) / (n - 1)), y + d * (i < n ? 0.3 : 0.7), h, i + k))}</g>;
  const tree = (x, y, s, i) => { const [a, b] = p(x, y); return <g key={`t${i}`} transform={`translate(${a} ${b}) scale(${s})`}><ellipse cx={8} cy={2} rx={18} ry={9} fill="#3f6b38" opacity={0.3} /><rect x={-3} y={-14} width={6} height={16} fill="#7a5638" /><circle cy={-32} r={21} fill="#4f9a4a" /><circle cx={-6} cy={-38} r={12} fill="#74b866" /></g>; };
  const tk = (u, lane, c, rv, i) => { const q = fr(u), pa = rv ? 1 - q : q, s = pa * 1700 - 320, a = lane; const y0 = 600 + a; return <g key={i}><Box x={s} y={y0} z={4} w={74} d={26} h={34} c={c} /><Box x={rv ? s - 26 : s + 76} y={y0 + 2} z={4} w={24} d={22} h={24} c="#39485a" /></g>; };
  return (
    <AbsoluteFill style={{background: '#a9d88f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.45" r="0.9" c="#c9ecae,#a9d88f,#84bd6c" /></defs><rect width={W} height={H} fill="url(#bg)" />
        <path d={pts([p(-60, -60), p(900, -60), p(900, 560), p(-60, 560)])} fill="#c9d3da" /><path d={pts([p(-900, 590), p(1700, 590), p(1700, 690), p(-900, 690)])} fill="#6b7885" />{A(40, (i) => <path key={i} d={pts([p(-900 + i * 66, 640), p(-864 + i * 66, 640)], false)} stroke="#fff" strokeWidth={4} opacity={0.8} />)}<path d={pts([p(410, 560), p(470, 560), p(470, 590), p(410, 590)])} fill="#6b7885" />
        {A(9, (i) => <path key={i} d={pts([p(500 + i * 40, 500), p(500 + i * 40, 550)], false)} stroke="#fff" strokeWidth={3} />)}
        {[[-120, -120, 1.2], [60, -130, 1], [250, -140, 1.3], [480, -130, 1], [700, -140, 1.2], [960, -60, 1.1], [980, 120, 1.3], [970, 300, 1], [990, 470, 1.2], [-140, 60, 1], [-130, 260, 1.3], [-150, 440, 1.1]].map(([x, y, s], i) => tree(x, y, s, i))}
        {hall(0, 0, 380, 200, 90, 6, 0)}{hall(470, 0, 380, 200, 90, 6, 0.4)}{hall(0, 280, 380, 200, 90, 6, 0.2)}<Box x={500} y={280} w={130} d={130} h={54} c="#dfe7ec" />{A(4, (i) => <Box key={i} x={680 + i * 42} y={290} w={28} d={100} h={40} c="#f0b93c" />)}<g transform={m('x', 500, 410, 54)}>{[0, 1, 2].map((i) => <rect key={i} x={14 + i * 38} y={14} width={26} height={22} fill="#8fd0f0" />)}</g>
        {[[740, 470, 0.9], [860, 490, 1.1], [420, 260, 0.8], [425, 420, 0.9]].map(([x, y, s], i) => tree(x, y, s, 50 + i))}
        {[tk(t + 0.1, 4, '#ff7a4d', false, 1), tk(t + 0.62, 4, '#3f8fd8', false, 2), tk(t + 0.35, 54, '#ffffff', true, 3), tk(t + 0.85, 54, '#5fb88a', true, 4)]}
        {[[-260, 720, 1.3], [-60, 740, 1.1], [200, 730, 1.3], [700, 730, 1.2], [1000, 740, 1.4]].map(([x, y, s], i) => tree(x, y, s, 80 + i))}
      </svg>
    </AbsoluteFill>
  );
};
