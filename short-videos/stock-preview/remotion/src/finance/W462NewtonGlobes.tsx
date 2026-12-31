import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Buaian Newton dengan bola dunia krom: hentaman berpindah dari satu hujung ke hujung lain. */
const R = 92, N = 5, X0 = 960 - (N - 1) * R, PY = 190, L = 520;
export const W462NewtonGlobes: React.FC = () => {
  const t = useT(), p = (t * 5) % 1, A = 38;
  // p 0..0.5: bola kiri keluar & kembali; 0.5..1: bola kanan
  const aL = p < 0.5 ? A * Math.sin(p * TAU) : 0, aR = p >= 0.5 ? A * Math.sin((p - 0.5) * TAU) : 0, hitR = Math.exp(-((((p - 0.5 + 1) % 1) / 0.05) ** 1.4)), hitL = Math.exp(-((p / 0.05) ** 1.4));
  const ball = (i: number, rf: boolean) => { const an = i === 0 ? aL : i === N - 1 ? -aR : (hitR + hitL) * wave(t, 60) * 0.12, x = X0 + i * R * 2, a = (an * Math.PI) / 180, bx = x - Math.sin(a) * L, by = PY + Math.cos(a) * L; void rf; return <g key={i}>
    {!rf && <><path d={`M${x} ${PY - 34}L${bx} ${by - R - 14}`} stroke="#5c6f8a" strokeWidth={3} /><path d={`M${x} ${PY + 26}L${bx} ${by - R - 14}`} stroke="#dbe6f4" strokeWidth={3.4} /></>}
    <g transform={`translate(${bx} ${by}) rotate(${an})`}><rect x={-9} y={-R - 18} width={18} height={24} rx={5} fill="#8d9db4" /><circle r={R} fill="url(#cr)" /><g clipPath="url(#k)"><g transform={`translate(${-((i * 83 + 40) % 260)} 0)`}>{[0, 260].map((o) => <g key={o} transform={`translate(${o} 0)`} fill="#1f5fb0"><path d="M-70 -56C-50 -78 -10 -76 4 -58C10 -40 -12 -36 -10 -20C-14 -4 -30 -8 -36 6C-48 2 -50 -18 -62 -24C-74 -32 -78 -46 -70 -56ZM-26 14C-10 6 10 16 8 32C6 50 -10 60 -14 78C-24 74 -30 54 -30 40C-34 30 -36 20 -26 14ZM54 -60C80 -76 130 -62 150 -44C160 -30 140 -26 132 -12C120 0 104 -10 98 -22C84 -20 66 -28 62 -40C58 -46 46 -52 54 -60ZM66 -8C84 -16 104 -4 102 16C98 36 86 56 78 52C68 44 72 28 62 20C52 10 54 -2 66 -8ZM140 24C156 18 170 28 166 40C156 48 140 44 136 36Z" /></g>)}</g></g><circle r={R} fill="url(#sd)" /><path d={`M${-R * 0.7} ${-R * 0.4}C${-R * 0.55} ${-R * 0.72} ${-R * 0.2} ${-R * 0.84} ${R * 0.12} ${-R * 0.8}C${-R * 0.12} ${-R * 0.62} ${-R * 0.42} ${-R * 0.42} ${-R * 0.7} ${-R * 0.4}Z`} fill="#fff" opacity={0.75} /><path d={`M${-R * 0.75} ${R * 0.5}A${R * 0.92} ${R * 0.92} 0 0 0 ${R * 0.75} ${R * 0.5}`} stroke="#ffd9a8" strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" /></g></g>; };
  const FLY = 900, all = (rf: boolean) => [0, 1, 2, 3, 4].map((i) => ball(i, rf));
  const spark = (x: number, h: number) => <g transform={`translate(${x} ${PY + L})`} opacity={h}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45 + 22})`} d={`M0 ${-24 - 60 * (1 - h)}V${-70 - 90 * (1 - h)}`} stroke="#ffcf6b" strokeWidth={7} strokeLinecap="round" />)}</g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#f4f8fd" /><stop offset="0.6" stopColor="#c9d8ea" /><stop offset="1" stopColor="#8da4c0" /></radialGradient><radialGradient id="cr" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#dbe7f5" /><stop offset="0.7" stopColor="#8fa9c8" /><stop offset="1" stopColor="#44597a" /></radialGradient><radialGradient id="sd" cx="0.36" cy="0.3" r="0.88"><stop offset="0.4" stopColor="#0c1d3a" stopOpacity="0" /><stop offset="1" stopColor="#0c1d3a" stopOpacity="0.6" /></radialGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#a7b8ce" /><stop offset="1" stopColor="#4d6180" /></linearGradient><linearGradient id="bv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b6f8d" /><stop offset="0.4" stopColor="#f6faff" /><stop offset="1" stopColor="#64789a" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33496b" /><stop offset="1" stopColor="#142038" /></linearGradient><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22355a" stopOpacity="0.62" /><stop offset="0.75" stopColor="#142038" /></linearGradient><clipPath id="k"><circle r={R} /></clipPath><clipPath id="fc"><rect y={FLY} width={W} height={H - FLY} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#bg)" />{[0, 1, 2].map((i) => <circle key={i} cx={300 + i * 660} cy={300 + (i % 2) * 260} r={210 + 20 * wave(t, 1, i * 0.3)} fill="#fff" opacity={0.16} />)}<rect y={FLY} width={W} height={H - FLY} fill="url(#fl)" /><rect y={FLY} width={W} height={4} fill="#dbe6f4" opacity={0.6} />
      <g clipPath="url(#fc)"><g transform={`translate(0 ${2 * FLY + 20}) scale(1 -1)`}>{all(true)}</g><rect y={FLY} width={W} height={H - FLY} fill="url(#fd)" /></g>
      {/* rangka belakang */}
      <path d={`M400 ${FLY - 20}V${PY - 34}H1520V${FLY - 20}`} stroke="#5f7494" strokeWidth={14} fill="none" strokeLinejoin="round" />
      {all(false)}
      {spark(X0 + R, hitL)}{spark(X0 + (N - 2) * R * 2 + R, hitR)}
      <path d={`M330 ${FLY + 34}V${PY + 40}C330 ${PY + 26} 336 ${PY + 20} 350 ${PY + 20}H1570C1584 ${PY + 20} 1590 ${PY + 26} 1590 ${PY + 40}V${FLY + 34}`} stroke="#3a4e6e" strokeWidth={26} fill="none" strokeLinejoin="round" /><path d={`M330 ${FLY + 34}V${PY + 40}M1590 ${PY + 40}V${FLY + 34}`} stroke="url(#bv)" strokeWidth={20} /><path d={`M344 ${PY + 20}H1576`} stroke="#dfe9f6" strokeWidth={19} /><path d={`M344 ${PY + 25}H1576`} stroke="#7f93b2" strokeWidth={6} opacity={0.6} />
      <path d={`M260 ${FLY + 18}H1660L1700 ${FLY + 60}H220Z`} fill="#1a2742" /><path d={`M260 ${FLY + 18}H1660L1668 ${FLY + 26}H252Z`} fill="#8fa9c8" /><path d={`M220 ${FLY + 60}H1700V${FLY + 84}H220Z`} fill="#0f182b" />
    </svg></AbsoluteFill>
  );
};
