import React from 'react';
import {f1, H, Lg, lerp, mulberry32, Rg, Svg, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kulit pelana berukir: tali kulit menjahit tepi lubang demi lubang keliling panel, kemudian tercabut semula; ukiran timbul di penjuru. */
const M = 74, HX = 30, HY = 16;
const holes: [number, number, number][] = [
  ...times(HX, (i) => [lerp(M, W - M, i / HX), M, 0] as [number, number, number]), ...times(HY, (i) => [W - M, lerp(M, H - M, i / HY), 90] as [number, number, number]),
  ...times(HX, (i) => [lerp(W - M, M, i / HX), H - M, 180] as [number, number, number]), ...times(HY, (i) => [M, lerp(H - M, M, i / HY), 270] as [number, number, number])];
/** ukiran: garis gelap + sisi terang di bawah kanan */
const Tool: React.FC<{d: string; w?: number}> = ({d, w = 7}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} transform="translate(2.6 3.2)" stroke="#e8b27a" strokeOpacity={0.75} strokeWidth={w} /><path d={d} stroke="#5a2a12" strokeWidth={w} /><path d={d} transform="translate(-1 -1.4)" stroke="#38180a" strokeWidth={w * 0.45} /></g>;
const petal = 'M0 -34C-34 -58 -30 -116 0 -146C30 -116 34 -58 0 -34Z';
export const K427TooledLeatherLace: React.FC = () => {
  const t = useT(), u = upDown(t, 0.02, 0.46, 0.54, 0.98), N = holes.length, n = u * N, r = mulberry32(6);
  const vine = (s: number) => times(5, (i) => `M${i * 150} 0C${i * 150 + 30} ${-52 * s} ${i * 150 + 110} ${-52 * s} ${i * 150 + 118} ${-8 * s}C${i * 150 + 120} ${22 * s} ${i * 150 + 78} ${20 * s} ${i * 150 + 84} ${-8 * s}`).join('');
  return (
    <Svg bg="#8a4d25">
      <defs>
        <Rg id="lt" cx={0.42} cy={0.36} r={0.8} s={[[0, '#cf8a4e'], [0.55, '#a8642f'], [1, '#6b3516']]} /><Rg id="in" cx={0.45} cy={0.4} r={0.7} s={[[0, '#d99a5f'], [0.7, '#b87539'], [1, '#97592a']]} />
        <Rg id="gl" s={[[0, '#ffe3b8', 0.42], [1, '#ffe3b8', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#lt)" />
      <path d={times(1500, () => { const x = r() * W, y = r() * H; return `M${f1(x)} ${f1(y)}q${f1(4 + r() * 5)} ${f1(-3 + r() * 6)} ${f1(9 + r() * 7)} 0`; }).join('')} stroke="#5a2a12" strokeOpacity={0.2} strokeWidth={1.7} fill="none" />
      <rect x={142} y={142} width={W - 284} height={H - 284} rx={26} fill="none" stroke="#e8b27a" strokeOpacity={0.6} strokeWidth={4} transform="translate(3 4)" /><rect x={142} y={142} width={W - 284} height={H - 284} rx={26} fill="none" stroke="#4a210e" strokeWidth={5} />
      <rect x={420} y={300} width={W - 840} height={H - 600} rx={150} fill="url(#in)" /><Tool d={`M570 300H${W - 570}Q${W - 420} 300 ${W - 420} 450V${H - 450}Q${W - 420} ${H - 300} ${W - 570} ${H - 300}H570Q420 ${H - 300} 420 ${H - 450}V450Q420 300 570 300Z`} w={8} /><Tool d={`M580 322H${W - 580}Q${W - 444} 322 ${W - 444} 458V${H - 458}Q${W - 444} ${H - 322} ${W - 580} ${H - 322}H580Q444 ${H - 322} 444 ${H - 458}V458Q444 322 580 322Z`} w={3} />
      {[[284, 270], [W - 284, 270], [284, H - 270], [W - 284, H - 270]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(0.82)`}><circle r={156} fill="#7d441f" opacity={0.55} />{times(8, (k) => <g key={k} transform={`rotate(${k * 45})`}><path d={petal} fill={k % 2 ? '#c27c40' : '#cf8a4e'} /><Tool d={petal} w={6} /><Tool d="M0 -56V-112M0 -76L-12 -92M0 -76L12 -92" w={4} /></g>)}<Tool d={times(16, (k) => { const a = (k / 16) * 6.2832; return `M${f1(156 * Math.cos(a))} ${f1(156 * Math.sin(a))}h.1`; }).join('')} w={13} /><circle r={30} fill="#5a2a12" /><circle cx={-2} cy={-3} r={25} fill="#d9a23a" /><path d="M-14 -10a18 18 0 0 1 20 -8" stroke="#fff0c4" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      ))}
      <g transform="translate(585 226)"><Tool d={vine(1)} w={6} /></g><g transform={`translate(585 ${H - 226})`}><Tool d={vine(-1)} w={6} /></g>
      <ellipse cx={f1(960 + 620 * wave(t, 1))} cy={f1(420 + 160 * wave(t, 1, 0.25))} rx={620} ry={420} fill="url(#gl)" />
      {holes.map(([x, y, a], i) => <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${a})`}><ellipse rx={10} ry={8} cy={26} fill="#2c1206" /><path d="M-9 30A10 8 0 0 0 9 30" stroke="#e8b27a" strokeOpacity={0.7} strokeWidth={2.4} fill="none" /></g>)}
      {holes.map(([x, y, a], i) => { const k = Math.max(0, Math.min(1, n - i)); if (!k) return null; const L = 104 * k; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${a})`}><path d={`M0 26L${f1(-26 * k)} ${f1(26 - L)}`} stroke="#3a1a0a" strokeOpacity={0.45} strokeWidth={22} strokeLinecap="round" transform="translate(5 6)" /><path d={`M0 26L${f1(-26 * k)} ${f1(26 - L)}`} stroke="#dcb47a" strokeWidth={20} strokeLinecap="round" /><path d={`M-4 24L${f1(-26 * k - 4)} ${f1(26 - L)}`} stroke="#f7e3bd" strokeWidth={5} strokeLinecap="round" /></g>; })}
      {n > 0.01 && n < N - 0.01 && (() => { const i = Math.floor(n), [x, y, a] = holes[i], s = 12 * wave(t, 6); return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${a})`}><path d={`M-20 26C40 ${f1(70 + s)} 110 ${f1(60 - s)} 190 ${f1(96 + s)}`} stroke="#3a1a0a" strokeOpacity={0.4} strokeWidth={20} fill="none" strokeLinecap="round" transform="translate(6 9)" /><path d={`M-20 26C40 ${f1(70 + s)} 110 ${f1(60 - s)} 190 ${f1(96 + s)}`} stroke="#dcb47a" strokeWidth={18} fill="none" strokeLinecap="round" /></g>; })()}
      <Vig c="#220d04" o={0.5} />
    </Svg>
  );
};
