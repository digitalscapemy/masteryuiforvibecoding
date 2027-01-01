// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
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

/** pelayan nipis meluncur masuk ke rak | unit masuk, lampu hijau menyala | bilik putih | tiga suku | isometrik | kelabu, hijau | kiri */
export const U0501SledSlideIn: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const I = mkIso(1180, 470, 1.15), {p, m, Box} = I, N = 9, D = 230, WW = 250, uh = 40;
  const o = (i) => { const a = 0.04 + i * 0.05; return {k: i % 3 === 1 ? 0 : 1 - ss(a, a + 0.13, t) + ss(0.8 + (N - i) * 0.008, 0.9 + (N - i) * 0.008, t), on: i % 3 === 1 ? 1 : hump(t, a + 0.13, a + 0.16, 0.78, 0.8)}; };
  const unit = (i, y, on) => { const z = 30 + i * (uh + 6); return <g key={i}><Box x={12} y={y} z={z} w={WW - 24} d={D - 10} h={uh} c="#4a5563" l="#2c3440" /><g transform={m('x', 12, y + D - 10, z + uh)}><rect x={6} y={6} width={WW - 36} height={uh - 12} rx={4} fill="#3a4452" />{A(7, (j) => <rect key={j} x={16 + j * 14} y={12} width={8} height={uh - 24} rx={2} fill="#1b212a" />)}<rect x={126} y={uh / 2 - 3} width={46} height={6} rx={3} fill="#6b7787" />{[0, 1, 2].map((j) => <circle key={j} cx={184 + j * 11} cy={uh / 2} r={4} fill={col('#59636f', j === 2 ? '#ffc24a' : '#3df08f', on * (0.65 + 0.35 * wave(t, 6 + j * 2, i * 0.3)))} />)}</g></g>; };
  const post = (x, y) => <Box x={x} y={y} z={0} w={12} d={12} h={470} c="#c3cdd6" />;
  return (
    <AbsoluteFill style={{background: '#eef2f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.45" r="0.8" c="#ffffff,#eef2f4,#cbd5dd" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g stroke="#c3cdd6" strokeWidth={2}>{A(13, (i) => <path key={i} d={pts([p(-420 + i * 90, -260), p(-420 + i * 90, 700)], false) + pts([p(-420, -260 + i * 80), p(660, -260 + i * 80)], false)} opacity={0.5} />)}</g>
        <path d={pts([p(-30, 0), p(WW + 50, 0), p(WW + 50, 660), p(-30, 660)])} fill="#9fb0bd" opacity={0.25} />
        <Box x={-12} y={-12} z={-14} w={WW + 24} d={D + 24} h={16} c="#8b98a5" />{post(0, 0)}{post(WW - 12, 0)}<path d={pts([p(0, 0, 0), p(WW, 0, 0), p(WW, 0, 470), p(0, 0, 470)])} fill="#dbe3e9" /><path d={pts([p(0, 0, 0), p(0, D, 0), p(0, D, 470), p(0, 0, 470)])} fill="#c5d0d9" />
        {A(N, (i) => { const q = o(i); return q.k < 0.02 ? unit(i, 5, q.on) : null; })}{post(0, D - 12)}{post(WW - 12, D - 12)}<Box x={-6} y={-6} z={466} w={WW + 12} d={D + 12} h={16} c="#e6ecf0" />
        {A(N, (i) => { const q = o(i), y = 5 + q.k * 330; return q.k >= 0.02 ? <g key={i}><path d={pts([p(12, y, 0), p(WW - 12, y, 0), p(WW - 12, y + D - 10, 0), p(12, y + D - 10, 0)])} fill="#4a5563" opacity={0.1 * q.k} />{unit(i, y, q.on)}</g> : null; })}
      </svg>
    </AbsoluteFill>
  );
};
