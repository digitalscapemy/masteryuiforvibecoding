import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Termostat bulat gaya neumorphic: dail diputar sendiri dari biru ke merah membara dan kembali. */
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const COLD = [74, 158, 255], WARM = [255, 176, 72], HOT = [255, 66, 48];
const heat = (k: number) => { const c = k < 0.5 ? mix(COLD, WARM, k * 2) : mix(WARM, HOT, k * 2 - 1); return `rgb(${c.join(',')})`; };
const CX = 1290, CY = 540, A0 = -225, SW = 270;

export const Y314ThermostatHijack: React.FC = () => {
  const t = useT(), base = 0.5 - 0.5 * Math.cos(TAU * t), k = Math.min(1, Math.max(0, base + 0.05 * wave(t, 5) * Math.sin(TAU * t))), ang = A0 + SW * k, c = heat(k), shiver = k > 0.8 ? wave(t, 40) * (k - 0.8) * 12 : 0;
  const P = (r: number, a: number) => `${CX + Math.cos((a * Math.PI) / 180) * r} ${CY + Math.sin((a * Math.PI) / 180) * r}`;
  return (
    <AbsoluteFill style={{background: '#e9ecf3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8fafd" /><stop offset="1" stopColor="#d5dae6" /></linearGradient>
          <radialGradient id="room"><stop offset="0" stopColor={c} stopOpacity="0.5" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
          <radialGradient id="dk"><stop offset="0.72" stopColor="#7e8aa8" stopOpacity="0.6" /><stop offset="1" stopColor="#7e8aa8" stopOpacity="0" /></radialGradient>
          <radialGradient id="lt"><stop offset="0.72" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#dfe4ee" /><stop offset="1" stopColor="#b2bacd" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3cad9" /><stop offset="1" stopColor="#fbfcff" /></linearGradient>
          <radialGradient id="kn" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#e8ecf4" /><stop offset="1" stopColor="#bcc4d6" /></radialGradient>
          <radialGradient id="face" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#2b3145" /><stop offset="1" stopColor="#10131e" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w)" /><circle cx={CX} cy={CY} r={1000} fill="url(#room)" opacity={0.75 + 0.1 * wave(t, 3)} />
        {/* panel dinding beralur */}
        {Array.from({length: 8}, (_, i) => <g key={i}><path d={`M0 ${100 + i * 130}H${W}`} stroke="#b7c0d2" strokeWidth={2} opacity={0.4} /><path d={`M0 ${103 + i * 130}H${W}`} stroke="#fff" strokeWidth={3} opacity={0.7} /></g>)}
        {/* zarah haba / sejuk dari kiri ke kanan */}
        {Array.from({length: 24}, (_, i) => { const q = (t * (1 + (i % 2)) + i * 0.618) % 1, x = CX + Math.cos(i * 2.4) * (420 + q * 210), y = CY + Math.sin(i * 2.4) * (420 + q * 210) - q * 120 * k; return <circle key={i} cx={x} cy={y} r={(4 + (i % 4) * 3) * Math.sin(Math.PI * q)} fill={c} opacity={0.75} />; })}
        <g transform={`translate(${shiver} 0)`}>
          <circle cx={CX + 40} cy={CY + 46} r={470} fill="url(#dk)" /><circle cx={CX - 34} cy={CY - 36} r={450} fill="url(#lt)" />
          <circle cx={CX} cy={CY} r={392} fill="url(#rim)" /><circle cx={CX} cy={CY} r={352} fill="url(#in)" /><circle cx={CX} cy={CY} r={330} fill="#e3e8f1" />
          {/* skala */}
          {Array.from({length: 55}, (_, i) => { const a = A0 + (i / 54) * SW, on = i / 54 <= k + 0.001, big = i % 9 === 0; return <path key={i} d={`M${P(big ? 270 : 284, a)}L${P(318, a)}`} stroke={on ? heat(i / 54) : '#b4bccd'} strokeWidth={big ? 11 : 6.5} strokeLinecap="round" />; })}
          <circle cx={CX + 16} cy={CY + 20} r={272} fill="url(#dk)" opacity={0.9} /><g transform={`rotate(${ang} ${CX} ${CY})`}><circle cx={CX} cy={CY} r={240} fill="#eef1f7" /></g><circle cx={CX} cy={CY} r={240} fill="url(#kn)" />
          <g transform={`rotate(${ang} ${CX} ${CY})`}>{Array.from({length: 60}, (_, i) => <path key={i} d={`M${CX + 226} ${CY}h12`} stroke="#a7b0c4" strokeWidth={4} transform={`rotate(${i * 6} ${CX} ${CY})`} opacity={0.8} />)}<circle cx={CX + 200} cy={CY} r={13} fill={c} /></g>
          <circle cx={CX} cy={CY} r={172} fill="url(#face)" /><circle cx={CX} cy={CY} r={172} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} /><circle cx={CX} cy={CY} r={164} fill="none" stroke={c} strokeWidth={5} opacity={0.7 + 0.3 * wave(t, 6)} />
          {/* ikon: emping salji -> api */}
          <g transform={`translate(${CX} ${CY})`}>
            <g opacity={Math.max(0, 1 - k * 2.6)} transform={`rotate(${t * 360})`} stroke="#8fc6ff" strokeWidth={10} strokeLinecap="round" fill="none">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0V-88M0 -56L-20 -76M0 -56L20 -76" />)}</g>
            <g opacity={Math.min(1, Math.max(0, k * 2.6 - 1.3))} transform={`translate(0 14) scale(${1 + 0.05 * wave(t, 7)} ${1 + 0.09 * wave(t, 5)})`}><path d="M0 -112C24 -66 74 -40 66 24C60 66 30 84 0 84S-60 66 -66 24C-70 -16 -34 -30 -30 -66C-14 -56 -6 -76 0 -112Z" fill={c} /><path d="M4 -36C16 -8 38 6 32 40C28 64 12 72 0 72S-32 62 -32 36C-32 12 -10 6 4 -36Z" fill="#ffe08a" /></g>
          </g>
          <path d={`M${CX - 128} ${CY - 74}A148 148 0 0 1 ${CX + 40} ${CY - 142}A170 170 0 0 0 ${CX - 128} ${CY - 74}Z`} fill="#fff" opacity={0.22} />
          <g transform={`translate(${CX} ${CY + 344})`}><circle r={20} fill={c} opacity={0.35 + 0.25 * wave(t, 6)} /><circle r={9} fill={k > 0.75 ? '#ff2f3a' : c} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
