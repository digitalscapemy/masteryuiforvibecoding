import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
const YR = [2, 0, 2, 8];
const HO = YR.flatMap((d, n) => dig(d, [15, 16, 15, 20][n]).map(([x, y]) => [n * 300 + x * 1.9, y * 2.4]));
const N = HO.length;
/** Penebuk lubang menekan kertas dan lubang bulat membentuk 2028. */
export const N0738HolePunch: React.FC = () => {
  const t = useT();
  const T = md(t + 0.62), q = cl((T - 0.03) / 0.5) * N, k = Math.floor(q), ac = T > 0.03 && T < 0.53, pr = ac ? Math.sin(Math.PI * (q - k)) ** 2 : 0, out = ss(0.86, 0.94, T), inn = ss(0.94, 1, T), p = HO[Math.min(N - 1, k)], rest = ac ? 0 : ss(0.53, 0.58, T) * (1 - ss(0.97, 1, T)), PX = 340, PY = 300, hx = PX + p[0] * (1 - rest) + 1240 * rest, hy = PY + p[1] * (1 - rest) + 430 * rest;
  const sh = T > 0.94 ? (1 - inn) * -900 : -out * 0, sl = T <= 0.94 ? out * 1300 : 0;
  return (
    <AbsoluteFill style={{background: '#e7d6bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0e2cb" /><stop offset="1" stopColor="#d6bf9c" /></linearGradient><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f26a55" /><stop offset="1" stopColor="#b5382c" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f9aa4" /><stop offset="0.4" stopColor="#f2f6f8" /><stop offset="1" stopColor="#7f8a94" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${40 + i * 92}Q700 ${20 + i * 96} 1920 ${50 + i * 90}`} stroke="#c9ae86" strokeWidth={4} fill="none" opacity={0.5} />)}{Array.from({length: 46}, (_, i) => <g key={i}><circle cx={(i * 397) % 1900 + 13} cy={830 + ((i * 89) % 230)} r={17} fill="#8a6a44" opacity={0.25} /><circle cx={(i * 397) % 1900 + 10} cy={826 + ((i * 89) % 230)} r={17} fill={['#fffaf0', '#2f7f8a', '#f2b93c', '#fffaf0'][i % 4]} /></g>)}
<g transform={`translate(${sl * 1.6} ${sh})`}><rect x={PX - 150} y={PY - 150} width={1400} height={690} fill="#8a6a44" opacity={0.3} transform="translate(12 16)" /><rect x={PX - 150} y={PY - 150} width={1400} height={690} fill="#2f7f8a" /><path d={`M${PX - 120} ${PY - 120}H${PX + 1220}V${PY + 510}H${PX - 120}Z`} fill="none" stroke="#fffaf0" strokeWidth={5} opacity={0.5} />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${PX - 130 + (i * 211) % 1340} ${PY - 130 + (i * 97) % 640}l${10 + (i % 4) * 5} ${(i % 3) * 3 - 3}`} stroke="#3f95a0" strokeWidth={4} />)}
  {T < 0.94 && HO.slice(0, ac ? k + (pr > 0.9 || q - k > 0.5 ? 1 : 0) : T < 0.03 ? 0 : N).map(([x, y], i) => <g key={i}><circle cx={PX + x} cy={PY + y} r={19} fill="#f0e2cb" /><path d={`M${PX + x - 19} ${PY + y}A19 19 0 0 1 ${PX + x + 19} ${PY + y}A19 15 0 0 0 ${PX + x - 19} ${PY + y}Z`} fill="#17525a" /><path d={`M${PX + x - 15} ${PY + y + 13}A19 19 0 0 0 ${PX + x + 15} ${PY + y + 13}`} stroke="#8fc6cc" strokeWidth={3} fill="none" /></g>)}</g>
{ac && [0, 1, 2].map((i) => { const u = md(q + i / 3); return <circle key={i} cx={hx + (i - 1) * 60 * u} cy={hy + 40 + u * u * 460} r={17 * (1 - u * 0.3)} fill="#2f7f8a" opacity={1 - u} />; })}
<g transform={`translate(${hx} ${hy})`}><ellipse cx={120} cy={60} rx={210} ry={40} fill="#5c4426" opacity={0.25} /><rect x={-36} y={-130 + pr * 50} width={72} height={126} rx={10} fill="url(#m)" /><circle r={28} fill="none" stroke="#7f8a94" strokeWidth={11} cy={-4 + pr * 4} /><path d={`M-50 -110H330Q356 -110 356 -84V-46H-50Z`} fill="#3a4650" /><g transform={`rotate(${9 - pr * 11} 330 -100)`}><path d="M-70 -190Q-80 -150 -44 -142H340Q366 -146 360 -176L350 -196Q160 -250 -40 -222Q-66 -216 -70 -190Z" fill="url(#h)" /><path d="M-40 -196Q140 -226 320 -184" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} /></g><circle cx={330} cy={-104} r={17} fill="url(#m)" /></g>
      </svg>
    </AbsoluteFill>
  );
};
