import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran lama: kotak tisu berhias, helai tisu naik beralun seperti layar; titisan halus terperangkap pada tisu. */
const r = mulberry32(344), INK = '#3a2d1c';
const DOT = Array.from({length: 260}, () => [r() * W, r() * H, 0.8 + r() * 1.6]);
const DP = Array.from({length: 26}, () => ({p: r(), y: r(), s: 5 + r() * 10, d: r()}));
const CX = 1250, TY = 690;

export const D344TissueBox: React.FC = () => {
  const t = useT();
  // tisu: permukaan (u melintang -1..1, v menegak 0..1)
  const S = (u: number, v: number) => { const w = 60 + 250 * v ** 0.8, sway = 70 * v * v * wave(t, 1, -v * 0.35), fold = 34 * v * Math.sin(u * 5.2 + TAU * (t * 2) - v * 3.4); return [CX + u * w + sway + 0.5 * fold, TY - v * 470 + 70 * v * u * u * -0.6 + 26 * v * Math.sin(u * 3.1 - TAU * t * 2 + v * 2) - 30 * v * Math.abs(u)]; };
  const ln = (f: (k: number) => number[], n = 24) => Array.from({length: n + 1}, (_, k) => f(k / n)).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
  const out = `${ln((k) => S(-1, k))}${ln((k) => S(-1 + 2 * k, 1), 36).replace('M', 'L')}${ln((k) => S(1, 1 - k)).replace('M', 'L')}Z`;
  const shade = (u: number) => 0.5 + 0.5 * Math.cos(u * 5.2 + TAU * t * 2 - 2.2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round" strokeLinejoin="round">
      <defs><radialGradient id="p" cx="0.5" cy="0.45" r="0.85"><stop offset="0" stopColor="#f7ecd0" /><stop offset="1" stopColor="#dcc592" /></radialGradient><pattern id="h1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V9" stroke={INK} strokeWidth="2.6" /></pattern><pattern id="h2" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 0V9" stroke={INK} strokeWidth="2" /></pattern></defs>
      <rect width={W} height={H} fill="url(#p)" />
      {Array.from({length: 40}, (_, i) => <path key={i} d={`M0 ${20 + i * 21}H${W}`} stroke={INK} strokeWidth={1.4} opacity={0.1 + 0.05 * Math.sin(i)} strokeDasharray={`${300 + i * 13} ${20 + (i % 5) * 9}`} />)}
      {/* meja */}
      <path d={`M0 900H${W}V${H}H0Z`} fill="#c7a873" /><path d={`M0 900H${W}`} stroke={INK} strokeWidth={7} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${(i * 337) % 1500} ${918 + i * 9.4}h${220 + (i * 71) % 380}`} stroke={INK} strokeWidth={2.4} opacity={0.5} />)}
      <path d={`M${CX - 380} 985L${CX + 330} 985L${CX + 560} 1035H${CX - 260}Z`} fill="url(#h1)" opacity={0.75} />
      {/* bingkai hiasan kiri: daun eukaliptus dalam botol */}
      <g transform="translate(1720 930)"><path d="M-54 20V-120Q-54 -150 -20 -160V-200H20V-160Q54 -150 54 -120V20Z" fill="#8fae8c" stroke={INK} strokeWidth={6} /><path d="M10 14V-140Q46 -130 46 -112V14Z" fill="url(#h1)" opacity={0.7} /><rect x={-36} y={-110} width={56} height={80} fill="#f7ecd0" stroke={INK} strokeWidth={4} /><path d="M-8 -92v44M-30 -70h44" stroke="#4f7d58" strokeWidth={11} /><path d={`M0 -200C-10 -300 20 -380 ${10 + 10 * wave(t, 1)} -470`} stroke={INK} strokeWidth={6} fill="none" />{Array.from({length: 10}, (_, i) => { const y = -240 - i * 24, d = i % 2 ? 1 : -1, x = 4 + (i / 10) * (8 + 8 * wave(t, 1)); return <g key={i} transform={`translate(${x} ${y}) rotate(${d * (62 - i * 3) + 5 * wave(t, 1, i * 0.1)})`}><path d="M0 0C-26 -20 -24 -58 0 -76C24 -58 26 -20 0 0Z" fill="#8fae8c" stroke={INK} strokeWidth={4} /><path d="M0 -4V-66M4 -20l12 -8M4 -36l12 -8M4 -52l8 -6" stroke={INK} strokeWidth={2.2} /></g>; })}</g>
      {/* tisu */}
      <path d={out} fill="#fffaf0" stroke={INK} strokeWidth={7} />
      {Array.from({length: 33}, (_, i) => { const u = -0.94 + i * 0.0588, s = shade(u); return s > 0.32 ? <path key={i} d={ln((k) => S(u, 0.04 + k * (0.4 + 0.54 * s)), 16)} stroke={INK} strokeWidth={1.2 + 3.4 * (s - 0.32)} fill="none" opacity={0.8} /> : null; })}
      <path d={ln((k) => S(-0.96 + 1.92 * k, 0.94), 36)} stroke={INK} strokeWidth={3} strokeDasharray="3 11" fill="none" />
      {/* titisan: terbang dari kiri, melekat pada tisu dan pudar */}
      {DP.map((d, i) => { const q = (t * 2 + d.p) % 1, v = 0.35 + d.y * 0.5, e = S(-0.75 + d.d * 0.7, v), h = 0.62, u = Math.min(1, q / h), x = 560 + (e[0] - 560) * u, y = 560 + (d.y - 0.5) * 120 + (e[1] - 560 - (d.y - 0.5) * 120) * u - 60 * Math.sin(Math.PI * u), o = Math.min(1, q * 7) * (q < h ? 1 : 1 - (q - h) / (1 - h)); return <g key={i} transform={`translate(${x} ${y})`} opacity={o}><circle r={d.s} fill="#8fae8c" stroke={INK} strokeWidth={3} />{q < h ? <path d={`M${-d.s - 7} 0h-22M${-d.s - 7} 7h-12`} stroke={INK} strokeWidth={2.5} /> : <circle r={d.s + 22 * (q - h)} fill="none" stroke={INK} strokeWidth={2} />}</g>; })}
      {/* kotak */}
      <path d={`M${CX - 330} ${TY + 20}L${CX - 210} ${TY - 60}H${CX + 340}L${CX + 270} ${TY + 20}Z`} fill="#dfe6cf" stroke={INK} strokeWidth={7} /><path d={`M${CX + 270} ${TY + 20}L${CX + 340} ${TY - 60}V${TY + 210}L${CX + 270} ${TY + 300}Z`} fill="#6f8f6c" stroke={INK} strokeWidth={7} /><path d={`M${CX + 270} ${TY + 20}L${CX + 340} ${TY - 60}V${TY + 210}L${CX + 270} ${TY + 300}Z`} fill="url(#h2)" opacity={0.7} />
      <ellipse cx={CX + 15} cy={TY - 20} rx={170} ry={21} fill={INK} /><path d={`M${CX - 62} ${TY - 12}Q${CX - 66} ${TY - 60} ${CX - 82} ${TY - 110}L${CX + 90} ${TY - 110}Q${CX + 70} ${TY - 60} ${CX + 72} ${TY - 12}Q${CX} ${TY + 4} ${CX - 62} ${TY - 12}Z`} fill="#fffaf0" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${CX - 50 + i * 14} ${TY - 14}L${CX - 58 + i * 17} ${TY - 84}`} stroke={INK} strokeWidth={2.6} opacity={0.75} />)}
      <rect x={CX - 330} y={TY + 20} width={600} height={280} fill="#8fae8c" stroke={INK} strokeWidth={7} /><path d={`M${CX - 310} ${TY + 40}H${CX + 250}V${TY + 280}H${CX - 310}Z`} fill="none" stroke={INK} strokeWidth={3} /><path d={`M${CX + 90} ${TY + 40}H${CX + 250}V${TY + 280}H${CX - 40}Z`} fill="url(#h1)" opacity={0.28} />
      {[-240, -30, 180].map((x, k) => <g key={k} transform={`translate(${CX + x} ${TY + 160})`}><circle r={62} fill="#f7ecd0" stroke={INK} strokeWidth={5} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -14C-13 -28 -9 -44 0 -54C9 -44 13 -28 0 -14Z" transform={`rotate(${i * 30 + (k % 2 ? -1 : 1) * t * 60})`} fill={i % 2 ? '#8fae8c' : '#dfe6cf'} stroke={INK} strokeWidth={2.6} />)}<circle r={12} fill={INK} /></g>)}
      {[-135, 75].map((x) => <path key={x} d={`M${CX + x} ${TY + 60}C${CX + x - 34} ${TY + 120} ${CX + x + 34} ${TY + 200} ${CX + x} ${TY + 262}`} stroke={INK} strokeWidth={4} fill="none" />)}
      {DOT.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill={INK} opacity={0.2} />)}
    </svg>
  );
};
