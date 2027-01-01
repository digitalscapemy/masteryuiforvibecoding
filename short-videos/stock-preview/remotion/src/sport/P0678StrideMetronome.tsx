import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, pl, seq, Sv} from './P0601StartCorral';

const R = '#d8452e', C = '#f6e7c8', T = '#1f6e73', D = '#22313a';
/** Metronom irama langkah; tapak menyala setiap detik, poster retro. */
export const P0678StrideMetronome: React.FC = () => {
  const t = useT(), a = 27 * Math.sin(TAU * 5 * t), cx = 620, py = 800, tick = Math.floor(fr(t) * 10 + 0.5) % 10, e = Math.abs(Math.sin(TAU * 5 * t)) ** 8;
  const Sole = ({x, y, rt, on, s = 1}: {x: number; y: number; rt: number; on: number; s?: number}) => <g transform={`translate(${x} ${y}) rotate(${rt}) scale(${s * (1 + 0.14 * on)})`}><path d="M-4 -88C34 -90 50 -52 46 -14C42 14 28 22 32 50C34 78 18 92 0 92C-20 92 -32 76 -28 50C-24 24 -44 6 -46 -24C-48 -62 -34 -86 -4 -88Z" fill={on > 0.05 ? R : T} opacity={on > 0.05 ? 1 : 0.35} />{[-54, -32, -10].map((q) => <path key={q} d={`M-26 ${q}Q0 ${q - 10} 28 ${q}`} stroke={C} strokeWidth={7} fill="none" strokeLinecap="round" />)}{[52, 70].map((q) => <path key={q} d={`M-14 ${q}H16`} stroke={C} strokeWidth={7} strokeLinecap="round" />)}</g>;
  return (
    <Sv bg={C}>
      {seq(16, (i) => <path key={i} d={pl([[cx, py], [cx + Math.sin((i / 16) * TAU) * 1700, py - Math.cos((i / 16) * TAU) * 1700], [cx + Math.sin(((i + 0.5) / 16) * TAU) * 1700, py - Math.cos(((i + 0.5) / 16) * TAU) * 1700]])} fill="#eed7a6" />)}
      <circle cx={cx} cy={520} r={400} fill={T} /><circle cx={cx} cy={520} r={372} fill="none" stroke={C} strokeWidth={6} />
      {/* lengkok ayunan bertanda */}
      {seq(15, (i) => { const q = ((i - 7) * 4.6 * Math.PI) / 180, r0 = 640, on = Math.abs(a - (i - 7) * 4.6) < 3; return <path key={i} d={`M${cx + Math.sin(q) * r0} ${py - Math.cos(q) * r0}L${cx + Math.sin(q) * (r0 + (i % 7 ? 24 : 44))} ${py - Math.cos(q) * (r0 + (i % 7 ? 24 : 44))}`} stroke={on ? '#ffc247' : C} strokeWidth={on ? 12 : 7} strokeLinecap="round" />; })}
      {/* badan */}
      <path d={`M${cx - 118} 250Q${cx} 196 ${cx + 118} 250L${cx + 236} 900H${cx - 236}Z`} fill={D} transform="translate(14 14)" opacity={0.3} /><path d={`M${cx - 118} 250Q${cx} 196 ${cx + 118} 250L${cx + 236} 900H${cx - 236}Z`} fill={R} /><path d={`M${cx} 222Q${cx + 70} 226 ${cx + 118} 250L${cx + 236} 900H${cx}Z`} fill="#b5341f" opacity={0.55} />
      <path d={`M${cx - 76} 300H${cx + 76}L${cx + 150} 780H${cx - 150}Z`} fill={C} /><path d={`M${cx - 12} 320H${cx + 12}V760H${cx - 12}Z`} fill={T} opacity={0.25} />{seq(11, (i) => <path key={i} d={`M${cx - 34 + (i % 2) * 12} ${336 + i * 40}H${cx + 34 - (i % 2) * 12}`} stroke={T} strokeWidth={7} strokeLinecap="round" />)}
      <path d={`M${cx - 268} 900H${cx + 268}V956H${cx - 268}Z`} fill={D} /><path d={`M${cx - 236} 956h60v30h-60ZM${cx + 176} 956h60v30h-60Z`} fill={D} />
      {/* bandul; pemberat = kasut kecil */}
      <g transform={`rotate(${a} ${cx} ${py})`}><path d={`M${cx - 8} ${py}L${cx - 4} 176H${cx + 4}L${cx + 8} ${py}Z`} fill={D} /><path d={`M${cx - 15} 190L${cx} 146L${cx + 15} 190Z`} fill="#ffc247" />
        <g transform={`translate(${cx} 410) scale(0.92)`}><path d="M-104 30C-116 38 -114 60 -98 62C-40 72 60 72 108 60C124 54 122 38 112 32Z" fill="#fff" stroke={D} strokeWidth={6} /><path d="M-104 34C-112 2 -110 -36 -98 -66C-88 -76 -78 -70 -72 -62C-56 -46 -34 -48 -22 -66C-14 -74 -4 -72 2 -62C24 -28 54 -14 88 -4C112 2 120 16 112 32C50 44 -40 44 -104 34Z" fill="#ffc247" stroke={D} strokeWidth={6} strokeLinejoin="round" />{seq(3, (i) => <path key={i} d={`M${8 + i * 18} ${-44 + i * 15}l-18 18`} stroke={D} strokeWidth={7} strokeLinecap="round" />)}<circle cx={-46} cy={4} r={13} fill={R} /></g></g>
      <circle cx={cx} cy={py} r={30} fill={D} /><circle cx={cx} cy={py} r={13} fill="#ffc247" />
      {/* jejak langkah berirama */}
      <path d="M1180 1010L1900 300" stroke={T} strokeWidth={250} opacity={0.14} /><path d="M1092 920L1812 210M1268 1100L1988 390" stroke={T} strokeWidth={8} opacity={0.6} />
      {seq(6, (i) => { const u = i / 5.4, x = 1230 + u * 620 + (i % 2 ? 40 : -40), y = 960 - u * 610 + (i % 2 ? 40 : -40), on = i === tick % 6 || i === (tick + 3) % 6 - 99 ? 1 - 0.55 * fr(fr(t) * 10 + 0.5) : 0; return <Sole key={i} x={x} y={y} rt={45} on={on} s={1.1} />; })}
      {[-1, 1].map((d) => seq(3, (i) => <path key={`${d}${i}`} d={`M${cx + d * (330 + i * 44)} ${250 - i * 20}q${d * 30} ${70 + i * 14} 0 ${140 + i * 28}`} stroke={C} strokeWidth={9} fill="none" strokeLinecap="round" opacity={(Math.sign(a) === d ? e : 0) * (1 - i * 0.22)} />))}
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={D} strokeWidth={10} /><path d={`M0 0`} opacity={wave(t, 1) * 0} />
    </Sv>
  );
};
