import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelan biru akson sebagai kabel: salutan mielin dibelah menunjukkan lapisan, impuls kuning melompat dari nodus ke nodus. */
const N = 5, X0 = 150, SEG = 324, CY = 560, RR = 118;
export const D167MyelinPlan: React.FC = () => {
  const t = useT(), HOP = 6, K = 3, u = (t * K) % 1, pos = u * (HOP + 2) - 1, hop = Math.floor(pos), f = pos - hop;
  const node = (i: number) => X0 + i * SEG, hit = (i: number) => { const d = pos - i; return d >= 0 && d < 1.4 ? Math.exp(-((d / 0.42) ** 2)) : d < 0 ? Math.exp(-((d / 0.1) ** 2)) : 0; };
  const dim = (x1: number, x2: number, y: number) => <path d={`M${x1} ${y}H${x2}M${x1 + 18} ${y - 7}L${x1} ${y}L${x1 + 18} ${y + 7}M${x2 - 18} ${y - 7}L${x2} ${y}L${x2 - 18} ${y + 7}M${x1} ${y - 18}V${y + 18}M${x2} ${y - 18}V${y + 18}`} stroke="#a9d4ff" strokeWidth={2.6} fill="none" opacity={0.75} />;
  return (
    <AbsoluteFill style={{background: '#0b3a73'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a5ca6" /><stop offset="0.5" stopColor="#0e4583" /><stop offset="1" stopColor="#072a57" /></linearGradient>
          <pattern id="g" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" stroke="#8cc4ff" strokeWidth={1} fill="none" opacity={0.17} /></pattern><pattern id="G" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" stroke="#8cc4ff" strokeWidth={2} fill="none" opacity={0.25} /></pattern>
          <pattern id="ha" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V13" stroke="#d6ebff" strokeWidth={2.4} opacity={0.4} /></pattern>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff2a8" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffd84f" stopOpacity="0.45" /><stop offset="1" stopColor="#ffd84f" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#G)" />
        <path d={`M0 ${CY}H1920`} stroke="#a9d4ff" strokeWidth={2.4} strokeDasharray="40 12 8 12" opacity={0.6} />
        {/* teras akson berterusan */}
        <path d={`M-20 ${CY - 36}H1940M-20 ${CY + 36}H1940`} stroke="#eaf5ff" strokeWidth={5} />{[-18, 0, 18].map((y, i) => <path key={y} d={`M-20 ${CY + y}H1940`} stroke="#bfe0ff" strokeWidth={2.6} strokeDasharray="70 26" strokeDashoffset={-96 * (4 + i) * t} opacity={0.55} />)}
        {Array.from({length: N}, (_, i) => { const a = node(i) + 30, b = node(i + 1) - 30, cut = i === 2; return <g key={i}>
          <path d={`M${a + 36} ${CY - RR}H${b - 36}C${b - 6} ${CY - RR} ${b} ${CY - 70} ${b} ${CY - 40}H${a}C${a} ${CY - 70} ${a + 6} ${CY - RR} ${a + 36} ${CY - RR}Z`} fill={cut ? '#0e4583' : '#1c61ad'} stroke="#eaf5ff" strokeWidth={5} /><path d={`M${a + 36} ${CY + RR}H${b - 36}C${b - 6} ${CY + RR} ${b} ${CY + 70} ${b} ${CY + 40}H${a}C${a} ${CY + 70} ${a + 6} ${CY + RR} ${a + 36} ${CY + RR}Z`} fill="#1c61ad" stroke="#eaf5ff" strokeWidth={5} />
          {!cut && <><path d={`M${a + 36} ${CY - RR}H${b - 36}C${b - 6} ${CY - RR} ${b} ${CY - 70} ${b} ${CY - 40}H${a}C${a} ${CY - 70} ${a + 6} ${CY - RR} ${a + 36} ${CY - RR}Z`} fill="url(#ha)" /><path d={`M${a} ${CY - 40}H${b}M${a} ${CY + 40}H${b}`} stroke="#eaf5ff" strokeWidth={3} strokeDasharray="12 9" opacity={0.7} /></>}
          <path d={`M${a + 36} ${CY + RR}H${b - 36}C${b - 6} ${CY + RR} ${b} ${CY + 70} ${b} ${CY + 40}H${a}C${a} ${CY + 70} ${a + 6} ${CY + RR} ${a + 36} ${CY + RR}Z`} fill="url(#ha)" />
          {cut && [54, 68, 82, 96].map((r) => <path key={r} d={`M${a + 12 + (r - 54) * 0.4} ${CY - r}H${b - 12 - (r - 54) * 0.4}`} stroke="#bfe0ff" strokeWidth={6} opacity={0.9} />)}
          <ellipse cx={(a + b) / 2} cy={CY + RR - 22} rx={30} ry={13} fill="#0e4583" stroke="#eaf5ff" strokeWidth={4} />
          {/* medan mengisi salutan semasa lompatan melepasinya */}
          {hop === i && <path d={`M${a} ${CY - RR - 26}Q${(a + b) / 2} ${CY - RR - 70} ${b} ${CY - RR - 26}`} stroke="#ffe27a" strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" fill="none" opacity={Math.sin(Math.PI * f)} />}
        </g>; })}
        {/* nodus: saluran ion terbuka, cincin merebak */}
        {Array.from({length: N + 1}, (_, i) => { const x = node(i), h = hit(i); return <g key={i}><circle cx={x} cy={CY} r={150} fill="url(#gl)" opacity={h} />{[-1, 1].map((s) => [-14, 14].map((o) => <rect key={`${s}${o}`} x={x + o * (1 + 0.5 * h) - 5} y={CY + s * 36 - 16} width={10} height={32} rx={5} fill={h > 0.25 ? '#ffe27a' : '#7fb8ee'} stroke="#eaf5ff" strokeWidth={3} />))}{h > 0.04 && [-1, 1].map((s) => [0, 1, 2].map((q) => { const v = ((1 - h) + q / 3) % 1; return <circle key={`${s}${q}`} cx={x + (q - 1) * 5} cy={CY + s * (120 - v * 104)} r={6} fill="#ffe27a" opacity={h} />; }))}</g>; })}
        {(() => { const x = node(hop) + SEG * f, y = CY - Math.sin(Math.PI * f) * 200; return x < 1990 ? <g><circle cx={x} cy={y} r={80} fill="url(#gl)" /><path d={`M${x - 8} ${y - 30}L${x + 14} ${y - 4}H${x + 1}L${x + 10} ${y + 30}L${x - 16} ${y + 2}H${x - 1}Z`} fill="#fff6c8" stroke="#e0a91e" strokeWidth={3} strokeLinejoin="round" /></g> : null; })()}
        {dim(node(2) + 30, node(3) - 30, 760)}{dim(node(1) - 30, node(1) + 30, 720)}
        {/* pandangan keratan bulat */}
        <path d={`M${node(4) - 160} ${CY + RR + 14}L1500 768`} stroke="#a9d4ff" strokeWidth={2.6} strokeDasharray="8 8" /><g transform="translate(1580 852)"><circle r={134} fill="#0a356b" stroke="#eaf5ff" strokeWidth={5} /><path d={Array.from({length: 241}, (_, i) => { const a = (i / 240) * TAU * 5, r = 44 + (i / 240) * 72; return `${i ? 'L' : 'M'}${(Math.cos(a + TAU * t) * r).toFixed(1)} ${(Math.sin(a + TAU * t) * r).toFixed(1)}`; }).join('')} stroke="#d6ebff" strokeWidth={6} fill="none" /><circle r={34} fill="#1c61ad" stroke="#eaf5ff" strokeWidth={4} /><circle r={11 + 3 * wave(t, 6)} fill="#ffe27a" /></g>
        {dim(1446, 1714, 1010)}
        <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke="#d6ebff" strokeWidth={4} />{[[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#0b3a73" stroke="#d6ebff" strokeWidth={4} />)}
      </svg>
    </AbsoluteFill>
  );
};
