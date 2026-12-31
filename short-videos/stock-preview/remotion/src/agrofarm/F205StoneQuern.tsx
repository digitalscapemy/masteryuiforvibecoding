import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Batu pengisar tangan gaya plastisin: cakera atas berputar 2 kali, gandum masuk lubang, tepung melimpah. */
const CX = 1200, CY = 560, RX = 330, RY = 112, TH = 150;
const el = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
const drum = (cx: number, cy: number, rx: number, ry: number, h: number) => `M${cx - rx} ${cy}V${cy + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h}V${cy}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}Z`;
const DENT = (() => { const r = mulberry32(3); return Array.from({length: 46}, () => ({a: r() * TAU, v: 0.12 + r() * 0.76, s: 6 + r() * 15})); })();
const TOP = (() => { const r = mulberry32(9); return Array.from({length: 40}, () => ({a: r() * TAU, q: 0.32 + r() * 0.6, s: 5 + r() * 11})); })();
const Wheat: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse rx={15} ry={9} fill="url(#wh)" /><path d="M-11 1Q0 5 11 1" stroke="#9c5f1f" strokeWidth={2.4} fill="none" strokeLinecap="round" /><ellipse cx={-3} cy={-4} rx={7} ry={2.4} fill="#fff0c0" opacity={0.7} /></g>
);

export const F205StoneQuern: React.FC = () => {
  const t = useT(), ang = t * TAU * 2, hx = CX + Math.cos(ang) * RX * 0.8, hy = CY - 6 + Math.sin(ang) * RY * 0.8, front = Math.sin(ang) > -0.2;
  const wob = wave(t, 2) * 2;
  const flour = Array.from({length: 110}, (_, i) => { const r = mulberry32(i + 40), a = Math.PI * (0.04 + 0.92 * r()), u = (t * (3 + Math.floor(r() * 3)) + r()) % 1; return {x: CX + Math.cos(a) * (RX + 14 + u * 16), y0: CY + TH + Math.sin(a) * (RY + 6), u, s: 5 + r() * 7}; });
  const fall = Array.from({length: 14}, (_, i) => { const r = mulberry32(i + 800), u = (t * 6 + i / 14) % 1; return {x: CX + (r() - 0.5) * 34, y: 110 + u * u * (CY - 116), r: r() * 360 + u * 360, u}; });
  const Handle = (<g><path d={`M${hx - 17} ${hy + 6}L${hx - 14} ${hy - 150}H${hx + 14}L${hx + 17} ${hy + 6}Q${hx} ${hy + 16} ${hx - 17} ${hy + 6}Z`} fill="url(#wood)" /><ellipse cx={hx} cy={hy - 158} rx={27} ry={29} fill="url(#knob)" /><ellipse cx={hx - 9} cy={hy - 170} rx={8} ry={6} fill="#ffe7cf" opacity={0.8} /></g>);
  return (
    <AbsoluteFill style={{background: '#b9c6ae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d3dcc6" /><stop offset="1" stopColor="#a3b598" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d98d68" /><stop offset="1" stopColor="#b9653f" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d6cfc6" /><stop offset="0.3" stopColor="#c1b8ae" /><stop offset="0.72" stopColor="#93897f" /><stop offset="1" stopColor="#6d645d" /></linearGradient>
          <radialGradient id="stt" cx="0.3" cy="0.25" r="0.9"><stop offset="0" stopColor="#efe9e0" /><stop offset="0.6" stopColor="#cfc6bb" /><stop offset="1" stopColor="#a99f94" /></radialGradient>
          <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e2a264" /><stop offset="1" stopColor="#8f5227" /></linearGradient>
          <radialGradient id="knob" cx="0.32" cy="0.28" r="0.8"><stop offset="0" stopColor="#ff9b76" /><stop offset="1" stopColor="#b63c25" /></radialGradient>
          <radialGradient id="wh" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#ffdc8b" /><stop offset="1" stopColor="#cf8a32" /></radialGradient>
          <radialGradient id="fl" cx="0.4" cy="0.2" r="0.95"><stop offset="0" stopColor="#fffdf6" /><stop offset="0.7" stopColor="#f3e8d3" /><stop offset="1" stopColor="#d8c6a8" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a2712" stopOpacity="0.6" /><stop offset="1" stopColor="#5a2712" stopOpacity="0" /></radialGradient>
          <linearGradient id="bowl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fb0b3" /><stop offset="1" stopColor="#3f6f78" /></linearGradient>
          <clipPath id="hole"><path d={`M${CX - 60} 0H${CX + 60}V${CY + 4}A60 21 0 0 1 ${CX - 60} ${CY + 4}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dinding plastisin: bukit rendah */}
        <path d="M0 640C220 560 420 640 640 590C900 530 1200 640 1500 580C1700 540 1820 590 1920 570V760H0Z" fill="#93a886" /><path d="M0 640C220 560 420 640 640 590C900 530 1200 640 1500 580C1700 540 1820 590 1920 570" stroke="#c9d6bb" strokeWidth={8} fill="none" opacity={0.7} />
        <path d="M-10 722C400 706 900 716 1930 708V1090H-10Z" fill="url(#tb)" /><path d="M-10 724C400 708 900 718 1930 710" stroke="#f0b693" strokeWidth={9} fill="none" />
        {Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 70), x = r() * W, y = 750 + r() * 310; return <path key={i} d={`M${x} ${y}q${20 + r() * 30} ${-6 + r() * 12} ${50 + r() * 60} 0`} stroke={i % 2 ? '#a65634' : '#eba37d'} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5} />; })}
        <ellipse cx={CX + 60} cy={900} rx={620} ry={130} fill="url(#sh)" />
        {/* dulang tepung */}
        <path d={drum(CX, 838, 540, 168, 40)} fill="#8f5227" /><path d={el(CX, 838, 540, 168)} fill="#c98a4f" /><path d={el(CX, 842, 512, 152)} fill="#a5673a" />
        <path d={el(CX, 858, 474, 136)} fill="url(#fl)" />
        {Array.from({length: 34}, (_, i) => { const r = mulberry32(i + 610), a = Math.PI * r(), q = 1.12 + r() * 0.28; return <ellipse key={i} cx={CX + Math.cos(a) * RX * q} cy={840 + Math.sin(a) * RY * q * 0.95} rx={20 + r() * 20} ry={9 + r() * 7} fill="#fffaf0" opacity={0.7} />; })}
        {/* batu bawah */}
        <path d={drum(CX, CY + TH + 6, RX + 14, RY + 6, 130)} fill="url(#st)" /><path d={el(CX, CY + TH + 6, RX + 14, RY + 6)} fill="#e9dfcd" />
        {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 640), a = Math.PI * (0.02 + 0.96 * i / 39); return <ellipse key={i} cx={CX + Math.cos(a) * (RX + 34)} cy={852 + Math.sin(a) * (RY + 14)} rx={34 + r() * 26} ry={16 + r() * 14} fill={i % 3 ? '#fffaf0' : '#f1e6d0'} />; })}
        {flour.map((f, i) => <circle key={i} cx={f.x} cy={f.y0 + f.u * f.u * 150} r={f.s * Math.sin(Math.PI * Math.min(1, f.u * 0.9 + 0.06)) ** 0.5} fill={i % 3 ? '#fffaf0' : '#efe2ca'} />)}
        {/* batu atas berputar */}
        <g transform={`rotate(${wob * 0.12} ${CX} ${CY})`}>
          <path d={drum(CX, CY, RX, RY, TH)} fill="url(#st)" />
          {DENT.map((d, i) => { const a = d.a + ang, s = Math.sin(a); if (s < 0.02) return null; const x = CX + Math.cos(a) * RX, y = CY + d.v * TH + s * RY; return <g key={i} opacity={Math.min(1, s * 4)}><ellipse cx={x} cy={y} rx={d.s * (0.15 + s * 0.85)} ry={d.s * 0.7} fill="#7d746b" opacity={0.55} /><ellipse cx={x + 2} cy={y + d.s * 0.35} rx={d.s * 0.8 * s} ry={d.s * 0.24} fill="#ece5da" opacity={0.7} /></g>; })}
          <path d={el(CX, CY, RX, RY)} fill="url(#stt)" />
          <path d={el(CX, CY, RX - 9, RY - 4)} fill="none" stroke="#f8f3ea" strokeWidth={5} opacity={0.7} />
          {Array.from({length: 12}, (_, i) => { const a = ang + i / 12 * TAU; return <path key={i} d={`M${CX + Math.cos(a) * 92} ${CY + Math.sin(a) * 31}Q${CX + Math.cos(a + 0.16) * 200} ${CY + Math.sin(a + 0.16) * 68} ${CX + Math.cos(a + 0.12) * 298} ${CY + Math.sin(a + 0.12) * 101}`} stroke="#978c80" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} />; })}
          {TOP.map((d, i) => { const a = d.a + ang; return <ellipse key={i} cx={CX + Math.cos(a) * RX * d.q} cy={CY + Math.sin(a) * RY * d.q} rx={d.s} ry={d.s * 0.4} fill="#a3988c" opacity={0.45} />; })}
          {!front && Handle}
          <path d={el(CX, CY + 2, 66, 23)} fill="#5a4c42" /><path d={el(CX, CY + 7, 58, 17)} fill="#d49a45" />
          {Array.from({length: 12}, (_, i) => { const a = i / 12 * TAU + ang * 0.5 * 2; return <Wheat key={i} x={CX + Math.cos(a) * (20 + (i % 3) * 14)} y={CY + 5 + Math.sin(a) * (6 + (i % 3) * 4)} r={i * 47} s={0.8} />; })}
        </g>
        <g clipPath="url(#hole)">{fall.map((f, i) => <Wheat key={i} x={f.x} y={f.y} r={f.r} s={0.95} />)}</g>
        {/* corong */}
        <path d={`M${CX - 190} 6L${CX - 44} 146H${CX + 44}L${CX + 190} 6Z`} fill="url(#wood)" /><path d={`M${CX - 44} 142H${CX + 44}V172Q${CX} 182 ${CX - 44} 172Z`} fill="#7b431f" /><path d={`M${CX - 176} 10L${CX - 40} 140`} stroke="#ffd3a0" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        {front && Handle}
        {/* mangkuk gandum kiri depan */}
        <ellipse cx={560} cy={962} rx={230} ry={46} fill="url(#sh)" />
        <path d="M372 836C380 930 450 968 545 968C640 968 710 930 718 836Z" fill="url(#bowl)" /><path d="M396 868C410 920 440 940 480 950" stroke="#c7e4e2" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7} />
        <ellipse cx={545} cy={836} rx={173} ry={46} fill="#9cc7c7" /><ellipse cx={545} cy={838} rx={156} ry={37} fill="#c07f2e" />
        {Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 300), a = r() * TAU, q = Math.sqrt(r()); return {x: 545 + Math.cos(a) * q * 146, y: 828 + Math.sin(a) * q * 32 - (1 - q) * 30, r: r() * 180}; }).sort((a, b) => a.y - b.y).map((p, i) => <Wheat key={i} {...p} s={1.12} />)}
        {[[250, 930, 20], [310, 990, 80], [790, 1010, 130], [860, 975, 30], [180, 1010, 150]].map(([x, y, r], i) => <Wheat key={i} x={x} y={y} r={r} s={1.35} />)}
      </svg>
    </AbsoluteFill>
  );
};
