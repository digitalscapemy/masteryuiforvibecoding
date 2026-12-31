import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mainan kayu: blok isometrik berikon (epal, titisan, kilat, rumah, bas) jatuh menyusun tangga menaik, kemudian runtuh dan kembali. */
const C = 0.866, S = 150, O = {x: 640, y: 700}, r = mulberry32(18);
const P = (x: number, y: number, z: number) => [O.x + (x - y) * C, O.y + (x + y) * 0.5 - z];
const COL = [['#ff9f8a', '#ee6a55', '#c94a3b'], ['#ffd98a', '#f2b244', '#cc8a22'], ['#a5dcb4', '#64b983', '#418f60'], ['#a4cdf0', '#5f9fd6', '#3e7ab0'], ['#f6e2c0', '#e2bf8c', '#bd9560']];
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u; };
// tangga 5 lajur: lajur i setinggi i+1
const BL = Array.from({length: 5}, (_, i) => Array.from({length: i + 1}, (_, j) => ({i, j, k: (i * 2 + j * 3) % 5, ic: j === i ? i : (i + j * 2 + 1) % 5}))).flat().sort((a, b) => a.j - b.j || a.i - b.i).map((b, n) => ({...b, n, sx: (r() - 0.5) * 8, sr: (r() - 0.5) * 60})), N = BL.length;
const ICON = ['M0 -30C6 -44 18 -46 24 -44M0 -26C-34 -44 -52 -8 -34 22C-24 40 -10 36 0 32C10 36 24 40 34 22C52 -8 34 -44 0 -26Z', 'M0 -44C22 -14 32 0 32 16A32 32 0 0 1 -32 16C-32 0 -22 -14 0 -44Z', 'M10 -46L-28 6H-4L-10 46L28 -8H4Z', 'M-40 -2L0 -40L40 -2M-28 -10V38H28V-10M-8 38V12H10V38', 'M-42 26V-22Q-42 -32 -32 -32H32Q42 -32 42 -22V26ZM-42 -4H42M0 -32V-4M-24 26a9 9 0 1 0 .1 0M24 26a9 9 0 1 0 .1 0'];
const pg = (q: number[][]) => q.map((v) => v.map((m) => m.toFixed(1)).join(',')).join(' ');
const Block: React.FC<{x: number; y: number; z: number; k: number; ic: number}> = ({x, y, z, k, ic}) => { const c = COL[k], a = P(x, y + S, z), b = P(x + S, y + S, z), d = P(x + S, y, z), a1 = P(x, y + S, z + S), b1 = P(x + S, y + S, z + S), d1 = P(x + S, y, z + S), e1 = P(x, y, z + S); return <g strokeLinejoin="round">
  <polygon points={pg([a, b, b1, a1])} fill={c[1]} stroke={c[1]} strokeWidth={10} /><polygon points={pg([b, d, d1, b1])} fill={c[2]} stroke={c[2]} strokeWidth={10} /><polygon points={pg([e1, d1, b1, a1])} fill={c[0]} stroke={c[0]} strokeWidth={10} />
  <g transform={`matrix(${C} .5 0 1 ${(a1[0] + b1[0]) / 2} ${(a1[1] + b1[1]) / 2 + S / 2})`}><rect x={-60} y={-60} width={120} height={120} rx={16} fill="#fff4de" /><rect x={-60} y={-60} width={120} height={120} rx={16} fill="none" stroke={c[2]} strokeWidth={6} opacity={0.7} /><path d={ICON[ic]} fill={ic === 3 || ic === 4 ? 'none' : COL[k][1]} stroke={ic === 3 || ic === 4 ? COL[k][2] : COL[k][2]} strokeWidth={8} strokeLinecap="round" transform="scale(.94)" /></g>
  <g transform={`matrix(${C} -.5 0 1 ${(b1[0] + d1[0]) / 2} ${(b1[1] + d1[1]) / 2 + S / 2})`} stroke="#fff" fill="none" opacity={0.3} strokeWidth={5} strokeLinecap="round"><path d="M-56 -44C-20 -52 20 -30 58 -42M-58 -16C-20 -26 10 -4 58 -14M-58 14C-26 4 20 26 58 12M-56 42C-10 32 20 50 56 40" /></g>
  <path d={`M${e1.join(' ')}L${a1.join(' ')}L${b1.join(' ')}L${d1.join(' ')}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" /></g>; };

export const W186ToyBlockSteps: React.FC = () => {
  const t = (useT() + 0.62) % 1, T1 = 0.62;
  return (
    <AbsoluteFill style={{background: '#f4dcc0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe5ea" /><stop offset=".55" stopColor="#e4eee6" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0c896" /><stop offset="1" stopColor="#c98f58" /></linearGradient><radialGradient id="rg"><stop offset="0" stopColor="#fff3dc" /><stop offset="1" stopColor="#f2d6b4" /></radialGradient></defs>
        <rect width={W} height={600} fill="url(#bg)" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 0V600`} stroke="#fff" strokeWidth={26} opacity={0.3} />)}<rect y={560} width={W} height={42} fill="#fff" /><rect y={596} width={W} height={10} fill="#b8a48a" opacity={0.6} />
        {[[260, 170, 1], [620, 110, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 2) * 18} ${y}) scale(${s})`} d="M-120 40C-156 40 -156 -10 -114 -14C-104 -60 -40 -64 -18 -30C6 -58 62 -46 66 -10C108 -14 118 40 82 40Z" fill="#fff" />)}
        <rect y={604} width={W} height={476} fill="url(#fl)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${640 + i * i * 7 + i * 14}H${W}`} stroke="#a8703c" strokeWidth={3 + i * 0.5} opacity={0.35} />)}
        <ellipse cx={1080} cy={890} rx={800} ry={176} fill="#8a5a2c" opacity={0.2} /><ellipse cx={1070} cy={876} rx={800} ry={176} fill="url(#rg)" /><ellipse cx={1070} cy={876} rx={770} ry={164} fill="none" stroke="#e58a6c" strokeWidth={10} strokeDasharray="28 18" />
        {/* bayang + blok */}
        <g transform="translate(330 110) scale(.92)">
          {[0, 1, 2, 3, 4].map((i) => { const x = i * S * 1.02, q = [P(x, S, 0), P(x + S, S, 0), P(x + S + 90, S + 90, 0), P(x + 90, S + 90, 0)]; const on = ss(0.01 + BL.findIndex((b) => b.i === i && b.j === 0) * 0.04, 0.05 + BL.findIndex((b) => b.i === i && b.j === 0) * 0.04, t) * (1 - ss(0.8, 0.86, t)); return <polygon key={i} points={pg(q)} fill="#8a5a2c" opacity={0.3 * on} />; })}
          {[...BL].sort((a, b) => a.i - b.i || a.j - b.j).map((b) => { const a = b.n * (T1 / N), u = ss(a, a + 0.045, t), v = t < a + 0.045 ? 0 : t - a - 0.045, bo = v > 0 && v < 0.05 ? Math.sin((v / 0.05) * Math.PI) * 16 : 0, oa = 0.78 + (N - 1 - b.n) * 0.008, o = ss(oa, oa + 0.09, t); if (u <= 0 || o >= 1) return null; const z = b.j * S * 1.01 + (1 - u * u) * 1000 + bo + o * o * 1100; return <g key={b.n} transform={`translate(${b.sx + o * b.sr} 0)`}><Block x={b.i * S * 1.02} y={0} z={z} k={b.k} ic={b.ic} /></g>; })}
          {BL.map((b) => { const a = b.n * (T1 / N) + 0.045, v = (t - a) / 0.04; if (v <= 0 || v >= 1) return null; const p = P(b.i * S * 1.02 + S / 2, S, b.j * S); return [-1, 1].map((d) => <circle key={`${b.n}${d}`} cx={p[0] + d * (90 + v * 46)} cy={p[1] + 24 - v * 20} r={19 * (1 - v)} fill="#fff8ea" opacity={0.9} />); })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
