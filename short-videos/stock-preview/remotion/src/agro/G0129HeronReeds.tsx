import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Deco garis: pucung menusuk air, riak bulat sepusat, buluh menegak, emas dan hijau tua. */
export const G0129HeronReeds: React.FC = () => {
  const t = useT(), G = '#e0b65c', D = '#0f3a34', GY = '#b9c6c4', u = (t * 2) % 1, st = gate(u, 0.34, 0.4, 0.44, 0.62), co = gate(u, 0.14, 0.32, 0.335, 0.4), WY = 820;
  const NK = [[640, 470], [760, 400], [700, 300], [800, 220], [880, 200]].map(([x, y], i) => { const a = [[640, 470], [700, 420], [640, 360], [700, 280], [780, 270]][i], b = [[640, 470], [770, 480], [880, 580], [970, 700], [1030, 790]][i]; return [x + (a[0] - x) * co + (b[0] - x) * st, y + (a[1] - y) * co + (b[1] - y) * st]; }), H0 = NK[4], ha = -4 + co * 6 + st * 62;
  const L = (w0: number, c = G) => ({stroke: c, strokeWidth: w0, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
  return (
    <AbsoluteFill style={{background: D}}><Svg>
      <defs>{lg('b', [[0, '#14524a'], [1, '#0a2a28']])}{lg('w', [[0, '#1f6b62'], [1, '#0c312e']])}</defs><rect width={W} height={H} fill="url(#b)" />
      <g transform={`translate(1330 ${WY})`}>{Array.from({length: 15}, (_, i) => <path key={i} d={`M${-90 - i * 46} 0A${90 + i * 46} ${90 + i * 46} 0 0 1 ${90 + i * 46} 0`} {...L(i % 3 ? 3 : 8)} opacity={0.25 + 0.6 * Math.max(0, wave(t, 2, -i / 9))} />)}<path d="M-84 0A84 84 0 0 1 84 0Z" fill={G} /></g>
      {[...Array(13)].map((_, i) => { const x = i < 7 ? 60 + i * 62 : 1420 + (i - 7) * 84, h = 420 + ((i * 97) % 260), s = wave(t, 1, i * 0.09) * 13; return <g key={i}><path d={`M${x} ${WY + 40}Q${x} ${WY - h * 0.5} ${x + s} ${WY - h}`} {...L(7, i % 2 ? G : '#5fa08f')} /><rect transform={`translate(${x + s} ${WY - h}) rotate(${s * 0.4})`} x={-12} y={-90} width={24} height={110} rx={12} fill={i % 2 ? '#8a5a2a' : D} stroke={G} strokeWidth={5} /><path d={`M${x} ${WY - 60}Q${x + 60} ${WY - 200} ${x + 110 + s} ${WY - 210 - (i % 3) * 40}`} {...L(5, i % 2 ? '#5fa08f' : G)} /></g>; })}
      <rect y={WY} width={W} height={H - WY} fill="url(#w)" /><path d={`M0 ${WY}H1920`} {...L(6)} />
      {[0, 1, 2, 3].map((k) => { const q = (u - 0.4 - k * 0.07 + 1) % 1, e = q * 1.25; return e > 1 ? null : <ellipse key={k} cx={1066} cy={WY + 60} rx={30 + e * 620} ry={8 + e * 120} {...L(7 * (1 - e) + 1, k % 2 ? GY : G)} opacity={1 - e} />; })}{[500, 600].map((x, i) => [0, 1].map((k) => { const q = (t * 2 + k * 0.5 + i * 0.25) % 1; return <ellipse key={x + '' + k} cx={x} cy={WY + 90} rx={16 + q * 90} ry={4 + q * 18} {...L(4)} opacity={1 - q} />; }))}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 340 + wave(t, 1, i * 0.2) * 50} ${WY + 150 + (i % 3) * 34}h${120 + i * 20}`} {...L(5, '#5fa08f')} />)}
      <path d={`M510 600L500 ${WY + 90}M580 600L600 ${WY + 90}`} {...L(17, D)} /><path d={`M510 600L500 ${WY + 90}M580 600L600 ${WY + 90}`} {...L(9)} /><path d="M507 700h10M594 700h10" {...L(17)} />
      <path d={tube([640, 480, 740, 540, 640, 620, 480, 640, 330, 700], [60, 80, 70, 54, 8])} fill={GY} stroke={G} strokeWidth={7} /><path d={sm([660, 420, 560, 430, 440, 520, 320, 650, 260, 740, 380, 700, 520, 650, 640, 590, 700, 500])} fill="#7f9a98" stroke={G} strokeWidth={7} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${640 - i * 20} ${470 + i * 26}C${540 - i * 16} ${500 + i * 28} ${440 - i * 16} ${590 + i * 16} ${330 - i * 8} ${690 + i * 6}`} {...L(5, i % 2 ? G : D)} />)}
      <path d={tube(NK.flat(), [52, 36, 30, 26, 27])} fill={GY} stroke={G} strokeWidth={7} /><path d={sm(NK.flat(), false)} {...L(6, D)} strokeDasharray="17 13" />
      <g transform={`translate(${H0[0]} ${H0[1]}) rotate(${ha})`}><path d={sm([-40, -14, -10, -42, 40, -40, 76, -16, 70, 10, 30, 24, -20, 20])} fill={GY} stroke={G} strokeWidth={7} /><path d={`M66 -18L250 ${6}L64 12Z`} fill={G} stroke={D} strokeWidth={4} /><path d="M70 -2L236 6" {...L(4, D)} /><path d="M20 -36C-30 -60 -90 -56 -150 -20C-90 -30 -40 -24 0 -18Z" fill={D} stroke={G} strokeWidth={5} /><circle cx={42} cy={-14} r={9} fill={G} /><circle cx={43} cy={-14} r={4.5} fill={D} /></g>
      {u > 0.4 && u < 0.62 && Array.from({length: 9}, (_, i) => { const q = (u - 0.4) / 0.22, a = -Math.PI * (0.16 + (i / 8) * 0.68), v = 210 + (i % 3) * 70; return <circle key={i} cx={1066 + Math.cos(a) * v * q} cy={WY + 40 + Math.sin(a) * v * q * 1.3 + 260 * q * q} r={11 * (1 - q)} fill={i % 2 ? G : GY} />; })}
      {[0, 1, 2].map((i) => { const q = (t + i / 3) % 1, x = 900 + q * 700 - 100, e = Math.exp(-(((u - 0.42) / 0.05) ** 2)); return <g key={i} transform={`translate(${x} ${WY + 130 + i * 30 + e * 20})`} opacity={0.8 * Math.sin(q * Math.PI)}><path d="M-40 0Q0 -24 36 0Q0 24 -40 0ZM-36 0L-64 -17V17Z" {...L(4.5)} /><circle cx={18} cy={-4} r={3.4} fill={G} /></g>; })}
      <path d="M40 40H1880V1040H40ZM60 60H1860V1020H60Z" {...L(5)} />{[[40, 40], [1880, 40], [40, 1040], [1880, 1040]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${x > 900 ? -1 : 1} ${y > 500 ? -1 : 1})`} d="M0 90A90 90 0 0 0 90 0M0 60A60 60 0 0 0 60 0M0 30A30 30 0 0 0 30 0" {...L(5)} />)}
    </Svg></AbsoluteFill>
  );
};
