import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Grafik rata: beg bimbit melompat melalui batu loncatan sungai sementara buaya timbul tenggelam mengintai di antaranya. */
const TL = '#0f8f8a', TD = '#0a6b6c', TT = '#36b3a8', Y = '#ffc933', K = '#0b2f33', GN = '#3f7d3a', GD = '#2a5a2e', C = '#fff3d6', r = mulberry32(378);
const RP = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, w: 50 + r() * 130, p: r(), k: 1 + Math.floor(r() * 2)}));
const ST = [[760, 910], [990, 760], [1210, 600], [1420, 440], [1620, 280]];
const Croc: React.FC<{x: number; y: number; s: number; a: number; up: number; jaw: number; bl: number}> = ({x, y, s, a, up, jaw, bl}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
  {[0, 1].map((i) => <ellipse key={i} cx={-60} rx={250 + i * 46} ry={74 + i * 22} fill="none" stroke={TT} strokeWidth={7} opacity={(0.65 - i * 0.25) * (0.4 + 0.6 * up)} />)}
  <g opacity={0.28 + 0.72 * up} transform={`scale(${0.94 + 0.06 * up})`}>
    <path d="M-330 10C-300 -34 -200 -56 -90 -54C-40 -54 0 -50 40 -40L190 -30C222 -26 226 26 190 30L40 40C0 50 -40 54 -90 54C-200 56 -300 40 -330 10Z" fill={GD} transform={`translate(0 ${6 + jaw * 8})`} /><path d="M40 32L190 24C200 20 204 12 204 6L30 6Z" fill="#d9584f" opacity={jaw} />
    <path d={`M-330 0C-300 -44 -200 -62 -90 -60C-40 -60 0 -54 40 -42L188 ${-34 - jaw * 26}C222 ${-32 - jaw * 26} 226 ${16 - jaw * 26} 190 ${20 - jaw * 26}L40 34C0 44 -40 48 -90 48C-200 50 -300 34 -330 0Z`} fill={GN} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${60 + i * 19} ${31 - i * 2 - jaw * i * 4}l8 ${15} 8 ${-16}Z`} fill={C} opacity={0.4 + 0.6 * jaw} />)}
    {[0, 1, 2, 3, 4].map((i) => [-1, 1].map((k) => <path key={`${i}${k}`} d={`M${-280 + i * 44} ${k * 14 - 4}l18 -12 18 12 -18 12Z`} fill="#5fa04c" />))}
    {[-34, 24].map((v) => <g key={v} transform={`translate(-14 ${v})`}><circle r={24} fill="#5fa04c" /><circle r={16} fill={Y} /><ellipse cx={3} rx={5} ry={13 * bl} fill={K} /><rect x={-20} y={-24} width={40} height={24 * (1 - bl) + 5} rx={6} fill={GN} /></g>)}<ellipse cx={184} cy={-18 - jaw * 26} rx={8} ry={5} fill={GD} /><ellipse cx={184} cy={6 - jaw * 26} rx={8} ry={5} fill={GD} /></g></g>;
export const W378CrocRiver: React.FC = () => {
  const t = useT(), NJ = 6, q = t * NJ + 2.75, seg = Math.floor(q) % NJ, f = q % 1, u = Math.min(1, f / 0.62), e = u * u * (3 - 2 * u);
  const pts = [[560, 1180], ...ST, [1840, 90]], A = pts[seg % 7], B = pts[(seg + 1) % 7], bx = A[0] + (B[0] - A[0]) * e, by = A[1] + (B[1] - A[1]) * e, hp = Math.sin(u * Math.PI) * 170, sq = f > 0.62 ? 1 - 0.2 * Math.exp(-(f - 0.62) * 14) * Math.cos((f - 0.62) * 40) : 1 + 0.12 * Math.sin(u * Math.PI);
  return (
    <AbsoluteFill style={{background: TL}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={TL} />
      <path d="M-20 -20H700C560 120 600 280 420 420S180 700 -20 760Z" fill={TD} opacity={0.6} /><path d="M1940 1100H1160C1300 980 1260 860 1460 760S1760 560 1940 520Z" fill={TD} opacity={0.6} />
      {RP.map((w, i) => { const v = (t * w.k + w.p) % 1; return <path key={i} d={`M${w.x - 80 + v * 160} ${w.y + 60 - v * 120}q${w.w / 4} -15 ${w.w / 2} 0t${w.w / 2} 0`} stroke={i % 3 ? TT : '#a9e6da'} strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(v * Math.PI) * 0.7} transform={`rotate(-32 ${w.x} ${w.y})`} />; })}
      {/* buaya */}
      <Croc x={720} y={640} s={1.15} a={24} up={0.62 + 0.38 * wave(t, 1)} jaw={Math.max(0, wave(t, 1)) ** 2} bl={1 - Math.exp(-(((t - 0.62) / 0.014) ** 2))} /><Croc x={1420} y={820} s={1.35} a={-152} up={0.62 + 0.38 * wave(t, 1, 0.55)} jaw={Math.max(0, wave(t, 1, 0.55)) ** 2} bl={1 - Math.exp(-(((t - 0.2) / 0.014) ** 2))} /><Croc x={1180} y={250} s={0.95} a={36} up={0.62 + 0.38 * wave(t, 1, 0.3)} jaw={Math.max(0, wave(t, 1, 0.3)) ** 2} bl={1 - Math.exp(-(((t - 0.42) / 0.014) ** 2))} />
      {/* batu */}
      {ST.map(([x, y], i) => { const hit = (seg % 7) + 1 === i + 1 && f > 0.58 ? Math.exp(-(f - 0.58) * 9) : 0; return <g key={i} transform={`translate(${x} ${y + hit * 9})`}><ellipse cy={30} rx={128 + 9 * wave(t, 3, i * 0.2)} ry={56 + 5 * wave(t, 3, i * 0.2)} fill="none" stroke="#a9e6da" strokeWidth={8} opacity={0.75} />{hit > 0.02 && <ellipse cy={30} rx={128 + (1 - hit) * 90} ry={56 + (1 - hit) * 40} fill="none" stroke={C} strokeWidth={8} opacity={hit} />}<path d="M-108 10C-112 60 112 60 108 10Z" fill="#7d6a58" /><ellipse cy={6} rx={108} ry={44} fill="#b8a489" /><path d="M-78 -6C-50 -26 20 -32 60 -22" stroke="#e3d2b6" strokeWidth={11} strokeLinecap="round" fill="none" /></g>; })}
      {/* beg */}
      <ellipse cx={bx} cy={by + 8} rx={62 - hp * 0.14} ry={22 - hp * 0.05} fill={K} opacity={0.4} />
      <g transform={`translate(${bx} ${by - hp}) rotate(${Math.sin(u * Math.PI) * 16}) scale(${2 - sq} ${sq})`} stroke={K} strokeWidth={8} strokeLinejoin="round"><path d="M-30 -104V-124C-30 -138 30 -138 30 -124V-104" fill="none" strokeWidth={13} /><rect x={-82} y={-106} width={164} height={112} rx={14} fill={Y} /><path d="M-82 -62H82" strokeWidth={6} /><rect x={-14} y={-74} width={28} height={26} rx={5} fill={C} strokeWidth={6} /><path d="M-64 -90H-30" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
      {/* tebing kiri bawah & kanan atas dengan daun */}
      <path d="M340 1100C420 1010 560 1010 700 1100Z" fill="#e8b04a" /><path d="M1700 -20C1720 80 1840 160 1940 170V-20Z" fill="#e8b04a" />{[[90, 1060, 1.4, -10], [250, 1090, 1.1, 20], [1880, 330, 1.1, 200], [60, 90, 1.2, 150]].map(([x, y, s, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 2, i * 0.2)}) scale(${s})`}>{[-56, -26, 4, 34, 62].map((d, k) => <path key={d} transform={`rotate(${d})`} d="M0 0C-30 -60 -26 -150 0 -200C26 -150 30 -60 0 0Z" fill={k % 2 ? GN : GD} />)}</g>)}
    </svg></AbsoluteFill>
  );
};
