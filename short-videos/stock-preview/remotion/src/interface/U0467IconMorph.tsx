// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const NP = 160, SP = [(a) => { const s = Math.sin(a), c = Math.cos(a); return [16 * s ** 3 * 17, -(13 * c - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 17 - 20]; }, (a) => { const n = ((a / TAU * 5) % 1 + 1) % 1, e = Math.abs(n - 0.5) * 2, i = Math.floor(a / TAU * 5), A0 = i * TAU / 5, k = n, p = k < 0.5 ? [A0, 300, A0 + TAU / 10, 125, k * 2] : [A0 + TAU / 10, 125, A0 + TAU / 5, 300, k * 2 - 1]; const P = [p[1] * Math.sin(p[0]), -p[1] * Math.cos(p[0])], Q = [p[3] * Math.sin(p[2]), -p[3] * Math.cos(p[2])]; return [P[0] + (Q[0] - P[0]) * p[4], P[1] + (Q[1] - P[1]) * p[4] + 20]; },
  (a) => { const C = [[-170, 60, 110], [-50, -50, 150], [130, -10, 125], [200, 70, 95]], x = Math.sin(a), y = -Math.cos(a); let r = 60; for (const [cx, cy, R] of C) { const b = x * cx + y * cy, d = b * b - (cx * cx + cy * cy - R * R); if (d > 0) r = Math.max(r, b + Math.sqrt(d)); } const Y = Math.min(165, r * y); return [r * x, Y + 10]; }, (a) => { const u = a / TAU, k = u < 0.5 ? u * 2 : 2 - u * 2, w = Math.sin(Math.PI * k) ** 0.9 * 165, s = u < 0.5 ? 1 : -1, y = -300 + 600 * k; return [s * w * (1 - 0.25 * k) + 40 * Math.sin(k * 3) - 20, y]; }, (a) => [270 * Math.sin(a), -270 * Math.cos(a)]].map((f) => Array.from({length: NP}, (_, i) => f(i / NP * TAU)));

/** satu garis berubah bentuk jadi ikon | garis jadi awan, hati, bintang, daun | ruang kosong | depan | line art | putih, koral | tepi */
export const U0467IconMorph: React.FC = () => {
  const t = useT();
  const M = SP.length, q = t * M, n = Math.floor(q + 1e-6) % M, e = ss(0.45, 1, q - Math.floor(q + 1e-6)), P = A(NP, (i) => [1240 + mx(SP[n][i][0], SP[(n + 1) % M][i][0], e), 540 + mx(SP[n][i][1], SP[(n + 1) % M][i][1], e)]), w = Math.sin(Math.PI * e);
  return (
    <AbsoluteFill style={{background: '#ff7763'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.65" cy="0.5" r="0.8" c="#ff927c,#ff7763,#ee5a4e" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1240} cy={540} r={430 + 16 * wave(t, 5)} fill="#fff" opacity={0.08} /><circle cx={1240} cy={540} r={360} fill="#fff" opacity={0.06} />
        <path d={pts(P.map(([x, y]) => [x + 12, y + 18]))} fill="none" stroke="#b93a30" strokeWidth={22} strokeLinejoin="round" opacity={0.35} /><path d={pts(P)} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={20} strokeLinejoin="round" />
        {A(3, (j) => { const i = Math.floor(fr(t * 2 + j / 3) * NP), z = P[i]; return <circle key={j} cx={z[0]} cy={z[1]} r={17} fill="#ffe08a" />; })}
        {A(12, (i) => { const b = i * TAU / 12 + n, r = 380 + 120 * e; return <circle key={i} cx={1240 + r * Math.cos(b)} cy={540 + r * Math.sin(b)} r={9 * w} fill="#fff" />; })}
        <path d="M0 860H520" stroke="#fff" strokeWidth={0} />
      </svg>
    </AbsoluteFill>
  );
};
