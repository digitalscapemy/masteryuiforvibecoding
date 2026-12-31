import React from 'react';
import {f1, H, mod, mulberry32, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Warli: lembu daripada dua segi tiga berjalan sepanjang pusaran menuju pusat; jejak titik putih mengiringi, tanah merah bertekstur. */
const CX = 960, CY = 560, TURN = 2.6, N = 42;
const pos = (u: number): [number, number, number, number] => { const a = u * TURN * TAU - 0.6, R = 880 - 640 * u, x = CX + R * 1.12 * Math.cos(a), y = CY + R * 0.68 * Math.sin(a), b = (u + 0.002) * TURN * TAU - 0.6, R2 = 880 - 640 * (u + 0.002); return [x, y, Math.atan2(CY + R2 * 0.68 * Math.sin(b) - y, CX + R2 * 1.12 * Math.cos(b) - x), R]; };
const Cow: React.FC<{p: number; h: number}> = ({p, h}) => {
  const s = 9 * Math.sin(TAU * p);
  return (
    <g stroke="#f7efe2" strokeWidth={4.4} strokeLinecap="round" strokeLinejoin="round" fill="#f7efe2">
      <path d="M-46 -30L-4 -20L-44 -2ZM-4 -20L34 -34L36 -6Z" /><path d={`M-42 -4L${f1(-44 + s)} 30M-34 -8L${f1(-32 - s)} 30M28 -10L${f1(26 + s)} 30M35 -8L${f1(38 - s)} 30`} fill="none" /><path d="M35 -30L58 -34L46 -18Z" /><path d={h ? 'M44 -34C38 -56 54 -66 66 -62M50 -36C58 -52 70 -52 76 -44' : 'M44 -34L38 -52M50 -36L54 -54'} fill="none" /><path d={`M-46 -28Q-60 -20 ${f1(-58 + s * 0.6)} 2`} fill="none" />
    </g>
  );
};
export const K448WarliHerd: React.FC = () => {
  const t = useT(), r = mulberry32(31);
  return (
    <Svg bg="#8a3d22">
      <defs><Rg id="wl" cx={0.5} cy={0.5} r={0.75} s={[[0, '#a84f2e'], [0.6, '#8c3e23'], [1, '#662812']]} /></defs>
      <rect width={W} height={H} fill="url(#wl)" />
      {times(5, (k) => <path key={k} d={times(260, () => { const x = r() * W, y = r() * H, a = r() * 6.3, l = 5 + r() * 22; return `M${f1(x)} ${f1(y)}l${f1(l * Math.cos(a))} ${f1(l * Math.sin(a))}`; }).join('')} stroke={['#5a200e', '#c4683f', '#6f2c16', '#d98a5c', '#4a180a'][k]} strokeOpacity={0.24} strokeWidth={2 + k * 0.5} strokeLinecap="round" />)}
      {/* laluan titik */}
      <path d={'M' + times(360, (i) => { const [x, y] = pos(-0.06 + (i / 359) * 1.02); return `${f1(x)} ${f1(y + 34)}`; }).join('L')} fill="none" stroke="#f7efe2" strokeOpacity={0.75} strokeWidth={5} strokeDasharray="0.1 20" strokeLinecap="round" />
      {times(N, (i) => { const u = mod((i + t * 2) / N) * 1.04 - 0.06, [x, y, a, R] = pos(u), s = (0.62 + (R / 880) * 0.72) * Math.min(1, (0.98 - u) / 0.05), up = Math.cos(a) >= 0 ? 1 : -1; if (s <= 0.02) return null; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((up > 0 ? a : a + Math.PI) * 57.2958)}) scale(${f1(up * s * 100) / 100} ${f1(s * 100) / 100})`}><Cow p={t * 8 + (i % 2) * 0.5} h={i % 2} /></g>; })}
      {/* pokok di penjuru */}
      {[[110, 1020, 1], [120, 250, 1]].map(([x, y, f], i) => <g key={i} transform={`translate(${x} ${y}) scale(${f} 1) scale(${i ? 0.8 : 1})`} fill="none" stroke="#f7efe2" strokeWidth={4} strokeLinecap="round"><path d="M0 40V-150" strokeWidth={7} />{times(9, (k) => { const s = 3 * wave(t, 1, k * 0.09 + i * 0.2), L = 78 - k * 6; return <g key={k}><path d={`M0 ${-20 - k * 15}Q${L * 0.5} ${f1(-36 - k * 15 + s)} ${L} ${f1(-58 - k * 15 + s * 2)}M0 ${-20 - k * 15}Q${-L * 0.5} ${f1(-36 - k * 15 - s)} ${-L} ${f1(-58 - k * 15 - s * 2)}`} />{times(4, (m) => { const u = (m + 1) / 4.6; return <path key={m} d={`M${f1(L * u)} ${f1(-20 - k * 15 - 38 * u * u + s * u * 2)}l5 -13M${f1(-L * u)} ${f1(-20 - k * 15 - 38 * u * u - s * u * 2)}l-5 -13`} strokeWidth={3} />; })}</g>; })}</g>)}
      <Vig c="#2c0d04" o={0.5} />
    </Svg>
  );
};
