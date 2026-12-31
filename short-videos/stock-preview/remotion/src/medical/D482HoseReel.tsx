import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kinetik abstrak: gelung hos bomba merah memenuhi bingkai, lilitan berputar hipnotik dan denyut air bergerak ke luar. Ruang teks sudut kanan. */
const CX = 760, CY = 540, TURNS = 6, R0 = 150, GAP = 96;
export const D482HoseReel: React.FC = () => {
  const t = useT(), a0 = -t * TAU * 1, M = TURNS * 90;
  // lingkaran Archimedes; putaran penuh = lilitan beranjak satu jurang, jadi pusingan 1x bersambung
  const pt = (i: number, o = 0): [number, number, number] => { const th = (i / 90) * TAU, r = R0 + (th / TAU) * GAP + o; return [CX + Math.cos(th + a0) * r, CY + Math.sin(th + a0) * r, r]; };
  const pl = (o: number, s = 0, e = M) => { let d = ''; for (let i = s; i <= e; i += 2) { const p = pt(i, o); d += `${d ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } return d; };
  const end = pt(M), en = Math.atan2(end[1] - CY, end[0] - CX);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="1200"><stop offset="0" stopColor="#7a0d12" /><stop offset="0.55" stopColor="#a5161a" /><stop offset="1" stopColor="#4e070b" /></radialGradient><radialGradient id="br" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.4" stopColor="#e2b04a" /><stop offset="1" stopColor="#7a5212" /></radialGradient><linearGradient id="nz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5f1a" /><stop offset="0.3" stopColor="#fff0b8" /><stop offset="0.6" stopColor="#d9a53e" /><stop offset="1" stopColor="#6b4710" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 5}, (_, i) => { const u = (t * 2 + i / 5) % 1; return <circle key={i} cx={CX} cy={CY} r={720 + u * 560} fill="none" stroke="#ff6b5c" strokeWidth={4} opacity={0.3 * Math.sin(Math.PI * u)} />; })}
      <circle cx={CX + 18} cy={CY + 30} r={R0 + GAP * TURNS + 74} fill="#2e0406" opacity={0.45} /><circle cx={CX} cy={CY} r={R0 + GAP * TURNS + 62} fill="#c9252a" /><circle cx={CX} cy={CY} r={R0 + GAP * TURNS + 62} fill="none" stroke="#ff7a6b" strokeWidth={9} /><circle cx={CX} cy={CY} r={R0 + GAP * TURNS + 34} fill="#5e0a0e" />
      {/* hos berlapis */}
      <path d={pl(5)} stroke="#1f0304" strokeWidth={96} fill="none" opacity={0.6} strokeLinejoin="round" /><path d={pl(0)} stroke="#8f1216" strokeWidth={90} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={pl(-3)} stroke="#d62a2c" strokeWidth={72} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={pl(-10)} stroke="#f0504a" strokeWidth={40} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={pl(-20)} stroke="#ff9a8a" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.75} />
      {/* jalinan */}
      <path d={Array.from({length: M / 2}, (_, k) => { const i = k * 2, a = pt(i, -40), b = pt(i + 1.4, 40); return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`; }).join('')} stroke="#7a0d12" strokeWidth={3} opacity={0.4} fill="none" />
      <path d={pl(26)} stroke="#ffe08a" strokeWidth={6} fill="none" strokeDasharray="34 26" opacity={0.85} />
      {/* denyut air: bonjol cerah bergerak ke luar */}
      {Array.from({length: 10}, (_, k) => { const u = (k / 10 + t * 3 / 10) % 1, i = u * (M - 14), s = pl(-6, Math.floor(i / 2) * 2, Math.floor(i / 2) * 2 + 12), p = pt(i + 6, 0), o = Math.min(1, u * 12, (1 - u) * 12); return <g key={k} opacity={o}><path d={s} stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.34} /><path d={s} stroke="#bff0ff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.85} /><circle cx={p[0]} cy={p[1]} r={13} fill="#eafcff" /></g>; })}
      {/* hab tengah */}
      <circle cx={CX} cy={CY} r={112} fill="#2e0406" opacity={0.6} /><g transform={`translate(${CX} ${CY}) rotate(${(a0 * 180) / Math.PI})`}><circle r={104} fill="url(#br)" />{Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><circle cy={-76} r={12} fill="#7a5212" /><circle cy={-78} r={9} fill="#fff0b8" /></g>)}<circle r={50} fill="#7a5212" /><circle r={44} fill="url(#br)" /><path d="M-26 -8H26V8H-26ZM-8 -26H8V26H-8Z" fill="#7a5212" /></g>
      {/* muncung di hujung */}
      <g transform={`translate(${end[0]} ${end[1]}) rotate(${(en * 180) / Math.PI + 90})`}><path d="M-10 -52H70V52H-10Z" fill="url(#nz)" /><path d="M70 -46L200 -24V24L70 46Z" fill="url(#nz)" /><path d="M200 -34H232V34H200Z" fill="url(#nz)" />{[4, 26, 48].map((x) => <path key={x} d={`M${x} -52V52`} stroke="#6b4710" strokeWidth={6} />)}{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 6 + i / 6) % 1; return <circle key={i} cx={240 + u * 130} cy={Math.sin(i * 2.1) * 26 * u} r={11 * (1 - u) + 2} fill="#bff0ff" opacity={1 - u} />; })}</g>
      <path d={`M0 ${wave(t, 1) * 0}`} />
    </svg></AbsoluteFill>
  );
};
