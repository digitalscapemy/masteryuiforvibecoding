// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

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

/** perabot maya diletak dalam bilik jaring | sofa turun, jaring jadi pejal | bilik kosong | isometrik | isometrik | pic, teal | kanan */
export const U0420SofaPlacement: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const I = mkIso(720, 430, 1.02), {p, m, Box} = I;
  const it = (i) => { const a = 0.05 + i * 0.12, e = hump(t, a, a + 0.1, 0.84 + i * 0.02, 0.94 + i * 0.02); return {z: 260 * (1 - e), s: hump(t, a + 0.1, a + 0.15, 0.82 + i * 0.02, 0.86 + i * 0.02), o: cl(e * 3)}; };
  const obj = (i, bx, foot) => { const q = it(i); return <g opacity={q.o}>{foot && <path d={pts([p(foot[0], foot[1]), p(foot[0] + foot[2], foot[1]), p(foot[0] + foot[2], foot[1] + foot[3]), p(foot[0], foot[1] + foot[3])])} fill={q.s > 0.5 ? '#7d4a3a' : 'none'} fillOpacity={0.2} stroke="#1a9a92" strokeWidth={4} strokeDasharray="14 10" strokeOpacity={1 - q.s} />}<g opacity={1 - q.s}>{bx.map((b, k) => <Box key={k} {...b} z={(b.z ?? 0) + q.z} t="#5fd6cc22" l="#5fd6cc22" r="#5fd6cc33" st="#128f88" sw={3} />)}</g><g opacity={q.s}>{bx.map((b, k) => <Box key={k} {...b} />)}</g></g>; };
  return (
    <AbsoluteFill style={{background: '#fbd9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.35" cy="0.4" r="0.9" c="#ffeadd,#fbd0b8,#f3b598" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={pts([p(0, 0), p(560, 0), p(560, 560), p(0, 560)])} fill="#fff4ec" /><path d={pts([p(0, 0), p(560, 0), p(560, 0, 340), p(0, 0, 340)])} fill="#ffe0cd" /><path d={pts([p(0, 0), p(0, 560), p(0, 560, 340), p(0, 0, 340)])} fill="#f9cdb4" />
        <path d={pts([p(0, 560), p(560, 560), p(560, 560, -24), p(0, 560, -24)])} fill="#e3a588" /><path d={pts([p(560, 0), p(560, 560), p(560, 560, -24), p(560, 0, -24)])} fill="#cf8b6e" />
        {A(9, (i) => <path key={i} d={pts([p(i * 70, 0), p(i * 70, 560)], false) + pts([p(0, i * 70), p(560, i * 70)], false)} stroke="#1a9a92" strokeWidth={2} opacity={0.35 + 0.3 * pulse(i / 9, fr(t * 2), 0.12)} />)}
        {A(5, (i) => <path key={i} d={pts([p(0, 560, i * 85), p(0, 0, i * 85), p(560, 0, i * 85)], false)} fill="none" stroke="#1a9a92" strokeWidth={2} opacity={0.22} />)}
        <g transform={m('x', 200, 0, 280)}><rect width={170} height={130} fill="#8fd4e6" stroke="#fff" strokeWidth={12} /><path d="M85 0V130M0 65H170" stroke="#fff" strokeWidth={7} /></g>
        {obj(3, [{x: 120, y: 120, w: 340, d: 330, h: 4, c: '#2a9d95'}])}
        {obj(0, [{x: 40, y: 130, w: 46, d: 270, h: 150, c: '#e8704f'}, {x: 40, y: 100, w: 140, d: 40, h: 96, c: '#e8704f'}, {x: 86, y: 140, w: 96, d: 125, h: 64, c: '#f2886a'}, {x: 86, y: 267, w: 96, d: 125, h: 64, c: '#f2886a'}, {x: 40, y: 392, w: 140, d: 40, h: 96, c: '#e8704f'}], [40, 100, 142, 332])}
        {obj(1, [{x: 270, y: 210, w: 14, d: 14, h: 54, c: '#8a5a3a'}, {x: 390, y: 210, w: 14, d: 14, h: 54, c: '#8a5a3a'}, {x: 270, y: 336, w: 14, d: 14, h: 54, c: '#8a5a3a'}, {x: 390, y: 336, w: 14, d: 14, h: 54, c: '#8a5a3a'}, {x: 260, y: 200, w: 154, d: 160, z: 54, h: 14, c: '#c98a58'}, {x: 310, y: 250, w: 40, d: 40, z: 68, h: 34, c: '#1f8f88'}], [260, 200, 154, 160])}
        {obj(2, [{x: 440, y: 40, w: 60, d: 60, h: 10, c: '#3a3f4a'}, {x: 465, y: 65, w: 10, d: 10, z: 10, h: 190, c: '#3a3f4a'}, {x: 430, y: 30, w: 80, d: 80, z: 190, h: 70, c: '#ffd36e'}], [430, 30, 80, 80])}
      </svg>
    </AbsoluteFill>
  );
};
