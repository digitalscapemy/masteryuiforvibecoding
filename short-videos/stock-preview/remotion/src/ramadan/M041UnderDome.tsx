import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tangga pilin menara dari bawah: spiral logaritma naik tanpa henti ke tingkap bintang di puncak. Op-art batu krim + teal. */
const CX = 960, CY = 540, N = 24, DA = TAU / N, B = 0.21; // 24 anak tangga setiap pusingan
const RR = (i: number) => 1480 * Math.exp(-B * i * DA); // jejari tepi luar anak tangga ke-i
const pol = (r: number, a: number) => `${(CX + Math.cos(a) * r).toFixed(1)} ${(CY + Math.sin(a) * r).toFixed(1)}`;
const Q = Math.exp(-B * TAU); // nisbah satu pusingan
const mixc = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const CREAM = [250, 236, 208], CREAM2 = [214, 180, 138], TEAL = [22, 104, 110], TEAL2 = [8, 46, 58];
const DUST = (() => { const r = mulberry32(9); return Array.from({length: 60}, () => ({a: r() * TAU, d: r(), p: r(), s: 1.5 + r() * 3.5})); })();

export const M041UnderDome: React.FC = () => {
  const t = useT();
  const s = t * 12; // 8 anak tangga setiap loop (corak warna berulang setiap 2)
  const items: React.ReactNode[] = [];
  for (let k = -28; k < N * 5.4; k++) {
    const i = k + s, a0 = i * DA - 1.1, a1 = a0 + DA, r0 = RR(i), r1 = RR(i + 1), par = ((k % 2) + 2) % 2, dep = Math.min(1, Math.max(0, i / (N * 4.4)));
    const lit = 0.5 + 0.5 * Math.cos(a0 - 2.4 + 0.25 * wave(t, 1)), sh = (1 - lit) * 0.6 + dep * 0.1;
    const o0 = r0, o1 = r1, in0 = r0 * 0.56, in1 = r1 * 0.56; // bilah anak tangga
    const w0 = r0 * Q * 1.5, w1 = r1 * Q * 1.5; // dinding luar pusingan seterusnya bertemu
    const op = Math.min(1, Math.max(0, (N * 5.2 - i) / 10));
    items.push(<g key={k} opacity={op}>
      {/* dinding silinder luar */}
      <path d={`M${pol(o0, a0)}L${pol(o1, a1)}L${pol(o1 * 0.9, a1)}L${pol(o0 * 0.9, a0)}Z`} fill={mixc(CREAM2, [92, 58, 44], sh)} />{k % 3 === 0 && <path d={`M${pol(o0 * 0.9, a0)}L${pol(o0, a0)}`} stroke="#6b4636" strokeWidth={r0 * 0.004} opacity={0.6} />}
      {/* permukaan bawah anak tangga */}
      <path d={`M${pol(o0 * 0.9, a0)}L${pol(o1 * 0.9, a1)}L${pol(in1, a1)}L${pol(in0, a0)}Z`} fill={par ? mixc(TEAL, TEAL2, sh) : mixc(CREAM, CREAM2, sh * 1.3)} />
      {/* muka tegak (riser): jalur gelap memberi kedalaman */}
      <path d={`M${pol(o1 * 0.9, a1)}L${pol(in1, a1)}L${pol(in1 * 0.985, a1 - DA * 0.2)}L${pol(o1 * 0.92, a1 - DA * 0.2)}Z`} fill="#0a2229" opacity={0.42} /><path d={`M${pol(o0 * 0.9, a0 + 0.012)}L${pol(in0, a0 + 0.012)}`} stroke="#fff6e0" strokeWidth={r0 * 0.0055} opacity={0.7 * lit + 0.1} />
      {/* hiasan intan pada setiap anak */}
      {(() => { const am = a0 + DA * 0.45, rm = r0 * 0.985, g = (q: number, d: number) => pol(rm * q, am + d); return <path d={`M${g(0.8, 0)}L${g(0.745, 0.042)}L${g(0.69, 0)}L${g(0.745, -0.042)}Z`} fill={par ? '#f3cf86' : '#1c7a80'} opacity={0.92} />; })()}
      {/* rel tangan + balustrade */}
      <path d={`M${pol(in0, a0)}L${pol(in1, a1)}L${pol(in1 * 0.925, a1)}L${pol(in0 * 0.925, a0)}Z`} fill={mixc([233, 176, 88], [120, 70, 28], sh)} /><path d={`M${pol(in0 * 0.99, a0)}L${pol(in1 * 0.99, a1)}`} stroke="#ffeab8" strokeWidth={r0 * 0.006} opacity={0.75} />
      <path d={`M${pol(in0 * 0.925, a0)}L${pol(in0 * 0.8, a0 + 0.05)}M${pol(in0 * 0.915, a0 + DA * 0.5)}L${pol(in0 * 0.79, a0 + DA * 0.5 + 0.05)}`} stroke={mixc([120, 74, 40], [44, 24, 18], sh)} strokeWidth={r0 * 0.011} strokeLinecap="round" />
      <path d={`M${pol(in0 * 0.8, a0 + 0.05)}L${pol(in1 * 0.8, a1 + 0.05)}`} stroke={mixc([233, 176, 88], [110, 64, 28], sh)} strokeWidth={r0 * 0.014} />
      <path d={`M${pol(w0 * 1.02, a0)}L${pol(w1 * 1.02, a1)}L${pol(w1 * 0.68, a1)}L${pol(w0 * 0.68, a0)}Z`} fill="none" />
    </g>);
  }
  return (
    <AbsoluteFill style={{background: '#123840'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sky"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#dff6fb" /><stop offset="1" stopColor="#8fd3e6" /></radialGradient>
          <radialGradient id="gl" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="620"><stop offset="0" stopColor="#fff9e4" stopOpacity="0.95" /><stop offset="0.2" stopColor="#fff1c8" stopOpacity="0.42" /><stop offset="1" stopColor="#fff1c8" stopOpacity="0" /></radialGradient>
          <radialGradient id="vg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="1120"><stop offset="0.5" stopColor="#04171c" stopOpacity="0" /><stop offset="1" stopColor="#04171c" stopOpacity="0.72" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#123840" />
        {items}
        <circle cx={CX} cy={CY} r={620} fill="url(#gl)" opacity={0.85 + 0.1 * wave(t, 1)} />
        <g transform={`translate(${CX} ${CY}) rotate(${t * 45})`}><circle r={86} fill="#0f4a52" /><path d={Array.from({length: 16}, (_, i) => { const r = i % 2 ? 58 : 79; return `${i ? 'L' : 'M'}${(Math.cos(i * TAU / 16) * r).toFixed(1)} ${(Math.sin(i * TAU / 16) * r).toFixed(1)}`; }).join('') + 'Z'} fill="url(#sky)" stroke="#f3cf86" strokeWidth={5} strokeLinejoin="round" />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0L78 0" stroke="#0f4a52" strokeWidth={3} opacity={0.5} />)}<circle r={86} fill="none" stroke="#f3cf86" strokeWidth={6} /></g>
        {/* pancaran cahaya + habuk */}
        {[0, 1, 2, 3, 4].map((i) => { const a = i * 1.256 + 0.3 + 0.1 * wave(t, 1, i * 0.2); return <path key={i} d={`M${pol(60, a - 0.2)}L${pol(1200, a - 0.07)}L${pol(1200, a + 0.07)}L${pol(60, a + 0.2)}Z`} fill="#fff6d8" opacity={0.07 + 0.04 * wave(t, 2, i * 0.3)} />; })}
        {DUST.map((d, i) => { const u = (d.d + t) % 1; return <circle key={i} cx={CX + Math.cos(d.a + u) * (90 + (1 - u) * 760)} cy={CY + Math.sin(d.a + u) * (90 + (1 - u) * 760)} r={d.s * Math.sin(Math.PI * u) * (1.4 - u)} fill="#fff6d8" opacity={0.75} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
