import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Art deco hitam emas: kupu-kupu malam berpusar dalam pilin mengelilingi lampu perangkap di ladang. */
const r = mulberry32(445);
const CX = 960, CY = 470;
const G = ['#f7dc94', '#d9a441', '#8f6320', '#fff3cc'];
type M = {a: number; k: number; R: number; s: number; f: number; t: number; c: number; e: number};
const MO: M[] = Array.from({length: 34}, (_, i) => ({a: r(), k: i % 5 === 0 ? -1 : 1 + (i % 2), R: 170 + (i / 34) * 460 + r() * 40, s: 0.4 + r() * 0.62, f: 26 + Math.floor(r() * 18), t: r(), c: i % 3, e: 0.5 + r() * 0.16}));
const stalk = Array.from({length: 66}, (_, i) => ({x: i * 29.6 + (r() - 0.5) * 12, h: 96 + r() * 74 + 90 * Math.abs(i / 33 - 1) ** 1.5, p: r()}));

const Moth: React.FC<{f: number; c: number}> = ({f, c}) => { const a = ['#e8bd62', '#f3e2b0', '#b98232'][c], b = ['#8f6320', '#b8893a', '#5e3d12'][c]; return <g>{[1, -1].map((d) => <g key={d} transform={`scale(${d * f} 1)`}><path d="M4 6C30 10 62 30 58 60C40 66 14 48 4 22Z" fill={b} /><path d="M4 -14C30 -52 80 -62 104 -46C100 -8 60 20 4 14Z" fill={a} /><path d="M26 -26C50 -42 78 -46 92 -38M22 -8C48 -14 74 -18 90 -22" stroke={b} strokeWidth={5} fill="none" /><circle cx={54} cy={-24} r={10} fill={b} /><circle cx={54} cy={-24} r={5} fill="#fff3cc" /><circle cx={34} cy={38} r={6} fill={a} /></g>)}<path d="M0 -26C9 -20 9 10 5 40C3 50 -3 50 -5 40C-9 10 -9 -20 0 -26Z" fill="#fff0c4" /><path d="M-6 -2H6M-6 9H6M-5 20H5M-4 31H4" stroke={b} strokeWidth={3.4} /><path d="M-2 -24C-10 -40 -22 -48 -34 -50M2 -24C10 -40 22 -48 34 -50" stroke={a} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; };

export const F445MothLantern: React.FC = () => {
  const t = useT(), fl = 1 + 0.03 * wave(t, 6) + 0.02 * wave(t, 11, 0.2);
  const moths = (front: boolean) => MO.map((m, i) => {
    const pos = (q: number) => { const an = TAU * (m.a + m.k * q), R = m.R * (0.8 + 0.2 * Math.cos(TAU * (2 * q + m.t))); return [CX + Math.cos(an) * R * 1.18, CY + Math.sin(an) * R * m.e + 34 * Math.sin(TAU * (3 * q + m.t)), Math.sin(an)]; };
    const [x, y, z] = pos(t), [x2, y2] = pos(t + 0.002); if (z > 0 !== front) return null;
    const trail = Array.from({length: 13}, (_, k) => pos(t - (k * 0.0075) / Math.abs(m.k)).slice(0, 2)).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L'), sc = m.s * (0.85 + 0.25 * z);
    return <g key={i}><path d={'M' + trail} stroke={G[1]} strokeOpacity={0.4} strokeWidth={2.6} fill="none" strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${(Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 90}) scale(${sc})`}><Moth f={0.66 + 0.34 * wave(t, m.f, m.t)} c={m.c} /></g></g>;
  });
  return (
    <AbsoluteFill style={{background: '#0b0a0c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.43" r="0.62"><stop offset="0" stopColor="#5a3f14" /><stop offset="0.35" stopColor="#261b0e" /><stop offset="1" stopColor="#0a090c" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fffbe4" /><stop offset="0.2" stopColor="#ffe7a0" stopOpacity="0.8" /><stop offset="0.55" stopColor="#f3b84a" stopOpacity="0.24" /><stop offset="1" stopColor="#f3b84a" stopOpacity="0" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0bd" /><stop offset="0.35" stopColor="#d9a441" /><stop offset="0.7" stopColor="#8f6320" /><stop offset="1" stopColor="#ecc570" /></linearGradient>
          <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.5" stopColor="#ffe39a" /><stop offset="1" stopColor="#f0b04a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* sinar deco */}
        {Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU, k = i % 4 === 0 ? 1 : i % 2 === 0 ? 0.76 : 0.55, w = 0.007; const R0 = 190, R1 = 190 + 520 * k * (1 + 0.05 * wave(t, 4, i / 12)); return <path key={i} d={`M${CX + Math.cos(a) * R0} ${CY + Math.sin(a) * R0}L${CX + Math.cos(a - w) * R1} ${CY + Math.sin(a - w) * R1}L${CX + Math.cos(a + w) * R1} ${CY + Math.sin(a + w) * R1}Z`} fill={G[1]} opacity={0.26 + 0.12 * wave(t, 4, i / 12)} />; })}
        {[300, 430, 560].map((R, i) => <circle key={R} cx={CX} cy={CY} r={R + 5 * wave(t, 4, -i * 0.25)} fill="none" stroke={G[1]} strokeOpacity={0.2 - i * 0.04} strokeWidth={3} strokeDasharray={i === 1 ? '3 16' : undefined} strokeLinecap="round" />)}
        {/* bingkai */}
        <g fill="none" stroke="url(#gd)"><path d="M34 34H1886V1046H34Z" strokeWidth={5} /><path d="M52 52H1868V1028H52Z" strokeWidth={2} />{[[34, 34, 1, 1], [1886, 34, -1, 1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`}>{[60, 92, 124, 156].map((q) => <path key={q} d={`M${q + 18} 18A${q} ${q} 0 0 1 18 ${q + 18}`} strokeWidth={4} />)}{[15, 30, 45, 60, 75].map((q) => <path key={q} d={`M${18 + 74 * Math.cos((q * Math.PI) / 180)} ${18 + 74 * Math.sin((q * Math.PI) / 180)}L${18 + 156 * Math.cos((q * Math.PI) / 180)} ${18 + 156 * Math.sin((q * Math.PI) / 180)}`} strokeWidth={3} />)}</g>)}</g>
        {moths(false)}
        <circle cx={CX} cy={CY} r={430 * fl} fill="url(#gl)" />
        {/* lampu */}
        <path d={`M${CX - 7} ${CY + 170}V1080H${CX + 7}V${CY + 170}Z`} fill="url(#gd)" /><path d={`M${CX - 120} ${CY + 186}L${CX - 26} ${CY + 320}H${CX + 26}L${CX + 120} ${CY + 186}Z`} fill="#17120c" stroke="url(#gd)" strokeWidth={5} />{[-72, -36, 0, 36, 72].map((q) => <path key={q} d={`M${CX + q * 1.4} ${CY + 188}L${CX + q * 0.32} ${CY + 318}`} stroke="url(#gd)" strokeWidth={3.4} />)}<path d={`M${CX - 30} ${CY + 320}H${CX + 30}V${CY + 420}H${CX - 30}Z`} fill="#241a0e" stroke="url(#gd)" strokeWidth={5} /><path d={`M${CX - 30} ${CY + 352}H${CX + 30}M${CX - 30} ${CY + 386}H${CX + 30}`} stroke="url(#gd)" strokeWidth={3} />
        <path d={`M${CX - 74} ${CY - 122}H${CX + 74}L${CX + 90} ${CY + 160}H${CX - 90}Z`} fill="url(#gv)" /><path d={`M${CX - 22} ${CY + 110}C${CX - 44} ${CY + 40} ${CX - 14} ${CY} ${CX + 3 * wave(t, 7)} ${CY - 74 - 12 * wave(t, 5)}C${CX + 18} ${CY} ${CX + 44} ${CY + 40} ${CX + 22} ${CY + 110}Z`} fill="#fff" opacity={0.95} />
        {[-74, -26, 26, 74].map((q) => <path key={q} d={`M${CX + q} ${CY - 122}L${CX + q * 1.21} ${CY + 160}`} stroke="#6b4714" strokeWidth={8} />)}<path d={`M${CX - 80} ${CY - 10}H${CX + 80}`} stroke="#6b4714" strokeWidth={6} />
        <path d={`M${CX - 104} ${CY + 156}H${CX + 104}V${CY + 188}H${CX - 104}Z`} fill="url(#gd)" /><path d={`M${CX - 118} ${CY - 116}C${CX - 70} ${CY - 150} ${CX - 50} ${CY - 190} ${CX - 40} ${CY - 218}H${CX + 40}C${CX + 50} ${CY - 190} ${CX + 70} ${CY - 150} ${CX + 118} ${CY - 116}Z`} fill="url(#gd)" /><path d={`M${CX - 26} ${CY - 218}H${CX + 26}V${CY - 240}H${CX - 26}Z`} fill={G[2]} /><circle cx={CX} cy={CY - 268} r={29} fill="none" stroke="url(#gd)" strokeWidth={8} />
        {moths(true)}
        {/* tanaman siluet simetri */}
        {stalk.map((s, i) => { const b = 7 * wave(t, 2, -s.x / 1300 + s.p * 0.1), side = s.x < CX ? 1 : -1, near = Math.max(0, 1 - Math.abs(s.x - CX) / 760); return <g key={i} transform={`translate(${s.x} 1080)`}><path d={`M-4 0Q0 ${-s.h * 0.6} ${b} ${-s.h}`} stroke="#120e0a" strokeWidth={10} fill="none" /><path d={`M${side * 4} 0Q${side * 4} ${-s.h * 0.6} ${b + side * 3} ${-s.h}`} stroke={G[1]} strokeOpacity={0.2 + 0.75 * near} strokeWidth={2.6} fill="none" />{[0.35, 0.62].map((q, k) => <path key={k} d={`M${b * q * q} ${-s.h * q}C${(k ? -1 : 1) * 26} ${-s.h * q - 40} ${(k ? -1 : 1) * 50} ${-s.h * q - 34} ${(k ? -1 : 1) * 62} ${-s.h * q - 4}C${(k ? -1 : 1) * 40} ${-s.h * q - 18} ${(k ? -1 : 1) * 20} ${-s.h * q - 8} ${b * q * q} ${-s.h * q + 10}Z`} fill="#15100b" stroke={G[1]} strokeOpacity={0.12 + 0.6 * near} strokeWidth={2} />)}<g transform={`translate(${b} ${-s.h}) rotate(${b * 0.8})`}>{Array.from({length: 7}, (_, k) => <path key={k} d={`M0 ${-k * 9}l${(k % 2 ? 1 : -1) * 9} -9l${(k % 2 ? -1 : 1) * 7} -7Z`} fill={near > 0.3 ? G[1] : '#4a3414'} />)}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
