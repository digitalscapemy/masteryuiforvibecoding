// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


const TH = ['#8e1f16', '#c23a1c', '#e8661f', '#f59a2c', '#ffc94f', '#ffe9a0'], LP = [[560, 860, 560, 300, 9], [1180, 900, 700, 420, 12], [860, 890, 300, 170, 6], [1560, 880, 330, 230, 7], [250, 880, 260, 150, 5]];
/** Gelung magnet di permukaan bintang; gelung benang naik dan mengalir, sulaman. */
export const Z0341SolarProminence: React.FC = () => {
  const t = useT();
  const sf = (x) => 900 + 26 * Math.sin(x / 210) + 14 * Math.sin(x / 90 + 1);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><pattern id="wv" width={10} height={10} patternUnits="userSpaceOnUse"><rect width={10} height={10} fill="#17101c" /><path d="M0 2.5H10M0 7.5H10" stroke="#241a2b" strokeWidth={2.4} /><path d="M2.5 0V10M7.5 0V10" stroke="#100a14" strokeWidth={1.6} /></pattern></defs><rect width={W} height={H} fill="url(#wv)" />
{Array.from({length: 40}, (_, i) => { const x = (i * 1187 + 60) % 1920, y = (i * i * 37 + i * 67 + 40) % 500, s = 7 + (i % 3) * 4, k = 0.75 + 0.25 * wave(t, 2, i * 0.27); return <g key={i} transform={`translate(${x} ${y}) scale(${k})`} stroke={i % 3 ? '#e9d3a0' : '#c98a4a'} strokeWidth={3} strokeLinecap="round"><path d={`M${-s} 0H${s}M0 ${-s}V${s}M${-s * 0.6} ${-s * 0.6}L${s * 0.6} ${s * 0.6}M${-s * 0.6} ${s * 0.6}L${s * 0.6} ${-s * 0.6}`} /></g>; })}
<g fill="none" strokeLinecap="round">{LP.map(([cx, y, w, h, n], k) => Array.from({length: n * 2}, (_, i) => { const u = i / (n * 2 - 1), br = 1 + 0.05 * wave(t, 1, k * 0.22), ww = w * (1 - u * 0.32), hh = h * br * (1 - u * 0.34), sk = 26 * wave(t, 1, k * 0.3 + 0.1), d = `M${cx - ww / 2} ${y + 60}C${cx - ww / 2 - 40 + sk} ${y - hh * 1.3} ${cx + ww / 2 + 40 + sk} ${y - hh * 1.3} ${cx + ww / 2} ${y + 60}`, c = TH[Math.min(5, Math.floor((i * 2.6 + k) % 6))]; return <g key={k + '-' + i}><path d={d} stroke="#0a060c" strokeWidth={12} opacity={0.4} transform="translate(2 4)" /><path d={d} stroke={c} strokeWidth={9} strokeDasharray="24 5" strokeDashoffset={-(t * 29 * (6 + (i % 3) * 2)) + i * 11} /><path d={d} stroke="#fff" strokeWidth={2} strokeDasharray="20 9" strokeDashoffset={-(t * 29 * (6 + (i % 3) * 2)) + i * 11 - 2} opacity={0.3} transform="translate(-1 -2)" /></g>; }))}</g>
<path d={'M0 1080V' + sf(0) + Array.from({length: 97}, (_, i) => `L${i * 20} ${sf(i * 20).toFixed(1)}`).join('') + 'V1080Z'} fill="#8e1f16" />
<g strokeLinecap="round">{Array.from({length: 9}, (_, j) => Array.from({length: 66}, (_, i) => { const x = i * 30 + (j % 2) * 15 - 15, y = sf(x) + 12 + j * 22, m = Math.sin(TAU * (x / 480 + t * (j % 2 ? 1 : -1) + j * 0.13)) + Math.sin(TAU * (x / 192 - t * 2 + j * 0.3)) * 0.6, a = 0.34 * Math.sin(TAU * (x / 640 + j * 0.2)), c = TH[Math.max(0, Math.min(5, Math.round(2.3 + m * 1.7)))]; return <path key={j + '-' + i} d={`M${x - 15 * Math.cos(a)} ${y - 15 * Math.sin(a)}L${x + 15 * Math.cos(a)} ${y + 15 * Math.sin(a)}`} stroke={c} strokeWidth={13} />; }))}</g>
<path d={'M-10 ' + sf(0) + Array.from({length: 97}, (_, i) => `L${i * 20} ${sf(i * 20).toFixed(1)}`).join('')} fill="none" stroke="#ffe9a0" strokeWidth={10} strokeDasharray="20 7" strokeLinecap="round" strokeDashoffset={-t * 27 * 6} />
    </svg></AbsoluteFill>
  );
};
