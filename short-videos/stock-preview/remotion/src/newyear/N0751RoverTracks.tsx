import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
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
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const r = mulberry32(751);
const LINE = (() => { const o: number[][] = []; for (let i = 0; i < 20; i++) o.push([-160 + i * 20, 250 + i * 3.4]); YR.forEach((d, n) => { const a = (d === 2 ? dig(2, 90) : d === 0 ? dig(0, 110).concat([dig(0, 1)[0]]).reverse() : dig(8, 150).concat([dig(8, 1)[0]])).map(([x, y]) => [255 + n * 385 + x * 2.5, 200 + y * 3.5]); if (n) { const p = o[o.length - 1], e = a[0]; for (let i = 1; i < 30; i++) { const u = i / 30, s = u * u * (3 - 2 * u); o.push([p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * s]); } } o.push(...a); }); const l = o[o.length - 1]; for (let i = 1; i < 34; i++) o.push([l[0] + i * 18, l[1] + Math.sin(i / 20) * 90]); return o; })();
const M = LINE.length, OF = (k: number) => LINE.map((p, i) => { const a = LINE[Math.max(0, i - 2)], b = LINE[Math.min(M - 1, i + 2)], q = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; return [p[0] + Math.cos(q) * k, p[1] + Math.sin(q) * k]; });
const A1 = OF(-25), A2 = OF(25);
const CR = Array.from({length: 46}, () => [r() * W, r() * H, 10 + r() ** 2.4 * 110]);
const SP = Array.from({length: 260}, () => [r() * W, r() * H, 1 + r() * 3.4, r()]);
/** Rover bulan memandu dan jejak rodanya mencetak 2028 di permukaan bulan. */
export const N0751RoverTracks: React.FC = () => {
  const t = useT();
  const T = md(t + 0.64), h = cl(T / 0.62), k = Math.floor(h * (M - 1)), a = along(LINE, h), b = along(LINE, Math.min(1, h + 0.005)), c = along(LINE, Math.max(0, h - 0.005)), an = (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI, fd = 1 - ss(0.86, 1, T);
  return (
    <AbsoluteFill style={{background: '#8f939c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.3" cy="0.25" r="1"><stop offset="0" stopColor="#c9ccd2" /><stop offset="0.6" stopColor="#9a9ea8" /><stop offset="1" stopColor="#5c606c" /></radialGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5f636f" /><stop offset="1" stopColor="#a9adb7" /></linearGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f86e0" /><stop offset="1" stopColor="#16306e" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{SP.map(([x, y, q, p], i) => <circle key={i} cx={x} cy={y} r={q} fill={p > 0.5 ? '#dfe1e6' : '#6a6e7a'} opacity={0.55} />)}{CR.map(([x, y, q], i) => <g key={i}><circle cx={x + q * 0.06} cy={y + q * 0.06} r={q * 1.08} fill="#dcdfe5" opacity={0.5} /><circle cx={x} cy={y} r={q} fill="url(#c)" opacity={0.85} /></g>)}
{k > 2 && <g opacity={fd} fill="none" strokeLinecap="butt" strokeLinejoin="round"><path d={`M${pt(LINE.slice(0, k + 1))}`} stroke="#b7bac3" strokeWidth={92} opacity={0.55} />{[A1, A2].map((l, i) => <g key={i}><path d={`M${pt(l.slice(0, k + 1))}`} stroke="#e4e6eb" strokeWidth={34} transform="translate(3 4)" opacity={0.7} /><path d={`M${pt(l.slice(0, k + 1))}`} stroke="#4a4e5a" strokeWidth={31} /><path d={`M${pt(l.slice(0, k + 1))}`} stroke="#7d818d" strokeWidth={31} strokeDasharray="6 9" /></g>)}</g>}
{h > 0 && h < 1 && <g transform={`translate(${a[0]} ${a[1]})`}><g transform="translate(26 32)" opacity={0.5}><g transform={`rotate(${an})`}><rect x={-64} y={-46} width={128} height={92} rx={16} fill="#23262f" /></g></g><g transform={`rotate(${an})`}>{[-46, 0, 46].flatMap((x) => [-44, 44].map((y) => <g key={x + '-' + y}><rect x={x - 17} y={y - 11} width={34} height={22} rx={6} fill="#22252e" />{[0, 1, 2].map((q) => <rect key={q} x={x - 15 + md(q / 3 + t * 30) * 28} y={y - 11} width={4} height={22} fill="#6f7482" />)}</g>))}<rect x={-56} y={-32} width={104} height={64} rx={12} fill="#f4f0e4" /><rect x={-50} y={-26} width={60} height={52} rx={6} fill="url(#p)" /><path d="M-30 -26V26M-10 -26V26M-50 0H10" stroke="#a9c4f5" strokeWidth={2.4} /><rect x={18} y={-22} width={26} height={44} rx={6} fill="#e8a23c" /><path d="M48 -14L78 -10V10L48 14Z" fill="#c9ccd4" /><circle cx={66} cy={-20} r={11} fill="#22252e" /><circle cx={69} cy={-20} r={5} fill="#7fd4ff" /><g transform={`rotate(${wave(t, 3) * 40} -44 -44)`}><ellipse cx={-44} cy={-44} rx={22} ry={22} fill="#fff" stroke="#9a9ea8" strokeWidth={4} /><circle cx={-44} cy={-44} r={5} fill="#e0503c" /></g></g></g>}
<path d="M0 0H620Q300 160 0 480Z" fill="#fff" opacity={0.08 + 0.04 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
