import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Garis teknikal: transceiver runtuhan salji tertanam di cerun menghantar denyut, batang prob turun mengesan, keratan lapisan salji. Ruang teks langit. */
const B = '#1c4f9c', L = '#9cc3ee', O = '#ff7426', SL = (x: number) => 330 + 0.24 * x + 26 * Math.sin(x / 170) + 10 * Math.sin(x / 61);
const line = (o: number, a = 1) => { let d = ''; for (let x = -20; x <= W + 20; x += 20) d += `${d ? 'L' : 'M'}${x} ${(SL(x) * 1 + o + a * 13 * Math.sin(x / 120 + o)).toFixed(1)}`; return d; };
const FLK = (() => { const r = mulberry32(3); return Array.from({length: 46}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 7 + r() * 11, a: r()})); })(), CHK = (() => { const r = mulberry32(13); return Array.from({length: 54}, () => { const x = r() * W; return {x, y: SL(x) + 60 + r() * 520, s: 9 + r() * 22, a: r() * 90}; }).filter((c) => Math.hypot(c.x - 1120, c.y - 850) > 170 && c.y < 1070); })();
const E = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * (3 - 2 * v); };
export const D476SnowBeacon: React.FC = () => {
  const t = useT(), BX = 1120, BY = 850, st = {fill: 'none', stroke: B, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const probe = (x: number, c: number, deep: number) => { const u = (((t - c) % 1) + 1) % 1, d = E(u / 0.2) * (1 - E((u - 0.42) / 0.2)), y1 = SL(x) + 20 + d * deep; return <g key={x}><path d={`M${x} ${y1 - 560}V${y1}`} stroke={B} strokeWidth={15} strokeLinecap="round" /><path d={`M${x} ${y1 - 560}V${y1}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${x - 11} ${y1 - 60 - i * 56}h22`} stroke={i % 2 ? B : O} strokeWidth={6} />)}<path d={`M${x - 11} ${y1 - 8}L${x} ${y1 + 20}L${x + 11} ${y1 - 8}Z`} fill={O} stroke={B} strokeWidth={4} strokeLinejoin="round" /><ellipse cx={x} cy={SL(x)} rx={26 + d * 9} ry={8} {...st} strokeWidth={4} />{deep > 400 && <circle cx={x} cy={y1 + 20} r={40 * d} fill="none" stroke={O} strokeWidth={6} opacity={d > 0.96 ? 0.5 + 0.5 * wave(t, 12) : 0} />}</g>; };
  return (
    <AbsoluteFill style={{background: '#f4f9ff'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="gd" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#c9dff5" strokeWidth="1.6" /></pattern><pattern id="h1" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke={L} strokeWidth="2.4" /></pattern><pattern id="h2" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.4" fill={L} /><circle cx="15" cy="15" r="2.4" fill={L} /></pattern><linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d6e8fb" /></linearGradient><clipPath id="ug"><path d={`${line(0, 0)}L${W + 20} 1100H-20Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#gd)" />
      <path d="M-20 330L180 150L300 250L460 60L700 330L860 240L1120 440L1320 330L1600 560L1940 480" {...st} stroke={L} strokeWidth={5} /><path d="M460 60L520 170L470 200L430 170L380 230M180 150L220 210L190 230L150 196" {...st} stroke={L} strokeWidth={4} />
      <path d={`${line(0, 0)}L${W + 20} 1100H-20Z`} fill="url(#sn)" />
      <g clipPath="url(#ug)"><path d={`${line(130)}L${W + 20} 1100H-20Z`} fill="url(#h1)" opacity={0.6} /><path d={`${line(290)}L${W + 20} 1100H-20Z`} fill="#eaf3fd" /><path d={`${line(290)}L${W + 20} 1100H-20Z`} fill="url(#h2)" /><path d={`${line(480)}L${W + 20} 1100H-20Z`} fill="#dbe9f9" />{[130, 290, 480].map((o) => <path key={o} d={line(o)} {...st} stroke={B} strokeWidth={4} strokeDasharray={o === 290 ? '26 14' : undefined} opacity={0.7} />)}
        {CHK.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a})`} d={`M${-c.s} ${c.s * 0.3}L${-c.s * 0.4} ${-c.s * 0.8}L${c.s * 0.7} ${-c.s * 0.6}L${c.s} ${c.s * 0.4}L${c.s * 0.1} ${c.s * 0.9}Z`} fill="#fff" stroke={B} strokeWidth={3.4} strokeLinejoin="round" />)}
        {/* denyut */}
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 5 + i / 5) % 1, r = 90 + u * 520; return <circle key={i} cx={BX} cy={BY} r={r} fill="none" stroke={O} strokeWidth={11 * (1 - u) + 2} opacity={Math.min(1, u * 6) * (1 - u)} />; })}
        {/* garis fluks antena */}
        {[-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${BX - 70} ${BY}C${BX - 120 - k * 60} ${BY + s * (120 + k * 70)} ${BX + 120 + k * 60} ${BY + s * (120 + k * 70)} ${BX + 70} ${BY}`} {...st} strokeWidth={4} strokeDasharray="13 13" strokeDashoffset={-s * t * 26 * 12} opacity={0.75 - k * 0.18} />))}</g>
      <path d={line(0, 0)} {...st} strokeWidth={9} />
      {/* transceiver */}
      <g transform={`translate(${BX} ${BY}) rotate(-12)`}><rect x={-104} y={-70} width={208} height={140} rx={30} fill="#fff" stroke={B} strokeWidth={9} /><path d="M62 -66V66" {...st} strokeWidth={5} /><rect x={-82} y={-48} width={120} height={66} rx={10} fill="#eaf3fd" stroke={B} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-72 + i * 21} y={4 - 40 * (0.3 + 0.7 * Math.max(0, wave(t, 5, i * 0.12)))} width={13} height={40 * (0.3 + 0.7 * Math.max(0, wave(t, 5, i * 0.12)))} rx={3} fill={i > 2 ? O : B} />)}<circle cx={-58} cy={42} r={11} fill={O} opacity={0.4 + 0.6 * Math.max(0, wave(t, 5))} stroke={B} strokeWidth={4} /><path d="M-30 42H34" {...st} strokeWidth={9} /><path d="M83 -30V30" {...st} stroke={O} strokeWidth={13} /><path d="M-104 -20C-150 -30 -160 30 -104 26" {...st} strokeWidth={9} /></g>
      {probe(700, 0.02, 380)}{probe(910, 0.3, 410)}{probe(1120, 0.6, 1)}
      {(() => { const u = (((t - 0.6) % 1) + 1) % 1, d = E(u / 0.2) * (1 - E((u - 0.42) / 0.2)), y1 = SL(1190) + 20 + d * 150; return <g><path d={`M1260 ${y1 - 560}V${y1}`} stroke={B} strokeWidth={15} strokeLinecap="round" /><path d={`M1260 ${y1 - 560}V${y1}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M1249 ${y1 - 60 - i * 56}h22`} stroke={i % 2 ? B : O} strokeWidth={6} />)}<path d={`M1249 ${y1 - 8}L1260 ${y1 + 20}L1271 ${y1 - 8}Z`} fill={O} stroke={B} strokeWidth={4} /></g>; })()}
      {/* bendera penanda & penyodok */}
      <g transform={`translate(1480 ${SL(1480)})`}><path d="M0 20V-190" {...st} strokeWidth={8} /><path d={`M0 -190L${104 + wave(t, 4) * 9} ${-160 + wave(t, 4, 0.2) * 9}L0 -124Z`} fill={O} stroke={B} strokeWidth={6} strokeLinejoin="round" /></g><g transform={`translate(1660 ${SL(1660) + 24}) rotate(14)`}><path d="M0 -70V-250M-34 -250H34" {...st} strokeWidth={13} /><path d="M-52 -80H52V0C52 34 20 50 0 56C-20 50 -52 34 -52 0Z" fill="#fff" stroke={B} strokeWidth={8} strokeLinejoin="round" /><path d="M0 -76V20" {...st} strokeWidth={5} /></g>
      {/* skala kedalaman */}
      <g><path d="M1800 830V1040M1784 830H1816M1784 1040H1816M1790 900H1810M1790 970H1810" {...st} strokeWidth={5} /></g>
      {FLK.map((f, i) => { const u = (f.p + t * f.k) % 1, y = -20 + u * 900, x = f.x + wave(t, f.k, f.a) * 34; if (y > SL(x) - 6) return null; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 180}) scale(${f.s / 10})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -10V10M-3 -7L0 -4L3 -7M-3 7L0 4L3 7" stroke={L} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}</g>; })}
      <path d={`M0 ${TAU}`} />
    </svg></AbsoluteFill>
  );
};
