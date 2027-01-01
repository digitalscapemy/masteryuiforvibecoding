// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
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

const PT = [[0, 0, 's'], [1, 0, 's'], [2, 0, 's'], [3, 0, 'd'], [3, 1, 't'], [3, 2, 't'], [3, 3, 'd'], [4, 3, 's'], [5, 3, 's'], [6, 3, 's'], [7, 3, 's'], [8, 3, 'd']].reverse();

/** laluan jubin timbul menuju pintu | bonggol menyala beralun menunjuk arah | stesen | isometrik | isometrik | kuning, kelabu | atas */
export const U0482TactilePaving: React.FC = () => {
  const t = useT();
  const I = mkIso(1090, 470, 0.86), {p, m, Box} = I, S = 84, on = (i) => pulse(fr(t * 2), fr(1 - (i + 0.5) / 13), 0.09), op = hump(fr(t * 2), 0.78, 0.9, 0.98, 1.1) + 0;
  const od = 0.5 - 0.5 * Math.cos(TAU * t * 2 + 0.6);
  return (
    <AbsoluteFill style={{background: '#dfe3e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#eef1f4,#ccd3db" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={pts([p(-60, -120), p(900, -120), p(900, 420), p(-60, 420)])} fill="#b7c0ca" /><path d={pts([p(-60, 420), p(900, 420), p(900, 420, -26), p(-60, 420, -26)])} fill="#8e99a6" /><path d={pts([p(900, -120), p(900, 420), p(900, 420, -26), p(900, -120, -26)])} fill="#77828f" />
        {A(12, (i) => A(7, (j) => <path key={`${i}${j}`} d={pts([p(-60 + i * 80, -120 + j * 77), p(-60 + i * 80 + 76, -120 + j * 77), p(-60 + i * 80 + 76, -120 + j * 77 + 73), p(-60 + i * 80, -120 + j * 77 + 73)])} fill={(i * 3 + j * 5) % 4 ? '#c5ccd5' : '#cdd4dc'} />))}
        <g><Box x={-60} y={-120} w={24} d={150} h={300} c="#6b7886" /><Box x={-60} y={130} w={24} d={290} h={300} c="#6b7886" /><path d={pts([p(-44, 30, 0), p(-44, 130, 0), p(-44, 130, 240), p(-44, 30, 240)])} fill="#ffe9a8" /><path d={pts([p(-38, 30 + 0, 0), p(-38, 30 + 50 * (1 - od * 0.92), 0), p(-38, 30 + 50 * (1 - od * 0.92), 240), p(-38, 30, 240)])} fill="#9fd6ee" opacity={0.85} stroke="#fff" strokeWidth={4} /><path d={pts([p(-38, 130, 0), p(-38, 130 - 50 * (1 - od * 0.92), 0), p(-38, 130 - 50 * (1 - od * 0.92), 240), p(-38, 130, 240)])} fill="#9fd6ee" opacity={0.85} stroke="#fff" strokeWidth={4} /><Box x={-60} y={10} z={240} w={34} d={140} h={60} c="#4d5967" /><g transform={m('y', -26, 150, 300)}><circle cx={70} cy={30} r={15} fill={col('#8a5a5a', '#4fe39a', od)} /></g></g>
        {PT.map(([x, y, k], i) => { const q = PT.length - 1 - i, X = x * S - 30, Y = y * S + 38, g = on(q); return {d: x + y, e: <g key={i}><Box x={X} y={Y} z={0} w={S - 4} d={S - 4} h={7} c="#f0b41e" t={col('#f0b41e', '#fff09a', g)} />{k === 's' && A(4, (j) => <Box key={j} x={X + 8} y={Y + 9 + j * 18} z={7} w={S - 20} d={8} h={5} c="#d99a10" t={col('#ffcf4a', '#ffffff', g)} />)}{k === 't' && A(4, (j) => <Box key={j} x={X + 9 + j * 18} y={Y + 8} z={7} w={8} d={S - 20} h={5} c="#d99a10" t={col('#ffcf4a', '#ffffff', g)} />)}{k === 'd' && A(16, (j) => { const [a, b] = p(X + 13 + (j % 4) * 18, Y + 13 + Math.floor(j / 4) * 18, 7); return <g key={j}><ellipse cx={a} cy={b} rx={9} ry={5.5} fill="#b97f08" /><ellipse cx={a} cy={b - 4} rx={8} ry={5} fill={col('#ffcf4a', '#ffffff', g)} /></g>; })}</g>}; }).sort((a, b) => a.d - b.d).map((v) => v.e)}
        <Box x={560} y={-60} w={200} d={56} z={34} h={12} c="#a9673c" /><Box x={570} y={-50} w={14} d={36} h={34} c="#59636f" /><Box x={734} y={-50} w={14} d={36} h={34} c="#59636f" /><Box x={120} y={320} w={70} d={70} h={50} c="#eef1f4" />{A(6, (i) => { const [a, b] = p(155, 355, 50); return <path key={i} d="M0 0Q-34 -70 0 -130Q34 -70 0 0Z" fill={i % 2 ? '#3f9c6b' : '#57b882'} transform={`translate(${a} ${b}) rotate(${-50 + i * 20 + 3 * wave(t, 1, i / 6)})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
