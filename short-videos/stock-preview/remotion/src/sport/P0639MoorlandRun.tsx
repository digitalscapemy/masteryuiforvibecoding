import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(211);
const HE = [[690, 0.45, 130, '#a98fc0'], [780, 0.7, 120, '#9a70b4'], [890, 1.05, 90, '#8a57a6'], [1030, 1.7, 56, '#6f3f90']].map(([y, s, n, c]) => seq(n as number, () => ({x: r() * 2040 - 60, y: (y as number) + (r() - 0.5) * 70 * (s as number), s: (s as number) * (0.7 + r() * 0.6), c: mix(c as string, r() > 0.5 ? '#e7a9d6' : '#4f7a4e', r() * 0.5), g: mix('#7c9a62', '#4f6f4a', r()), p: r() * 0.15})));
const ST = (() => { const o: {x: number; y: number; w: number; h: number; c: string}[] = []; for (let u = 0; u < 1; ) { const s = lerp(0.35, 1.5, u), x = lerp(1960, 1180, u) - 0, y = lerp(560, 1000, u ** 1.3); for (let k = 0; k < 4; k++) o.push({x: x + (k % 2) * 12 * s, y: y - k * 17 * s, w: 34 * s * (0.7 + r() * 0.5), h: 19 * s, c: mix('#8f9697', r() > 0.5 ? '#c8ccc4' : '#565f66', r() * 0.7)}); u += 0.03 * (0.5 + s * 0.45); } return o; })();
const BL = seq(14, () => ({x: r() * W, y: r() * 420, a: 180 + r() * 340, b: 40 + r() * 80, c: ['#b9c7d6', '#d8dee2', '#e7dcd9', '#a9bccd'][Math.floor(r() * 4)]}));
/** Denai tanah tinggi berbunga heather dengan tembok batu, cat air. */
export const P0639MoorlandRun: React.FC = () => {
  const t = useT();
  const P: [number, number][] = [[520, 1110], [640, 980], [560, 880], [760, 800], [720, 735], [880, 690], [900, 650], [1010, 612]];
  return (
    <Sv bg="#f6f3ec">
      <defs>{['#b9c7d6', '#d8dee2', '#e7dcd9', '#a9bccd'].map((c, i) => <radialGradient key={i} id={`q${i}`}><stop offset={0.55} stopColor={c} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient>)}<G id="h1" s={[[0, '#8fa5bb'], [1, '#d5dde0']]} /><G id="h2" s={[[0, '#7f93a0'], [1, '#c6d0c4']]} /><G id="h3" s={[[0, '#8f9f78'], [1, '#b9bb92']]} /><G id="mi" s={[[0, '#f6f3ec', 0], [0.5, '#f8f6f0', 0.85], [1, '#f6f3ec', 0]]} /></defs>
      <g>{BL.map((b, i) => <ellipse key={i} cx={b.x} cy={b.y} rx={b.a} ry={b.b * 1.2} fill={`url(#q${['#b9c7d6', '#d8dee2', '#e7dcd9', '#a9bccd'].indexOf(b.c)})`} opacity={0.45} />)}</g>
      <path d={sm([[-60, 520], [160, 430], [380, 470], [600, 340], [800, 420], [1010, 300], [1240, 400], [1500, 330], [1740, 430], [1980, 380]]) + 'V800H-60Z'} fill="url(#h1)" opacity={0.75} /><path d={sm([[-60, 570], [220, 500], [520, 560], [820, 480], [1120, 540], [1460, 460], [1760, 530], [1980, 500]]) + 'V800H-60Z'} fill="url(#h2)" opacity={0.85} />
      {seq(2, (k) => seq(6, (i) => { const u = fr(i / 6 + (k ? -t : t)), x = u * 2700 - 390; return <ellipse key={`${k}${i}`} cx={x} cy={560 + k * 70} rx={420} ry={52} fill="url(#mi)" opacity={Math.sin(Math.PI * u) * 0.9} />; }))}
      <path d={sm([[-60, 660], [300, 610], [700, 650], [1010, 606], [1400, 590], [1980, 570]]) + 'V1100H-60Z'} fill="url(#h3)" />
      {/* kincir kecil di bukit */}
      <g transform="translate(1440 590)"><path d="M-26 0L-17 -104H17L26 0Z" fill="#efeae0" /><path d="M4 0V-104H17L26 0Z" fill="#aeb2b4" opacity={0.6} /><path d="M-20 -104Q0 -140 20 -104Z" fill="#7b5860" /><g transform={`translate(0 -106) rotate(${90 * 2 * t})`}>{seq(4, (i) => <g key={i} transform={`rotate(${i * 90 + 20})`}><path d="M0 0V-92" stroke="#6b5148" strokeWidth={5} /><path d="M3 -24H22V-90H3Z" fill="#fbf7ee" stroke="#8d7468" strokeWidth={2} /></g>)}</g></g>
      {[30, 24, 12].map((w, k) => <path key={k} d={`M${P[0][0] - 150} 1110${sm(P).slice(1).replace(/^[^C]*/, '')}L1016 612${sm([...P].reverse().map(([x, y], i) => [x + 8 + (7 - i < 7 ? 150 * ((y - 600) / 500) ** 1.3 : 0), y])).replace('M', 'L')}Z`} fill={['#8d7457', '#c9ae87', '#e6d2ac'][k]} opacity={k ? 0.6 : 0.8} transform={`translate(${k * 6 + w * 0} ${k * 2})`} />)}
      {ST.map((s, i) => <g key={i}><rect x={s.x - s.w / 2} y={s.y - s.h} width={s.w} height={s.h} rx={s.h * 0.35} fill={s.c} stroke="#4d545b" strokeWidth={1.2} strokeOpacity={0.5} /><path d={`M${s.x - s.w * 0.3} ${s.y - s.h * 0.72}h${s.w * 0.45}`} stroke="#fff" strokeWidth={s.h * 0.14} opacity={0.35} strokeLinecap="round" /></g>)}
      {HE.map((row, k) => <g key={k}>{row.filter((h) => { const f = P.reduce((b, q) => (Math.abs(q[1] - h.y) < Math.abs(b[1] - h.y) ? q : b)); return Math.abs(h.x - f[0]) > 60 + (h.y - 600) * 0.38 && !(h.x > 1180 && Math.abs(h.x - lerp(1960, 1180, Math.min(1, Math.max(0, (h.y - 560) / 440)) ** 0.77)) < 60 * h.s); }).map((h, i) => { const w = 9 * h.s * Math.sin(TAU * (2 * t - h.x / 1300 + h.p)); return <g key={i}><path d={seq(5, (j) => `M${h.x + (j - 2) * 9 * h.s} ${h.y}q${w * 0.3 + (j - 2) * 3 * h.s} ${-26 * h.s} ${w + (j - 2) * 8 * h.s} ${-48 * h.s}`).join('')} stroke={h.g} strokeWidth={3.4 * h.s} fill="none" opacity={0.8} />{seq(5, (j) => <ellipse key={j} cx={h.x + w + (j - 2) * 17 * h.s} cy={h.y - (50 + (j % 2) * 9) * h.s} rx={7 * h.s} ry={18 * h.s} fill={h.c} opacity={0.72} transform={`rotate(${(j - 2) * 12 + w} ${h.x + w + (j - 2) * 17 * h.s} ${h.y - 50 * h.s})`} />)}</g>; })}</g>)}
      {P.slice(0, 7).map(([x, y], i) => { const s = lerp(1.5, 0.3, i / 6), X = x - 90 * s - 30, w = 10 * s * wave(t, 3, i * 0.17); return i ? <g key={i}><path d={`M${X} ${y}v${-118 * s}`} stroke="#5f4a44" strokeWidth={6 * s} /><path d={`M${X} ${y - 118 * s}Q${X + 30 * s} ${y - 126 * s + w} ${X + 66 * s} ${y - 96 * s + w}Q${X + 30 * s} ${y - 80 * s + w * 0.5} ${X} ${y - 76 * s}Z`} fill="#d9583f" opacity={0.88} /></g> : null; })}
      {seq(4, (i) => { const u = fr(t + i * 0.13), x = u * 2100 - 90, y = 250 + i * 34 + 24 * Math.sin(u * 9), w = 13 * wave(t, 9, i * 0.2); return <path key={i} d={`M${x - 26} ${y - w}Q${x - 10} ${y - 9} ${x} ${y}Q${x + 10} ${y - 9} ${x + 26} ${y - w}`} stroke="#4d5666" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />; })}
    </Sv>
  );
};
