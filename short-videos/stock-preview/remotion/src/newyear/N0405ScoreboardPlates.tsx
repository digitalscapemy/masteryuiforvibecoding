import React from 'react';
import {mulberry32, useT, wave} from '../lib';
import {dig, ez, fr, LG, lerp, Svg} from './N0401Kit';

/** Papan mata kayu: plat kayu bercat bergantung pada cangkuk. Plat 7 diangkat keluar, plat 8 masuk dan berayun reda. */
const LEAF = (() => { const r = mulberry32(12); return Array.from({length: 46}, (_, i) => ({x: r() * 1920, y: r() * 70 - 20, s: 40 + r() * 60, a: r() * 360, c: i % 3})); })();
export const N0405ScoreboardPlates: React.FC = () => {
  const t = fr(useT() + 0.5);
  const plate = (c: string, x: number, y: number, r: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-106} y={38} width={212} height={318} rx={8} fill="#05130c" opacity={0.4} transform="translate(13 15)" /><path d="M-60 44V0M60 44V0" stroke="#caa35a" strokeWidth={7} /><circle cx={-60} cy={6} r={13} fill="none" stroke="#caa35a" strokeWidth={7} /><circle cx={60} cy={6} r={13} fill="none" stroke="#caa35a" strokeWidth={7} />
    <rect x={-106} y={38} width={212} height={318} rx={8} fill="url(#pl)" />{[90, 156, 210, 290].map((q, i) => <path key={q} d={`M-104 ${q}Q${-20 + i * 20} ${q + 10 - i * 5} 104 ${q + 2}`} stroke="#b9a578" strokeOpacity={0.5} strokeWidth={2.5} fill="none" />)}
    <rect x={-94} y={50} width={188} height={294} rx={5} fill="none" stroke="#1c3b2a" strokeWidth={5} /><path d={dig('R', c, -50, 104, 100, 184)} fill="none" stroke="#163524" strokeWidth={36} strokeLinejoin="miter" strokeLinecap="butt" /><path d={dig('R', c, -50, 104, 100, 184)} fill="none" stroke="#2f6a47" strokeWidth={9} transform="translate(-9 -5)" opacity={0.6} />
  </g>;
  const sw = (a: number, p: number) => a * Math.sin(p * 26) * Math.exp(-p * 5.5);
  const o7 = ez(t, 0.1, 0.24), b7 = ez(t, 0.86, 0.97), i8 = ez(t, 0.2, 0.36), o8 = ez(t, 0.8, 0.9);
  const Y = 424, X = 1392, gone7 = o7 * (1 - b7);
  return (
    <Svg bg="#2c4a35">
      <defs><LG i="bd" s={['#2f5f45', '#1f4532']} /><LG i="pl" s={['#fbf3dc', '#eadcb6']} v={[0, 0, 1, 1]} /><LG i="sk" s={['#a9d2e8', '#e8f1e4']} /><LG i="fr" s={['#e9dec0', '#b7a67c']} /><LG i="gr" s={['#7cab4f', '#4b7d36']} /></defs>
      <rect width={1920} height={1080} fill="url(#sk)" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${fr(t + i * 0.33) * 2400 - 300} ${90 + i * 50}) scale(${1 - i * 0.2})`} fill="#fff" opacity={0.85}><ellipse rx={130} ry={34} /><ellipse cx={-50} cy={-22} rx={60} ry={36} /><ellipse cx={34} cy={-30} rx={74} ry={46} /></g>)}
      <path d="M0 800Q480 730 960 780T1920 770V1080H0Z" fill="#6c9a58" /><rect y={930} width={1920} height={150} fill="url(#gr)" />
      {[380, 1540].map((x) => <rect key={x} x={x - 26} y={250} width={52} height={740} fill="url(#fr)" />)}
      <rect x={250} y={290} width={1420} height={590} fill="#071a10" opacity={0.35} transform="translate(18 20)" /><rect x={250} y={290} width={1420} height={590} fill="url(#fr)" /><rect x={280} y={320} width={1360} height={530} fill="url(#bd)" />
      {[408, 496, 584, 672, 760].map((y) => <g key={y}><path d={`M280 ${y}H1640`} stroke="#12301f" strokeWidth={5} /><path d={`M280 ${y + 4}H1640`} stroke="#5c9473" strokeOpacity={0.5} strokeWidth={2} /></g>)}
      <path d="M230 290L960 170L1690 290L1690 322H230Z" fill="#7d2e25" /><path d="M230 290L960 170L1690 290" stroke="#c96a55" strokeWidth={8} fill="none" />
      {[300, 1620].map((x) => [342, 828].map((y) => <circle key={x + y} cx={x} cy={y} r={9} fill="#d9b777" />))}
      {[0, 1, 2, 3].map((i) => <g key={i}>{[-60, 60].map((d) => <path key={d} d={`M${528 + i * 288 + d} 400V426Q${528 + i * 288 + d} 440 ${528 + i * 288 + d + 12} 432`} stroke="#e2bb6b" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>)}
      {['2', '0', '2'].map((c, i) => plate(c, 528 + i * 288, Y, 1.3 * wave(t, 2, i * 0.22), i))}
      {gone7 < 0.999 && plate('7', X + 560 * gone7, Y + lerp(0, -70, Math.min(1, gone7 * 4)) - 130 * Math.sin(Math.PI * gone7), 24 * gone7 + (t > 0.97 || t < 0.1 ? sw(7, fr(t - 0.97) * 6) : 0), 7)}
      {i8 * (1 - o8) > 0.001 && plate('8', X + 600 * (1 - i8) + 600 * o8, Y - 90 * Math.sin(Math.PI * i8) - 120 * Math.sin(Math.PI * o8), t > 0.36 && o8 === 0 ? sw(9, (t - 0.36) * 6) + 1.1 * wave(t, 2, 0.1) * ez(t, 0.42, 0.55) * (1 - ez(t, 0.74, 0.8)) : -18 * (1 - i8) + 20 * o8, 8)}
      {LEAF.map((l, i) => <path key={i} d="M0 0Q28 -26 70 0Q28 26 0 0Z" transform={`translate(${l.x} ${l.y}) rotate(${l.a + 8 * wave(t, 2, i * 0.13)}) scale(${l.s / 50})`} fill={['#3f7a3a', '#5d9b47', '#2f6131'][l.c]} />)}
      {Array.from({length: 120}, (_, i) => <path key={i} d={`M${i * 16.2} 1080Q${i * 16.2 + 4} ${1020 - (i * 37) % 30} ${i * 16.2 + 10 * wave(t, 2, i * 0.05) + 4} ${990 - (i * 53) % 46}L${i * 16.2 + 13} 1080Z`} fill={i % 2 ? '#3b6a2c' : '#5c9440'} />)}
    </Svg>
  );
};
