// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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

/** tangga kontras daripada pudar ke tajam | bola melompat naik tangga kontras | ruang kosong | isometrik | isometrik | kelabu, kuning | kiri */
export const U0454ContrastSteps: React.FC = () => {
  const t = useT();
  const I = mkIso(1120, 690, 1.05), {p, m, Box} = I, N = 7, q = t * 8, n = Math.min(7, Math.floor(q + 1e-6)), f = q - n;
  const c = (i) => col('#e4e2dc', '#15151a', i / (N - 1)), X = (i) => 420 - i * 110, Z = (i) => 40 + i * 62;
  const hop = (i, f) => { const a = [X(i) + 55, 90, Z(i)], b = [X(i + 1) + 55, 90, Z(i + 1)], e = cl((f - 0.12) / 0.76); return [mx(a[0], b[0], e), 90, mx(a[2], b[2], e) + 4 * 110 * e * (1 - e)]; };
  const out = n === 7, pos = n < 6 ? hop(n, f) : n === 6 ? [X(6) + 55 - 0 * f, 90, Z(6) + 420 * f * f] : [X(0) + 55, 90, Z(0) + 420 * (1 - f) * (1 - f)];
  const [bx, by] = p(...pos), g = n < 6 ? 1 - 4 * cl((f - 0.12) / 0.76) * (1 - cl((f - 0.12) / 0.76)) : n === 6 ? 1 - f : f, op = n === 6 ? 1 - ss(0.5, 0.95, f) : n === 7 ? ss(0.05, 0.5, f) : 1, sq = n < 7 ? 0.2 * pulse(f, 0.06, 0.07) + 0.1 * pulse(f, 0.94, 0.05) : 0.12 * pulse(f, 0.97, 0.05);
  const lit = (i) => (n === i && f < 0.4 ? 1 - f / 0.4 : 0) + ((n === i - 1 || (n === 7 && i === 0)) && f > 0.86 ? (f - 0.86) / 0.14 : 0);
  return (
    <AbsoluteFill style={{background: '#f4f3ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.35" cy="0.3" r="1" c="#ffffff,#f1efe9,#dcd8cc" /><RG id="bl" cx="0.35" cy="0.3" r="0.9" c="#fff4b0,#ffcf2e,#d99a00" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={pts([p(-300, -40), p(620, -40), p(620, 260), p(-300, 260)])} fill="#cfcabc" opacity={0.5} />
        {A(N, (k) => { const i = N - 1 - k; return <g key={i}><Box x={X(i)} y={0} w={110} d={180} h={Z(i)} c={['#e4e2dc', '#c6c4be', '#a3a19d', '#7e7d7b', '#585859', '#35353a', '#15151a'][i]} t={lit(i) > 0 ? col('#e4e2dc', '#ffcf2e', lit(i)) : c(i)} /><g transform={m('t', X(i) + 24, 24, Z(i))}><circle cx={31} cy={110} r={0} /></g><g transform={m('x', X(i), 180, Z(i))}><rect x={22} y={14} width={66} height={11} rx={5} fill="#fff" opacity={0.95} /><rect x={22} y={32} width={42} height={8} rx={4} fill="#fff" opacity={0.7} /></g></g>; })}
        <ellipse cx={p(pos[0], 90, n < 6 ? mx(Z(n), Z(n + 1), f > 0.5 ? 1 : 0) : Z(n === 6 ? 6 : 0))[0]} cy={p(pos[0], 90, n < 6 ? mx(Z(n), Z(n + 1), f > 0.5 ? 1 : 0) : Z(n === 6 ? 6 : 0))[1]} rx={34 * (0.6 + 0.4 * g)} ry={18 * (0.6 + 0.4 * g)} fill="#000" opacity={0.3 * g * op} />
        <g transform={`translate(${bx} ${by}) scale(${1 + sq} ${1 - sq})`} opacity={op}><circle cy={-44} r={44} fill="url(#bl)" /><ellipse cx={-14} cy={-62} rx={12} ry={8} fill="#fff" opacity={0.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
