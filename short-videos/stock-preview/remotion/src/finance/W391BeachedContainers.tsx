import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Diorama pasir berbintik: kontena kargo terdampar di pantai selepas ribut, ombak buih datang dan surut di sekelilingnya. */
const r = mulberry32(391);
const SPK = Array.from({length: 900}, () => ({x: r() * W, y: 380 + r() * 700, s: 0.9 + r() * 2.4, c: ['#fff4d6', '#a9793e', '#caa062', '#7f5a30'][Math.floor(r() * 4)], o: 0.25 + r() * 0.5}));
const SH = Array.from({length: 26}, () => ({x: r() * W, y: 640 + r() * 420, s: 6 + r() * 10, a: r() * 360, k: Math.floor(r() * 3)}));
const DX: [number, number] = [0.93, 0.36], DY: [number, number] = [-0.62, 0.36];
const Box: React.FC<{x: number; y: number; L: number; D: number; h: number; rot: number; c: string[]; sink: number}> = ({x, y, L, D, h, rot, c, sink}) => { const A = [0, 0], B = [DX[0] * L, DX[1] * L], C = [B[0] + DY[0] * -D, B[1] - DY[1] * D], E = [DY[0] * -D, -DY[1] * D], P = (p: number[], z: number) => `${p[0].toFixed(1)} ${(p[1] - z).toFixed(1)}`; return <g transform={`translate(${x} ${y}) rotate(${rot})`}>
  <path d={`M${P([A[0] + 20, A[1] + 26], 0)}L${P([B[0] + 60, B[1] + 34], 0)}L${P([C[0] + 80, C[1] + 20], 0)}L${P(C, 0)}L${P(E, 0)}Z`} fill="#7a5426" opacity={0.42} />
  <path d={`M${P(A, 0)}L${P(B, 0)}L${P(B, h)}L${P(A, h)}Z`} fill={c[1]} /><path d={`M${P(B, 0)}L${P(C, 0)}L${P(C, h)}L${P(B, h)}Z`} fill={c[2]} /><path d={`M${P(A, h)}L${P(B, h)}L${P(C, h)}L${P(E, h)}Z`} fill={c[0]} />
  {Array.from({length: 17}, (_, i) => { const u = (i + 1) / 18, p = [B[0] * u, B[1] * u]; return <path key={i} d={`M${P(p, 12)}L${P(p, h - 12)}`} stroke={i % 2 ? c[2] : c[0]} strokeWidth={6} opacity={0.5} />; })}{Array.from({length: 11}, (_, i) => { const u = (i + 1) / 12; return <path key={i} d={`M${P([B[0] * u, B[1] * u], h)}L${P([E[0] + B[0] * u, E[1] + B[1] * u], h)}`} stroke={c[1]} strokeWidth={4} opacity={0.5} />; })}
  {[0.26, 0.5, 0.74].map((u) => { const p = [B[0] + (C[0] - B[0]) * u, B[1] + (C[1] - B[1]) * u]; return <path key={u} d={`M${P(p, 10)}L${P(p, h - 10)}`} stroke={u === 0.5 ? '#2b1c12' : '#e8e0d0'} strokeWidth={u === 0.5 ? 5 : 6} opacity={0.75} />; })}{[A, B, C].map((p, i) => <g key={i}><path d={`M${P(p, 0)}L${P(p, h)}`} stroke={c[3]} strokeWidth={9} /></g>)}<path d={`M${P(A, h)}L${P(B, h)}L${P(C, h)}`} stroke={c[3]} strokeWidth={8} fill="none" strokeLinejoin="round" /><path d={`M${P([B[0] * 0.18, B[1] * 0.18], h * 0.6)}q34 30 20 74M${P([B[0] * 0.66, B[1] * 0.66], h * 0.74)}q18 26 10 60`} stroke="#9c5a2c" strokeWidth={13} opacity={0.42} fill="none" strokeLinecap="round" />
  {/* pasir menimbus kaki */}<path d={`M${A[0] - 60} ${A[1] + 26}C${A[0] - 10} ${A[1] - sink} ${B[0] * 0.3} ${B[1] * 0.3 - sink * 0.7} ${B[0] * 0.6} ${B[1] * 0.6 - sink * 0.3}S${B[0]} ${B[1] - sink} ${B[0] + 90} ${B[1] + 22}C${B[0] * 0.7} ${B[1] + 60} ${B[0] * 0.2} ${B[1] * 0.4 + 60} ${A[0] - 60} ${A[1] + 26}Z`} fill="#dbb476" /></g>; };
export const W391BeachedContainers: React.FC = () => {
  const t = useT(), tide = (p: number) => 0.5 - 0.5 * Math.cos(TAU * (t * 2 + p));
  const shore = (off: number, k: number, x: number) => 520 + off - (x - 960) * 0.1 + 34 * Math.sin(x / 210 + k) + 20 * Math.sin(x / 88 + k * 2 + 0.4 * wave(t, 1, k * 0.3));
  const line = (off: number, k: number) => Array.from({length: 50}, (_, i) => `${-40 + i * 41} ${shore(off, k, -40 + i * 41).toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: '#e3bf83'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s391" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d3a968" /><stop offset=".5" stopColor="#e6c48a" /><stop offset="1" stopColor="#f3dba8" /></linearGradient><linearGradient id="w391" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f7f95" /><stop offset=".6" stopColor="#2fb3b5" /><stop offset="1" stopColor="#8fe0d2" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s391)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M-20 ${700 + i * 32}C400 ${676 + i * 34} 900 ${724 + i * 30} 1940 ${660 + i * 34}`} stroke="#c79a58" strokeWidth={4} fill="none" opacity={0.4} />)}
      {SPK.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={s.o} />)}
      {/* pasir basah */}<path d={`M-40 -20L${line(150, 0.4)}L1960 -20Z`} fill="#b98a4c" opacity={0.65} />
      {/* ombak berlapis */}
      <path d={`M-40 -20L${line(-60 + 44 * tide(0.5), 2)}L1960 -20Z`} fill="url(#w391)" />
      {[0, 0.5].map((p, i) => { const k = tide(p), o = -90 + k * 220; return <g key={i}><path d={`M-40 -20L${line(o, 0.4 + i)}L1960 -20Z`} fill="#8fe0d2" opacity={0.34} /><path d={`M${line(o, 0.4 + i)}`} fill="none" stroke="#fff" strokeWidth={13 + 13 * (1 - k)} strokeLinecap="round" opacity={0.95} /><path d={`M${line(o - 26, 0.6 + i)}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="40 26 12 30" strokeLinecap="round" opacity={0.7} /><path d={`M${line(o - 54, 0.9 + i)}`} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="22 44 60 30" strokeLinecap="round" opacity={0.5} /></g>; })}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${Array.from({length: 40}, (_, k) => `${-40 + k * 51} ${(70 + i * 72 + 12 * Math.sin(k * 0.8 + i * 2 + TAU * t * (i % 2 ? 1 : -1))).toFixed(1)}`).join('L')}`} fill="none" stroke={i % 2 ? '#bff0e6' : '#0a6a80'} strokeWidth={6} strokeDasharray="90 60 30 70" strokeLinecap="round" opacity={0.5} />)}
      {/* kontena */}
      <Box x={1010} y={560} L={420} D={230} h={170} rot={-4} c={['#ff8f6b', '#e0553d', '#a8352a', '#7a221c']} sink={34} /><Box x={330} y={660} L={440} D={230} h={176} rot={7} c={['#ffd36b', '#e9a52e', '#b87614', '#80500c']} sink={46} />
      <Box x={960} y={840} L={450} D={240} h={184} rot={-9} c={['#6bb8c9', '#2f7f99', '#1c566f', '#113a4e']} sink={40} />
      {/* buih menyelit di kaki kontena belakang */}{Array.from({length: 26}, (_, i) => { const k = tide(0), x = 960 + i * 22, y = shore(-90 + k * 220, 0.4, x); return k > 0.35 ? <circle key={i} cx={x} cy={y + 14} r={(8 + (i % 4) * 4) * (k - 0.35) * 1.5} fill="#fff" opacity={0.85} /> : null; })}
      {/* kotak kadbod, tapak sulaiman, kulit kerang */}
      <g transform="translate(330 960) rotate(-12)"><path d="M-20 34L70 50L160 26L70 12Z" fill="#7a5426" opacity={0.4} /><path d="M-50 -20L30 0V60L-50 36Z" fill="#c98a4c" /><path d="M30 0L110 -22V34L30 60Z" fill="#a56c34" /><path d="M-50 -20L30 -44L110 -22L30 0Z" fill="#e6b276" /><path d="M-10 -32L70 -10L58 -7L-22 -29Z" fill="#fff0cc" /></g>
      <g transform={`translate(1620 960) rotate(${8 * wave(t, 1)})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M-15 0C-15 -30 -7 -62 0 -68C7 -62 15 -30 15 0Z" fill="#f0744c" />)}{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -8V-50" stroke="#ffc9a4" strokeWidth={5} strokeDasharray="3 8" strokeLinecap="round" />)}</g>
      {SH.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y + 100}) rotate(${s.a})`} opacity={0.9}>{s.k === 0 ? <path d={`M0 ${s.s}L${-s.s} ${-s.s * 0.4}Q0 ${-s.s * 1.5} ${s.s} ${-s.s * 0.4}Z`} fill="#fff2de" stroke="#c98a5c" strokeWidth={2} /> : <ellipse rx={s.s} ry={s.s * 0.7} fill={s.k === 1 ? '#8d7a62' : '#c9b594'} />}</g>)}
      {[0, 1, 2].map((i) => { const q = (t + i * 0.12) % 1, f = 15 * wave(t, 8, i * 0.3); return <g key={i} transform={`translate(${-80 + q * (W + 160)} ${200 + i * 56 + 34 * Math.sin(TAU * q)}) scale(${1 - i * 0.16})`}><path d={`M-60 ${-f + 90}Q-28 ${70 - f * 0.4} 0 90Q28 ${70 - f * 0.4} 60 ${-f + 90}`} stroke="#0a4a5a" strokeWidth={9} fill="none" opacity={0.18} strokeLinecap="round" /><path d={`M-60 ${-f}Q-28 ${-24 - f * 0.4} 0 0Q28 ${-24 - f * 0.4} 60 ${-f}`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /></g>; })}
    </svg></AbsoluteFill>
  );
};
