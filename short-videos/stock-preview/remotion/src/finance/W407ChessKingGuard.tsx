import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Low-poly: raja gading dikawal bidak; bidak bergerak menutup garis serangan benteng merah. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const U = 86, OX = 1120, OY = 262;
const P = (x: number, y: number, z = 0) => [OX + (x - y) * U * 0.92, OY + (x + y) * U * 0.5 - z];
const LIGHT = Math.atan2(-0.35, -0.94);
type Pal = [number, number, number][];
const IV: Pal = [[88, 84, 108], [190, 178, 168], [255, 246, 224]], RD: Pal = [[74, 10, 26], [186, 38, 44], [255, 134, 96]];
const mix = (p: Pal, k: number) => { const u = Math.min(0.999, Math.max(0, k)) * 2, i = Math.floor(u), f = u - i; return `rgb(${p[i].map((v, n) => Math.round(v + (p[i + 1][n] - v) * f)).join(',')})`; };
/** Badan putar bersegi: profil [jejari, tinggi]. */
const Lathe: React.FC<{x: number; y: number; prof: number[][]; pal: Pal; n?: number; z0?: number; id: string}> = ({x, y, prof, pal, n = 8, z0 = 0}) => {
  const [cx, cy] = P(x, y, z0), out: React.ReactNode[] = [];
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, h0] = prof[k], [r1, h1] = prof[k + 1];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + 0.2, b = ((i + 1) / n) * TAU + 0.2, m = (a + b) / 2; if (Math.sin(m) < -0.35 && h1 > h0 && Math.abs(r1 - r0) < 14) continue;
      const q = (an: number, r: number, h: number) => `${(cx + Math.cos(an) * r).toFixed(1)} ${(cy + Math.sin(an) * r * 0.54 - h).toFixed(1)}`;
      const up = (r0 - r1) / (Math.abs(h1 - h0) + 6), c = 0.44 + 0.42 * Math.cos(m - LIGHT) + Math.max(-0.3, Math.min(0.32, up * 0.35)) + ((i * 7 + k * 3) % 5) * 0.018;
      const col = mix(pal, c); out.push(<path key={`${k}-${i}`} d={`M${q(a, r0, h0)}L${q(b, r0, h0)}L${q(b, r1, h1)}L${q(a, r1, h1)}Z`} fill={col} stroke={col} strokeWidth={0.8} />);
    }
  }
  return <g>{out}</g>;
};
const PAWN = [[34, 0], [36, 10], [26, 20], [16, 34], [12, 66], [21, 72], [13, 78], [22, 92], [23, 106], [14, 120], [0, 124]];
const KING = [[46, 0], [48, 14], [36, 26], [24, 46], [17, 130], [33, 140], [20, 150], [26, 176], [33, 200], [22, 206], [0, 218]];
const ROOK = [[42, 0], [44, 13], [32, 24], [25, 42], [22, 98], [36, 108], [36, 138], [26, 138], [26, 124], [0, 124]];
export const W407ChessKingGuard: React.FC = () => {
  const t = useT(), mv = S((t - 0.28) * 40) * (1 - S((t - 0.84) * 40)), at = S((t - 0.42) * 60) * (1 - S((t - 0.52) * 30)), thr = (1 - S((t - 0.3) * 40)) + S((t - 0.86) * 40);
  const hop = Math.sin(Math.PI * mv) * 46;
  const sq = Array.from({length: 64}, (_, i) => [i % 8, Math.floor(i / 8)]);
  const pcs: [number, number, React.ReactNode][] = [];
  const sh = (x: number, y: number, r: number) => { const [a, b] = P(x, y); return <ellipse key={`s${x}${y}`} cx={a + r * 0.75} cy={b + r * 0.28} rx={r * 1.7} ry={r * 0.66} fill="#050a1c" opacity={0.4} transform={`rotate(12 ${a} ${b})`} />; };
  const add = (x: number, y: number, n: React.ReactNode) => pcs.push([x, y, n]);
  const kx = 5.5, ky = 4.5;
  add(kx, ky, <><Lathe id="k" x={kx} y={ky} prof={KING} pal={IV} n={9} /><g transform={`translate(${P(kx, ky)[0]} ${P(kx, ky)[1] - 216})`}><path d="M-6 0H6V-14H20V-26H6V-42H-6V-26H-20V-14H-6Z" fill="#fff3d8" /><path d="M0 0H6V-14H20V-26H6V-42H0Z" fill="#b9aca4" /></g></>);
  [[4.5, 5.5], [5.5, 5.5], [6.5, 4.5], [6.5, 5.5]].forEach(([x, y], i) => add(x, y, <Lathe id={`p${i}`} x={x} y={y} prof={PAWN} pal={IV} />));
  const gx = 3.5 , gy = 5.5 - mv; add(gx, gy, <Lathe id="g" x={gx} y={gy} z0={hop} prof={PAWN} pal={IV} />);
  const rx = 0.5 + at * 1.5; add(rx, 4.5, <Lathe id="r" x={rx} y={4.5} prof={ROOK} pal={RD} n={10} />); add(5.5, 0.5, <Lathe id="r2" x={5.5} y={0.5 + 0.14 * Math.max(0, wave(t, 2))} prof={ROOK} pal={RD} n={10} />); add(5.5, 2.5, <Lathe id="q2" x={5.5} y={2.5} prof={PAWN} pal={IV} />); add(1.5, 1.5, <Lathe id="q" x={1.5} y={1.5} prof={PAWN} pal={RD} />); add(2.5, 0.5, <Lathe id="q3" x={2.5} y={0.5} prof={PAWN} pal={RD} />);
  pcs.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  const tile = (x: number, y: number) => [P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)].map((p) => p.join(' ')).join('L');
  const e = 0.35, C = [P(-e, 8 + e), P(8 + e, 8 + e), P(8 + e, -e)];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3f5f9e" /><stop offset="0.45" stopColor="#22356a" /><stop offset="1" stopColor="#0a1230" /></linearGradient><linearGradient id="ry" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff5a3c" /><stop offset="1" stopColor="#ff5a3c" stopOpacity="0.15" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 26}, (_, i) => { const x = (i % 9) * 240 - 60, y = Math.floor(i / 9) * 330 - 40, k = 0.04 + 0.05 * (0.5 + 0.5 * wave(t, 1, i * 0.13)); return <path key={i} d={`M${x} ${y}L${x + 240} ${y + 60 + (i % 3) * 40}L${x + 90} ${y + 330}Z`} fill={i % 2 ? '#8fb0ff' : '#000'} opacity={k} />; })}
      <ellipse cx={OX + 30} cy={860} rx={860} ry={170} fill="#050a1c" opacity={0.35} />
      <path d={`M${C[0].join(' ')}L${C[1].join(' ')}V${C[1][1] + 54}L${C[0][0]} ${C[0][1] + 54}Z`} fill="#6b4a5a" /><path d={`M${C[1].join(' ')}L${C[2].join(' ')}V${C[2][1] + 54}L${C[1][0]} ${C[1][1] + 54}Z`} fill="#2d2140" />
      <path d={'M' + [P(-e, -e), P(8 + e, -e), P(8 + e, 8 + e), P(-e, 8 + e)].map((p) => p.join(' ')).join('L') + 'Z'} fill="#8b6470" />
      {sq.map(([x, y]) => <path key={`${x}${y}`} d={`M${tile(x, y)}Z`} fill={(x + y) % 2 ? '#31457f' : '#e8dcc6'} />)}
      {sq.map(([x, y]) => y === 4 && x > 0 && x < 6 ? <path key={x} d={`M${tile(x, y)}Z`} fill={x <= 3 || thr > 0.5 ? '#ff4b32' : '#46c8a0'} opacity={(x > 3 ? 0.22 + 0.4 * thr : 0.4 + 0.2 * wave(t, 4)) * (x > 3 && thr < 0.5 ? 0.7 : 1)} /> : null)}
      {pcs.map(([x, y]) => sh(x, y, 34))}
      {pcs.map(([x, y, n], i) => <g key={i} data-k={x + y}>{n}</g>)}
      {at > 0.02 && <g transform={`translate(${P(2.9, 4.5, 60).join(' ')})`} opacity={at}>{Array.from({length: 9}, (_, i) => <path key={i} transform={`rotate(${i * 40})`} d={`M${26 + at * 26} -4L${62 + at * 40} 0L${26 + at * 26} 4Z`} fill="#ffe2a0" />)}</g>}
    </svg></AbsoluteFill>
  );
};
