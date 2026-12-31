import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: gantri CT dibuka, tiub sinar-X mengelilingi cincin, pancaran kipas ke lengkung pengesan. */
const L = '#e6f3ff', CX = 690, CY = 540;
const arc = (R: number, a: number, b: number) => `M${Math.cos(a) * R} ${Math.sin(a) * R}A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${Math.cos(b) * R} ${Math.sin(b) * R}`;

export const D356CtGantry: React.FC = () => {
  const t = useT(), a = t * 360 * 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#123f8c" /><stop offset="1" stopColor="#0a2358" /></linearGradient><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#7fb0ea" strokeWidth="1.3" opacity="0.32" /></pattern><radialGradient id="b" gradientUnits="userSpaceOnUse" cx="0" cy="-346" r="640"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0.06" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" stroke="none" /><rect width={W} height={H} fill="url(#g)" stroke="none" />
      <path d="M60 60H1860V1020H60Z" strokeWidth={3} opacity={0.6} />{[[60, 60], [1860, 60], [60, 1020], [1860, 1020]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill="#0a2358" />)}
      <g transform={`translate(${CX} ${CY})`}>
        <path d="M-470 440V-150C-470 -390 -250 -480 0 -480S470 -390 470 -150V440Z" fill="#0f3378" fillOpacity={0.6} strokeWidth={6} /><path d="M-520 440H520V476H-520Z" fill="#0f3378" />
        <path d={`M0 -500V500M-560 0H560`} strokeDasharray="30 10 6 10" strokeWidth={2.5} opacity={0.6} />
        <circle r={412} strokeWidth={3} opacity={0.6} /><circle r={420} strokeWidth={14} strokeDasharray="3 41" opacity={0.75} transform={`rotate(${a})`} />
        <circle r={212} fill="#0a2358" strokeWidth={7} /><circle r={226} strokeWidth={2.5} />
        <g transform={`rotate(${a})`}>
          <path d={`M0 -338L${Math.cos(0.96) * 368} ${Math.sin(0.96) * 368}A368 368 0 0 1 ${-Math.cos(0.96) * 368} ${Math.sin(0.96) * 368}Z`} fill="url(#b)" stroke="none" />
          {Array.from({length: 9}, (_, i) => { const q = 0.96 + (i / 8) * (Math.PI - 1.92); return <path key={i} d={`M0 -338L${Math.cos(q) * 366} ${Math.sin(q) * 366}`} stroke="#ffe08a" strokeWidth={3} strokeDasharray="16 18" strokeDashoffset={-t * 34 * 30} opacity={0.8} />; })}
          <path d={arc(392, 0.9, Math.PI - 0.9)} strokeWidth={34} stroke="#0f3378" /><path d={arc(376, 0.9, Math.PI - 0.9)} strokeWidth={5} /><path d={arc(408, 0.9, Math.PI - 0.9)} strokeWidth={5} />{Array.from({length: 25}, (_, i) => { const q = 0.92 + (i / 24) * (Math.PI - 1.84), v = Math.max(0, wave(t, 10, i * 0.19)); return <path key={i} d={`M${Math.cos(q) * 382} ${Math.sin(q) * 382}L${Math.cos(q) * 402} ${Math.sin(q) * 402}`} stroke={v > 0.5 ? '#ffe08a' : L} strokeWidth={8} />; })}
          <g transform="translate(0 -372)"><rect x={-66} y={-34} width={132} height={58} rx={12} fill="#0a2358" strokeWidth={6} /><circle r={15} cy={-5} stroke="#ffe08a" strokeWidth={5} /><path d="M-48 -5h22M26 -5h22M-14 24L0 38L14 24" stroke="#ffe08a" strokeWidth={5} /></g>
          <path d={arc(392, Math.PI + 0.3, Math.PI + 0.9)} strokeWidth={5} /><rect x={-424} y={-30} width={46} height={60} rx={8} fill="#0a2358" /><rect x={378} y={-30} width={46} height={60} rx={8} fill="#0a2358" />
        </g>
        {/* objek imbasan: fantom bulat dengan sisipan */}
        <circle r={112} fill="#133f8f" strokeWidth={5} />{[0, 72, 144, 216, 288].map((q, i) => <circle key={q} cx={Math.cos((q * TAU) / 360) * 66} cy={Math.sin((q * TAU) / 360) * 66} r={15 + i * 1.6} fill={`rgba(230,243,255,${0.15 + i * 0.17})`} />)}<circle r={17} strokeDasharray="6 7" /><path d="M-190 128H190M-160 128L-130 158H130L160 128" strokeWidth={6} />
      </g>
      {/* rekonstruksi: sinogram di kanan */}
      <g transform="translate(1360 170)"><rect width={400} height={260} rx={10} fill="#0a2358" fillOpacity={0.75} />{Array.from({length: 7}, (_, k) => <path key={k} d={Array.from({length: 41}, (_, i) => `${i ? 'L' : 'M'}${10 + i * 9.5} ${(130 + (26 + k * 13) * Math.sin((i / 40) * TAU + k * 1.25 - TAU * t * 2)).toFixed(1)}`).join('')} stroke={k % 2 ? L : '#ffe08a'} strokeWidth={4} opacity={0.75} />)}<path d="M-30 130H-6M-1 122l10 8l-10 8" transform="translate(-14 0)" /></g>
      <path d={`M${CX + 420} 300H1340`} strokeDasharray="12 12" strokeDashoffset={-t * 24 * 8} strokeWidth={3} />
    </svg>
  );
};
