// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const N = 560, SPH = rg(N, (i) => { const u = i / (N - 1), y = 1 - 2 * u, q = Math.sqrt(1 - y * y), a = u * 11 * TAU; return [300 * q * Math.cos(a), -300 * y + 74 * q * Math.sin(a)]; });
const CUB = (() => { const k = 300, I = (x, y, z) => [(x - y) * 0.866 * k * 0.95, (x + y) * 0.5 * k * 0.95 - z * k * 0.95], V = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]].map((v) => I(v[0] - 0.5, v[1] - 0.5, v[2] - 0.5)), S = [3, 7, 4, 0, 3, 2, 6, 7, 6, 5, 4, 5, 1, 0, 1, 2], L = [0]; for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(V[S[i]][0] - V[S[i - 1]][0], V[S[i]][1] - V[S[i - 1]][1])); return rg(N, (i) => { const s = i / (N - 1) * L[L.length - 1]; let j = 1; while (j < L.length - 1 && L[j] < s) j++; const e = (s - L[j - 1]) / (L[j] - L[j - 1]), a = V[S[j - 1]], b = V[S[j]]; return [lp(a[0], b[0], e), lp(a[1], b[1], e)]; }); })();
const WAV = rg(N, (i) => { const u = i / (N - 1); return [(u - 0.5) * 900, 190 * Math.sin(u * TAU * 5.5) * Math.sin(Math.PI * u)]; }), SH = [SPH, CUB, WAV];
/** satu garis berterusan menjadi sfera, kiub dan gelombang: garis berubah bentuk. */
export const Z0949OneLineMorph: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.06) * 3, k = Math.floor(u), f = u - k, A = SH[k], B = SH[(k + 1) % 3], X = 1210, Y = 540, P = rg(N, (i) => { const v = i / (N - 1), e = ss(0.3 + 0.3 * v, 0.66 + 0.3 * v, f), w = Math.sin(Math.PI * e), q = (k === 1 ? 1 : 0) , a = [A[i][0], A[i][1]], b = [B[i][0], B[i][1]]; return [X + lp(a[0], b[0], e) + 90 * w * Math.sin(v * 15 + 1) + 5 * wave(t, 2, v), Y + lp(a[1], b[1], e) - 90 * w * Math.cos(v * 11) + 5 * wave(t, 2, v + 0.25)]; }), h = P[N - 1], g = P[0];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[1100, 480, 1300]} s={[[0, '#fdf8ec'], [1, '#eee0c6']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(140, (i) => <path key={i} d={`M${hs(i, 1) * W} ${hs(i, 2) * H}l${8 + 16 * hs(i, 3)} ${-5 + 10 * hs(i, 4)}`} stroke="#d9c6a2" strokeWidth={1.6} opacity={0.5} />)}
        <path d={pl(P, 0)} fill="none" stroke="#b99a6c" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={0.2} transform="translate(10 16)" /><path d={`M-20 ${820 + 10 * wave(t, 1)}C300 ${900 + 20 * wave(t, 1, 0.3)} 560 ${700} ${g[0]} ${g[1]}`} fill="none" stroke="#5a3620" strokeWidth={6.5} strokeLinecap="round" /><path d={pl(P, 0)} fill="none" stroke="#5a3620" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${h[0]} ${h[1]}C${h[0] + 260} ${h[1] + 120} ${1700} ${300 + 14 * wave(t, 1, 0.5)} 1940 ${360 + 10 * wave(t, 1, 0.2)}`} fill="none" stroke="#5a3620" strokeWidth={6.5} strokeLinecap="round" />
        {rg(3, (q) => { const v = fr(t * 2 + q / 3), p = P[Math.floor(v * (N - 1))]; return <circle key={q} cx={p[0]} cy={p[1]} r={13} fill="#e0662e" opacity={Math.min(1, v * 12, (1 - v) * 12)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
