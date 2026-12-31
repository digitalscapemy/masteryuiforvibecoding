import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan paras air: hujung aisberg kecil di atas, jisim gergasi berisi syiling di bawah permukaan; gelembung dan sinar bergerak. */
const r = mulberry32(352), WL = 330;
const COIN = Array.from({length: 74}, () => { const u = r(), v = r(), w = 250 * (1 - v * 0.62); return {x: 720 + (u - 0.5) * 2 * w + v * 30, y: 560 + v * 330, s: 17 + r() * 17, a: r() * 360, sq: 0.35 + r() * 0.65, g: r()}; }).sort((a, b) => a.y - b.y);
const BUB = Array.from({length: 60}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 3 + r() * 12, w: r()}));
const FISH = Array.from({length: 14}, () => ({x: r() * 360, y: r() * 120, s: 0.6 + r() * 0.5, p: r()}));
const Coin: React.FC<{c: (typeof COIN)[0]}> = ({c}) => <g transform={`translate(${c.x} ${c.y}) rotate(${c.a}) scale(1 ${c.sq})`}><ellipse cy={6} rx={c.s} ry={c.s} fill="#8a5a17" /><circle r={c.s} fill="url(#c352)" /><circle r={c.s * 0.68} fill="none" stroke="#b67a1e" strokeWidth={3} /></g>;
export const W352IcebergBelow: React.FC = () => {
  const t = useT(), bob = 9 * wave(t, 1), rot = 0.8 * wave(t, 1, 0.2);
  const line = Array.from({length: 49}, (_, i) => `${i * 40} ${(WL + 8 * wave(t, 2, -i * 0.11) + 5 * wave(t, 3, i * 0.17)).toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: '#0b4f86'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a352" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd4ee" /><stop offset="1" stopColor="#fdf0df" /></linearGradient><linearGradient id="w352" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36a5cf" /><stop offset=".35" stopColor="#1467a3" /><stop offset="1" stopColor="#04203f" /></linearGradient><linearGradient id="r352" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6fbff" stopOpacity=".42" /><stop offset="1" stopColor="#e6fbff" stopOpacity="0" /></linearGradient><radialGradient id="c352" cx=".36" cy=".3" r=".85"><stop offset="0" stopColor="#fff2b8" /><stop offset=".45" stopColor="#f6bf3c" /><stop offset="1" stopColor="#b97716" /></radialGradient><radialGradient id="g352"><stop offset="0" stopColor="#ffd766" stopOpacity=".55" /><stop offset="1" stopColor="#ffd766" stopOpacity="0" /></radialGradient><linearGradient id="i352" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c6f2fb" stopOpacity=".8" /><stop offset=".55" stopColor="#5cb6da" stopOpacity=".62" /><stop offset="1" stopColor="#1a5f97" stopOpacity=".75" /></linearGradient></defs>
      <rect width={W} height={WL + 30} fill="url(#a352)" />{[0, 1, 2].map((i) => { const x = ((t + i / 3) % 1) * (W + 700) - 350; return <g key={i} fill="#fff" opacity={0.75}><rect x={x} y={70 + i * 50} width={260} height={26} rx={13} /><rect x={x + 60} y={54 + i * 50} width={130} height={26} rx={13} /></g>; })}<path d="M1180 330L1300 250L1370 284L1460 220L1590 300L1700 270L1800 330Z" fill="#c9e4ee" /><path d="M1460 220L1590 300L1520 330H1400Z" fill="#a9cfe0" />
      <path d={`M0 1090L${line}L1920 1090Z`} fill="url(#w352)" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 60 + i * 290 + 40 * wave(t, 1, i * 0.21); return <path key={i} d={`M${x} ${WL}H${x + 90 + (i % 3) * 40}L${x - 120 + (i % 3) * 40} 1000H${x - 330}Z`} fill="url(#r352)" opacity={0.55 + 0.35 * wave(t, 1, i * 0.37)} />; })}
      {/* kawanan ikan jauh */}
      {FISH.map((f, i) => { const q = (t + 0.1) % 1, x = -420 + q * (W + 900) + f.x, y = 800 + f.y + 22 * Math.sin(TAU * q * 2 + f.p * 6), w = 5 * wave(t, 14, f.p); return <path key={i} transform={`translate(${x} ${y}) scale(${f.s})`} d={`M30 0C14 -15 -14 -13 -30 0L-52 ${-13 + w}V${13 + w}L-30 0C-14 13 14 15 30 0Z`} fill="#08345e" opacity={0.75} />; })}
      <g transform={`translate(0 ${bob}) rotate(${rot} 720 ${WL})`}>
        {/* bawah air */}
        <path d="M330 326L300 470L350 640L430 780L560 930L700 1022L800 996L930 880L1060 700L1120 520L1090 326Z" fill="#7fd0ea" opacity={0.5} /><path d="M330 326L300 470L350 640L430 780L560 930L700 1022L800 996L930 880L1060 700L1120 520L1090 326Z" fill="url(#i352)" />
        <ellipse cx={730} cy={740} rx={370} ry={290} fill="url(#g352)" opacity={0.75 + 0.2 * wave(t, 2)} />{COIN.map((c, i) => <Coin key={i} c={c} />)}{COIN.filter((_, i) => i % 9 === 0).map((c, i) => <path key={i} transform={`translate(${c.x - 5} ${c.y - 7}) scale(${Math.max(0, wave(t, 2, i * 0.13)) ** 3 * 1.5})`} d="M0 -20L4 -4L20 0L4 4L0 20L-4 4L-20 0L-4 -4Z" fill="#fff" />)}
        {/* satah ais di hadapan syiling */}
        <path d="M330 326L560 326L470 560L300 470Z" fill="#e8fcff" opacity={0.42} /><path d="M560 326L820 326L700 600L470 560Z" fill="#aee6f4" opacity={0.3} /><path d="M820 326L1090 326L1120 520L960 600L700 600Z" fill="#2f86b8" opacity={0.36} /><path d="M300 470L470 560L430 780L350 640Z" fill="#c9f3fb" opacity={0.36} /><path d="M960 600L1120 520L1060 700L930 880L880 740Z" fill="#0f4c80" opacity={0.42} /><path d="M430 780L560 930L700 1022L640 800Z" fill="#8edaf0" opacity={0.26} /><path d="M700 1022L800 996L930 880L880 740L760 860Z" fill="#0d4273" opacity={0.4} /><path d="M470 560L700 600L640 800L430 780Z" fill="#fff" opacity={0.1} /><path d="M470 560L700 600L960 600M700 600L640 800L700 1022M640 800L430 780M880 740L760 860L640 800M560 326L470 560" stroke="#e8fcff" strokeWidth={3} opacity={0.5} fill="none" />
        {/* hujung atas */}
        <path d="M430 332L520 216L580 240L668 92L742 170L800 150L908 270L980 332Z" fill="#f4fdff" /><path d="M668 92L742 170L700 332H560L620 210Z" fill="#fff" /><path d="M742 170L800 150L908 270L980 332H700Z" fill="#a9d8ea" /><path d="M800 150L908 270L840 332H760Z" fill="#8cc4dd" /><path d="M430 332L520 216L580 240L560 332Z" fill="#d3eef7" /></g>
      <path d={`M${line}`} stroke="#eafcff" strokeWidth={8} fill="none" opacity={0.9} /><path d={`M${line}`} stroke="#eafcff" strokeWidth={22} fill="none" opacity={0.25} transform="translate(0 14)" />
      {BUB.map((b, i) => { const q = (t * b.k + b.p) % 1, y = 1100 - q * (1100 - WL - 14); return <g key={i} opacity={Math.min(1, (1 - q) * 9, q * 9) * 0.6}><circle cx={b.x + 16 * Math.sin(q * 14 + b.w * 6)} cy={y} r={b.s} fill="none" stroke="#d6f6ff" strokeWidth={2.4} /><circle cx={b.x + 16 * Math.sin(q * 14 + b.w * 6) - b.s * 0.35} cy={y - b.s * 0.35} r={b.s * 0.22} fill="#fff" /></g>; })}
    </svg></AbsoluteFill>
  );
};
