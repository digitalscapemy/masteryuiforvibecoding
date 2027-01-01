// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';


const NO = 62, NI = 60, RO = 330, A = 14;
/** Gear gelombang harmonik: penjana bujur berputar, gear lentur bertaut pada dua hujung. */
export const Z0229StrainWaveGear: React.FC = () => {
  const t = useT();
  const th = t * TAU * 3, fx = -th * 2 / NI, CX = 700, CY = 540;
  // gigi dalam: NO; gigi lentur: NI
  const ring = 'M' + Array.from({length: NO}, (_, i) => { const a = (i / NO) * TAU, w = TAU / NO; return [[-0.3, RO], [-0.14, RO - 24], [0.14, RO - 24], [0.3, RO]].map(([q, r]) => `${(Math.cos(a + w / 2 + q * w * 1) * (r + 0)).toFixed(2)} ${(Math.sin(a + w / 2 + q * w) * r).toFixed(2)}`).join('L'); }).join('L') + 'Z';
  const rr = (a, off) => { const d = Math.cos(2 * (a - th)); return 294 + A * d + off; }, flex = (o1, o2) => 'M' + Array.from({length: NI}, (_, i) => { const b = (i / NI) * TAU + fx, w = TAU / NI; return [[-0.32, 0], [-0.15, 22], [0.15, 22], [0.32, 0]].map(([q, h]) => { const a = b + q * w, r = rr(b, h); return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`; }).join('L'); }).join('L') + 'Z';
  const oval = (off) => 'M' + Array.from({length: 120}, (_, i) => { const a = (i / 120) * TAU, r = rr(a, off); return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`; }).join('L') + 'Z';
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b4047" /><stop offset="1" stopColor="#1d2025" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef1f4" /><stop offset="0.5" stopColor="#a6aeb8" /><stop offset="1" stopColor="#6a737f" /></linearGradient><linearGradient id="y" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset="1" stopColor="#f0a800" /></linearGradient><radialGradient id="bb" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8b95a1" /></radialGradient><radialGradient id="sd"><stop offset="0.6" stopColor="#000" stopOpacity="0.55" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 80} 0V1080`} stroke="#fff" strokeOpacity={0.03} strokeWidth={2} />)}{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 80}H1920`} stroke="#fff" strokeOpacity={0.03} strokeWidth={2} />)}
<g transform={`translate(${CX} ${CY})`}><circle cx={16} cy={26} r={490} fill="url(#sd)" /><path d={`M440 0A440 440 0 1 0 -440 0A440 440 0 1 0 440 0Z${ring}`} fillRule="evenodd" fill="url(#m)" stroke="#2a2f36" strokeWidth={2} /><circle r={424} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 15}) translate(388 0)`}><circle r={19} fill="#3a4049" /><circle r={12} fill="#15181c" /></g>)}
<path d={flex()} fill="url(#y)" stroke="#7a5200" strokeWidth={2} /><path d={oval(-20)} fill="#2a2f36" stroke="#7a5200" strokeWidth={2} />
<path d={oval(-58)} fill="url(#m)" stroke="#20252b" strokeWidth={3} />{Array.from({length: 26}, (_, i) => { const a = (i / 26) * TAU + th * (8 / 26 / 3 * 3 / 1) * 0.5 * (26 / 26) * 0 + (t * TAU * 12) / 26, r = rr(a, -39); return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={18} fill="url(#bb)" stroke="#20252b" strokeWidth={2} />; })}
<g transform={`rotate(${(th * 180) / Math.PI})`}><path d="M-196 -34H196V34H-196Z" fill="#3a4049" opacity={0.25} /><circle cx={178} r={16} fill="#f0a800" /><circle cx={-178} r={16} fill="#f0a800" />{[60, 120, 240, 300].map((q) => <circle key={q} cx={Math.cos((q * Math.PI) / 180) * 138} cy={Math.sin((q * Math.PI) / 180) * 138} r={34} fill="#22262c" />)}<circle r={78} fill="#4b535e" stroke="#20252b" strokeWidth={3} /><circle r={46} fill="#15181c" /><path d="M-9 -50H9V-34H-9Z" fill="#15181c" /></g>
<g transform={`rotate(${(fx * 180) / Math.PI})`}><path d="M0 -322L-15 -350H15Z" fill="#ff5b3a" transform="translate(0 30)" opacity={0} /></g>{[0, 180].map((q) => <g key={q} transform={`rotate(${(th * 180) / Math.PI + q})`}><path d="M462 -22L440 0L462 22Z" fill="#ffc928" /><path d={`M520 -70A525 525 0 0 1 520 70`} stroke="#ffc928" strokeWidth={6} fill="none" opacity={0.8} /></g>)}</g>
    </svg></AbsoluteFill>
  );
};
