import React from 'react';
import {mulberry32, TAU, useT, W, wave} from '../lib';
import {ease, fr, G, hold, lerp, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(521), IC = seq(38, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.86; return {x: Math.cos(a) * d, y: Math.sin(a) * d, s: 22 + r() * 26, p: r(), a: r() * 90}; }).sort((a, b) => a.y - b.y), MST = seq(16, () => [r(), r(), r()]);
/** Tab ais pemulihan: ketul ais timbul, kabus sejuk, termometer turun. */
export const P0697IceTubRecovery: React.FC = () => {
  const t = useT(), cx = 820, cy = 520, RX = 480, RY = 190, lv = 0.5 + 0.38 * Math.cos(TAU * t), tc = 90 + 330 * lv;
  const Cube = ({s, a}: {s: number; a: number}) => { const P = (i: number, R = 1) => [Math.cos(((i * 60 + a) * Math.PI) / 180) * s * R, Math.sin(((i * 60 + a) * Math.PI) / 180) * s * 0.72 * R]; const V = seq(6, (i) => P(i)), c = [0, -s * 0.12]; return <g strokeLinejoin="round"><path d={pl([V[3], V[4], V[5], c])} fill="#ffffff" /><path d={pl([V[5], V[0], V[1], c])} fill="#bfe6f7" /><path d={pl([V[1], V[2], V[3], c])} fill="#8fcdea" /><path d={pl(V)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} /><path d={`M${V[4][0] * 0.6} ${V[4][1] * 0.75}L${V[4][0] * 0.1 + V[5][0] * 0.4} ${V[5][1] * 0.6}`} stroke="#d9f3fd" strokeWidth={5} strokeLinecap="round" /></g>; };
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#eaf7fd'], [1, '#b3dcef']]} /><G id="tb" a={[0, 0, 1, 0]} s={[[0, '#c9541a'], [0.25, '#ff9a4a'], [0.55, '#f47a2a'], [1, '#a53f10']]} /><G id="wt" a={[0, 0, 1, 1]} s={[[0, '#9fe0f5'], [0.5, '#4db4de'], [1, '#1f7fb5']]} /><G id="ms" r s={[[0, '#fff', 0.8], [1, '#fff', 0]]} /><G id="gl" a={[0, 0, 1, 0]} s={[[0, '#fff', 0.9], [0.3, '#dff2fa', 0.35], [1, '#fff', 0.7]]} /></defs>
      <rect width={W} height={1080} fill="url(#b)" />
      {seq(8, (i) => seq(5, (j) => <rect key={`${i}${j}`} x={i * 250 - 20} y={j * 150 - 20} width={238} height={138} rx={8} fill="#fff" opacity={0.3 + 0.12 * fr(i * 0.37 + j * 0.61)} />))}<rect y={730} width={W} height={350} fill="#d9e6ec" /><rect y={730} width={W} height={10} fill="#fff" />{seq(9, (i) => <path key={i} d={`M${960 + (i - 4) * 210} 740L${960 + (i - 4) * 360} 1080`} stroke="#bccdd6" strokeWidth={4} />)}{[810, 920].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#bccdd6" strokeWidth={4} />)}
      <ellipse cx={cx + 40} cy={960} rx={540} ry={60} fill="#50707f" opacity={0.35} />
      {/* badan tab */}
      <path d={`M${cx - RX} ${cy}C${cx - RX + 10} ${cy + 200} ${cx - 430} 900 ${cx - 400} 920A400 74 0 0 0 ${cx + 400} 920C${cx + 430} 900 ${cx + RX - 10} ${cy + 200} ${cx + RX} ${cy}Z`} fill="url(#tb)" />{[0.35, 0.72].map((k) => <path key={k} d={`M${cx - lerp(RX, 405, k)} ${cy + 400 * k - 10}A${lerp(RX, 405, k)} ${lerp(RY, 78, k)} 0 0 0 ${cx + lerp(RX, 405, k)} ${cy + 400 * k - 10}`} stroke="#7d2e0a" strokeWidth={17} fill="none" opacity={0.35} />)}
      <ellipse cx={cx} cy={cy} rx={RX + 20} ry={RY + 14} fill="#ffc08a" /><ellipse cx={cx} cy={cy + 6} rx={RX - 12} ry={RY - 10} fill="#8a3710" /><ellipse cx={cx} cy={cy + 26} rx={RX - 24} ry={RY - 26} fill="url(#wt)" />
      {seq(4, (i) => { const u = fr(t * 2 + i / 4); return <ellipse key={i} cx={cx + [-120, 160, 20, -240][i]} cy={cy + 30 + [30, -20, 70, -10][i]} rx={120 * u} ry={42 * u} fill="none" stroke="#e9faff" strokeWidth={5 * (1 - u)} opacity={1 - u} />; })}
      {IC.map((c, i) => { const b = 7 * wave(t, 2, c.p), X = cx + c.x * (RX - 70) + 9 * wave(t, 1, c.p), Y = cy + 26 + c.y * (RY - 62); return <g key={i} transform={`translate(${X} ${Y - 10 + b})`}><ellipse cy={c.s * 0.5} rx={c.s * 1.15} ry={c.s * 0.42} fill="#1a6c9c" opacity={0.3} /><g transform={`rotate(${7 * wave(t, 1, c.p + 0.2)})`}><Cube s={c.s} a={c.a} /></g></g>; })}
      <path d={`M${cx - RX + 24} ${cy + 26}A${RX - 24} ${RY - 26} 0 0 0 ${cx + RX - 24} ${cy + 26}A${RX - 8} ${RY - 8} 0 0 1 ${cx - RX + 24} ${cy + 26}Z`} fill="#8a3710" opacity={0} />
      <path d={`M${cx - RX - 20} ${cy}A${RX + 20} ${RY + 14} 0 0 0 ${cx + RX + 20} ${cy}`} stroke="#fff1e2" strokeWidth={10} fill="none" opacity={0.75} strokeDasharray="420 1600" strokeDashoffset={-60} strokeLinecap="round" />
      {MST.map(([a, p, s], i) => { const u = fr(p + t); return <ellipse key={i} cx={cx + (a - 0.5) * 860 + 40 * Math.sin(TAU * (u + s))} cy={cy - 10 - u * 300} rx={90 + 110 * u} ry={36 + 50 * u} fill="url(#ms)" opacity={0.75 * Math.sin(Math.PI * u) ** 1.3} />; })}
      {/* termometer */}
      <g transform="translate(1560 180)"><rect x={-58} y={-60} width={116} height={690} rx={58} fill="#fff" /><rect x={-58} y={-60} width={116} height={690} rx={58} fill="none" stroke="#9fc6d8" strokeWidth={6} /><rect x={-20} y={-20} width={40} height={520} rx={20} fill="#e3eef3" /><circle cy={540} r={56} fill="#e3eef3" /><rect x={-13} y={500 - tc} width={26} height={tc + 30} rx={13} fill="#ff6a3c" /><rect x={-13} y={500 - tc} width={26} height={tc + 30} rx={13} fill="#2f9fe0" opacity={1 - lv} /><circle cy={540} r={45} fill="#ff6a3c" /><circle cy={540} r={45} fill="#2f9fe0" opacity={1 - lv} /><circle cx={-14} cy={524} r={11} fill="#fff" opacity={0.7} />{seq(13, (i) => <path key={i} d={`M32 ${10 + i * 38}h${i % 3 ? 12 : 22}`} stroke="#7da3b3" strokeWidth={5} strokeLinecap="round" />)}</g>
      {/* jam pasir kecil dan tuala */}
      <g transform="translate(1390 850)"><path d="M-110 60V-18Q-110 -50 -78 -50H86Q118 -50 118 -18V60Z" fill="#ff9a4a" /><path d="M-110 60V26H118V60Z" fill="#e0701f" /><path d="M-110 -2H118" stroke="#fff" strokeWidth={12} opacity={0.75} /><ellipse cx={104} cy={-18} rx={16} ry={32} fill="#ffc08a" /><path d="M104 -40Q94 -18 104 2" stroke="#e0701f" strokeWidth={4} fill="none" /></g>
      {(() => { const k = ease(hold(t, 0.02, 0.5, 0.6, 0.98)); return <circle cx={1560} cy={720} r={80 + 20 * k} fill="none" stroke="#2f9fe0" strokeWidth={5} opacity={0.3 * k} />; })()}
    </Sv>
  );
};
