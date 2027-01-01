import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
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
const S = 60, N4 = YR.map((d, n) => dig(d, [13, 14, 13, 18][n]).map(([x, y]) => [n * 250 + x * 1.75, y * 2.5]));
const PATH = N4.flatMap((a, n) => a.map(([x, y]) => [x, y, n]));
const C = ['#ef5b5b', '#ffd25a', '#3fb7a6', '#5b86e5', '#fff6e2'];
const P = (x: number, y: number, z = 0) => { const p = iso(x, y, z); return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`; };
const dk: any = {'#ef5b5b': '#b83a3f', '#ffd25a': '#c99a2a', '#3fb7a6': '#23816f', '#5b86e5': '#365bb0', '#fff6e2': '#cdbf9e'};
const Tile = ({x, y, z, c}: any) => { const q = 25; return <><path d={`M${P(x - q, y + q, z)}L${P(x + q, y + q, z)}L${P(x + q, y + q, z - 22)}L${P(x - q, y + q, z - 22)}Z`} fill={dk[c]} /><path d={`M${P(x + q, y - q, z)}L${P(x + q, y + q, z)}L${P(x + q, y + q, z - 22)}L${P(x + q, y - q, z - 22)}Z`} fill={dk[c]} opacity={0.8} /><path d={`M${P(x - q, y - q, z)}L${P(x + q, y - q, z)}L${P(x + q, y + q, z)}L${P(x - q, y + q, z)}Z`} fill={c} /></>; };
const ORD = PATH.map((p, i) => ({x: p[0], y: p[1], i, n: p[2]})).sort((a, b) => a.x + a.y - b.x - b.y);
/** Laluan permainan papan berbentuk 2028 dengan bidak melompat petak ke petak. */
export const N0696BoardGamePath: React.FC = () => {
  const t = useT();
  const pawn = (ph: number) => { const q = md(t + ph) * PATH.length, a = Math.floor(q), v = ss(0.15, 0.85, q - a), A = PATH[a], B = PATH[(a + 1) % PATH.length], far = a === PATH.length - 1; return {x: A[0] + (B[0] - A[0]) * v, y: A[1] + (B[1] - A[1]) * v, z: Math.sin(Math.PI * v) * (far ? 320 : 52), a, v}; };
  const PW = [[pawn(0), '#22345c', '#4a66a8'], [pawn(0.5), '#a8283c', '#f0596a']] as [any, string, string][];
  return (
    <AbsoluteFill style={{background: '#f0b04a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd88a" /><stop offset="1" stopColor="#e8963c" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
<g transform="translate(600 120) scale(1.0)"><g transform="scale(1.02)"><path d={`M${P(-90, -90, 0)}L${P(1020, -90, 0)}L${P(1020, 490, 0)}L${P(-90, 490, 0)}Z`} fill="#8a4a1c" opacity={0.35} transform="translate(0 62)" /><path d={`M${P(-90, 490, 0)}L${P(1020, 490, 0)}L${P(1020, 490, -30)}L${P(-90, 490, -30)}ZM${P(1020, -90, 0)}L${P(1020, 490, 0)}L${P(1020, 490, -30)}L${P(1020, -90, -30)}Z`} fill="#2c6b5c" /><path d={`M${P(-90, -90, 0)}L${P(1020, -90, 0)}L${P(1020, 490, 0)}L${P(-90, 490, 0)}Z`} fill="#4fa58c" /><path d={`M${P(-66, -66, 0)}L${P(996, -66, 0)}L${P(996, 466, 0)}L${P(-66, 466, 0)}Z`} fill="none" stroke="#fff6e2" strokeWidth={6} />
  {Array.from({length: 26}, (_, i) => { const p = iso(-40 + (i * 137) % 1020, -40 + (i * 89) % 490); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={12} ry={6} fill="#5fb89c" />; })}
  {ORD.map(({x, y, i, n}) => { const on = PW.map(([p]) => (p.a === i && p.v < 0.3 ? 1 : 0)).reduce((a, b) => Math.max(a, b), 0), g = pulse(t * 2, i / PATH.length, 0.03); return <g key={i}><Tile x={x} y={y} z={24 - on * 5 + g * 12} c={[C[0], C[1], C[4], C[3]][n]} />{PW.map(([p, d, l], k) => (p.v < 0.5 ? p.a : (p.a + 1) % PATH.length) === i && <g key={k} transform={`translate(${iso(p.x, p.y, 24 + p.z)[0]} ${iso(p.x, p.y, 24 + p.z)[1]}) scale(1.5)`}><ellipse cy={2} rx={19} ry={9} fill={d} /><path d="M-19 0Q-10 -12 -8 -38H8Q10 -12 19 0Q0 12 -19 0Z" fill={d} /><path d="M-19 0Q-10 -12 -8 -38H-2Q-4 -10 -8 5Q-16 4 -19 0Z" fill={l} /><circle cy={-48} r={15} fill={d} /><circle cx={-5} cy={-53} r={6} fill={l} /></g>)}</g>; })}
  {[[985, 20], [-30, 430]].map(([x, y], k) => { const p = iso(x, y, 0), j = Math.abs(wave(t, 2, k * 0.25)) * 26; return <g key={k} transform={`translate(${p[0]} ${p[1] - j})`}><path d="M0 -58L50 -29V29L0 58L-50 29V-29Z" fill="#fff6e2" /><path d="M0 0L50 -29V29L0 58Z" fill="#cdbf9e" /><path d="M0 0L-50 -29V29L0 58Z" fill="#e6d9bb" /><ellipse cy={-29} rx={10} ry={6} fill="#ef5b5b" />{[[-34, -4], [-16, 30]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={6} ry={9} fill="#22345c" />)}{[[14, 22], [26, 6], [38, -8]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={6} ry={9} fill="#22345c" />)}</g>; })}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
