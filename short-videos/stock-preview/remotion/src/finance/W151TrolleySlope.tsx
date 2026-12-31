import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: troli barang dapur mendaki cerun merah yang semakin tinggi; tanah dan pokok bergerak ke bawah kiri. */
type P = [number, number];
const pt = (p: P[]) => p.map((v) => v.join(',')).join(' ');
const F: React.FC<{p: P[]; c: string}> = ({p, c}) => <polygon points={pt(p)} fill={c} stroke={c} strokeWidth={1.3} strokeLinejoin="round" />;
const A = 24, SL = Math.tan((A * Math.PI) / 180), PER = 1200, gy = (x: number) => 900 - (x - 960) * SL + 40;
const r = mulberry32(5), SEG = Array.from({length: 15}, (_, i) => ({x: i * 80, d: 70 + r() * 60, k: r(), k2: r()})), PINE = [100, 330, 520, 800, 1040].map((x) => ({x, s: 0.7 + r() * 0.6}));
const ball = (x: number, y: number, R: number, c: string[]) => <g transform={`translate(${x} ${y})`}>{Array.from({length: 7}, (_, i) => { const a = (i / 7) * TAU, b = ((i + 1) / 7) * TAU, k = Math.min(2, Math.max(0, Math.round(1 - Math.cos((a + b) / 2 + 2.2) * 1.2))); return <F key={i} p={[[-R * 0.15, -R * 0.2], [Math.cos(a) * R, Math.sin(a) * R], [Math.cos(b) * R, Math.sin(b) * R]]} c={c[k]} />; })}</g>;

export const W151TrolleySlope: React.FC = () => {
  const t = useT(), ph = t * 6, u = ph % 1, push = Math.sin(TAU * ph) * 9, gx = t * PER * 2, jig = wave(t, 12) * 2.5, wa = (gx / 40) * 57.3, W0 = Math.round((gx * 0 + PER * 2) / 40 / TAU) * 360 * t; void u; void wa;
  return (
    <AbsoluteFill style={{background: '#8fd0f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5cb3ee" /><stop offset=".7" stopColor="#d4effc" /><stop offset="1" stopColor="#fff2dc" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[420, 200, 1.2], [980, 120, 0.8], [220, 430, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i / 3) * 34} ${y}) scale(${s})`}><F p={[[-160, 30], [-110, -20], [-50, 30]]} c="#dbeefa" /><F p={[[-110, -20], [-10, -62], [-50, 30]]} c="#ffffff" /><F p={[[-10, -62], [60, 30], [-50, 30]]} c="#eef7fd" /><F p={[[-10, -62], [90, -30], [60, 30]]} c="#ffffff" /><F p={[[90, -30], [150, 30], [60, 30]]} c="#cfe6f6" /></g>)}
        <F p={[[0, 900], [260, 620], [520, 860]]} c="#9cc7dd" /><F p={[[260, 620], [520, 860], [330, 900]]} c="#7fb2cf" /><F p={[[380, 900], [700, 560], [1000, 900]]} c="#a9d1e4" /><F p={[[700, 560], [1000, 900], [760, 900]]} c="#86b9d4" /><F p={[[1500, 700], [1720, 300], [1980, 700]]} c="#a9d1e4" /><F p={[[1720, 300], [1980, 700], [1780, 700]]} c="#86b9d4" />
        {/* pokok sepanjang cerun */}
        {[-1, 0, 1, 2].map((m) => PINE.map((q, i) => { const x = q.x + m * PER - (gx % PER); return x > -160 && x < W + 160 ? <g key={`${m}${i}`} transform={`translate(${x} ${gy(x) + 6}) scale(${q.s})`}><F p={[[-9, 10], [9, 10], [7, -40], [-7, -40]]} c="#7a4b34" />{[0, 1, 2].map((j) => <g key={j}><F p={[[-66 + j * 14, -30 - j * 56], [0, -130 - j * 50], [0, -30 - j * 56]]} c={['#4cb37e', '#56c08a', '#66cf99'][j]} /><F p={[[66 - j * 14, -30 - j * 56], [0, -130 - j * 50], [0, -30 - j * 56]]} c={['#2c8a5e', '#339768', '#3fa775'][j]} /></g>)}</g> : null; }))}
        {/* cerun */}
        {[-1, 0, 1, 2].map((m) => SEG.map((q, i) => { const x = q.x + m * PER - (gx % PER); if (x < -100 || x > W + 20) return null; const y0 = gy(x), y1 = gy(x + 80); return <g key={`${m}${i}`}><F p={[[x, y0], [x + 80, y1], [x + 80, y1 + q.d], [x, y0 + SEG[(i + 14) % 15].d]]} c={q.k > 0.5 ? '#f0584f' : '#e54a46'} /><F p={[[x, y0 + SEG[(i + 14) % 15].d], [x + 80, y1 + q.d], [x + 40, 1500]]} c={q.k2 > 0.5 ? '#c93a40' : '#b93039'} /><F p={[[x + 80, y1 + q.d], [x + 120, 1500], [x + 40, 1500]]} c="#a02733" /><F p={[[x, y0], [x + 80, y1], [x + 40, (y0 + y1) / 2 + 26]]} c="#ff7a6b" /></g>; }))}
        {[-1, 0, 1, 2].map((m) => [0, 1, 2, 3, 4, 5].map((i) => { const x = i * 200 + m * PER - (gx % PER); return x > -80 && x < W ? <g key={`${m}${i}`} transform={`translate(${x} ${gy(x) + 78}) rotate(${-A})`}><F p={[[0, 0], [34, -26], [34, -8], [92, -8], [92, 10], [34, 10], [34, 26]].map(([a, b]) => [90 - a, b] as P)} c="#ffd0c4" /></g> : null; }))}
        {/* troli */}
        <g transform={`translate(${1190 + push} ${gy(1190 + push) - 4}) rotate(${-A})`}>
          <F p={[[-240, 2], [240, 2], [180, 20], [-200, 20]]} c="#a02733" />
          <g transform={`translate(0 ${jig})`}>
            <path d="M-262 -410L-196 -386L-120 -96H150" stroke="#33527a" strokeWidth={17} fill="none" strokeLinejoin="round" /><path d="M-120 -96L-150 -44M150 -96L160 -44M-150 -44H160" stroke="#5b7ca6" strokeWidth={14} fill="none" strokeLinecap="round" /><rect x={-296} y={-428} width={72} height={26} rx={12} fill="#f0584f" />
            {/* barang */}
            <F p={[[-120, -330], [-40, -330], [-40, -520], [-80, -560], [-120, -520]]} c="#ffffff" /><F p={[[-40, -330], [-40, -520], [-80, -560], [-80, -330]]} c="#d9e8f3" /><F p={[[-120, -450], [-40, -450], [-40, -400], [-120, -400]]} c="#3f8fd6" />
            <F p={[[-20, -330], [70, -330], [88, -500], [-8, -500]]} c="#e2a860" /><F p={[[30, -330], [70, -330], [88, -500], [40, -500]]} c="#c98a42" />{[-6, 24, 54].map((x, i) => <g key={i} transform={`rotate(${-10 + i * 12} ${x + 20} -480)`}><F p={[[x, -480], [x + 32, -480], [x + 28, -600], [x + 14, -618], [x + 2, -600]]} c="#f2c27a" /><F p={[[x + 16, -480], [x + 32, -480], [x + 28, -600], [x + 14, -618]]} c="#d99e52" /></g>)}
            {ball(120, -372, 50, ['#ff8a6b', '#ef5a4a', '#c43b3c'])}{ball(176, -350, 42, ['#c5e86c', '#93c83e', '#659a28'])}{[-50, -20, 12, 40].map((a, i) => <F key={i} p={[[150, -400], [150 + Math.sin(a / 57) * 130 - 18, -400 - Math.cos(a / 57) * 120], [150 + Math.sin(a / 57) * 150, -400 - Math.cos(a / 57) * 150], [150 + Math.sin(a / 57) * 130 + 18, -400 - Math.cos(a / 57) * 110]]} c={i % 2 ? '#4cb37e' : '#2c8a5e'} />)}
            <F p={[[-190, -370], [232, -340], [180, -130], [-128, -130]]} c="#6f93bd" /><F p={[[-190, -370], [232, -340], [20, -250]]} c="#93b3d6" /><F p={[[-190, -370], [20, -250], [-128, -130]]} c="#7fa2ca" /><F p={[[232, -340], [180, -130], [20, -250]]} c="#5479a6" />{[-120, -60, 0, 60, 120].map((x) => <path key={x} d={`M${x * 1.24} ${-354 + x * 0.06}L${x * 0.95 + 14} -132`} stroke="#33527a" strokeWidth={6} opacity={0.6} />)}<path d="M-172 -300L214 -276M-154 -220L198 -204" stroke="#33527a" strokeWidth={6} opacity={0.6} /><path d="M-194 -372L236 -342" stroke="#33527a" strokeWidth={15} strokeLinecap="round" />
          </g>
          {[-146, 158].map((x) => <g key={x} transform={`translate(${x} -30) rotate(${W0})`}><polygon points={pt(Array.from({length: 10}, (_, i) => [Math.cos((i / 10) * TAU) * 33, Math.sin((i / 10) * TAU) * 33] as P))} fill="#24344f" />{[0, 1, 2, 3, 4].map((i) => <polygon key={i} points={pt([[0, 0], [Math.cos((i / 5) * TAU) * 20, Math.sin((i / 5) * TAU) * 20], [Math.cos(((i + 0.5) / 5) * TAU) * 20, Math.sin(((i + 0.5) / 5) * TAU) * 20]])} fill="#dbe8f4" />)}</g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
