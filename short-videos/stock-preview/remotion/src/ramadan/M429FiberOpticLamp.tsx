import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu gentian optik di meja malam: ratusan helai melengkung seperti pancuran, denyut warna mengalir ke hujung. */
const R = mulberry32(1970), CX = 1240, BY = 800;
const ST = Array.from({length: 230}, () => { const a = R() * TAU, s = 0.12 + Math.sqrt(R()) * 0.88, ln = 0.86 + R() * 0.24; return {a, s, ln, p: R(), z: Math.sin(a)}; }).sort((a, b) => a.z - b.z);
const BOK = Array.from({length: 26}, () => ({x: R() * 860, y: 120 + R() * 560, r: 14 + R() * 46, p: R(), h: R()}));
const hue = (h: number, l: number, s = 95) => `hsl(${(((h % 1) + 1) % 1) * 360} ${s}% ${l}%)`;
export const M429FiberOpticLamp: React.FC = () => {
  const t = useT();
  const pal = (v: number) => 0.52 + 0.17 * Math.sin(TAU * v) + 0.17 * (0.5 + 0.5 * Math.sin(TAU * (v + 0.3)));
  const sr = ST.map((q, i) => { const sw = 26 * wave(t, 1, q.p * 0.16) + 9 * wave(t, 2, q.p * 0.4), rx = q.s * 470 * q.ln, x3 = CX + Math.cos(q.a) * rx + sw, y3 = BY - 130 - 420 * (1 - q.s * q.s) * q.ln - 60 + q.s * q.s * 210 + q.z * 46 + 6 * wave(t, 2, q.p), x1 = CX + Math.cos(q.a) * 16, y1 = BY - 300 - 120 * q.ln, x2 = CX + Math.cos(q.a) * rx * 0.74 + sw * 0.5, y2 = BY - 520 - 60 * (1 - q.s) + q.z * 30; const B = (u: number) => { const v = 1 - u; return [v * v * v * (CX + Math.cos(q.a) * 22) + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3, v * v * v * (BY - 120 + q.z * 8) + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3]; }; return {q, i, x3, y3, d: `M${(CX + Math.cos(q.a) * 22).toFixed(1)} ${(BY - 120 + q.z * 8).toFixed(1)}C${x1.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} ${x3.toFixed(1)} ${y3.toFixed(1)}`, h: pal(t + q.s * 0.35 + q.a / TAU), B}; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.64" cy="0.5" r="0.8"><stop offset="0" stopColor="#2b1f63" /><stop offset="0.5" stopColor="#151238" /><stop offset="1" stopColor="#080818" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity={0.55} /><stop offset="0.3" stopColor="#8fb0ff" stopOpacity={0.2} /><stop offset="1" stopColor="#8fb0ff" stopOpacity={0} /></radialGradient>
          <linearGradient id="bs" x1="0" x2="1"><stop offset="0" stopColor="#141230" /><stop offset="0.35" stopColor="#6b63b8" /><stop offset="0.55" stopColor="#3a3378" /><stop offset="1" stopColor="#0c0a20" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#201a4c" /><stop offset="1" stopColor="#090818" /></linearGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient><mask id="mk"><rect y={905} width={W} height={175} fill="url(#fd)" /></mask>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x} cy={b.y + 12 * wave(t, 1, b.p)} r={b.r} fill={hue(pal(t + b.h), 62, 70)} opacity={0.07 + 0.05 * wave(t, 2, b.p)} />)}
        {/* rak dinding: sabit neon kecil */}
        <g opacity={0.9}><path d="M330 268A96 96 0 1 0 388 420A78 78 0 1 1 330 268Z" fill="none" stroke={hue(pal(t), 78)} strokeWidth={6} /><path d="M330 268A96 96 0 1 0 388 420A78 78 0 1 1 330 268Z" fill="none" stroke={hue(pal(t), 60)} strokeWidth={20} opacity={0.18} /></g>
        <circle cx={CX} cy={430} r={620} fill="url(#gl)" opacity={0.55 + 0.1 * wave(t, 2)} />
        <path d={`M0 905H${W}V${H}H0Z`} fill="url(#tb)" /><path d={`M0 906H${W}`} stroke="#8a80e0" strokeWidth={3} opacity={0.55} />
        {/* pantulan */}
        <g mask="url(#mk)" transform={`translate(0 1810) scale(1 -1)`}>{sr.filter((_, i) => i % 2 === 0).map((s) => <circle key={s.i} cx={s.x3} cy={s.y3} r={6} fill={hue(s.h, 66)} />)}</g>
        <g mask="url(#mk)">{sr.map((s) => <ellipse key={s.i} cx={s.x3} cy={916 + (905 - s.y3) * 0.2} rx={7} ry={3.6} fill={hue(s.h, 68)} opacity={0.7} />)}</g>
        <ellipse cx={CX} cy={912} rx={190} ry={16} fill="#04040d" opacity={0.75} />
        {/* helai */}
        {sr.map((s) => <g key={s.i} fill="none" strokeLinecap="round"><path d={s.d} stroke={hue(s.h, 62)} strokeWidth={2.2} opacity={0.34 + 0.22 * s.q.z} /></g>)}
        {/* tapak */}
        <path d={`M${CX - 44} ${BY - 124}C${CX - 50} ${BY - 60} ${CX - 128} ${BY - 20} ${CX - 146} 890C${CX - 146} 922 ${CX + 146} 922 ${CX + 146} 890C${CX + 128} ${BY - 20} ${CX + 50} ${BY - 60} ${CX + 44} ${BY - 124}Z`} fill="url(#bs)" /><ellipse cx={CX} cy={BY - 124} rx={44} ry={11} fill={hue(pal(t), 82)} /><path d={`M${CX - 138} 868C${CX - 60} 896 ${CX + 60} 896 ${CX + 138} 868`} stroke={hue(pal(t + 0.2), 70)} strokeWidth={6} fill="none" /><path d={Array.from({length: 7}, (_, i) => { const u = (i - 3) / 3.4, x = CX + Math.sin(u * 1.3) * 116, w = 13 * Math.cos(u * 1.3), y = 838 + 12 * Math.cos(u * 1.4); return `M${x} ${y - 17}L${x + w} ${y}L${x} ${y + 17}L${x - w} ${y}Z`; }).join('')} fill={hue(pal(t + 0.2), 74)} opacity={0.85} />
        {/* denyut + hujung */}
        {sr.map((s) => { const u = (t * 2 + s.q.p) % 1, [x, y] = s.B(u), o = Math.sin(Math.PI * u), g = 1 + 0.35 * wave(t, 3, s.q.p); return <g key={s.i}><circle cx={x} cy={y} r={2.8} fill="#fff" opacity={o * 0.8} /><circle cx={s.x3} cy={s.y3} r={13 * g} fill={hue(s.h, 60)} opacity={0.2} /><circle cx={s.x3} cy={s.y3} r={5.6 * g} fill={hue(s.h, 74)} /><circle cx={s.x3} cy={s.y3} r={2.4 * g} fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
