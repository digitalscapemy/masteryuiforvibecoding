import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, seq, Sv} from './P0601StartCorral';

const K = '#3a2412';
const gear = (n: number, R: number, d: number, sh = 0.5) => 'M' + seq(n, (i) => { const a = (i / n) * TAU, s = TAU / n; return [[a - s * 0.3, R - d], [a - s * 0.17, R], [a + s * 0.17, R], [a + s * 0.3, R - d]].map(([q, p]) => `${(Math.cos(q) * p).toFixed(1)} ${(Math.sin(q) * p).toFixed(1)}`).join('L'); }).join('L') + 'Z' + (sh ? seq(5, (i) => { const a = (i / 5) * TAU, b = a + TAU / 5 - 0.28, r0 = R * 0.28, r1 = R - d - R * 0.13; return `M${Math.cos(a + 0.14) * r1} ${Math.sin(a + 0.14) * r1}A${r1} ${r1} 0 0 1 ${Math.cos(b + 0.14) * r1} ${Math.sin(b + 0.14) * r1}L${Math.cos(b) * r0} ${Math.sin(b) * r0}A${r0} ${r0} 0 0 0 ${Math.cos(a + 0.28) * r0} ${Math.sin(a + 0.28) * r0}Z`; }).join('') : '');
/** Jam randik mekanikal terbuka: gear bersambung, roda imbang, jarum. */
export const P0659StopwatchGears: React.FC = () => {
  const t = useT(), base = 360 * t;
  // gigi 60 -> 1 pusingan; pasangan n2 berputar -60/n2
  const Gr = ({x, y, n, R, d, a, c, k}: {x: number; y: number; n: number; R: number; d: number; a: number; c: string; k: string}) => <g><g transform={`translate(${x + 5} ${y + 8}) rotate(${a})`}><path d={gear(n, R, d)} fill="#2a180a" opacity={0.35} fillRule="evenodd" /></g><g transform={`translate(${x} ${y}) rotate(${a})`}><path d={gear(n, R, d)} fill={c} stroke={K} strokeWidth={2.6} fillRule="evenodd" strokeLinejoin="round" />{seq(40, (i) => <path key={i} d={`M${Math.cos((i / 40) * TAU) * (R - d - 4)} ${Math.sin((i / 40) * TAU) * (R - d - 4)}L${Math.cos((i / 40) * TAU) * (R - d - R * 0.11)} ${Math.sin((i / 40) * TAU) * (R - d - R * 0.11)}`} stroke={K} strokeWidth={1.2} opacity={0.6} />)}<circle r={R * 0.2} fill={mix(c, '#ffffff', 0.35)} stroke={K} strokeWidth={2.4} /></g><circle cx={x} cy={y} r={R * 0.08 + 3} fill={k} stroke={K} strokeWidth={2} /></g>;
  const cx = 1250, cy = 590;
  return (
    <Sv bg="#f0e2c4">
      <defs><G id="rm" a={[0, 0, 1, 1]} s={[[0, '#fbe8b0'], [0.4, '#c98f3c'], [0.7, '#f0cf83'], [1, '#8d5a1e']]} /><G id="pl" a={[0, 0, 1, 1]} s={[[0, '#e6c98d'], [1, '#b98a4a']]} /></defs>
      {seq(70, (i) => <path key={i} d={`M0 ${i * 16 + 6}Q480 ${i * 16 + 2 + 5 * Math.sin(i)} 960 ${i * 16 + 7}T1920 ${i * 16 + 5}`} stroke="#c9ae7c" strokeWidth={1.3} fill="none" opacity={0.5} />)}
      <ellipse cx={cx + 20} cy={cy + 40} rx={440} ry={425} fill="#5b3c1c" opacity={0.25} />
      {/* tombol dan gelung */}
      <path d={`M${cx - 30} ${cy - 400}V${cy - 470}H${cx + 30}V${cy - 400}Z`} fill="url(#rm)" stroke={K} strokeWidth={4} /><path d={`M${cx - 48} ${cy - 470 + 9 * Math.max(0, wave(t, 2)) ** 6}h96v-44q-48 -18 -96 0Z`} fill="url(#rm)" stroke={K} strokeWidth={4} />{seq(8, (i) => <path key={i} d={`M${cx - 40 + i * 11.5} ${cy - 474}v-34`} stroke={K} strokeWidth={2} />)}<path d={`M${cx - 80} ${cy - 430}C${cx - 150} ${cy - 560} ${cx + 150} ${cy - 560} ${cx + 80} ${cy - 430}`} stroke="#a8742c" strokeWidth={20} fill="none" /><path d={`M${cx - 80} ${cy - 430}C${cx - 150} ${cy - 560} ${cx + 150} ${cy - 560} ${cx + 80} ${cy - 430}`} stroke={K} strokeWidth={3} fill="none" />
      <g transform={`rotate(45 ${cx} ${cy})`}><path d={`M${cx - 20} ${cy - 395}V${cy - 440}H${cx + 20}V${cy - 395}Z`} fill="url(#rm)" stroke={K} strokeWidth={4} /><rect x={cx - 32} y={cy - 466} width={64} height={28} rx={8} fill="url(#rm)" stroke={K} strokeWidth={4} /></g>
      <circle cx={cx} cy={cy} r={410} fill="url(#rm)" stroke={K} strokeWidth={6} /><circle cx={cx} cy={cy} r={368} fill="url(#pl)" stroke={K} strokeWidth={5} />
      {seq(60, (i) => { const a = (i / 60) * TAU, l = i % 5 ? 12 : 26; return <path key={i} d={`M${cx + Math.cos(a) * 362} ${cy + Math.sin(a) * 362}L${cx + Math.cos(a) * (362 - l)} ${cy + Math.sin(a) * (362 - l)}`} stroke={K} strokeWidth={i % 5 ? 2.5 : 6} />; })}
      {seq(16, (i) => <circle key={i} cx={cx} cy={cy} r={40 + i * 18} fill="none" stroke={K} strokeWidth={0.9} opacity={0.25} />)}
      <Gr x={cx} y={cy} n={60} R={196} d={17} a={base} c="#e9bf62" k="#b53a2d" />
      <Gr x={cx - 236} y={cy - 92} n={18} R={71} d={15} a={-base * (60 / 18) * 3 / 3 * 0 - 360 * 3 * t + 6} c="#c98a3a" k="#b53a2d" />
      <Gr x={cx + 150} y={cy + 208} n={20} R={77} d={15} a={-360 * 3 * t + 9} c="#d9a24a" k="#35607a" />
      <Gr x={cx + 212} y={cy - 148} n={20} R={78} d={15} a={-360 * 3 * t + 3} c="#b8782f" k="#b53a2d" />
      {/* roda imbang + pegas rambut */}
      {(() => { const a = 130 * wave(t, 10), x = cx - 130, y = cy + 190; return <g><circle cx={x + 5} cy={y + 8} r={104} fill="none" stroke="#2a180a" strokeWidth={17} opacity={0.3} /><g transform={`translate(${x} ${y})`}><path d={'M' + seq(110, (i) => { const u = i / 109, q = u * TAU * 5.5 + (a * Math.PI / 180) * u, R = 12 + 58 * u + 3 * wave(t, 10) * u; return `${(Math.cos(q) * R).toFixed(1)} ${(Math.sin(q) * R).toFixed(1)}`; }).join('L')} stroke="#35607a" strokeWidth={2.8} fill="none" /><g transform={`rotate(${a})`}><circle r={104} fill="none" stroke="#e9bf62" strokeWidth={17} /><circle r={112} fill="none" stroke={K} strokeWidth={2.4} /><circle r={95} fill="none" stroke={K} strokeWidth={2.4} /><path d="M-96 0H96" stroke="#c98a3a" strokeWidth={13} /><path d="M-96 -6H96M-96 6H96" stroke={K} strokeWidth={2} />{seq(12, (i) => <circle key={i} cx={Math.cos((i / 12) * TAU) * 119} cy={Math.sin((i / 12) * TAU) * 119} r={7} fill="#f6dc9a" stroke={K} strokeWidth={2} />)}</g><circle r={13} fill="#b53a2d" stroke={K} strokeWidth={2.5} /></g></g>; })()}
      {[[-290, 40], [285, 60], [40, -300], [20, 318]].map(([a, b], i) => <g key={i} transform={`translate(${cx + a} ${cy + b}) rotate(${i * 37})`}><circle r={15} fill="#8fb0c0" stroke={K} strokeWidth={2.6} /><path d="M-11 0H11" stroke={K} strokeWidth={4} /></g>)}
      {/* jarum */}
      <g transform={`rotate(${(Math.floor(t * 60) + Math.min(1, fr(t * 60) * 4)) * 6} ${cx} ${cy})`}><path d={`M${cx - 6} ${cy + 74}L${cx - 3} ${cy - 330}L${cx} ${cy - 350}L${cx + 3} ${cy - 330}L${cx + 6} ${cy + 74}Z`} fill="#b53a2d" stroke={K} strokeWidth={2} /><circle cx={cx} cy={cy + 74} r={17} fill="#b53a2d" stroke={K} strokeWidth={2.5} /></g><circle cx={cx} cy={cy} r={16} fill="#f6dc9a" stroke={K} strokeWidth={3} />
      <path d={`M${cx - 320} ${cy - 130}A345 345 0 0 1 ${cx - 90} ${cy - 334}`} stroke="#fff" strokeWidth={16} opacity={0.35} fill="none" strokeLinecap="round" />
      <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={K} strokeWidth={4} /><rect x={38} y={38} width={W - 76} height={H - 76} fill="none" stroke={K} strokeWidth={1.6} />
    </Sv>
  );
};
