import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ilustrasi vintaj: seismograf gelendong loyang merekod gempa; dakwat bergerak bersama kertas, jarum mengayun ikut jejak. Ruang teks atas. */
/** jejak berkala x∈[0,1): tenang, gelombang P, gelombang S besar, reda */
const sig = (u: number) => { const x = ((u % 1) + 1) % 1, e = 0.05 + 0.3 * Math.exp(-(((x - 0.34) / 0.05) ** 2)) + 1.0 * Math.exp(-(((x - 0.52) / 0.075) ** 2)) + 0.42 * Math.exp(-(((x - 0.68) / 0.09) ** 2)); return e * (Math.sin(TAU * 34 * x) * 0.6 + Math.sin(TAU * 57 * x + 1) * 0.4 + Math.sin(TAU * 21 * x + 2) * 0.3); };
export const D454Seismograph: React.FC = () => {
  const t = useT(), DX = 640, DW = 900, CY = 640, R = 210, LN = '#3d2f22', amp = 92, NX = DX + 560, k = 2, cur = sig(t * k), shake = Math.abs(cur) * 0.6;
  const row = (o: number, y: number, a: number) => { let d = ''; const n = 460; for (let i = 0; i <= n; i++) { const x = DX + (i / n) * DW, u = t * k - (x - NX) / 1100 * 1 + o; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y - sig(u) * a).toFixed(1)}`; } return d; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#efe0bd" /><stop offset="0.7" stopColor="#dcc592" /><stop offset="1" stopColor="#a98a55" /></radialGradient><linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f7a55" /><stop offset="0.18" stopColor="#efe4c8" /><stop offset="0.45" stopColor="#fffaea" /><stop offset="0.8" stopColor="#e2d2ab" /><stop offset="1" stopColor="#7d6843" /></linearGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5f1e" /><stop offset="0.25" stopColor="#f7de95" /><stop offset="0.55" stopColor="#d3a344" /><stop offset="1" stopColor="#6e4a14" /></linearGradient><linearGradient id="bh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5f1e" /><stop offset="0.35" stopColor="#f7de95" /><stop offset="1" stopColor="#8a5f1e" /></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8663a" /><stop offset="1" stopColor="#5e3319" /></linearGradient><clipPath id="pc"><rect x={DX} y={CY - R} width={DW} height={R * 2} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 240}, (_, i) => { const r = mulberry32(i); return <circle key={i} cx={r() * W} cy={r() * H} r={1 + r() * 2.6} fill="#6b4a1e" opacity={0.05 + r() * 0.1} />; })}
      {/* bulatan bumi & gelombang di latar */}
      <g opacity={0.35} fill="none" stroke="#8a6a35" strokeWidth={4}>{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 2 + i / 6) % 1; return <path key={i} d={`M${260 - u * 420} 330A${60 + u * 420} ${60 + u * 420} 0 0 1 ${380 + u * 420} 330`} opacity={Math.sin(Math.PI * u)} />; })}<path d="M60 330H640" strokeDasharray="16 12" /></g>
      <ellipse cx={1000} cy={1000} rx={840} ry={36} fill="#5e3319" opacity={0.4} />
      <path d="M220 900H1780L1820 990H180Z" fill="url(#wd)" stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d="M236 912H1764" stroke="#d99a66" strokeWidth={6} opacity={0.7} />{[0, 1, 2].map((i) => <path key={i} d={`M${210 - i * 8} ${934 + i * 18}C700 ${926 + i * 18} 1200 ${944 + i * 18} ${1790 + i * 8} ${934 + i * 18}`} stroke="#3d1f0c" strokeWidth={3} fill="none" opacity={0.4} />)}
      <g transform={`translate(${Math.sin(t * TAU * 60) * shake} 0)`}>
        {/* penyokong */}
        {[DX - 62, DX + DW + 30].map((x, i) => <g key={i}><path d={`M${x - 30} 900L${x - 6} ${CY - 30}H${x + 38}L${x + 62} 900Z`} fill="url(#bh)" stroke={LN} strokeWidth={6} strokeLinejoin="round" /><circle cx={x + 16} cy={CY} r={40} fill="url(#br)" stroke={LN} strokeWidth={6} /></g>)}
        {/* gelendong */}
        <rect x={DX - 20} y={CY - R - 14} width={24} height={R * 2 + 28} rx={8} fill="url(#br)" stroke={LN} strokeWidth={5} /><rect x={DX + DW - 4} y={CY - R - 14} width={24} height={R * 2 + 28} rx={8} fill="url(#br)" stroke={LN} strokeWidth={5} />
        <rect x={DX} y={CY - R} width={DW} height={R * 2} fill="url(#pp)" />
        <g clipPath="url(#pc)">{[-0.9, -0.72, -0.5, -0.25, 0, 0.25, 0.5, 0.72, 0.9].map((q) => <path key={q} d={`M${DX} ${CY + q * R}H${DX + DW}`} stroke="#b0803c" strokeWidth={2} opacity={0.4} />)}{Array.from({length: 26}, (_, i) => { const x = DX + ((((i * 55 + t * k * 1100) % 1430) + 1430) % 1430); return x < DX + DW ? <path key={i} d={`M${x} ${CY - R}V${CY + R}`} stroke="#b0803c" strokeWidth={i % 5 ? 1.6 : 4} opacity={0.35} /> : null; })}
          <path d={row(0.37, CY - 148, 26)} stroke="#4a5f7a" strokeWidth={3} fill="none" opacity={0.7} /><path d={row(0.71, CY + 150, 26)} stroke="#4a5f7a" strokeWidth={3} fill="none" opacity={0.7} /></g>
        <g clipPath="url(#pc)"><path d={(() => { let d = ''; for (let i = 0; i <= 420; i++) { const x = NX + (i / 420) * (DX + DW - NX), u = t * k - (x - NX) / 1100; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(CY - sig(u) * amp).toFixed(1)}`; } return d; })()} stroke="#a5281a" strokeWidth={5} fill="none" strokeLinejoin="round" /><path d={(() => { let d = ''; for (let i = 0; i <= 300; i++) { const x = DX + (i / 300) * (NX - DX), u = t * k - (x - NX) / 1100 + 0.5; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(CY + 74 - sig(u) * 34).toFixed(1)}`; } return d; })()} stroke="#a5281a" strokeWidth={3.4} fill="none" opacity={0.0} /></g>
        <path d={`M${DX + 30} ${CY - R + 40}H${DX + DW - 30}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.35} />
        {/* gear & engkol */}
        <g transform={`translate(${DX + DW + 116} ${CY}) rotate(${t * 360})`}>{Array.from({length: 14}, (_, i) => <rect key={i} x={-9} y={-84} width={18} height={24} rx={3} fill="url(#br)" stroke={LN} strokeWidth={4} transform={`rotate(${(i * 360) / 14})`} />)}<circle r={66} fill="url(#br)" stroke={LN} strokeWidth={6} />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 40} cy={Math.sin(a / 57.3) * 40} r={13} fill="#dcc592" stroke={LN} strokeWidth={4} />)}<circle r={13} fill={LN} /></g>
        {/* tiang bandul + lengan jarum */}
        <path d="M300 900L330 250H378L408 900Z" fill="url(#bh)" stroke={LN} strokeWidth={6} strokeLinejoin="round" /><circle cx={354} cy={244} r={34} fill="url(#br)" stroke={LN} strokeWidth={6} />
        {(() => { const y = CY - cur * amp; return <g><path d={`M354 262L470 ${CY + 20 - cur * 24}`} stroke={LN} strokeWidth={5} /><path d={`M354 ${CY}L${NX - 60} ${y + 4}`} stroke={LN} strokeWidth={19} strokeLinecap="round" /><path d={`M354 ${CY}L${NX - 60} ${y + 4}`} stroke="#f0cf7c" strokeWidth={9} strokeLinecap="round" /><g transform={`translate(470 ${CY - cur * 14})`}><rect x={-54} y={-58} width={108} height={116} rx={12} fill="url(#bh)" stroke={LN} strokeWidth={6} /><path d="M-54 -26H54M-54 26H54" stroke={LN} strokeWidth={4} opacity={0.6} /></g><path d={`M${NX - 70} ${y - 13}L${NX} ${y}L${NX - 70} ${y + 15}Z`} fill={LN} /><circle cx={NX} cy={y} r={6} fill="#a5281a" /></g>; })()}
        <circle cx={354} cy={CY} r={24} fill="url(#br)" stroke={LN} strokeWidth={6} />
      </g>
      <path d="M60 60H1860V1020H60Z" fill="none" stroke="#7d5a28" strokeWidth={5} opacity={0.55} /><path d={`M0 ${wave(t, 1) * 0}`} />
    </svg></AbsoluteFill>
  );
};
