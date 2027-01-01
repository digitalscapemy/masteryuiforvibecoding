import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

/** Setiap faset: [titik kertas rata, titik kasut, warna depan, belakang, terang] */
const A = (x: number, y: number) => [x, y];
const SQ = (u: number, v: number) => [1210 + (u - v) * 330, 250 + (u + v) * 330];
const F: {a: number[][]; b: number[][]; c: string; d: number}[] = [
  {a: [SQ(0, 0), SQ(0.5, 0), SQ(0, 0.5)], b: [A(880, 420), A(1000, 540), A(860, 740)], c: '#b3201f', d: 0},
  {a: [SQ(0.5, 0), SQ(0.5, 0.5), SQ(0, 0.5)], b: [A(1000, 540), A(1060, 760), A(860, 740)], c: '#d8322c', d: 0.05},
  {a: [SQ(0.5, 0), SQ(1, 0), SQ(0.5, 0.5)], b: [A(1000, 540), A(1150, 420), A(1060, 760)], c: '#ef4a3e', d: 0.1},
  {a: [SQ(1, 0), SQ(1, 0.5), SQ(0.5, 0.5)], b: [A(1150, 420), A(1290, 620), A(1060, 760)], c: '#c52a27', d: 0.14},
  {a: [SQ(1, 0.5), SQ(1, 1), SQ(0.5, 0.5)], b: [A(1290, 620), A(1390, 770), A(1060, 760)], c: '#e33c33', d: 0.18},
  {a: [SQ(1, 1), SQ(0.75, 1), SQ(0.75, 0.75)], b: [A(1290, 620), A(1570, 690), A(1390, 770)], c: '#f76a5b', d: 0.24},
  {a: [SQ(1, 1), SQ(0.75, 1), SQ(0.75, 0.75)], b: [A(1570, 690), A(1640, 792), A(1390, 770)], c: '#e5403a', d: 0.25},
  {a: [SQ(0.5, 0.5), SQ(0.75, 0.75), SQ(0.5, 1)], b: [A(1060, 760), A(1390, 770), A(1200, 856)], c: '#ffffff', d: 0.28},
  {a: [SQ(0.75, 0.75), SQ(0.75, 1), SQ(0.5, 1)], b: [A(1390, 770), A(1640, 792), A(1200, 856)], c: '#dfe3ea', d: 0.3},
  {a: [SQ(0, 0.5), SQ(0.5, 0.5), SQ(0, 1)], b: [A(860, 740), A(1060, 760), A(840, 850)], c: '#ffffff', d: 0.32},
  {a: [SQ(0.5, 0.5), SQ(0.5, 1), SQ(0, 1)], b: [A(1060, 760), A(1200, 856), A(840, 850)], c: '#e9ecf1', d: 0.34},
];
/** Helaian kertas merah melipat menjadi kasut origami, kemudian membuka. */
export const P0688OrigamiShoe: React.FC = () => {
  const t = fr(useT() + 0.5), K = (d: number) => ease((t - 0.08 - d * 0.5) / 0.2) * (1 - ease((t - 0.72 - (0.34 - d) * 0.3) / 0.17)), all = K(0.34), fl = 8 * wave(t, 2);
  return (
    <Sv>
      <defs><G id="b" r a={[0.62, 0.45, 0.8]} s={[[0, '#ffffff'], [1, '#dcdfe6']]} /><G id="sh" r s={[[0, '#2b3040', 0.45], [1, '#2b3040', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(9, (i) => <path key={i} d={pl([[i * 260 - 200, 0], [i * 260 - 40, 0], [i * 260 - 520, H], [i * 260 - 680, H]])} fill={i % 2 ? '#fff' : '#cfd4de'} opacity={0.22} />)}
      {/* burung origami kecil latar */}
      {[[250, 250, 1, 0], [520, 420, 0.7, 0.4], [330, 690, 0.85, 0.7]].map(([x, y, s, p], i) => { const w = wave(t, 4, p), X = x + 60 * wave(t, 1, p), Y = y + 26 * wave(t, 1, p + 0.25); return <g key={i} transform={`translate(${X} ${Y}) scale(${s})`}><path d={pl([[0, 0], [70, -10], [30, 34]])} fill="#c52a27" /><path d={pl([[-10, 4], [60, -6], [10, -70 * w - 8]])} fill="#ef4a3e" /><path d={pl([[10, 6], [52, 0], [64, -58 * w]])} fill="#f76a5b" opacity={0.9} /><path d={pl([[0, 0], [-74, -26], [-20, 18]])} fill="#d8322c" /><path d={pl([[60, -6], [110, -34], [76, 12]])} fill="#b3201f" /></g>; })}
      <ellipse cx={lerp(1210, 1250, all)} cy={lerp(930, 886, all)} rx={lerp(300, 470, all)} ry={lerp(40, 34, all)} fill="url(#sh)" />
      {[...F].map((f, i) => ({f, i, k: K(f.d)})).sort((a, b) => a.i - b.i).map(({f, i, k}) => { const arc = Math.sin(Math.PI * k), q = f.a.map((p, j) => { const e = f.b[j]; return [lerp(p[0], e[0], k) + arc * 30 * Math.sin(i * 2.1), lerp(p[1], e[1], k) - arc * (60 + i * 5) + fl * (1 - 0.5 * k)]; }), flip = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]), o0 = (f.a[1][0] - f.a[0][0]) * (f.a[2][1] - f.a[0][1]) - (f.a[1][1] - f.a[0][1]) * (f.a[2][0] - f.a[0][0]), bk = Math.sign(flip) !== Math.sign(o0), base = mix('#e5403a', f.c, clamp(k * 1.5)), c = mix(bk && k < 0.9 ? '#f4f5f8' : base, '#3a0d12', 0.22 * arc * (i % 2 ? 1 : 0.4)); return <g key={i}><path d={pl(q)} fill={c} stroke={c} strokeWidth={1.5} strokeLinejoin="round" /><path d={pl(q)} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.3} /><path d={`M${q[0][0]} ${q[0][1]}L${q[1][0]} ${q[1][1]}`} stroke="#fff" strokeWidth={3} opacity={0.35} /></g>; })}
      {/* tali kertas */}
      <g opacity={clamp(all * 4 - 3)}>{seq(4, (i) => <path key={i} d={pl([[1166 + i * 36, 462 + i * 50 + fl * 0.5], [1180 + i * 36, 480 + i * 50 + fl * 0.5], [1116 + i * 36, 532 + i * 44 + fl * 0.5], [1102 + i * 36, 514 + i * 44 + fl * 0.5]])} fill={i % 2 ? '#fff' : '#eceff4'} />)}</g>
      <path d={`M${W} 0`} opacity={TAU * 0} />
    </Sv>
  );
};
