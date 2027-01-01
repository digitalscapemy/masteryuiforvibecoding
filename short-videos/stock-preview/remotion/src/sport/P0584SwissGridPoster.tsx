import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';
import {mod, ss, arr, F, Grain, Svg} from './bm';

export const P0584SwissGridPoster: React.FC = () => {
  const t = useT(), R = '#e3231b', K = '#111114', st = (n: number, ph: number) => { const q = mod(t + ph) * n, k = Math.floor(q); return k + ss(0.55, 0.95, q - k); }, g = 120;
  const a = st(4, 0), b = st(4, 0.07), d = st(2, 0.15), tri = (x: number, n: number) => { const m = mod(x, 2 * n); return m < n ? m : 2 * n - m; };
  return (
    <AbsoluteFill><Svg bg="#f4f2ee">
      <path d={arr(17, (i) => `M${i * g} 0V${H}`).join('') + arr(10, (i) => `M0 ${i * g}H${W}`).join('')} stroke="#c9c6bf" strokeWidth={1.6} /><rect x={960} y={0} width={960} height={H} fill={R} /><path d={arr(8, (i) => `M${960 + i * g} 0V${H}`).join('') + arr(10, (i) => `M960 ${i * g}H${W}`).join('')} stroke="#ff6a5c" strokeWidth={1.6} opacity={0.5} />
      <rect x={960 + tri(a, 2) * g * 2} y={0} width={240} height={360} fill={K} /><rect x={1680} y={120 + tri(b, 2) * 240} width={240} height={240} fill="#f4f2ee" /><rect x={960} y={960 - tri(b, 2) * g} width={360 + tri(a, 2) * g} height={120} fill={K} /><rect x={1200 + tri(d, 1) * 240} y={840} width={120} height={120} fill="#f4f2ee" />
      {[['M0 0', 360], ['M0 0', 240], ['M0 0', 300]].map(([, w], i) => <rect key={i} x={120} y={800 + i * 44} width={+w + tri(a, 2) * (i === 1 ? 60 : -30)} height={i ? 12 : 22} fill={i ? '#8f8c86' : K} />)}<rect x={120} y={120} width={120} height={120} fill={R} /><rect x={240} y={120 + tri(d, 1) * 120} width={120} height={120} fill={K} />
      <g transform={`translate(1380 540) rotate(${F((st(4, 0.03) / 4) * 360 - 45)})`}><circle r={350} fill="#f4f2ee" /><circle r={350} fill="none" stroke={K} strokeWidth={10} />{arr(9, (i) => { const k = (i - 4) / 4; return <path key={i} d={`M${k * 30 - 7} -10L${k * 120 - 15} -250L${k * 120 + 15} -250L${k * 30 + 7} -10Z`} fill={K} />; })}<rect x={-62} y={-92} width={124} height={14} fill={R} /><rect x={-82} y={-142} width={164} height={14} fill={R} /><path d="M-48 10H48V72A48 48 0 0 1 -48 72Z" fill={R} /><rect x={-48} y={4} width={96} height={18} fill={K} /></g>
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
