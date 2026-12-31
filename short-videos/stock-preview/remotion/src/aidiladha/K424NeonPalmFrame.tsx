import React from 'react';
import {f1, H, Lg, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Bingkai neon: tiub segi empat bucu bulat + daun palma di penjuru; cahaya berlari keliling. Kilauan = strok berlapis + gradient, tanpa blur. */
const Tube: React.FC<{d: string; c: string; o?: number; w?: number}> = ({d, c, o = 1, w = 9}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} transform="translate(5 9)" stroke="#05060d" strokeOpacity={0.5} strokeWidth={w} /><path d={d} stroke={c} strokeOpacity={0.05 * o} strokeWidth={w * 8} /><path d={d} stroke={c} strokeOpacity={0.09 * o} strokeWidth={w * 4.6} /><path d={d} stroke={c} strokeOpacity={0.2 * o} strokeWidth={w * 2.5} /><path d={d} stroke={c} strokeOpacity={0.35 + 0.65 * o} strokeWidth={w} /><path d={d} stroke="#ffffff" strokeOpacity={0.15 + 0.75 * o} strokeWidth={w * 0.36} /></g>
);
const frond = (a: number, L: number) => { const s: string[] = [], r = (a * Math.PI) / 180, bend = 0.5; let p = [0, 0]; const pts = times(13, (i) => { const k = i / 12, q = r + bend * k * k; if (i) p = [p[0] + (Math.cos(q) * L) / 12, p[1] + (Math.sin(q) * L) / 12]; return [p[0], p[1], q]; }); s.push('M' + pts.map((v) => `${f1(v[0])} ${f1(v[1])}`).join('L')); pts.slice(3, 12).forEach((v, i) => { const l = 78 * Math.sin(((i + 1.6) / 11) * Math.PI) + 14; [-1, 1].forEach((z) => { const q = v[2] + z * 0.95; s.push(`M${f1(v[0])} ${f1(v[1])}Q${f1(v[0] + Math.cos(q) * l * 0.6)} ${f1(v[1] + Math.sin(q) * l * 0.6)} ${f1(v[0] + Math.cos(q + 0.3 * -z) * l)} ${f1(v[1] + Math.sin(q + 0.3 * -z) * l)}`); }); }); return s.join(''); };
const FR = [frond(8, 330), frond(44, 300), frond(80, 250)];
const X = 250, Y = 170, RW = W - 2 * X, RH = H - 2 * Y, rect = (d: number) => `M${X + 90 + d} ${Y + d}H${X + RW - 90 - d}Q${X + RW - d} ${Y + d} ${X + RW - d} ${Y + 90 + d}V${Y + RH - 90 - d}Q${X + RW - d} ${Y + RH - d} ${X + RW - 90 - d} ${Y + RH - d}H${X + 90 + d}Q${X + d} ${Y + RH - d} ${X + d} ${Y + RH - 90 - d}V${Y + 90 + d}Q${X + d} ${Y + d} ${X + 90 + d} ${Y + d}Z`;
export const K424NeonPalmFrame: React.FC = () => {
  const t = useT(), r = mulberry32(5);
  const tile = 118;
  return (
    <Svg bg="#0b0f1f">
      <defs><Lg id="wl" x2={1} s={[[0, '#16203a'], [1, '#0a0d1b']]} /><Rg id="pk" s={[[0, '#ff3fa4', 0.42], [1, '#ff3fa4', 0]]} /><Rg id="cy" s={[[0, '#28e0ff', 0.34], [1, '#28e0ff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#wl)" />
      {times(10 * 17, (k) => { const i = k % 17, j = Math.floor(k / 17), v = r(); return <rect key={k} x={i * tile - 30} y={j * tile - 40} width={tile - 8} height={tile - 8} rx={5} fill={v > 0.5 ? '#1c2746' : '#151d36'} stroke="#2b3a63" strokeOpacity={0.4} strokeWidth={1.4} />; })}
      {[[260, 200, 'pk'], [1660, 880, 'pk'], [1660, 200, 'cy'], [260, 880, 'cy']].map(([x, y, g], i) => <circle key={i} cx={x as number} cy={y as number} r={560} fill={`url(#${g})`} opacity={0.75 + 0.2 * wave(t, 2, i * 0.25)} />)}
      <Tube d={rect(0)} c="#ff3fa4" o={0.86 + 0.08 * wave(t, 5)} w={10} /><Tube d={rect(38)} c="#28e0ff" o={0.3} w={7} />
      {/* cahaya berlari pada tiub dalam */}
      {times(2, (k) => <path key={k} d={rect(38)} fill="none" pathLength={1} stroke={k ? '#ffffff' : '#28e0ff'} strokeOpacity={k ? 0.95 : 0.5} strokeWidth={k ? 4 : 20} strokeLinecap="round" strokeDasharray="0.13 0.12" strokeDashoffset={(-t * 0.75).toFixed(4)} />)}
      {[[X + 8, Y + 4, 1, 1], [X + RW - 8, Y + 4, -1, 1], [X + 8, Y + RH - 4, 1, -1], [X + RW - 8, Y + RH - 4, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b}) translate(-110 -70)`}>{FR.map((d, k) => <g key={k} transform={`rotate(${f1(1.6 * wave(t, 1, k * 0.2 + i * 0.25))})`}><Tube d={d} c={k === 1 ? '#c8ff5a' : '#35f0a0'} o={0.55 + 0.45 * Math.max(0, wave(t, 2, -(k + i) * 0.17))} w={7} /></g>)}<circle r={18} fill="#ffcf5a" /><circle r={9} fill="#fff6d8" /></g>)}

      <Vig c="#02030a" o={0.55} />
    </Svg>
  );
};
