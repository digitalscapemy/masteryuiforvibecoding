import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, pl, seq, Sv} from './P0601StartCorral';

/** Garisan penamat di kaki rumah api, gaya art deco navy dan emas. */
export const P0622LighthouseFinish: React.FC = () => {
  const t = useT(), lx = 1340, ly = 268;
  const beam = (o: number) => { const a = TAU * (t + o), c = Math.cos(a), w = 0.035 + 0.1 * Math.abs(Math.sin(a)); const R = 2000, f = 1 - 0.6 * Math.max(0, Math.sin(a)); const an = Math.atan2(Math.sin(a) * 0.16, c); return <path key={o} d={pl([[lx, ly], [lx + Math.cos(an - w) * R * (Math.abs(c) * 0.9 + 0.1), ly + Math.sin(an - w) * R], [lx + Math.cos(an + w) * R * (Math.abs(c) * 0.9 + 0.1), ly + Math.sin(an + w) * R]])} fill={c > 0 ? 'url(#bR)' : 'url(#bL)'} opacity={f} />; };
  return (
    <Sv>
      <defs>
        <G id="s" s={[[0, '#081a33'], [0.7, '#14496a'], [1, '#2b7f8c']]} /><linearGradient id="bR" gradientUnits="userSpaceOnUse" x1={lx} x2={lx + 900}><stop offset={0} stopColor="#fff3c4" stopOpacity={0.95} /><stop offset={1} stopColor="#f6d27a" stopOpacity={0} /></linearGradient><linearGradient id="bL" gradientUnits="userSpaceOnUse" x1={lx} x2={lx - 1500}><stop offset={0} stopColor="#fff3c4" stopOpacity={0.95} /><stop offset={1} stopColor="#f6d27a" stopOpacity={0} /></linearGradient>
        <G id="g" a={[0, 0, 1, 0]} s={[[0, '#8d6420'], [0.35, '#f8dd94'], [0.7, '#d3a041'], [1, '#7c5518']]} /><G id="tw" a={[0, 0, 1, 0]} s={[[0, '#c8b894'], [0.3, '#fff8e6'], [1, '#a28f6c']]} /><G id="h" r s={[[0, '#fff6d2'], [0.3, '#ffe08a', 0.6], [1, '#ffcf5a', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#s)" />
      {seq(7, (i) => <path key={i} d={`M${-20} ${130 + i * 74}H${W + 20}`} stroke="#d3a041" strokeWidth={2} opacity={0.12 + 0.05 * wave(t, 1, i / 7)} />)}
      {seq(34, (i) => { const x = (i * 283) % 1900, y = 40 + ((i * 167) % 470), s = 5 + (i % 4) * 3 + 2 * wave(t, 2, i * 0.3); return <path key={i} d={`M${x} ${y - s * 2}L${x + s * 0.4} ${y}L${x} ${y + s * 2}L${x - s * 0.4} ${y}ZM${x - s} ${y}L${x} ${y - s * 0.3}L${x + s} ${y}L${x} ${y + s * 0.3}Z`} fill="#f8dd94" opacity={0.75} />; })}
      {beam(0)}{beam(0.5)}
      {/* ombak kipas */}
      {seq(6, (k) => { const y = 700 + k * 62, n = 17, w = 130, o = fr((k % 2 ? 1 : -1) * t + k * 0.5) * w; return <g key={k}>{seq(n, (i) => { const x = i * w - w * 1.2 + o; return <g key={i}>{[65, 50, 35, 20].map((q, j) => <circle key={q} cx={x} cy={y + 50} r={q} fill={j % 2 ? ['#d3a041', '#b88634'][k % 2] : ['#0c2f4f', '#103b5c', '#0a2744'][k % 3]} />)}</g>; })}</g>; })}
      {/* tebing bertingkat */}
      <path d="M900 1080L940 900H1010L1040 800H1110L1140 716H1540L1570 800H1640L1670 900H1740L1790 1080Z" fill="#0a1a30" /><path d="M940 900H1010L1040 800H1110L1140 716H1540L1570 800H1640L1670 900H1740" stroke="url(#g)" strokeWidth={9} fill="none" />
      {seq(21, (i) => <path key={i} d={`M${1000 + i * 34} 1080V${i < 2 || i > 18 ? 930 : i < 5 || i > 15 ? 830 : 742}`} stroke="#d3a041" strokeWidth={3} opacity={0.4} />)}
      {/* rumah api */}
      <path d={`M${lx - 92} 716L${lx - 58} 330H${lx + 58}L${lx + 92} 716Z`} fill="url(#tw)" />
      {seq(4, (i) => { const y = 380 + i * 90, a = 58 + ((y - 330) / 386) * 34, b = 58 + ((y + 40 - 330) / 386) * 34; return <path key={i} d={pl([[lx - a, y], [lx, y + 26], [lx + a, y], [lx + b, y + 40], [lx, y + 66], [lx - b, y + 40]])} fill="#0f3a5a" />; })}
      <path d={`M${lx - 22} 716V650Q${lx} 622 ${lx + 22} 650V716Z`} fill="#0a1a30" stroke="url(#g)" strokeWidth={5} />
      <path d={`M${lx - 84} 330H${lx + 84}L${lx + 70} 312H${lx - 70}Z`} fill="url(#g)" /><rect x={lx - 42} y={226} width={84} height={86} fill="#fff3c4" /><circle cx={lx} cy={ly} r={250 + 30 * Math.abs(wave(t, 1))} fill="url(#h)" opacity={0.6} /><circle cx={lx} cy={ly} r={27} fill="#fff" />
      {[-42, -14, 14, 42].map((x) => <path key={x} d={`M${lx + x} 226V312`} stroke="#0a1a30" strokeWidth={6} />)}<path d={`M${lx - 60} 226H${lx + 60}L${lx + 24} 180H${lx - 24}Z`} fill="url(#g)" /><path d={`M${lx - 24} 180Q${lx} 130 ${lx + 24} 180Z`} fill="#f8dd94" /><path d={`M${lx} 158V96`} stroke="#f8dd94" strokeWidth={6} />
      {/* gerbang penamat */}
      {(() => { const x = lx, y = 716; return <g><path d={`M${x - 186} ${y}V556H${x - 166}V${y}ZM${x + 166} ${y}V556H${x + 186}V${y}Z`} fill="url(#g)" /><path d={`M${x - 206} 556H${x + 206}L${x + 180} 506H${x + 70}L${x} 474L${x - 70} 506H${x - 180}Z`} fill="#b33a32" stroke="url(#g)" strokeWidth={6} />{seq(12, (i) => <rect key={i} x={x - 156 + i * 26} y={520 + (i % 2) * 14} width={26} height={14} fill="#fff8e6" />)}{[-1, 1].map((d) => seq(3, (k) => <path key={`${d}${k}`} d={`M${x + d * 166} ${y - 24 - k * 20}Q${x + d * 90} ${y + 6 - k * 16 + 4 * wave(t, 3, k * 0.1)} ${x + d * 24} ${y - 30 - k * 14}`} stroke="#d3a041" strokeWidth={3} fill="none" opacity={0.7} />))}</g>; })()}
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke="url(#g)" strokeWidth={7} /><rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke="#d3a041" strokeWidth={2} />
    </Sv>
  );
};
