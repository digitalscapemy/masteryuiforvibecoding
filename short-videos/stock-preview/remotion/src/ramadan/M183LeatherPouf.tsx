import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pouf kulit dari atas: 12 baji terpisah keluar kemudian bercantum, jahitan benang berlari di setiap kelim. */
const CX = 1260, CY = 540, N = 12, R = 400;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const P = (r: number, a: number) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`;
const w = TAU / N / 2;
const WEDGE = `M${P(112, -w)}A112 112 0 0 1 ${P(112, w)}L${P(R * 0.9, w)}Q${P(R * 1.01, w * 0.94)} ${P(R * 1.035, w * 0.6)}Q${P(R * 1.055, 0)} ${P(R * 1.035, -w * 0.6)}Q${P(R * 1.01, -w * 0.94)} ${P(R * 0.9, -w)}Z`;
const T = 160;

export const M183LeatherPouf: React.FC = () => {
  const t = useT(), e = sm(0.5 + 0.5 * Math.cos(TAU * t)), out = e * 74, spin = -8 * e + wave(t, 1) * 2, st = 1 - e;
  return (
    <AbsoluteFill style={{background: '#efe3cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="fl" width={T} height={T} patternUnits="userSpaceOnUse"><rect width={T} height={T} fill="#f2e6d0" /><path d={`M${T / 2} 8L${T - 8} ${T / 2}L${T / 2} ${T - 8}L8 ${T / 2}Z`} fill="#e3d2b4" /><path d={`M${T / 2} 40L${T - 40} ${T / 2}L${T / 2} ${T - 40}L40 ${T / 2}Z`} fill="#7fa7a0" /><path d={`M0 0H26L0 26ZM${T} 0V26L${T - 26} 0ZM0 ${T}V${T - 26}L26 ${T}ZM${T} ${T}H${T - 26}L${T} ${T - 26}Z`} fill="#c97b52" /><path d={`M0 0H${T}V${T}H0Z`} fill="none" stroke="#cbb48e" strokeWidth={3} /></pattern>
          <radialGradient id="l1" gradientUnits="userSpaceOnUse" cx={0} cy={-250} r={300}><stop offset="0" stopColor="#d98c4c" /><stop offset="0.6" stopColor="#b9682f" /><stop offset="1" stopColor="#84421a" /></radialGradient>
          <radialGradient id="l2" gradientUnits="userSpaceOnUse" cx={0} cy={-250} r={300}><stop offset="0" stopColor="#f3dcb4" /><stop offset="0.6" stopColor="#dcb983" /><stop offset="1" stopColor="#a67c49" /></radialGradient>
          <radialGradient id="ds"><stop offset="0.6" stopColor="#4a2610" stopOpacity="0.55" /><stop offset="1" stopColor="#4a2610" stopOpacity="0" /></radialGradient>
          <radialGradient id="lt" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a1206" stopOpacity="0.45" /></radialGradient>
          <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f5ead7" stopOpacity="0.94" /><stop offset="0.3" stopColor="#f5ead7" stopOpacity="0.8" /><stop offset="0.55" stopColor="#f5ead7" stopOpacity="0" /></linearGradient>
        </defs>
        <g transform="rotate(0)"><rect width={W} height={H} fill="url(#fl)" /></g><rect width={W} height={H} fill="url(#fade)" />
        <circle cx={CX + 24} cy={CY + 34} r={R + 90 + out} fill="url(#ds)" />
        {/* isi kapas nampak di celah */}
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={R * 0.93} fill="#fbf4e6" />{Array.from({length: 40}, (_, i) => { const a = i * 2.4, r = Math.sqrt(i / 40) * R * 0.86; return <path key={i} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r})`} d="M-34 6C-30 -18 0 -22 12 -10C32 -14 40 8 24 18" stroke="#dccfb6" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
          <g transform={`rotate(${spin})`}>
            {Array.from({length: N}, (_, i) => { const li = 0.5 + 0.5 * Math.cos((i / N) * TAU + TAU * 0.12 + 0.7); return (
              <g key={i} transform={`rotate(${i * 30}) translate(0 ${-out})`}>
                <path d={WEDGE} fill="#2a1206" opacity={0.18 + 0.25 * e} transform={`rotate(${-i * 30 - spin}) translate(${6 + e * 10} ${8 + e * 14}) rotate(${i * 30 + spin})`} />
                <path d={WEDGE} fill={i % 2 ? 'url(#l2)' : 'url(#l1)'} stroke={i % 2 ? '#8a6233' : '#5e2c0e'} strokeWidth={3} strokeLinejoin="round" />
                <path d={WEDGE} fill={li > 0.5 ? '#fff' : '#2a1206'} opacity={Math.abs(li - 0.5) * 0.36} />
                {/* sulaman pada baji */}
                <g fill="none" stroke={i % 2 ? '#a3542a' : '#f7e4bf'} strokeWidth={4} strokeLinecap="round"><path d="M0 -150C-26 -180 -30 -210 0 -244C30 -210 26 -180 0 -150ZM0 -170C-10 -186 -12 -204 0 -222C12 -204 10 -186 0 -170Z" /><path d="M0 -262C-34 -262 -52 -286 -46 -312C-22 -312 -4 -292 0 -262C4 -292 22 -312 46 -312C52 -286 34 -262 0 -262ZM0 -330V-352" /><circle cy={-366} r={7} /></g>
                {/* jahitan */}
                {[-1, 1].map((s) => <path key={s} d={`M${P(124, s * (w - 0.075))}L${P(R * 0.9, s * (w - 0.026))}`} stroke="#fff8e8" strokeWidth={5} strokeDasharray="13 10" strokeLinecap="round" pathLength={undefined} opacity={0.95} />)}
                <path d={`M${P(R * 0.93, -w * 0.8)}Q${P(R * 1.02, 0)} ${P(R * 0.93, w * 0.8)}`} stroke="#fff8e8" strokeWidth={4.5} strokeDasharray="11 9" strokeLinecap="round" fill="none" opacity={0.8} />
              </g>); })}
            {/* benang silang mengikat kelim, muncul ketika rapat */}
            {Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 15})`}>{Array.from({length: 13}, (_, k) => { const r = 130 + k * 19, on = sm((st - 0.62 - k * 0.022) / 0.08); return on > 0 ? <path key={k} d={`M${-10 * on} ${-r + 6}L${10 * on} ${-r - 6}M${-10 * on} ${-r - 6}L${10 * on} ${-r + 6}`} stroke="#c8342c" strokeWidth={4} strokeLinecap="round" /> : null; })}</g>)}
            {/* cakera tengah */}
            <g transform={`scale(${1 + e * 0.16}) rotate(${e * 30})`}><circle cx={5} cy={8} r={118} fill="#2a1206" opacity={0.4} /><circle r={116} fill="#a3321f" stroke="#5e1a0c" strokeWidth={3} /><circle r={102} fill="none" stroke="#fff8e8" strokeWidth={4} strokeDasharray="10 8" /><path d={`M${Array.from({length: 24}, (_, i) => P(i % 2 ? 52 : 90, (i * TAU) / 24)).join('L')}Z`} fill="#f3dcb4" stroke="#5e1a0c" strokeWidth={2.5} /><circle r={44} fill="#b9682f" stroke="#5e1a0c" strokeWidth={2.5} />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -8C-10 -18 -8 -30 0 -38C8 -30 10 -18 0 -8Z" fill="#f7e4bf" />)}<circle r={9} fill="#a3321f" /></g>
          </g>
          <circle r={R + 20 + out} fill="url(#lt)" opacity={0.8} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
