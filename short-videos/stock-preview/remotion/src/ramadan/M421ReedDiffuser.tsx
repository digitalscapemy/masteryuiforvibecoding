import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Line art: penyebar wangi batang buluh, garisan aroma melukis diri dan menghilang. */
const INK = '#2b2622', TC = '#c8694a';
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const REED = [[-150, -455], [-88, -520], [-30, -470], [34, -545], [92, -480], [158, -430]];
const L = {fill: 'none', stroke: INK, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
export const M421ReedDiffuser: React.FC = () => {
  const t = useT(), BX = 640, BY = 880;
  const scent = (i: number) => {
    const [dx, dy] = REED[i], x0 = BX + dx, y0 = BY - 290 + dy + 270, pts: string[] = [];
    for (let k = 0; k <= 70; k++) { const u = k / 70, amp = 10 + 74 * u, y = y0 - 14 - u * (300 + (i % 3) * 40); pts.push(`${k ? 'L' : 'M'}${(x0 + dx * u * 0.8 + 150 * u * u + amp * Math.sin(TAU * (u * 1.6 - t + i * 0.27))).toFixed(1)} ${y.toFixed(1)}`); }
    return pts.join('');
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f6efe4" />
        {/* bentuk organik di belakang */}
        <path d={(() => { const n = 40; return Array.from({length: n + 1}, (_, i) => { const a = (i * TAU) / n, r = 380 + 34 * Math.sin(2 * a + TAU * t) + 22 * Math.sin(3 * a - TAU * t); return `${i ? 'L' : 'M'}${(620 + Math.cos(a) * r * 1.06).toFixed(1)} ${(520 + Math.sin(a) * r).toFixed(1)}`; }).join('') + 'Z'; })()} fill="#ecd2bd" />
        <path d="M250 880V470C250 300 360 220 640 130C920 220 1030 300 1030 470V880" fill="none" stroke={TC} strokeWidth={5} strokeDasharray="2 15" strokeLinecap="round" strokeDashoffset={-t * 17 * 8} />
        <path d="M908 236A64 64 0 1 0 968 312A52 52 0 1 1 908 236Z" fill={TC} opacity={0.9} />
        {/* aroma */}
        {REED.map((_, i) => { const p = (((t + i / 6) % 1) + 1) % 1, a = ss(p / 0.45), b = ss((p - 0.5) / 0.45); return a - b > 0.005 && <path key={i} d={scent(i)} pathLength={1} fill="none" stroke={i % 2 ? TC : INK} strokeWidth={i % 2 ? 6 : 4} strokeLinecap="round" strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} />; })}
        {/* meja */}
        <path d={`M-20 ${BY}H1180C1300 ${BY} 1330 ${BY - 26} 1390 ${BY - 26}C1440 ${BY - 26} 1440 ${BY + 26} 1390 ${BY + 26}C1360 ${BY + 26} 1360 ${BY} 1400 ${BY}H${W + 20}`} {...L} />
        <path d={`M${BX - 180} ${BY + 34}H${BX + 260}M${BX - 90} ${BY + 60}H${BX + 180}`} {...L} strokeWidth={4} opacity={0.4} />
        {/* batang */}
        {REED.map(([dx, dy], i) => <g key={i} transform={`rotate(${wave(t, 1, i * 0.13) * 0.8} ${BX} ${BY - 60})`}><path d={`M${BX - dx * 0.22} ${BY - 34}L${BX + dx} ${BY - 20 + dy}`} stroke="#f6efe4" strokeWidth={17} strokeLinecap="round" /><path d={`M${BX - dx * 0.22} ${BY - 34}L${BX + dx} ${BY - 20 + dy}`} stroke={i % 2 ? TC : INK} strokeWidth={9} strokeLinecap="round" /></g>)}
        {/* botol */}
        <path d={`M${BX - 46} ${BY - 300}V${BY - 232}C${BX - 120} ${BY - 214} ${BX - 138} ${BY - 180} ${BX - 138} ${BY - 140}V${BY - 24}Q${BX - 138} ${BY} ${BX - 114} ${BY}H${BX + 114}Q${BX + 138} ${BY} ${BX + 138} ${BY - 24}V${BY - 140}C${BX + 138} ${BY - 180} ${BX + 120} ${BY - 214} ${BX + 46} ${BY - 232}V${BY - 300}Z`} fill="#fffaf2" opacity={0.62} />
        <path d={`M${BX - 124} ${BY - 118 + 5 * wave(t, 2)}Q${BX - 62} ${BY - 118 - 14 * wave(t, 2)} ${BX} ${BY - 118 + 5 * wave(t, 2)}T${BX + 124} ${BY - 118 + 5 * wave(t, 2)}V${BY - 30}Q${BX + 124} ${BY - 14} ${BX + 108} ${BY - 14}H${BX - 108}Q${BX - 124} ${BY - 14} ${BX - 124} ${BY - 30}Z`} fill={TC} opacity={0.85} />
        {[0, 1, 2, 3].map((i) => { const p = (t * 2 + i * 0.27) % 1; return <circle key={i} cx={BX - 70 + i * 44 + 6 * wave(t, 3, i * 0.2)} cy={BY - 26 - p * 82} r={7 * Math.sin(Math.PI * p)} fill="#f6efe4" opacity={0.8} />; })}
        <path d={`M${BX - 46} ${BY - 300}V${BY - 232}C${BX - 120} ${BY - 214} ${BX - 138} ${BY - 180} ${BX - 138} ${BY - 140}V${BY - 24}Q${BX - 138} ${BY} ${BX - 114} ${BY}H${BX + 114}Q${BX + 138} ${BY} ${BX + 138} ${BY - 24}V${BY - 140}C${BX + 138} ${BY - 180} ${BX + 120} ${BY - 214} ${BX + 46} ${BY - 232}V${BY - 300}Z`} {...L} strokeWidth={7} /><path d={`M${BX - 58} ${BY - 306}H${BX + 58}M${BX - 50} ${BY - 254}H${BX + 50}`} {...L} strokeWidth={7} />
        <path d={`M${BX - 108} ${BY - 150}V${BY - 60}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
        {/* label bintang lapan */}
        <g transform={`translate(${BX + 6} ${BY - 66})`}><circle r={42} fill="#f6efe4" stroke={INK} strokeWidth={5} /><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16 + t * (TAU / 8), q = i % 2 ? 17 : 29; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill="none" stroke={TC} strokeWidth={5} strokeLinejoin="round" /></g>
        {/* bakul dahan zaitun garis tunggal */}
        <g transform={`translate(1010 ${BY}) rotate(${wave(t, 1, 0.3) * 1.4})`}><path d="M-60 0C-66 -40 -58 -96 -40 -120H40C58 -96 66 -40 60 0Z" {...L} fill="#f6efe4" /><path d="M-52 -76H52M-56 -48H56" {...L} strokeWidth={4} stroke={TC} /><path d="M0 -120C-6 -220 20 -310 86 -380" {...L} />{[[0, -170, 200, 0], [2, -200, 330, 0.1], [12, -248, 205, 0.2], [22, -272, 340, 0.3], [44, -320, 215, 0.4], [60, -344, 350, 0.5], [86, -380, 300, 0.6]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, p) * 5})`}><path d="M0 0C22 -24 62 -26 92 0C62 22 22 20 0 0ZM6 0H78" {...L} strokeWidth={5} fill={i % 3 ? '#f6efe4' : '#dfe0c4'} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
