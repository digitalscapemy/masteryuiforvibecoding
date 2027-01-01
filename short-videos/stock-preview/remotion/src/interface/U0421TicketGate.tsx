// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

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

/** pagar tiket stesen dengan lampu anak panah | kepak buka tutup, anak panah mengalir | stesen metro | depan | flat isometrik | hijau, kelabu | atas */
export const U0421TicketGate: React.FC = () => {
  const t = useT();
  const I = mkIso(1010, 330, 1.05), {p, m, Box} = I;
  const gate = (i) => { const q = fr(t - i * 0.33), o = hump(q, 0.1, 0.2, 0.5, 0.62), y = 60 + i * 190; return <g key={i}><Box x={120} y={y} w={380} d={52} h={120} c="#f4f8f8" /><Box x={120} y={y} z={120} w={380} d={52} h={10} c="#2b3a40" />
    <g transform={m('x', 120, y + 52, 120)}><rect x={12} y={30} width={356} height={54} rx={27} fill="#20302f" />{A(8, (k) => { const u = fr(k / 8 + t * 2), g = Math.min(1, u * 6, (1 - u) * 6); return <path key={k} d="M-9 -15L7 0L-9 15H2L18 0L2 -15Z" fill={col('#3c5250', '#3df0a0', 0.35 + 0.65 * o)} opacity={g} transform={`translate(${40 + u * 296} 57)`} />; })}</g>
    <g transform={m('t', 120, y, 130)}><rect x={292} y={9} width={70} height={34} rx={10} fill={col('#3c5250', '#3df0a0', o)} /><circle cx={327} cy={26} r={8 + 14 * fr(t * 3)} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - fr(t * 3)} /></g></g>; };
  const flap = (i) => { const q = fr(t - i * 0.33), o = hump(q, 0.1, 0.2, 0.5, 0.62), y = 60 + i * 190 + 52, L = 66 * (1 - o) + 4; return <g key={i}>{[[y, 1], [y + 138, -1]].map(([yy, s], j) => <path key={j} d={pts([p(300, yy, 34), p(300, yy + s * L, 34), p(300, yy + s * L, 112), p(300, yy, 112)])} fill={col('#ff6f61', '#3df0a0', o)} opacity={0.82} stroke="#fff" strokeWidth={3} />)}</g>; };
  return (
    <AbsoluteFill style={{background: '#dfe7e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#eef4f3,#c9d6d4" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={pts([p(-260, -40), p(860, -40), p(860, 720), p(-260, 720)])} fill="#cfdcda" />{A(9, (i) => <path key={i} d={pts([p(-260 + i * 140, -40), p(-260 + i * 140, 720)], false) + (i < 6 ? pts([p(-260, -40 + i * 152), p(860, -40 + i * 152)], false) : '')} stroke="#b3c5c2" strokeWidth={3} />)}
        <path d={pts([p(-260, 720), p(860, 720), p(860, 720, -30), p(-260, 720, -30)])} fill="#9fb3b0" /><path d={pts([p(860, -40), p(860, 720), p(860, 720, -30), p(860, -40, -30)])} fill="#83999a" />
        {A(7, (i) => <g key={i} transform={m('t', 620, 60 + i * 82)}><rect width={60} height={50} rx={6} fill="#f2c641" /></g>)}
        {[0, 1, 2].map((i) => <path key={i} d={pts([p(120, 124 + i * 190), p(540, 124 + i * 190), p(540, 142 + i * 190), p(120, 142 + i * 190)])} fill="#7e9492" opacity={0.35} />)}
        {gate(0)}{flap(0)}{gate(1)}{flap(1)}{gate(2)}{flap(2)}{gate(3)}
      </svg>
    </AbsoluteFill>
  );
};
