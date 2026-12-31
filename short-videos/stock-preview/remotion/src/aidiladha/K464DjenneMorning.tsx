import React from 'react';
import {clamp, f1, H, Lg, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Masjid tanah liat Sahel: rusuk menegak, mercu kon dan kayu toron; bayang toron berputar dan memanjang mengikut matahari. */
const C = '#d39a5c', CL = '#ecc088', CD = '#9a6434';
export const K464DjenneMorning: React.FC = () => {
  const t = useT(), a = wave(t, 1), r = mulberry32(14), dx = -a * 46, dy = 26 + 22 * (1 - a * a);
  const BASE = 860;
  const Rib: React.FC<{x: number; w: number; top: number; p?: number}> = ({x, w, top, p = 0}) => (
    <g><path d={`M${x} ${BASE}L${x + 5} ${top}H${x + w - 5}L${x + w} ${BASE}Z`} fill={CL} /><path d={`M${x + w * (0.5 - a * 0.3)} ${BASE}V${top}H${a > 0 ? x + 5 : x + w - 5}L${a > 0 ? x : x + w} ${BASE}Z`} fill={CD} opacity={0.62 * Math.abs(a)} />{p > 0 && <path d={`M${x - 2} ${top}C${x + w * 0.1} ${top - p * 0.5} ${x + w * 0.36} ${top - p * 0.86} ${x + w / 2} ${top - p}C${x + w * 0.64} ${top - p * 0.86} ${x + w * 0.9} ${top - p * 0.5} ${x + w + 2} ${top}Z`} fill={CL} />}{p > 0 && <path d={`M${x + w / 2} ${top - p}C${x + w * (a > 0 ? 0.36 : 0.64)} ${top - p * 0.86} ${x + w * (a > 0 ? 0.1 : 0.9)} ${top - p * 0.5} ${a > 0 ? x - 2 : x + w + 2} ${top}H${x + w / 2}Z`} fill={CD} opacity={0.6 * Math.abs(a)} />}</g>
  );
  const Toron: React.FC<{x: number; y: number; n: number; g: number}> = ({x, y, n, g}) => <g>{times(n, (i) => <path key={`s${i}`} d={`M${x + i * g} ${y}l${f1(dx)} ${f1(dy)}`} stroke="#6b3f1c" strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" />)}{times(n, (i) => <g key={i}><path d={`M${x + i * g} ${y}l${f1(5 + (i % 2) * 3)} 11`} stroke="#5a3418" strokeWidth={10} strokeLinecap="round" /><circle cx={x + i * g + 6} cy={y + 12} r={5.4} fill="#a87442" /></g>)}</g>;
  const Tower: React.FC<{x: number; w: number; top: number}> = ({x, w, top}) => (
    <g transform={`translate(${x} 0)`}><rect x={-w / 2} y={top} width={w} height={BASE - top} fill={C} />{times(3, (i) => <Rib key={i} x={-w / 2 - 6 + i * ((w - 26) / 2)} w={38} top={top - 6} />)}<path d={`M${-w / 2 - 10} ${top}C${-w * 0.42} ${top - 60} ${-w * 0.3} ${top - 96} ${-w * 0.2} ${top - 104}H${w * 0.2}C${w * 0.3} ${top - 96} ${w * 0.42} ${top - 60} ${w / 2 + 10} ${top}Z`} fill={C} /><Rib x={-26} w={52} top={top - 96} p={104} />{[-1, 1].map((z) => <Rib key={z} x={z * w * 0.42 - 18} w={36} top={top - 6} p={56} />)}<ellipse cy={top - 206} rx={9} ry={12} fill="#fbf3e0" />
      {times(5, (k) => <Toron key={k} x={-w * 0.3} y={top + 40 + k * 76} n={5} g={w * 0.15} />)}{times(3, (k) => <rect key={k} x={-11} y={top + 66 + k * 96} width={22} height={34} rx={6} fill="#4a2a14" />)}</g>
  );
  return (
    <Svg bg="#f3d7a6">
      <defs><Lg id="sk" s={[[0, '#6fa9cf'], [0.5, '#c9dcd4'], [0.8, '#fbdfaa']]} /><Rg id="sn" s={[[0, '#fffbe6'], [0.2, '#fff0b4', 0.8], [1, '#fff0b4', 0]]} /><Lg id="gd" s={[[0, '#dcae70'], [1, '#a8723c']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={f1(960 + a * 760)} cy={f1(210 + a * a * 120)} r={420} fill="url(#sn)" />
      {/* rumah rata di belakang */}
      {times(13, (i) => { const x = i * 156 - 40, h = 110 + ((i * 53) % 70); return <g key={i}><rect x={x} y={790 - h} width={150} height={h + 20} fill={['#dcb47c', '#cfa268', '#e6c290'][i % 3]} /><path d={times(5, (k) => `M${x + 14 + k * 30} ${790 - h}q9 -26 18 0z`).join('')} fill={['#dcb47c', '#cfa268', '#e6c290'][i % 3]} /><rect x={x + 30} y={820 - h} width={18} height={24} fill="#6b4424" /><rect x={x + 96} y={820 - h} width={18} height={24} fill="#6b4424" /></g>; })}
      <path d={`M0 800H${W}V${H}H0Z`} fill="url(#gd)" />
      {/* bayang bangunan di tanah */}
      <path d={`M330 ${BASE}L${f1(330 + dx * 7)} ${f1(BASE + 40 + dy * 2.2)}H${f1(1590 + dx * 7)}L1590 ${BASE}Z`} fill="#6b3f1c" opacity={0.36} />
      <rect x={310} y={520} width={1300} height={BASE - 520} fill={C} />
      {times(21, (i) => <Rib key={i} x={318 + i * 62} w={34} top={500} p={52} />)}{[600, 690].map((y) => <Toron key={y} x={362} y={y} n={21} g={62} />)}
      <Tower x={560} w={170} top={360} /><Tower x={1360} w={170} top={360} /><Tower x={960} w={210} top={300} />
      <path d={`M920 ${BASE}V744Q960 690 1000 744V${BASE}Z`} fill="#3f2310" /><path d={`M930 ${BASE}V750Q960 706 990 750V${BASE}Z`} fill="#7a4a24" /><path d={`M960 720V${BASE}`} stroke="#3f2310" strokeWidth={4} />
      <rect x={270} y={BASE - 14} width={1380} height={34} fill={CL} /><rect x={240} y={BASE + 12} width={1440} height={26} fill={C} /><rect x={240} y={BASE + 34} width={1440} height={7} fill={CD} opacity={0.6} />
      <path d={times(260, () => { const x = 310 + r() * 1300, y = 520 + r() * 330; return `M${f1(x)} ${f1(y)}l${f1(r() * 12 - 6)} ${f1(4 + r() * 10)}`; }).join('')} stroke={CD} strokeOpacity={0.3} strokeWidth={3} strokeLinecap="round" />
      {/* tempayan & tikar di laman */}
      {[[170, 980, 1], [262, 1010, 0.8], [1740, 990, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={dx * 0.7} cy={6} rx={56} ry={11} fill="#5a3418" opacity={0.4} /><path d="M-18 -78H18C14 -62 44 -48 42 -20C40 4 20 6 0 6S-40 4 -42 -20C-44 -48 -14 -62 -18 -78Z" fill="#a8562c" /><path d="M-40 -28Q0 -14 40 -28" stroke="#f3d7a6" strokeWidth={5} strokeDasharray="6 7" fill="none" /></g>)}
      {times(22, (i) => { const u = ((i / 22 + t) % 1), x = u * 2100 - 90, y = 930 + ((i * 71) % 140); return <ellipse key={i} cx={f1(x)} cy={f1(y + 6 * wave(t, 2, i * 0.2))} rx={f1(50 + (i % 4) * 18)} ry={6} fill="#fff0cc" opacity={f1(0.26 * clamp(Math.sin(u * 3.14)) * 100) / 100} />; })}
      <Vig c="#4a2a10" o={0.3} />
    </Svg>
  );
};
