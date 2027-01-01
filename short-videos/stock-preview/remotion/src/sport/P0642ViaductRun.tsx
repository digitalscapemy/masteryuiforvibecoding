import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const K = '#3b2a1e', r = mulberry32(241), DY = 470;
const hatch = (x: number, y: number, w: number, h: number, g: number, s = 0) => { let d = ''; for (let a = 0; a < w; a += g) d += `M${(x + a).toFixed(1)} ${(y + r() * 3).toFixed(1)}l${(s + r() * 2).toFixed(1)} ${(h * (0.75 + r() * 0.25)).toFixed(1)}`; return d; };
const PX = seq(8, (i) => 60 + i * 260);
const STONE = PX.map((x) => { let d = ''; for (let y = DY + 190; y < 930; y += 17) { d += `M${x - 34 - (y - 600) * 0.03} ${y}h${68 + (y - 600) * 0.06}`; const k = Math.floor(y / 17) % 2; d += `M${x - 14 + k * 16} ${y}v17M${x + 12 + k * 12 - 24} ${y}v17`; } return d; });
const SHD = PX.map((x) => hatch(x + 8, DY + 188, 28, 300, 4)), HILL = seq(60, (i) => { const x = i * 34 - 40, y = 520 - 90 * Math.sin(i * 0.17) - 60 * Math.sin(i * 0.43 + 1); return [x, y]; });
const HH = HILL.map(([x, y]) => seq(5, (k) => `M${x + k * 7} ${y + 8 + k * 2}l${-20 - r() * 14} ${50 + r() * 60}`).join('')).join(''), TREES = seq(70, () => ({x: r() * W, y: 890 + r() * 170, s: 0.5 + r() * 0.8, p: r()})).sort((a, b) => a.y - b.y).filter((q) => Math.abs(q.x - (900 + (q.y - 880) * 1.1)) > 110 + (q.y - 880) * 0.7);
/** Laluan pejalan di atas jejambat batu, gaya ukiran halus. */
export const P0642ViaductRun: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f2e7cf">
      <defs><clipPath id="c"><rect x={60} y={60} width={W - 120} height={H - 120} /></clipPath></defs>
      <g clipPath="url(#c)">
        {seq(38, (i) => <path key={i} d={`M60 ${74 + i * 9 + i * i * 0.06}H1860`} stroke={K} strokeWidth={1.3} opacity={0.4 - i * 0.009} strokeDasharray={`${300 + i * 23} ${8 + (i % 5) * 9}`} strokeDashoffset={(i % 2 ? 1 : -1) * t * (308 + i * 23 + (i % 5) * 9)} />)}
        {[[380, 190, 1.2, 0], [1420, 160, 1.4, 0.4], [900, 250, 0.8, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 34 * wave(t, 1, p)} ${y}) scale(${s})`}><path d="M-130 26C-170 20 -160 -20 -120 -16C-112 -60 -50 -66 -34 -36C-8 -80 70 -66 70 -22C112 -36 150 10 112 26Z" fill="#f2e7cf" stroke={K} strokeWidth={2.4} />{seq(9, (k) => <path key={k} d={`M${-106 + k * 24} 20q${18} -6 30 -22`} stroke={K} strokeWidth={1.4} fill="none" opacity={0.6} />)}</g>)}
        <path d={sm(HILL) + 'V1100H-60Z'} fill="#dfe0bd" stroke={K} strokeWidth={2.6} /><path d={HH} stroke={K} strokeWidth={1.3} opacity={0.45} /><path d={sm(seq(20, (i) => [i * 110 - 60, 700 - 60 * Math.sin(i * 0.9 + 2)])) + 'V1100H-60Z'} fill="#c5cf9f" stroke={K} strokeWidth={2.4} />
        {/* sungai */}
        <path d="M760 760C860 800 800 860 880 900C960 950 920 1010 980 1100H1330C1230 1010 1130 950 1060 900C980 850 960 800 1000 760Z" fill="#a9c3b9" stroke={K} strokeWidth={2.4} />
        {seq(15, (i) => { const u = i / 15, y = 780 + u * 300, cx = lerp(880, 1150, u ** 1.2), w = lerp(70, 150, u); return <path key={i} d={`M${cx - w} ${y}q${w * 0.3} ${7} ${w * 0.6} 0t${w * 0.7} 0t${w * 0.6} 0`} stroke={K} strokeWidth={2} fill="none" strokeDasharray={`${40 + i * 3} ${20}`} strokeDashoffset={-(60 + i * 3) * 3 * t} opacity={0.65} />; })}
        {/* jejambat */}
        <path d={`M-20 ${DY + 20}H1940V${DY + 220}${[...PX].reverse().map((x, i) => { const n = PX.length - 1 - i; return `H${x + 36}L${x + 46} 960H${x - 46}L${x - 36} ${DY + 190}${n ? `A94 94 0 0 0 ${PX[n - 1] + 36} ${DY + 190}` : ''}`; }).join('')}H-20Z`} fill="#e3c9a0" stroke={K} strokeWidth={4} strokeLinejoin="round" />
        {STONE.map((d, i) => <g key={i}><path d={d} stroke={K} strokeWidth={1.2} opacity={0.6} /><path d={SHD[i]} stroke={K} strokeWidth={1.6} opacity={0.75} /></g>)}
        {PX.slice(1).map((x, i) => { const cx = (x + PX[i]) / 2; return <g key={i}><path d={`M${cx - 94} ${DY + 190}A94 94 0 0 1 ${cx + 94} ${DY + 190}`} fill="none" stroke={K} strokeWidth={3} /><path d={`M${cx - 112} ${DY + 190}A112 112 0 0 1 ${cx + 112} ${DY + 190}`} fill="none" stroke={K} strokeWidth={2} />{seq(15, (k) => { const a = Math.PI + (k / 14) * Math.PI; return <path key={k} d={`M${cx + Math.cos(a) * 94} ${DY + 190 + Math.sin(a) * 94}L${cx + Math.cos(a) * 112} ${DY + 190 + Math.sin(a) * 112}`} stroke={K} strokeWidth={2} />; })}<circle cx={x} cy={DY + 112} r={15} fill="none" stroke={K} strokeWidth={2.4} /></g>; })}
        <path d={`M-20 ${DY + 8}H1940V${DY + 34}H-20Z`} fill="#c9a877" stroke={K} strokeWidth={3} />{seq(98, (i) => <path key={i} d={`M${i * 20} ${DY + 20}v14`} stroke={K} strokeWidth={1.6} />)}<path d={`M-20 ${DY - 24}H1940`} stroke={K} strokeWidth={5} />{seq(66, (i) => <path key={i} d={`M${i * 30} ${DY - 24}V${DY + 8}`} stroke={K} strokeWidth={3} />)}
        {/* bendera kecil berlari: gelombang */}
        {seq(13, (i) => { const x = 110 + i * 145, w = (q: number) => 9 * wave(t, 3, q - i * 0.12), red = i % 2; return <g key={i}><path d={`M${x} ${DY - 20}V${DY - 142}`} stroke={K} strokeWidth={4.5} /><circle cx={x} cy={DY - 145} r={5} fill={K} /><path d={`M${x} ${DY - 138}C${x + 24} ${DY - 146 + w(0)} ${x + 48} ${DY - 128 + w(0.15)} ${x + 78} ${DY - 138 + w(0.3)}V${DY - 90 + w(0.3)}C${x + 48} ${DY - 80 + w(0.15)} ${x + 24} ${DY - 98 + w(0)} ${x} ${DY - 90}Z`} fill={red ? '#b8503a' : '#55775a'} stroke={K} strokeWidth={2.6} />{seq(5, (k) => <path key={k} d={`M${x + 8 + k * 14} ${DY - 112 + w(k * 0.06)}v20`} stroke={K} strokeWidth={1.5} opacity={0.7} />)}</g>; })}
        {TREES.map((q, i) => { const b = 3 * wave(t, 2, q.p); return <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s})`}><path d={`M-4 0L0 -40L4 0Z`} fill={K} /><path d={`M${-44 + b} -40C${-60 + b} -66 ${-36 + b} -90 ${-16 + b} -84C${-6 + b} -116 ${36 + b} -108 ${34 + b} -80C${60 + b} -74 ${58 + b} -40 ${34 + b} -36Z`} fill={i % 2 ? '#8fa06c' : '#a9b57f'} stroke={K} strokeWidth={3} />{seq(5, (k) => <path key={k} d={`M${b + 2 + k * 9} ${-44 - k * 3}l10 -22`} stroke={K} strokeWidth={2} />)}</g>; })}
        {seq(4, (i) => { const u = fr(t + i * 0.08), x = u * 2000 - 40, y = 330 + (i % 2) * 34 + 16 * Math.sin(u * 12.57 + i), w = 12 * wave(t, 9, i * 0.2); return <path key={i} d={`M${x - 26} ${y - w}Q${x - 9} ${y - 8} ${x} ${y}Q${x + 9} ${y - 8} ${x + 26} ${y - w}`} stroke={K} strokeWidth={3.4} fill="none" />; })}
      </g>
      <rect x={60} y={60} width={W - 120} height={H - 120} fill="none" stroke={K} strokeWidth={5} /><rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={K} strokeWidth={1.8} />
    </Sv>
  );
};
