import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kipas pengudaraan gergasi dalam dinding bangsal gelap; cahaya siang memotong antara bilah dan jatuh sebagai batang sinar berputar dalam debu. */
const C = {x: 1240, y: 470}, R = 330, NB = 6;
const rnd = mulberry32(295);
const DU = Array.from({length: 150}, () => ({x: rnd(), y: rnd(), r: 1 + rnd() * 3.2, p: rnd(), k: 1 + Math.floor(rnd() * 3)}));
const PLK = Array.from({length: 25}, (_, i) => ({x: i * 80, v: rnd(), k: [rnd() * H, rnd() * H]}));
const DEST = {dx: -560, dy: 470, s: 2.1}; // unjuran cahaya ke lantai kiri bawah

export const F295BarnFan: React.FC = () => {
  const t = useT(), rot = t * 360 * 2; // bilah simetri 60°
  const BL = `M-26 -58C-70 -130 -124 -210 -${R * 0.42} -${R * 0.86}C-80 -${R * 0.98} -10 -${R} 44 -${R * 0.97}C40 -210 34 -120 28 -56Z`;
  // jurang antara bilah → batang cahaya
  const shafts = Array.from({length: NB}, (_, i) => {
    const a0 = ((i / NB) * 360 + rot + 9) * (Math.PI / 180), a1 = a0 + 0.62, P = (a: number, r: number) => [C.x + Math.sin(a) * r, C.y - Math.cos(a) * r], pr = ([x, y]: number[]) => [C.x + DEST.dx + (x - C.x) * DEST.s, C.y + DEST.dy + (y - C.y) * DEST.s];
    const e0 = P(a0, R * 0.95), e1 = P(a1, R * 0.95), c0 = P((a0 + a1) / 2, 60), f = (v: number[][]) => v.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L');
    // selimut: tepi luar yang diunjurkan
    return <g key={i}><path d={`M${f([e0, e1, pr(e1), pr(e0)])}Z`} fill="url(#ls295)" opacity={0.36} /><path d={`M${f([c0, e0, pr(e0), pr(c0)])}Z`} fill="url(#ls295)" opacity={0.13} /><path d={`M${f([c0, e1, pr(e1), pr(c0)])}Z`} fill="url(#ls295)" opacity={0.13} /></g>;
  });
  return (
    <AbsoluteFill style={{background: '#04141a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="w295" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0a2a33" /><stop offset=".6" stopColor="#0f3b45" /><stop offset="1" stopColor="#051a20" /></linearGradient>
          <radialGradient id="o295" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#dff8f4" /><stop offset="1" stopColor="#8fd6d6" /></radialGradient>
          <radialGradient id="h295"><stop offset=".3" stopColor="#bff3ee" stopOpacity=".6" /><stop offset="1" stopColor="#5fc4c8" stopOpacity="0" /></radialGradient>
          <linearGradient id="ls295" gradientUnits="userSpaceOnUse" x1={C.x} y1={C.y} x2={C.x + DEST.dx} y2={C.y + DEST.dy}><stop offset="0" stopColor="#eafffb" stopOpacity=".12" /><stop offset=".3" stopColor="#d3fbf5" stopOpacity=".62" /><stop offset=".65" stopColor="#9fe6e2" stopOpacity=".3" /><stop offset="1" stopColor="#6fc9cc" stopOpacity="0" /></linearGradient>
          <linearGradient id="b295" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#041318" /><stop offset=".75" stopColor="#0c2b33" /><stop offset="1" stopColor="#4a8f96" /></linearGradient>
          <linearGradient id="r295" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5fa3a8" /><stop offset=".5" stopColor="#163f48" /><stop offset="1" stopColor="#2f6a72" /></linearGradient>
          <linearGradient id="f295" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2a32" /><stop offset="1" stopColor="#02090c" /></linearGradient>
          <clipPath id="c295"><rect y={840} width={W} height={240} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#w295)" />
        {PLK.map((p, i) => <g key={i}><rect x={p.x} width={77} height={850} fill={p.v > 0.5 ? '#0d323b' : '#0a2932'} opacity={0.75} /><path d={`M${p.x + 79} 0V850`} stroke="#02090c" strokeWidth={4} />{p.k.map((y, k) => y < 820 && <path key={k} d={`M${p.x + 38} ${y - 46}C${p.x + 20} ${y - 16} ${p.x + 20} ${y + 16} ${p.x + 38} ${y + 46}C${p.x + 56} ${y + 16} ${p.x + 56} ${y - 16} ${p.x + 38} ${y - 46}ZM${p.x + 30} ${y}h16`} fill="#071e25" opacity={0.6} />)}</g>)}
        <circle cx={C.x} cy={C.y} r={900} fill="url(#h295)" opacity={0.42 + 0.04 * wave(t, 12)} />
        {/* lantai + tompok cahaya bergerak */}
        <rect y={846} width={W} height={234} fill="url(#f295)" /><path d="M0 846H1920" stroke="#3f8087" strokeWidth={3} opacity={0.6} />
        <g clipPath="url(#c295)"><g transform={`translate(${C.x + DEST.dx - 60} 985) scale(1.5 .34)`} opacity={0.5}><g transform={`rotate(${rot})`}>{Array.from({length: NB}, (_, i) => <path key={i} transform={`rotate(${i * 60 + 27})`} d={`M0 -60L-90 -${R * 0.98}A${R} ${R} 0 0 1 90 -${R * 0.98}Z`} fill="#bdf3ec" />)}</g></g></g>
        {/* rangka + cahaya luar */}
        <rect x={C.x - R - 70} y={C.y - R - 70} width={(R + 70) * 2} height={(R + 70) * 2} rx={14} fill="#0a2229" stroke="#2f6a72" strokeWidth={6} /><circle cx={C.x} cy={C.y} r={R + 26} fill="url(#r295)" /><circle cx={C.x} cy={C.y} r={R + 6} fill="url(#o295)" />
        {/* kepak luar melintang di belakang */}
        {Array.from({length: 7}, (_, i) => { const y = C.y - 270 + i * 90, w = Math.sqrt(Math.max(0, (R + 4) ** 2 - (y - C.y) ** 2)); return <rect key={i} x={C.x - w} y={y - 7} width={w * 2} height={14} fill="#7fc6c9" opacity={0.55} />; })}
        <g transform={`translate(${C.x} ${C.y})`}><g transform={`rotate(${rot})`}>{Array.from({length: NB}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><path d={BL} fill="url(#b295)" /><path d={`M44 -${R * 0.97}C40 -210 34 -120 28 -56`} stroke="#aee6e4" strokeWidth={4} fill="none" opacity={0.7} /><path d="M-6 -70L-20 -200" stroke="#2a6068" strokeWidth={6} strokeLinecap="round" /></g>)}</g>
          {/* palang motor tetap */}
          <path d={`M-${R + 10} 0H${R + 10}`} stroke="#041318" strokeWidth={26} /><path d={`M-${R + 10} -8H${R + 10}`} stroke="#3f8087" strokeWidth={3} /><circle r={76} fill="#06191f" stroke="#2f6a72" strokeWidth={6} /><circle r={48} fill="#0c2b33" stroke="#1c4d56" strokeWidth={5} /><g transform={`rotate(${rot})`}>{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cy={-62} r={6} fill="#4a8f96" transform={`rotate(${a})`} />)}</g><path d={`M-30 -36A48 48 0 0 1 16 -45`} stroke="#9fe0e0" strokeWidth={5} fill="none" strokeLinecap="round" />
          {/* sangkar */}
          {[120, 190, 260].map((r) => <circle key={r} r={r} fill="none" stroke="#06191f" strokeWidth={5} opacity={0.85} />)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 -76V-${R + 4}`} stroke="#06191f" strokeWidth={4} opacity={0.8} transform={`rotate(${i * 30 + 15})`} />)}</g>
        <circle cx={C.x} cy={C.y} r={R + 26} fill="none" stroke="#7fc6c9" strokeWidth={5} opacity={0.55} />{Array.from({length: 4}, (_, i) => <circle key={i} cx={C.x + (i % 2 ? 1 : -1) * (R + 36)} cy={C.y + (i < 2 ? -1 : 1) * (R + 36)} r={13} fill="#2f6a72" stroke="#041318" strokeWidth={4} />)}
        {/* batang cahaya */}
        {shafts}
        {/* siluet: bale + baldi + tangga */}
        <g fill="#020b0e"><rect x={1500} y={740} width={250} height={150} /><rect x={1640} y={600} width={230} height={142} /><rect x={1750} y={742} width={230} height={150} /><path d="M1360 890L1376 780H1454L1470 890Z" /><path d="M1378 782C1380 730 1450 730 1452 782" fill="none" stroke="#020b0e" strokeWidth={6} /></g><path d="M1502 742V888M1642 602V740M1502 741H1640M1642 601H1868M1376 782L1361 888" stroke="#6fc0c4" strokeWidth={3} opacity={0.55} />
        {DU.map((d, i) => { const q = d.x, x = C.x + DEST.dx * q * 1.3 + (d.y - 0.5) * (560 + q * 760) + wave(t, d.k, d.p) * 34, y = C.y + DEST.dy * q * 1.15 + (d.p - 0.5) * (420 + q * 260) + wave(t, 1, d.p * 3) * 30, gate = 0.45 + 0.55 * Math.max(0, wave(t, 12, d.p + d.y)); return <circle key={i} cx={x} cy={y} r={d.r} fill="#e8fffb" opacity={0.7 * gate * (1 - q * 0.55)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
