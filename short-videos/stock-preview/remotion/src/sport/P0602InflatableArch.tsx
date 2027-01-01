import React from 'react';
import {H, useT, W, wave} from '../lib';
import {cloth, G, lit, seq, Sv} from './P0601StartCorral';

/** Gerbang penamat kembung di tepi pantai: dinding udara bernafas, tali sauh tegang. */
export const P0602InflatableArch: React.FC = () => {
  const t = useT(), b = wave(t, 2), br = (k: number) => 1 + 0.012 * wave(t, 2, k);
  const R = 400 + 4 * b, r = 262 - 5 * b, cy = 560, arc = (q: number, x = 0) => `M${960 - q + x} 905V${cy}A${q} ${q} 0 0 1 ${960 + q + x} ${cy}V905`;
  return (
    <Sv>
      <defs>
        <G id="k" s={[[0, '#58b7d9'], [0.7, '#c9eee9'], [1, '#fff3d9']]} /><G id="sea" s={[[0, '#2aa6b5'], [1, '#7ddad0']]} /><G id="sand" s={[[0, '#f7dfae'], [1, '#e0b377']]} />
        <linearGradient id="tb" gradientUnits="userSpaceOnUse" x1={500} y1={150} x2={1450} y2={930}><stop offset={0} stopColor="#ff9a7c" /><stop offset={0.5} stopColor="#f4573f" /><stop offset={1} stopColor="#b52f31" /></linearGradient>
      </defs>
      <rect width={W} height={700} fill="url(#k)" />
      {[[260, 190, 1], [1560, 130, 1.3], [1250, 300, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><ellipse rx={120} ry={22} /><circle cx={-40} cy={-16} r={36} /><circle cx={20} cy={-28} r={50} /><circle cx={70} cy={-10} r={28} /></g>)}
      <rect y={610} width={W} height={170} fill="url(#sea)" />
      {seq(5, (i) => <path key={i} d={`M-80 ${640 + i * 26}${seq(14, () => 'q40 -9 80 0t80 0').join('')}`} transform={`translate(${((i % 2 ? t : 1 - t) * 160) - 80} ${3 * wave(t, 2, i / 5)})`} stroke="#eafff8" strokeWidth={2 + i * 0.7} fill="none" opacity={0.35 + i * 0.1} />)}
      <path d={`M0 ${770 + 6 * wave(t, 1)}Q480 ${742 + 10 * wave(t, 1, 0.3)} 960 ${768}T1920 ${762 + 8 * wave(t, 1, 0.5)}V1080H0Z`} fill="#fdf6e3" />
      <path d={`M0 ${786}Q480 ${760} 960 784T1920 778V1080H0Z`} fill="url(#sand)" />
      <path d="M840 785L1080 785L1560 1080H360Z" fill="#efe5d3" /><path d="M852 785L1068 785L1500 1080H420Z" fill="#5c6e82" />
      {seq(2, (k) => seq(14, (i) => <path key={`${k}${i}`} d={`M${605 + i * 51 - k * 6} ${905 + k * 16}h51l3 16h-52Z`} fill={(i + k) % 2 ? '#fff' : '#20303f'} />))}
      <ellipse cx={960} cy={915} rx={470} ry={18} fill="#3d3a3a" opacity={0.28} />
      {/* tali sauh */}
      {[[-1, 575, 420, 250, 930], [1, 1345, 420, 1670, 930], [-1, 690, 250, 400, 830], [1, 1230, 250, 1520, 830]].map(([d, x, y, X, Y], i) => <g key={i}><path d={`M${x} ${y}Q${(x + X) / 2 - d * (8 + 7 * wave(t, 2, i * 0.2))} ${(y + Y) / 2 + 14 - 6 * b} ${X} ${Y}`} stroke="#fff" strokeWidth={4} fill="none" /><path d={`M${X - 8} ${Y - 14}l16 0l-4 26h-8Z`} fill="#37474f" /></g>)}
      <path d={`${arc(R)}H${960 + r}V${cy}A${r} ${r} 0 0 0 ${960 - r} ${cy}V905Z`} fill="url(#tb)" />
      {/* lipatan ruang udara */}
      {seq(15, (i) => { const a = Math.PI * (i / 14), c = Math.cos(a), s = Math.sin(a); return <path key={i} d={`M${960 - c * r} ${cy - s * r}Q${960 - c * (R + r) / 2 + s * 14} ${cy - s * (R + r) / 2 + c * 14} ${960 - c * R} ${cy - s * R}`} stroke="#8e1f27" strokeWidth={4} opacity={0.45} fill="none" />; })}
      {[640, 730, 820].map((y, i) => [0, 1].map((d) => <path key={`${i}${d}`} d={d ? `M${960 + r} ${y}q${(R - r) / 2} 16 ${R - r} 0` : `M${960 - R} ${y}q${(R - r) / 2} 16 ${R - r} 0`} stroke="#8e1f27" strokeWidth={4} opacity={0.45} fill="none" />))}
      <path d={arc(R - 34)} stroke="#ffd2c0" strokeWidth={14} opacity={0.55} fill="none" strokeLinecap="round" /><path d={arc(r + 16)} stroke="#7d1a24" strokeWidth={18} opacity={0.3} fill="none" />
      <path d={`M${960 - R * 0.62} ${cy - R * 0.5}A${R * 0.8} ${R * 0.8} 0 0 1 ${960 + R * 0.62} ${cy - R * 0.5}`} stroke="#fff" strokeWidth={62 * br(0.2)} strokeLinecap="round" fill="none" opacity={0.95} />
      {seq(7, (i) => { const a = Math.PI * (0.27 + i * 0.0767); return <circle key={i} cx={960 - Math.cos(a) * R * 0.8} cy={cy + 2 - Math.sin(a) * R * 0.795} r={12 + 3 * wave(t, 2, -i / 7)} fill={i % 2 ? '#f4573f' : '#1f9fb0'} />; })}
      {/* kipas peniup */}
      <g transform="translate(1440 872)"><path d="M-80 6Q-40 -16 -8 -4L-8 22Q-40 24 -80 30Z" fill="#c43b34" /><rect x={-10} y={-34} width={84} height={72} rx={12} fill="#f3c33c" /><circle cx={32} cy={2} r={27} fill="#26323b" /><g transform={`rotate(${t * 360 * 12} 32 2)`}>{seq(4, (i) => <path key={i} d="M32 2q14 -6 20 -18q6 14 -20 18" transform={`rotate(${i * 90} 32 2)`} fill="#9fb2bd" />)}</g></g>
      {[[190, 1], [1735, -1]].map(([x, d], i) => <g key={i}><rect x={x - 4} y={430} width={8} height={440} fill="#fff" />{cloth(x, 440, d * 150, 250, t, {amp: 15, ph: i * 0.4, tip: 0.8}).map(([p, l], j) => <g key={j}><path d={p} fill={i ? '#1f9fb0' : '#ffbf45'} /><path d={p} {...lit(l, 0.2)} /></g>)}</g>)}
    </Sv>
  );
};
