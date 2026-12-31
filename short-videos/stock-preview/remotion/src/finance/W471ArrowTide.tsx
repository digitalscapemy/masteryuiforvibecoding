import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster Swiss: lajur anak panah gergasi bertentangan arah; sempadan pepenjuru putih-merah beralih seperti pasang surut. */
const CW = 212, AH = 300;
const arrow = (x: number, y: number, up: boolean, w = CW, h = AH) => { const s = up ? 1 : -1, m = w / 2, a = y + (up ? 0 : h); return `M${x} ${a + s * m}L${x + m} ${a}L${x + w} ${a + s * m}V${a + s * (m + h * 0.62)}L${x + m} ${a + s * h * 0.62}L${x} ${a + s * (m + h * 0.62)}Z`; };
export const W471ArrowTide: React.FC = () => {
  const t = useT(), cols = Array.from({length: 7}, (_, i) => i), off = 640;
  const line = (sh: number) => { const p: string[] = []; for (let y = -20; y <= H + 20; y += 20) p.push(`${(1180 + sh + 330 * wave(t, 1) - (y - 540) * 0.42 + 46 * Math.sin((y / 1080) * TAU * 1.2 + TAU * 2 * t)).toFixed(1)} ${y}`); return p.join('L'); };
  const stream = (up: boolean, fg: string, sp: number) => cols.map((i) => { const x = off + i * CW, sh = ((t * sp + i * 0.37) % 1) * AH; return <g key={i}>{[-1, 0, 1, 2, 3, 4].map((k) => <path key={k} d={arrow(x, k * AH + (up ? -sh : sh), up)} fill={fg} opacity={i % 2 ? 1 : 0.82} />)}</g>; });
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="l"><path d={`M${off} -20L${line(0)}L${off} ${H + 20}Z`} /></clipPath><clipPath id="r"><path d={`M${W + 40} -20L${line(0)}L${W + 40} ${H + 20}Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="#f4f1ea" />
      <g clipPath="url(#l)"><rect x={off} width={W} height={H} fill="#15151a" />{stream(true, '#f4f1ea', 3)}</g>
      <g clipPath="url(#r)"><rect x={off} width={W} height={H} fill="#e22a20" />{stream(false, '#15151a', 4)}</g>
      <path d={'M' + line(0)} stroke="#f4f1ea" strokeWidth={22} fill="none" />
      <rect width={off} height={H} fill="#f4f1ea" />
      <path d="M90 90H550" stroke="#15151a" strokeWidth={14} /><circle cx={150} cy={930} r={60} fill="#e22a20" /><path d={`M${270} 930H${270 + 130 * (1 + 0.9 * wave(t, 1))}`} stroke="#15151a" strokeWidth={14} />
      {[0, 1, 2].map((i) => <rect key={i} x={90} y={150 + i * 34} width={120 + 60 * i + 40 * wave(t, 1, i * 0.2)} height={14} fill={i === 1 ? '#e22a20' : '#15151a'} />)}
    </svg></AbsoluteFill>
  );
};
