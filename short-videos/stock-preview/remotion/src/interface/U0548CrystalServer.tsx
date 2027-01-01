// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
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

/** pelayan kaca membias cahaya | pancaran pelangi berputar melalui kaca | ruang gelap | tiga suku | kaca | putih, pelangi | kiri */
export const U0548CrystalServer: React.FC = () => {
  const t = useT();
  const I = mkIso(1230, 560, 1.15), {p, m} = I, w = 230, d = 230, h = 430, a = TAU * t, CR = ['#ff4f6a', '#ffa23f', '#ffe95c', '#5fe88a', '#4fc3ff', '#7f7bff', '#d06bff'];
  const F2 = (c, f, o, st = 1) => <path d={pts(c)} fill={f} fillOpacity={o} stroke="#dff1ff" strokeWidth={3} strokeOpacity={0.55 * st} strokeLinejoin="round" />;
  const cx = 1230, cy = p(w / 2, d / 2, h / 2)[1], sw = 0.36 * Math.sin(a), be = 0.3 + 0.2 * Math.sin(a * 2);
  return (
    <AbsoluteFill style={{background: '#07080d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.62" cy="0.55" r="0.7" c="#232a3f,#10131f,#06070b" /><LG id="gl" d c="#ffffff66,#a9cfff14,#ffffff3d,#8fb8ff10" /><LG id="gr" c="#ffffff4d,#9fc4ff12,#ffffff26" /><linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="0.85" /></linearGradient>{CR.map((c, i) => <linearGradient key={i} id={`r${i}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c} stopOpacity="0.9" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient>)}</defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={pts([p(-300, -260), p(560, -260), p(560, 560), p(-300, 560)])} fill="#151a2a" opacity={0.6} />
        {CR.map((c, i) => { const b = 0.35 + (i - 3) * 0.085 + sw * 0.7; return <g key={i} transform={`translate(${cx} ${cy + 60}) rotate(${b * 57.3})`}><path d={`M0 -5L900 ${-38}V38L0 5Z`} fill={`url(#r${i})`} opacity={0.62 + 0.2 * wave(t, 2, i / 7)} /></g>; })}
        <g transform={`translate(${cx} ${cy}) rotate(${sw * -28 + 14})`}><path d="M-1300 -26L0 -7V7L-1300 26Z" fill="url(#bm)" opacity={0.8} /></g>
        <ellipse cx={cx} cy={p(w / 2, d / 2)[1] + 30} rx={330} ry={130} fill="#8fb8ff" opacity={0.1} />
        {F2([p(0, 0, 0), p(w, 0, 0), p(w, 0, h), p(0, 0, h)], 'url(#gr)', 0.5, 0.5)}{F2([p(0, 0, 0), p(0, d, 0), p(0, d, h), p(0, 0, h)], 'url(#gl)', 0.5, 0.5)}
        {A(6, (i) => { const z = 24 + i * 67; return <g key={i}>{F2([p(18, 18, z), p(w - 18, 18, z), p(w - 18, d - 18, z), p(18, d - 18, z)], ['#8fc3ff', '#c9a8ff'][i % 2], 0.1 + 0.07 * (1 + wave(t, 1, i / 6)))}{A(5, (j) => <path key={j} d={pts([p(40 + j * 20, d - 18, z + 6), p(40 + j * 20, d - 18, z + 36)], false)} stroke="#dff1ff" strokeWidth={6} opacity={0.5} />)}{[0, 1, 2].map((j) => { const [x, y] = p(w - 84 + j * 24, d - 18, z + 20), o = 0.5 + 0.5 * wave(t, 3 + j, i * 0.27); return <g key={j}><circle cx={x} cy={y} r={16} fill={CR[(i + j * 2) % 7]} opacity={0.3 * o} /><circle cx={x} cy={y} r={6} fill="#fff" opacity={0.4 + 0.6 * o} /></g>; })}</g>; })}
        {CR.map((c, i) => <path key={i} d={pts([p(w, d * (0.1 + i * 0.115), h * 0.14), p(w, d * (0.19 + i * 0.115), h * 0.14), p(w, d * (0.19 + i * 0.115) * 0.9, h * (0.72 + be * 0.4)), p(w, d * (0.1 + i * 0.115) * 0.9, h * (0.72 + be * 0.4))])} fill={c} opacity={0.34 + 0.12 * wave(t, 2, i / 7)} />)}
        {F2([p(0, d, 0), p(w, d, 0), p(w, d, h), p(0, d, h)], 'url(#gl)', 0.85)}{F2([p(w, 0, 0), p(w, d, 0), p(w, d, h), p(w, 0, h)], 'url(#gr)', 0.8)}{F2([p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)], 'url(#gl)', 1)}
        <path d={pts([p(w, d, 0), p(w, d, h)], false)} stroke="#fff" strokeWidth={5} opacity={0.8} /><path d={pts([p(20, d, h - 20), p(70, d, h - 20), p(30, d, 60), p(20, d, 60)])} fill="#fff" opacity={0.25} />
        {[[w, d, h, 0], [0, d, h, 0.4], [w, 0, h, 0.7]].map(([x, y, z, q], i) => { const [a1, b1] = p(x, y, z), s = Math.max(0, wave(t, 2, q)); return <path key={i} d="M0 -46L5 -5L46 0L5 5L0 46L-5 5L-46 0L-5 -5Z" fill="#fff" transform={`translate(${a1} ${b1}) scale(${s})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
