import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(421), DR = seq(170, () => ({p: r(), v: 0.82 + r() * 0.36, d: (r() - 0.5) * 2, s: 3 + r() * 8, k: 3 + Math.floor(r() * 2)}));
/** Pili bomba menyembur jalan panas untuk menyejukkan laluan. */
export const P0675HydrantCooldown: React.FC = () => {
  const t = useT(), hx = 560, hy = 640, J = (u: number, v = 1, d = 0) => [hx + 62 + u * 1120 * v, hy - 20 - (560 * v + d * 60) * u + 700 * u * u + d * 20];
  const band = (k: number, w: number) => pl([...seq(24, (i) => { const u = i / 23 * 1.06, q = J(u, 1 + 0.02 * Math.sin(TAU * (3 * t - u * 2 + k)), k * 0.4); return [q[0], q[1] - w * (0.3 + u * 1.5)]; }), ...seq(24, (i) => { const u = (23 - i) / 23 * 1.06, q = J(u, 1 + 0.02 * Math.sin(TAU * (3 * t - u * 2 + k)), k * 0.4); return [q[0], q[1] + w * (0.3 + u * 1.6)]; })]);
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#ffdf9a'], [0.5, '#ffc184'], [0.62, '#f59c7a']]} /><G id="rd" s={[[0, '#a06a6c'], [1, '#54404f']]} /><G id="r" a={[0, 0, 1, 0]} s={[[0, '#8f1420'], [0.3, '#ff5148'], [0.55, '#d92a30'], [1, '#6d0d1b']]} /><linearGradient id="w" gradientUnits="userSpaceOnUse" x1={hx} x2={hx + 1200}><stop offset={0} stopColor="#f2fdff" stopOpacity={0.95} /><stop offset={0.6} stopColor="#8fdcf2" stopOpacity={0.6} /><stop offset={1} stopColor="#cdf3fb" stopOpacity={0.25} /></linearGradient><G id="mi" r s={[[0, '#fff', 0.75], [1, '#fff', 0]]} /><G id="wet" r s={[[0, '#6fb6d0', 0.75], [0.7, '#4f6f8a', 0.5], [1, '#54404f', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1480} cy={230} r={90} fill="#fff6d8" /><circle cx={1480} cy={230} r={180 + 10 * wave(t, 1)} fill="#fff6d8" opacity={0.3} />
      {seq(9, (i) => { const x = i * 230 - 40, h = 260 + 190 * fr(i * 0.618); return <g key={i}><rect x={x} y={680 - h} width={214} height={h} fill={i % 2 ? '#d98474' : '#cb7470'} /><rect x={x - 6} y={680 - h - 14} width={226} height={18} fill="#a95a60" />{seq(4, (a) => seq(Math.floor(h / 82), (b) => <g key={`${a}${b}`}><rect x={x + 18 + a * 48} y={700 - h + b * 78} width={30} height={46} fill={(a * 3 + b * 5 + i) % 7 ? '#7d4657' : '#ffe2a0'} /><rect x={x + 14 + a * 48} y={746 - h + b * 78} width={38} height={6} fill="#f2b59a" /></g>))}</g>; })}
      <path d={`M0 680H${W}V740H0Z`} fill="#e7b79c" /><rect y={738} width={W} height={18} fill="#b9857c" /><rect y={756} width={W} height={324} fill="url(#rd)" />
      {seq(5, (i) => <path key={i} d={`M${140 + i * 430} 900h210l-30 22h-214Z`} fill="#ffe9c4" opacity={0.7} />)}
      {[200, 1040, 1700].map((x, i) => <g key={i}><path d={`M${x - 5} 690V440h10V690Z`} fill="#6d3f4d" />{seq(8, (k) => { const a = k / 8, b = (k + 1.1) / 8, dy = (u: number) => 11 * u * Math.sin(TAU * (u - 2 * t + i * 0.3)); return <path key={k} d={pl([[x + a * 92, 446 + dy(a)], [x + b * 92, 446 + dy(b)], [x + b * 92, 560 + dy(b)], [x + a * 92, 560 + dy(a)]])} fill={k % 4 < 2 ? '#2f86b5' : '#3b97c6'} />; })}</g>)}
      <ellipse cx={1620} cy={930} rx={520} ry={110} fill="url(#wet)" />
      {seq(7, (i) => { const u = fr(t * 3 + i / 7), x = 1340 + (i * 211) % 560; return <ellipse key={i} cx={x} cy={870 + (i * 53) % 130} rx={110 * u} ry={26 * u} fill="none" stroke="#eafaff" strokeWidth={5 * (1 - u)} opacity={1 - u} />; })}
      {/* pelangi halus */}
      {['#ff6f6f', '#ffb14a', '#ffe98a', '#8fe08a', '#6fc4ff', '#b08aff'].map((c, i) => <path key={i} d={`M${760 + i * 15} 720A${430 - i * 15} ${430 - i * 15} 0 0 1 ${1620 - i * 15} 720`} stroke={c} strokeWidth={16} fill="none" opacity={0.17 + 0.05 * wave(t, 2)} />)}
      {[[1, 48], [-0.6, 40], [0.2, 26]].map(([k, w], i) => <path key={i} d={band(k, w)} fill="url(#w)" opacity={[0.5, 0.55, 0.9][i]} />)}
      {seq(5, (i) => <path key={i} d={pl(seq(24, (j) => J(j / 23, 1, (i - 2) * 0.35)), false)} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="60 44" strokeDashoffset={-104 * (9 + i) * t} opacity={0.75} strokeLinecap="round" />)}
      {DR.map((d, i) => { const u = fr(d.p + t * d.k), q = J(u * 1.05, d.v, d.d * 1.6); return q[1] < 960 ? <circle key={i} cx={q[0]} cy={q[1]} r={d.s * (0.5 + u * 0.6)} fill="#eefbff" opacity={0.85} /> : null; })}
      {seq(6, (i) => <ellipse key={i} cx={1500 + i * 70} cy={840 - 30 * (i % 2)} rx={170 + 24 * wave(t, 2, i * 0.2)} ry={90} fill="url(#mi)" opacity={0.55} />)}
      {/* pili */}
      <ellipse cx={hx + 20} cy={900} rx={170} ry={24} fill="#2e1c28" opacity={0.4} />
      <path d={`M${hx - 76} 896V862Q${hx} 846 ${hx + 76} 862V896Q${hx} 914 ${hx - 76} 896Z`} fill="url(#r)" /><path d={`M${hx - 58} 866V${hy - 90}H${hx + 58}V866Q${hx} 880 ${hx - 58} 866Z`} fill="url(#r)" /><path d={`M${hx - 66} ${hy - 86}Q${hx - 62} ${hy - 176} ${hx} ${hy - 184}Q${hx + 62} ${hy - 176} ${hx + 66} ${hy - 86}Z`} fill="url(#r)" /><rect x={hx - 76} y={hy - 96} width={152} height={24} rx={8} fill="#ffcf57" /><rect x={hx - 76} y={hy + 110} width={152} height={20} rx={8} fill="#ffcf57" /><rect x={hx - 17} y={hy - 214} width={34} height={34} rx={6} fill="#ffcf57" />
      <rect x={hx - 98} y={hy - 46} width={44} height={64} rx={10} fill="#a8161f" /><rect x={hx - 112} y={hy - 34} width={18} height={40} rx={5} fill="#ffcf57" /><circle cx={hx} cy={hy + 20} r={38} fill="#a8161f" /><circle cx={hx} cy={hy + 20} r={27} fill="#ffcf57" />{seq(6, (i) => <circle key={i} cx={hx + Math.cos(i / 6 * TAU) * 17} cy={hy + 20 + Math.sin(i / 6 * TAU) * 17} r={4} fill="#8a5a12" />)}
      <rect x={hx + 52} y={hy - 54} width={40} height={72} rx={9} fill="#a8161f" /><ellipse cx={hx + 92} cy={hy - 18} rx={13} ry={36} fill="#ffcf57" /><ellipse cx={hx + 93} cy={hy - 18} rx={7} ry={lerp(22, 26, 0.5 + 0.5 * wave(t, 6))} fill="#eefbff" /><path d={`M${hx - 38} ${hy - 70}V850`} stroke="#ffb3a8" strokeWidth={11} opacity={0.5} strokeLinecap="round" />
    </Sv>
  );
};
