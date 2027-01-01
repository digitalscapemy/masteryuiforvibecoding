// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';



/** Kanta graviti membentuk lengkok cahaya; lengkok bercantum jadi cincin dan berpecah, minimal. */
export const Z0349LensingArcs: React.FC = () => {
  const t = useT();
  const CX = 960, CY = 540, sx = 300 * Math.cos(TAU * t), sy = 46 * Math.sin(TAU * t), TE = 300, img = (R0, sg) => { const p = Array.from({length: 181}, (_, i) => { const a = (i / 180) * TAU, x = sx + Math.cos(a) * R0, y = sy + Math.sin(a) * R0, b = Math.hypot(x, y) || 1e-6, th = (b + sg * Math.sqrt(b * b + 4 * TE * TE)) / 2; return `${((x / b) * th).toFixed(1)} ${((y / b) * th).toFixed(1)}`; }); return 'M' + p.join('L') + 'Z'; }, inn = Math.hypot(sx, sy) < 1;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#f6f2e7" /><g transform={`translate(${CX} ${CY})`}><g fill="none" stroke="#15171c" strokeWidth={2} opacity={0.3}>{Array.from({length: 11}, (_, k) => { const y0 = (k - 5) * 118; return [0, 1].map((v) => <path key={k + '-' + v} d={'M' + Array.from({length: 97}, (_, i) => { const s = (i / 96 - 0.5) * 2080, x = v ? y0 * 1.75 : s, y = v ? s * 0.6 : y0, b = Math.hypot(x, y) || 1, f = 1 + 15000 / (b * b + 9000); return `${(x * f).toFixed(1)} ${(y * f).toFixed(1)}`; }).join('L')} />); })}</g>
<circle r={TE} fill="none" stroke="#15171c" strokeWidth={2.5} strokeDasharray="3 13" strokeLinecap="round" />{[[150, '#a9c4ff', 0.55], [104, '#4a7dff', 0.9], [54, '#1338b8', 1]].map(([q, c, o]) => <g key={q} fill={c} opacity={o} fillRule="evenodd"><path d={img(q, 1) + img(q, -1)} /></g>)}<circle r={112} fill="#15171c" /><circle r={112} fill="none" stroke="#f6f2e7" strokeWidth={7} /><circle r={130} fill="none" stroke="#15171c" strokeWidth={4} /><g transform={`rotate(${t * 360})`}><circle cx={130} r={11} fill="#15171c" stroke="#f6f2e7" strokeWidth={4} /></g>
<circle cx={sx} cy={sy} r={22} fill="none" stroke="#ff6a3c" strokeWidth={5} /><circle cx={sx} cy={sy} r={7} fill="#ff6a3c" /><ellipse rx={300} ry={46} fill="none" stroke="#ff6a3c" strokeWidth={2.5} strokeDasharray="2 10" strokeLinecap="round" opacity={0.7} /></g>
    </svg></AbsoluteFill>
  );
};
