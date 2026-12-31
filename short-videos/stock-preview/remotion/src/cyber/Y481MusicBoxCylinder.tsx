import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Vintaj: silinder peti muzik berputar; pin mencuit gigi sikat keluli, getaran naik sebagai titik cahaya. */
const X0 = 300, X1 = 1500, CY = 690, R = 185, NT = 26, SPR = 2, r0 = mulberry32(77), TX = (i: number) => X0 + 46 + (i * (X1 - X0 - 92)) / (NT - 1);
const PINS = Array.from({length: 250}, (_, k) => ({i: Math.floor(r0() * NT), a: (Math.floor(r0() * 32) / 32) * TAU, k}));
const HIT = -0.62;
export const Y481MusicBoxCylinder: React.FC = () => {
  const t = useT(), rot = TAU * SPR * t, vib = Array.from({length: NT}, (_, i) => { let v = 0, lift = 0; for (const p of PINS) if (p.i === i) { const d = ((((HIT - p.a - rot) / TAU) % 1) + 1) % 1, since = ((((rot + p.a - HIT) / TAU) % 1) + 1) % 1; lift = Math.max(lift, d < 0.028 ? 1 - d / 0.028 : 0); if (since < 0.2) v = Math.max(v, (1 - since / 0.2) ** 2); } return {v, lift}; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#4a2c1a'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e2bd" /><stop offset="0.6" stopColor="#dcbd86" /><stop offset="1" stopColor="#a87c48" /></linearGradient>
        <linearGradient id="cy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5214" /><stop offset="0.2" stopColor="#e8c064" /><stop offset="0.34" stopColor="#fff4c4" /><stop offset="0.52" stopColor="#d4a03e" /><stop offset="1" stopColor="#54370a" /></linearGradient>
        <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f8f8" /><stop offset="0.6" stopColor="#a8b0b2" /><stop offset="1" stopColor="#5f686a" /></linearGradient>
        <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a26" /><stop offset="1" stopColor="#3f1f0e" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.3" stopColor="#ffd76a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb93a" stopOpacity="0" /></radialGradient>
        <radialGradient id="gb" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.5" stopColor="#cf9c3c" /><stop offset="1" stopColor="#5a3c0c" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240} -10C${i * 240 + 100} 130 ${i * 240 - 100} 270 ${i * 240} 410M${i * 240 + 120} -10C${i * 240 + 20} 130 ${i * 240 + 220} 270 ${i * 240 + 120} 410`} stroke="#8a6230" strokeWidth={4} fill="none" opacity={0.2} />)}
      {/* peti kayu */}
      <rect x={90} y={400} width={1740} height={700} rx={30} fill="#2a1408" opacity={0.4} transform="translate(0 18)" /><rect x={90} y={400} width={1740} height={720} rx={30} fill="url(#wd)" />{Array.from({length: 10}, (_, i) => <path key={i} d={`M100 ${430 + i * 68}C600 ${420 + i * 68} 1300 ${444 + i * 68} 1820 ${430 + i * 68}`} stroke="#1f0e05" strokeWidth={3} fill="none" opacity={0.35} />)}<rect x={150} y={446} width={1620} height={600} rx={18} fill="#1f0f07" /><rect x={150} y={446} width={1620} height={600} rx={18} fill="none" stroke="#c98a4a" strokeWidth={6} />
      {/* plat alas loyang */}
      <rect x={196} y={890} width={1530} height={140} rx={14} fill="url(#gb)" opacity={0.75} />{[230, 1690].map((x) => <g key={x}><circle cx={x} cy={992} r={17} fill="#5a3c0c" /><path d={`M${x - 11} 992h22`} stroke="#fff0b0" strokeWidth={5} transform={`rotate(${x} ${x} 992)`} /></g>)}
      {/* silinder */}
      {[X0 - 52, X1 + 8].map((x, i) => <g key={x}><path d={`M${x - 20} ${CY - 60}h84v290h-84Z`} fill="url(#gb)" stroke="#3f2806" strokeWidth={4} /><circle cx={x + 22} cy={CY} r={26} fill="url(#st)" /></g>)}
      <path d={`M${X0} ${CY - R}H${X1}A46 ${R} 0 0 1 ${X1} ${CY + R}H${X0}A46 ${R} 0 0 1 ${X0} ${CY - R}Z`} fill="url(#cy)" />
      {Array.from({length: 7}, (_, k) => <path key={k} d={`M${X0 + 30 + k * 190} ${CY - R}v${2 * R}`} stroke="#5a3c0c" strokeWidth={2.4} opacity={0.4} />)}
      {/* pin */}
      {PINS.map((p) => { const a = p.a + rot, z = Math.cos(a), y = CY + R * Math.sin(a), x = TX(p.i) + 8 * z; if (z < 0.02) return null; const l = 13 * z, lit = Math.sin(a) < 0.2; return <g key={p.k}><ellipse cx={x + 3} cy={y + 4} rx={8} ry={8 * z + 2} fill="#3f2806" opacity={0.5} /><path d={`M${x} ${y}l${l * 0.4} ${Math.sin(a) * 15}`} stroke="#6a4a14" strokeWidth={11} strokeLinecap="round" /><circle cx={x + l * 0.4} cy={y + Math.sin(a) * 15} r={6} fill={lit ? '#fff8d0' : '#d9b25a'} /></g>; })}
      <path d={`M${X0 + 20} ${CY - R * 0.42}H${X1 - 10}`} stroke="#fff" strokeWidth={13} opacity={0.24} strokeLinecap="round" />
      {/* sikat: gigi dari atas ke titik cuit */}
      {vib.map((v, i) => { const x = TX(i), w = 31, tip = CY + R * Math.sin(HIT) - 4, d = 9 * v.lift + 6 * v.v * wave(t, 90, i * 0.1), len = 40 + i * 2.4; return <g key={i} transform={`translate(${d * 0.35} ${-Math.abs(d)})`}><path d={`M${x - w / 2 + 4} 500H${x + w / 2 + 4}L${x + 9} ${tip + 8}H${x - 1}Z`} fill="#0f0703" opacity={0.4} /><path d={`M${x - w / 2} ${470}H${x + w / 2}L${x + w / 2} ${470 + len * 0.6}L${x + 6} ${tip}H${x - 6}L${x - w / 2} ${470 + len * 0.6}Z`} fill="url(#st)" stroke="#4a5254" strokeWidth={2} /><path d={`M${x - w / 2 + 5} 478L${x - 3} ${tip - 6}`} stroke="#fff" strokeWidth={3} opacity={0.8} />{v.v > 0.03 && <circle cx={x} cy={tip - 30} r={54} fill="url(#gl)" opacity={v.v} />}</g>; })}
      <rect x={X0 - 10} y={440} width={X1 - X0 + 20} height={56} rx={10} fill="url(#st)" stroke="#4a5254" strokeWidth={3} />{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${X0 + 90 + i * 255} 468)`}><circle r={18} fill="url(#gb)" /><path d="M-12 0H12" stroke="#4a3008" strokeWidth={5} transform={`rotate(${i * 37})`} /></g>)}
      {/* bunyi sebagai titik */}
      {vib.map((v, i) => { const x = TX(i); return [0, 1, 2].map((k) => { const e = 1 - Math.sqrt(v.v); return v.v > 0.02 && <g key={`${i}${k}`} opacity={v.v}><circle cx={x + (k - 1) * 26 * e} cy={420 - e * (170 + k * 62)} r={12 - k * 2.4} fill={k === 1 ? '#8a3f1c' : '#b8842e'} /></g>; }); })}
      {/* gear di kanan */}
      <g transform={`translate(1650 ${CY}) rotate(${(-rot * 360) / TAU})`}>{Array.from({length: 24}, (_, i) => <rect key={i} x={-8} y={-126} width={16} height={30} rx={4} fill="#b8842e" transform={`rotate(${i * 15})`} />)}<circle r={106} fill="url(#gb)" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cy={-62} r={21} fill="#1f0f07" transform={`rotate(${a})`} />)}<circle r={24} fill="url(#st)" /></g>
    </svg>
  );
};
