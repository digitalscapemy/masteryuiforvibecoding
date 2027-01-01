import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, Sv} from './P0601StartCorral';

const INK = '#1d2540', r = mulberry32(101), N = 30;
const SY = (k: number) => 1120 - 780 * (1 - (1 - k) ** 1.75), SX = (k: number) => 1180 + 90 * k, SWD = (k: number) => lerp(520, 74, 1 - (1 - k) ** 1.6);
const pineC = seq(5, () => seq(5, () => r()));
/** Tangga batu seribu anak tangga berobor, gaya ukiyo-e. */
export const P0624TempleStairRace: React.FC = () => {
  const t = useT();
  const cloud = (x: number, y: number, s: number, p: number) => { const X = x + 46 * wave(t, 1, p); return <g stroke={INK} strokeWidth={3}><path d={`M${X} ${y}h${420 * s}a24 24 0 0 1 0 48h${-90 * s}a22 22 0 0 1 0 44h${-260 * s}a22 22 0 0 1 -6 -44h${-60 * s}a24 24 0 0 1 ${-4 * s} -48Z`} fill="#f7ead0" /></g>; };
  const Pine = ({x, y, s, f}: {x: number; y: number; s: number; f: number}) => <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><path d="M0 0C-20 -90 40 -150 10 -230C-10 -290 30 -330 24 -380L40 -380C52 -320 26 -290 40 -230C64 -150 20 -90 34 0Z" fill="#7a4a33" stroke={INK} strokeWidth={4} />{[[0, -120, 130], [60, -190, 150], [-40, -250, 140], [60, -320, 130], [30, -385, 110]].map(([a, b, w], i) => <g key={i} transform={`translate(${a + 5 * wave(t, 2, i * 0.2 + x / 900)} ${b})`}><path d={`M${-w} 12C${-w} -20 ${-w * 0.6} -40 ${-w * 0.4} -32C${-w * 0.25} -62 ${w * 0.1} -62 ${w * 0.2} -40C${w * 0.5} -56 ${w * 0.9} -30 ${w} 10C${w * 0.5} 24 ${-w * 0.5} 26 ${-w} 12Z`} fill={i % 2 ? '#2f6b58' : '#3f7f63'} stroke={INK} strokeWidth={4} />{seq(7, (k) => <path key={k} d={`M${-w * 0.7 + (k * w) / 4.6} 6l${-6} -20m6 20l6 -20`} stroke={INK} strokeWidth={2} opacity={0.6} />)}</g>)}</g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#23407f'], [0.3, '#8fb4c9'], [0.55, '#f5dfb4'], [0.8, '#f2b37e']]} /><G id="m1" s={[[0, '#2c4a86'], [0.6, '#7ba3bd'], [1, '#dfe4cf']]} /><G id="m2" s={[[0, '#2f5d63'], [1, '#a9c0a0']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <circle cx={430} cy={300} r={104} fill="#f0623f" stroke={INK} strokeWidth={4} />
      <path d="M-20 700C120 620 300 560 440 500C560 560 640 640 820 700C900 620 1020 420 1130 330C1180 300 1250 250 1290 236C1340 250 1420 320 1470 360C1600 480 1760 600 1940 660V1100H-20Z" fill="url(#m1)" stroke={INK} strokeWidth={4} />
      {seq(9, (i) => <path key={i} d={`M${1290 + (i - 4) * 26} ${262 + Math.abs(i - 4) * 22}C${1290 + (i - 4) * 60} ${420 + i * 8} ${1290 + (i - 4) * 96} 560 ${1290 + (i - 4) * 150} 690`} stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />)}
      <path d="M-20 900C200 800 420 820 640 880C760 780 940 720 1000 700C1060 600 1130 480 1214 372H1330C1420 500 1560 640 1660 720C1780 760 1880 800 1940 850V1100H-20Z" fill="url(#m2)" stroke={INK} strokeWidth={4} />
      {/* gerbang atas */}
      <g transform="translate(1270 352)" stroke={INK} strokeWidth={4}><rect x={-58} y={-80} width={14} height={86} fill="#8f6a4a" /><rect x={44} y={-80} width={14} height={86} fill="#8f6a4a" /><path d="M-104 -84Q-60 -92 -44 -122H44Q60 -92 104 -84L92 -72H-92Z" fill="#5a6c84" /><path d="M-70 -122Q-40 -128 -26 -150H26Q40 -128 70 -122Z" fill="#6f8299" /><path d={`M-42 -70H42V-44Q20 ${-40 + 4 * wave(t, 3)} 0 -44T-42 -44Z`} fill="#f7ead0" /></g>
      {/* anak tangga */}
      {seq(N, (i) => N - 1 - i).map((i) => { const a = i / N, b = (i + 1) / N, x0 = SX(a), y0 = SY(a), w0 = SWD(a), x1 = SX(b), y1 = SY(b), w1 = SWD(b), ym = lerp(y0, y1, 0.55); return <g key={i} stroke={INK} strokeWidth={lerp(3.5, 1.4, a)}><path d={`M${x0 - w0} ${y0}H${x0 + w0}L${x0 + w0} ${ym}H${x0 - w0}Z`} fill={i % 2 ? '#8f98a3' : '#838d9b'} /><path d={`M${x0 - w0} ${ym}H${x0 + w0}L${x1 + w1} ${y1}H${x1 - w1}Z`} fill={i % 5 === 2 ? '#e9dfc4' : '#d8d2bd'} /></g>; })}
      {/* obor tepi */}
      {[0.82, 0.66, 0.52, 0.39, 0.27, 0.16, 0.06].map((k, i) => [-1, 1].map((d) => { const x = SX(k) + d * (SWD(k) + 30 * (1 - k)), y = SY(k), s = lerp(1.15, 0.22, k ** 0.8), f = wave(t, 4, i * 0.23 + d * 0.15), g = wave(t, 7, i * 0.4); return <g key={`${i}${d}`} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}><path d="M-26 0H26L18 -26H-18Z" fill="#6c7480" /><rect x={-7} y={-150} width={14} height={126} fill="#8f6a4a" /><path d="M-30 -182H30L18 -146H-18Z" fill="#3c465c" /><path d={`M-26 -182C-40 -230 ${-20 + f * 12} -250 ${-8 + g * 8} ${-300 - f * 14}C${6 + f * 8} -262 ${28 + g * 6} -244 26 -182Z`} fill="#f0623f" /><path d={`M-13 -182C-20 -212 ${-4 + f * 8} -222 ${g * 6} ${-250 - f * 10}C10 -226 16 -210 13 -182Z`} fill="#ffd36b" strokeWidth={2} /></g>; }))}
      {cloud(820, 640, 0.9, 0.1)}{cloud(1480, 560, 0.8, 0.5)}{cloud(60, 660, 1.1, 0.3)}{cloud(1560, 800, 1, 0.8)}
      <Pine x={150} y={1100} s={1.35} f={1} /><Pine x={470} y={1120} s={0.95} f={-1} /><Pine x={1840} y={1120} s={1.15} f={-1} />
      {seq(26, (i) => { const u = fr(pineC[i % 5][Math.floor(i / 5) % 5] + t * (1 + (i % 2))), x = ((i * 331) % 2100) + 120 * u - 100; return <path key={i} d={`M${x} ${u * 1180 - 60}q10 -8 18 2q-6 10 -18 -2Z`} fill="#f7c9b8" stroke={INK} strokeWidth={1.2} transform={`rotate(${360 * u} ${x + 9} ${u * 1180 - 60})`} />; })}
      <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke="#f7ead0" strokeWidth={26} /><rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={INK} strokeWidth={4} />
    </Sv>
  );
};
