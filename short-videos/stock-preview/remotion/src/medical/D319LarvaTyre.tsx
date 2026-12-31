import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache: tayar terbiar dibelah, air bertakung dengan jentik-jentik menggeliat; titis hujan beriak. */
const r = mulberry32(319);
const CX = 1010, CY = 690, RO = 380, RI = 208, WL = 742;
const LV = Array.from({length: 15}, (_, i) => ({a: 0.62 + (i / 14) * 1.9, q: 0.28 + r() * 0.5, p: r(), k: 1 + Math.floor(r() * 2), s: 1.05 + r() * 0.5}));
const LEAF = Array.from({length: 34}, () => ({x: r() * W, y: 965 + r() * 110, a: r() * 360, s: 0.6 + r() * 0.8, c: Math.floor(r() * 4)}));
const BG = Array.from({length: 26}, (_, i) => ({x: i * 80 - 30, h: 200 + r() * 330, w: 70 + r() * 60, a: (r() - 0.5) * 40, p: r(), c: i % 3}));
const RAIN = Array.from({length: 26}, () => ({x: r() * W, p: r(), k: 3 + Math.floor(r() * 2), l: 40 + r() * 50}));
const STK = Array.from({length: 150}, () => [r() * W, r() * H, 30 + r() * 100, r()]);

export const D319LarvaTyre: React.FC = () => {
  const t = useT();
  const water = (() => { let d = ''; for (let x = CX - RO; x <= CX + RO; x += 14) d += `${d ? 'L' : 'M'}${x} ${(WL + 5 * Math.sin((x / 60) + TAU * 2 * t) + 3 * Math.sin(x / 27 - TAU * 3 * t)).toFixed(1)}`; return d + `L${CX + RO} ${H}H${CX - RO}Z`; })();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8f0cf" /><stop offset="1" stopColor="#9fc393" /></linearGradient>
        <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0.76" stopColor="#a9cfae" /><stop offset="1" stopColor="#3f7d72" /></linearGradient>
        <clipPath id="rg"><path fillRule="evenodd" clipRule="evenodd" d={`M${CX - RO + 44} ${CY}a${RO - 44} ${RO - 44} 0 1 0 ${2 * (RO - 44)} 0a${RO - 44} ${RO - 44} 0 1 0 ${-2 * (RO - 44)} 0ZM${CX - RI - 26} ${CY}a${RI + 26} ${RI + 26} 0 1 1 ${2 * (RI + 26)} 0a${RI + 26} ${RI + 26} 0 1 1 ${-2 * (RI + 26)} 0Z`} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {BG.map((b, i) => <g key={i} transform={`translate(${b.x} 960) rotate(${b.a + 3 * wave(t, 1, b.p)})`}><path d={`M0 0C${-b.w} ${-b.h * 0.4} ${-b.w * 0.6} ${-b.h * 0.8} 0 ${-b.h}C${b.w * 0.6} ${-b.h * 0.8} ${b.w} ${-b.h * 0.4} 0 0Z`} fill={['#7fab74', '#659a68', '#93bb7d'][b.c]} opacity={0.8} /><path d={`M0 0V${-b.h * 0.9}`} stroke="#cfe0b0" strokeWidth={5} opacity={0.6} /></g>)}
      {STK.map(([x, y, l, p], i) => <path key={i} d={`M${x} ${y}q${l / 2} -8 ${l} 2`} stroke={p < 0.5 ? '#fff' : '#4d7f59'} strokeWidth={6} opacity={0.1} strokeLinecap="round" fill="none" />)}
      <path d={`M0 940Q500 900 1000 940T${W} 920V${H}H0Z`} fill="#8a6442" /><path d={`M0 985Q500 950 1000 990T${W} 965V${H}H0Z`} fill="#6d4a30" />
      <ellipse cx={CX} cy={1050} rx={470} ry={34} fill="#3a2518" opacity={0.45} />
      {/* tayar */}
      <circle cx={CX} cy={CY} r={(RO + RI) / 2} fill="none" stroke="#25292e" strokeWidth={RO - RI + 6} /><circle cx={CX - 8} cy={CY - 10} r={(RO + RI) / 2 + 8} fill="none" stroke="#3b4249" strokeWidth={RO - RI - 24} />
      {Array.from({length: 48}, (_, i) => <path key={i} d={`M${CX} ${CY - RO + 6}l-13 -18h26l-13 18Z`} transform={`rotate(${i * 7.5} ${CX} ${CY})`} fill="#1b1e22" />)}
      {/* rongga dibelah */}
      <g clipPath="url(#rg)"><rect x={CX - RO} y={CY - RO} width={RO * 2} height={RO * 2} fill="#59534a" /><rect x={CX - RO} y={CY - RO} width={RO * 2} height={RO * 0.6} fill="#6b6457" />
        <path d={water} fill="url(#wt)" />
        {LV.map((l, i) => {
          const ry = RI + 26 + l.q * (RO - RI - 70), bx = CX + Math.cos(l.a) * ry, by = Math.max(WL + 24, CY + Math.sin(l.a) * ry), u = 0.5 - 0.5 * Math.cos(TAU * (t * l.k + l.p)), y = WL + 14 + (by - WL - 14) * (1 - u), w = 13 * Math.sin(TAU * (t * 8 * l.k + l.p)) * (0.35 + 0.65 * Math.abs(Math.sin(TAU * (t * l.k + l.p))));
          return <g key={i} transform={`translate(${bx} ${y}) scale(${l.s}) rotate(${20 * Math.sin(i)})`}><path d={`M0 0Q${w} 14 0 28T0 56`} stroke="#4a3521" strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M0 0Q${w} 14 0 28T0 56`} stroke="#c79b63" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="5 5" /><ellipse cy={64} rx={11} ry={13} fill="#4a3521" /><path d="M-9 72l-9 9M9 72l9 9M0 -2l-6 -12M0 -2l5 -13" stroke="#4a3521" strokeWidth={3} strokeLinecap="round" /></g>;
        })}
        {[0, 1, 2, 3].map((k) => { const q = (t * 3 + k / 4) % 1, x = CX + [-250, 180, -120, 280][k]; return <ellipse key={k} cx={x} cy={WL + 3} rx={10 + 90 * q} ry={2 + 9 * q} fill="none" stroke="#eef6e2" strokeWidth={5 * (1 - q)} opacity={1 - q} />; })}
      </g>
      <circle cx={CX} cy={CY} r={RO - 44} fill="none" stroke="#14171a" strokeWidth={7} /><circle cx={CX} cy={CY} r={RI + 26} fill="none" stroke="#14171a" strokeWidth={7} />
      <path d={`M${CX - 330} ${CY - 130}A355 355 0 0 1 ${CX - 60} ${CY - 350}`} stroke="#8d98a0" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} />
      {LEAF.map((l, i) => <path key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a}) scale(${l.s})`} d="M-40 0Q0 -30 44 0Q0 30 -40 0Z" fill={['#c98a3c', '#a65f2c', '#7e9a4e', '#d9ab56'][l.c]} />)}
      {[[230, 0.9], [330, 0.65], [1640, 1], [1760, 0.7]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1000) scale(${s})`}>{[-50, -24, 0, 26, 52].map((a, k) => <path key={k} d="M0 0C-26 -90 -18 -190 0 -250C18 -190 26 -90 0 0Z" transform={`rotate(${a + 4 * wave(t, 1, k * 0.12 + i * 0.2)})`} fill={k % 2 ? '#3f7d4c' : '#5c9c58'} />)}</g>)}
      {RAIN.map((d, i) => { const q = (t * d.k + d.p) % 1; return <path key={i} d={`M${d.x} ${-80 + q * (H + 120)}l-7 ${d.l}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.42} />; })}
    </svg>
  );
};
