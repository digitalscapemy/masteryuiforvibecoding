import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {along, cl, fr, row, Svg} from './N0401Kit';

/** Gelung sulam kayu: bunga api dijahit dari pusat keluar + 2028 jahitan satin; jarum menarik benang; jahitan dibuka semula di hujung. */
const r0 = mulberry32(9), X = 1290, Y = 540, R = 450;
type S = [number, number, number, number, string, number];
const A: S[] = [];
{ const C = ['#c8323c', '#2f5fae', '#e0a02c', '#2f8a6a'];
  for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24, L = i % 2 ? 400 : 330; for (let d = 205; d < L - 22; d += 38) A.push([X + d * Math.cos(a), Y + d * Math.sin(a), X + (d + 27) * Math.cos(a), Y + (d + 27) * Math.sin(a), C[i % 3], 0.3 + 0.28 * ((d - 205) / 200) + 0.006 * (i % 4)]); for (let k = 0; k < 4; k++) { const b = (k * Math.PI) / 4, q = L + 2; A.push([X + q * Math.cos(a) - 13 * Math.cos(b), Y + q * Math.sin(a) - 13 * Math.sin(b), X + q * Math.cos(a) + 13 * Math.cos(b), Y + q * Math.sin(a) + 13 * Math.sin(b), C[(i + 1) % 4], 0.56 + i * 0.003 + k * 0.001]); } }
  row('R', '2028', X, Y - 56, 70, 112, 26).forEach((g, j) => { const n = 46, p = along(g.d, n); for (let i = 0; i < n; i++) { const q = p[Math.min(n - 1, i + 1)], o = p[Math.max(0, i - 1)], a = Math.atan2(q[1] - o[1], q[0] - o[0]) + Math.PI / 2 - 0.25; A.push([p[i][0] - 11 * Math.cos(a), p[i][1] - 11 * Math.sin(a), p[i][0] + 11 * Math.cos(a), p[i][1] + 11 * Math.sin(a), '#1f2f5c', 0.04 + j * 0.055 + (i / n) * 0.05]); } });
}
A.sort((p, q) => p[5] - q[5]);
const WV = Array.from({length: 74}, (_, i) => r0());
export const N0521StitchedBurst: React.FC = () => {
  const t = fr(useT() + 0.72), un = cl((t - 0.86) / 0.11), vis = (s: S) => s[5] < t && s[5] > un * 0.64, last = A.filter((s) => s[5] < t).pop(), go = cl((t - 0.66) / 0.08), nx = last ? last[2] : X, ny = last ? last[3] : Y, N: [number, number] = t < 0.04 ? [X + 700 * (1 - t / 0.04), Y - 300] : go > 0 ? [nx + 700 * go * go, ny + 160 * go] : [nx, ny];
  return (
    <Svg bg="#8f6a48">
      <defs><pattern id="ln" width={12} height={12} patternUnits="userSpaceOnUse"><rect width={12} height={12} fill="#efe5d2" /><path d="M0 3H12M0 9H12" stroke="#dccdb0" strokeWidth={2.4} /><path d="M3 0V12M9 0V12" stroke="#fbf5e8" strokeWidth={2} /><path d="M0 0H3V3H0ZM6 6H9V9H6Z" fill="#d2c1a2" opacity={0.6} /></pattern><clipPath id="c"><circle cx={X} cy={Y} r={R} /></clipPath></defs>
      {WV.map((w, i) => <path key={i} d={`M0 ${i * 15}Q700 ${i * 15 + 8 * w} 1920 ${i * 15 - 6 * w}`} stroke={i % 2 ? '#7c5a3b' : '#a27c56'} strokeWidth={3 + 5 * w} fill="none" opacity={0.5} />)}
      <circle cx={X + 14} cy={Y + 22} r={R + 52} fill="#2c1a0c" opacity={0.35} /><path d={`M${X - 520} ${Y - 330}Q${X - 640} 120 ${X - 300} 20H${X + 500}Q${X + 660} 300 ${X + 600} 620Q${X + 560} 980 ${X + 200} 1070H${X - 340}Q${X - 620} 900 ${X - 540} 620Z`} fill="url(#ln)" stroke="#cdbb98" strokeWidth={3} />
      <circle cx={X} cy={Y} r={R} fill="url(#ln)" /><circle cx={X} cy={Y} r={R + 18} fill="none" stroke="#b9823f" strokeWidth={36} /><circle cx={X} cy={Y} r={R + 32} fill="none" stroke="#8a5a24" strokeWidth={6} /><circle cx={X - 3} cy={Y - 4} r={R + 20} fill="none" stroke="#e2b270" strokeWidth={8} /><circle cx={X} cy={Y} r={R} fill="none" stroke="#5f3c16" strokeOpacity={0.5} strokeWidth={5} /><rect x={X - 36} y={Y - R - 74} width={72} height={34} rx={8} fill="#d9b04a" stroke="#8a6a1c" strokeWidth={4} /><path d={`M${X - 60} ${Y - R - 57}H${X + 60}`} stroke="#b08a2c" strokeWidth={12} strokeLinecap="round" />
      <g strokeLinecap="round" clipPath="url(#c)">{A.map((s, i) => vis(s) && <g key={i}><path d={`M${s[0] + 2} ${s[1] + 4}L${s[2] + 2} ${s[3] + 4}`} stroke="#6b5636" strokeOpacity={0.35} strokeWidth={9} /><path d={`M${s[0]} ${s[1]}L${s[2]} ${s[3]}`} stroke={s[4]} strokeWidth={8.5} /><path d={`M${s[0] - 1} ${s[1] - 2}L${s[2] - 1} ${s[3] - 2}`} stroke="#fff" strokeOpacity={0.28 + 0.16 * wave(t, 3, i * 0.021)} strokeWidth={2.4} /></g>)}</g>
      {/* gelendong benang di kiri */}{[['#c8323c', 250, 300], ['#2f5fae', 330, 620], ['#e0a02c', 210, 880]].map(([c, x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${[-20, 14, -8][i] + 3 * wave(t, 1, i * 0.3)})`}><rect x={-60} y={-66} width={120} height={148} rx={10} fill="#2c1a0c" opacity={0.3} /><rect x={-52} y={-50} width={104} height={100} fill={c as string} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M-52 ${-44 + k * 11}L52 ${-38 + k * 11}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={3} />)}<rect x={-66} y={-74} width={132} height={26} rx={10} fill="#e8c48a" stroke="#a87c40" strokeWidth={3} /><rect x={-66} y={48} width={132} height={26} rx={10} fill="#e8c48a" stroke="#a87c40" strokeWidth={3} /></g>)}
      {t < 0.745 && last && <g><path d={`M${nx} ${ny}Q${(nx + N[0]) / 2 + 60} ${ny - 150 + 20 * wave(t, 8)} ${N[0] + 92} ${N[1] - 120}`} stroke={last[4]} strokeWidth={5} fill="none" strokeLinecap="round" opacity={go > 0.7 ? (1 - go) / 0.3 : 1} /><g transform={`translate(${N[0]} ${N[1] - 18 * Math.abs(wave(t, 46))}) rotate(-52)`}><path d="M0 8L150 14" stroke="#2c1a0c" strokeOpacity={0.3} strokeWidth={9} /><path d="M0 0L30 -5H146Q160 0 146 5H30Z" fill="#e3e8f0" stroke="#7b8494" strokeWidth={2} /><ellipse cx={140} cy={0} rx={9} ry={2} fill="#5a6272" /></g></g>}
    </Svg>
  );
};
