import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peti sejuk kuantum: plat emas bertingkat, tiub gegelung, kabel berdenyut turun ke cip; wap sejuk di bawah. */
const CX = 1260, PL = [{y: 30, r: 430}, {y: 235, r: 370}, {y: 440, r: 310}, {y: 630, r: 250}, {y: 795, r: 190}], r0 = mulberry32(48), EL = 0.16;
const VAP = Array.from({length: 22}, () => ({x: r0(), p: r0(), s: 60 + r0() * 130, k: 1 + Math.floor(r0() * 2)}));
export const Y487QuantumChandelier: React.FC = () => {
  const t = useT();
  const rods = (i: number, front: boolean) => { const a = PL[i], b = PL[i + 1]; return Array.from({length: 10}, (_, k) => { const q = (k / 10) * TAU + 0.31, z = Math.sin(q); if (front ? z <= 0 : z > 0) return null; const x = CX + b.r * 0.92 * Math.cos(q), y0 = a.y + a.r * EL * z * 0.86 + 14, y1 = b.y + b.r * EL * z * 0.9; return <g key={k}><path d={`M${x} ${y0}V${y1}`} stroke="#6a4710" strokeWidth={front ? 15 : 10} /><path d={`M${x - 2} ${y0}V${y1}`} stroke={front ? '#ffe9a0' : '#b5862c'} strokeWidth={front ? 6 : 4} /></g>; }); };
  const cable = (i: number, k: number) => { const a = PL[i], b = PL[i + 1], n = 9, u = (k - (n - 1) / 2) / ((n - 1) / 2), x0 = CX + u * a.r * 0.5, x1 = CX + u * b.r * 0.5, y0 = a.y + 40, y1 = b.y, m = (y0 + y1) / 2, w = 26 * (k % 2 ? 1 : -1); return `M${x0} ${y0}C${x0} ${m - 20} ${x1 + w} ${m - 30} ${x1 + w} ${m}S${x1} ${m + 30} ${x1} ${y1}`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0c1a2a'}}>
      <defs>
        <radialGradient id="bg" cx="0.62" cy="0.5" r="0.9"><stop offset="0" stopColor="#3a6a94" /><stop offset="0.45" stopColor="#173450" /><stop offset="1" stopColor="#071220" /></radialGradient>
        <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3a08" /><stop offset="0.2" stopColor="#e0b04a" /><stop offset="0.36" stopColor="#fff6c8" /><stop offset="0.55" stopColor="#d9a63c" /><stop offset="0.82" stopColor="#8a5f16" /><stop offset="1" stopColor="#4a2f06" /></linearGradient><linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.5" stopColor="#cf9a34" /><stop offset="1" stopColor="#7a5212" /></linearGradient>
        <radialGradient id="cd"><stop offset="0" stopColor="#dff6ff" stopOpacity="0.95" /><stop offset="0.3" stopColor="#8fd4ff" stopOpacity="0.6" /><stop offset="1" stopColor="#5fb4ff" stopOpacity="0" /></radialGradient><radialGradient id="vp"><stop offset="0" stopColor="#dff2ff" stopOpacity="0.5" /><stop offset="1" stopColor="#dff2ff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 11}, (_, i) => <rect key={i} x={i * 190 - 30} y={0} width={9} height={H} fill="#8fc4e8" opacity={0.05} />)}{[180, 520, 860].map((y) => <rect key={y} y={y} width={W} height={7} fill="#8fc4e8" opacity={0.05} />)}
      {Array.from({length: 13}, (_, i) => <circle key={i} cx={90 + (i * 167) % 640} cy={120 + (i * 223) % 860} r={22 + (i % 4) * 22} fill={i % 3 ? '#8fd4ff' : '#ffd98a'} opacity={0.06 + 0.04 * wave(t, 1 + (i % 2), i * 0.2)} />)}
      <circle cx={CX} cy={960} r={430} fill="url(#cd)" opacity={0.45 + 0.1 * wave(t, 2)} />
      {PL.map((p, i) => <g key={i}>
        {i > 0 && <>{rods(i - 1, false)}
          {/* kabel di tengah */}
          {Array.from({length: 9}, (_, k) => { const d = cable(i - 1, k), c = k % 3 === 1 ? '#c9d6e2' : k % 3 ? '#e0b04a' : '#c98a5a', e = (((t * 3 - i * 0.2 - k * 0.09) % 1) + 1) % 1; return <g key={k} fill="none"><path d={d} stroke="#2a1a06" strokeWidth={13} /><path d={d} stroke={c} strokeWidth={8} /><path d={d} stroke="#fff" strokeWidth={2.4} opacity={0.5} /><path d={d} stroke="#aee8ff" strokeWidth={9} strokeLinecap="round" strokeDasharray="34 400" strokeDashoffset={34 - 300 * e} opacity={Math.sin(Math.PI * e)} /></g>; })}
          {/* gegelung tiub kiri kanan */}
          {[-1, 1].map((s) => Array.from({length: 6}, (_, k) => { const y = PL[i - 1].y + 62 + k * ((p.y - PL[i - 1].y - 90) / 6), x = CX + s * p.r * 0.7; return <g key={`${s}${k}`} fill="none"><ellipse cx={x} cy={y} rx={34} ry={11} stroke="#5a3a08" strokeWidth={11} /><ellipse cx={x} cy={y - 1} rx={34} ry={11} stroke="#f0c868" strokeWidth={6} /></g>; }))}
          {rods(i - 1, true)}</>}
        {/* plat */}
        <path d={`M${CX - p.r} ${p.y}V${p.y + 26}A${p.r} ${p.r * EL} 0 0 0 ${CX + p.r} ${p.y + 26}V${p.y}Z`} fill="url(#gd)" /><ellipse cx={CX} cy={p.y} rx={p.r} ry={p.r * EL} fill="url(#gt)" stroke="#fff3c0" strokeWidth={3} />{Array.from({length: 24}, (_, k) => { const a = (k / 24) * TAU; return <ellipse key={k} cx={CX + p.r * 0.93 * Math.cos(a)} cy={p.y + p.r * EL * 0.93 * Math.sin(a)} rx={6} ry={3} fill="#5a3a08" />; })}
        {Array.from({length: Math.round(p.r / 24)}, (_, k) => { const n = Math.round(p.r / 24), a = Math.PI * ((k + 0.5) / n); return <circle key={k} cx={CX + p.r * Math.cos(a)} cy={p.y + 14 + p.r * EL * Math.sin(a)} r={5} fill="#5a3a08" opacity={0.7} />; })}
        <path d={`M${CX - p.r * 0.72} ${p.y + 20 + p.r * EL * 0.7}A${p.r} ${p.r * EL} 0 0 0 ${CX - p.r * 0.1} ${p.y + 20 + p.r * EL}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" /></g>)}
      {/* pemegang cip */}
      <path d={`M${CX - 66} 832H${CX + 66}L${CX + 54} 930H${CX - 54}Z`} fill="url(#gd)" stroke="#5a3a08" strokeWidth={3} />{[-40, -14, 14, 40].map((x) => <path key={x} d={`M${CX + x} 836V926`} stroke="#5a3a08" strokeWidth={4} opacity={0.6} />)}<rect x={CX - 84} y={926} width={168} height={74} rx={10} fill="url(#gd)" stroke="#5a3a08" strokeWidth={3} /><rect x={CX - 48} y={938} width={96} height={50} rx={5} fill="#0c2a44" />{Array.from({length: 10}, (_, i) => <rect key={i} x={CX - 40 + (i % 5) * 17} y={945 + Math.floor(i / 5) * 19} width={12} height={14} rx={2} fill="#aee8ff" opacity={0.35 + 0.65 * Math.max(0, wave(t, 2 + (i % 3), i * 0.23))} />)}
      <circle cx={CX} cy={962} r={170 + 12 * wave(t, 3)} fill="url(#cd)" opacity={0.75} />
      {VAP.map((v, i) => { const e = (t * v.k + v.p) % 1; return <ellipse key={i} cx={CX + (v.x - 0.5) * 520 * (0.5 + e) + 30 * wave(t, 1, v.p)} cy={985 + e * 130} rx={v.s * (0.7 + e)} ry={v.s * 0.4 * (0.7 + e)} fill="url(#vp)" opacity={Math.sin(Math.PI * e)} />; })}
    </svg>
  );
};
