import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** 3D berkilat: cincin memuat dari manik seramik; gelombang kobalt berlari mengelilingi cincin. */
const N = 14, CX = 1230, CY = 520, R = 300;
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k)))).join(',')})`; };

export const Y188BeadBuffer: React.FC = () => {
  const t = useT();
  const beads = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU - Math.PI / 2, d = (((t * 4 - i / N) % 1) + 1) % 1, k = Math.exp(-d * 4.4) * Math.min(1, d * 34 + 0.0) + Math.exp(-(1 - d) * 60) * 0.0, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R * 0.94; return {i, x, y, k, r: 44 + k * 27}; });
  return (
    <AbsoluteFill style={{background: '#f4ead9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".62" cy=".4" r=".85"><stop offset="0" stopColor="#fffaf0" /><stop offset=".6" stopColor="#f2e5cf" /><stop offset="1" stopColor="#cdb795" /></radialGradient><radialGradient id="ds"><stop offset="0" stopColor="#6b5535" stopOpacity=".6" /><stop offset=".6" stopColor="#6b5535" stopOpacity=".25" /><stop offset="1" stopColor="#6b5535" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".3" stopColor="#fff" stopOpacity=".12" /><stop offset=".65" stopColor="#0a1238" stopOpacity="0" /><stop offset="1" stopColor="#0a1238" stopOpacity=".55" /></radialGradient>
          <linearGradient id="tr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9c6a4" /><stop offset=".5" stopColor="#efe2ca" /><stop offset="1" stopColor="#fffaf0" /></linearGradient><linearGradient id="hb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf7" /><stop offset="1" stopColor="#e3d2b3" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* cakera alas */}
        <ellipse cx={CX + 40} cy={CY + 70} rx={500} ry={480} fill="url(#ds)" opacity={0.7} /><ellipse cx={CX} cy={CY} rx={432} ry={408} fill="url(#hb)" /><ellipse cx={CX} cy={CY} rx={432} ry={408} fill="none" stroke="#fff" strokeWidth={6} opacity={0.9} /><ellipse cx={CX} cy={CY} rx={R + 84} ry={(R + 84) * 0.94} fill="url(#tr)" /><ellipse cx={CX} cy={CY} rx={R - 84} ry={(R - 84) * 0.94} fill="url(#hb)" /><ellipse cx={CX} cy={CY} rx={R - 84} ry={(R - 84) * 0.94} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />
        {/* manik */}
        {beads.map((b) => <ellipse key={b.i} cx={b.x + 14 + b.k * 9} cy={b.y + 24 + b.k * 13} rx={b.r * 1.18} ry={b.r * 1.04} fill="url(#ds)" />)}
        {beads.map((b) => <g key={b.i} transform={`translate(${b.x} ${b.y - b.k * 16})`}><circle r={b.r} fill={mix('#f7ecd8', '#1c3fc4', b.k * 1.5)} /><circle r={b.r} fill="url(#sh)" /><ellipse cx={-b.r * 0.34} cy={-b.r * 0.42} rx={b.r * 0.24} ry={b.r * 0.14} fill="#fff" opacity={0.92} transform={`rotate(-32 ${-b.r * 0.34} ${-b.r * 0.42})`} /><path d={`M${-b.r * 0.55} ${b.r * 0.62}A${b.r * 0.84} ${b.r * 0.84} 0 0 0 ${b.r * 0.66} ${b.r * 0.5}`} stroke="#fff" strokeWidth={b.r * 0.07} fill="none" strokeLinecap="round" opacity={0.35} /></g>)}
        {/* hab tengah: router kecil dengan lengkung */}
        <g transform={`translate(${CX} ${CY + 14})`}><ellipse cx={8} cy={66} rx={122} ry={30} fill="url(#ds)" />{[0, 1, 2].map((i) => { const on = Math.max(0, wave(t, 4, -i * 0.13)), r = 46 + i * 40; return <path key={i} d={`M${-r * 0.72} ${-28 - r * 0.7}A${r} ${r} 0 0 1 ${r * 0.72} ${-28 - r * 0.7}`} fill="none" stroke={mix('#dcc9a8', '#1c3fc4', on * 1.2)} strokeWidth={20} strokeLinecap="round" />; })}<circle cy={-34} r={19} fill="#1c3fc4" /><circle cy={-34} r={19} fill="url(#sh)" /><rect x={-104} y={6} width={208} height={62} rx={26} fill="#1c3fc4" /><rect x={-104} y={6} width={208} height={62} rx={26} fill="url(#sh)" opacity={0.8} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-51 + i * 34} cy={38} r={8.5} fill="#fff" opacity={0.25 + 0.75 * Math.max(0, wave(t, 4, -i * 0.14))} />)}</g>
        {/* manik tersesat */}
        {[[150, 880, 46, 0], [318, 960, 30, 1], [560, 900, 22, 0], [1790, 160, 34, 1], [1840, 900, 52, 0]].map(([x, y, r, k], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 1, i * 0.23) * 10})`}><ellipse cx={r * 0.4} cy={r * 0.9} rx={r * 1.25} ry={r * 0.6} fill="url(#ds)" /><circle r={r} fill={k ? '#1c3fc4' : '#f7ecd8'} /><circle r={r} fill="url(#sh)" /><ellipse cx={-r * 0.34} cy={-r * 0.42} rx={r * 0.24} ry={r * 0.14} fill="#fff" opacity={0.9} transform={`rotate(-32 ${-r * 0.34} ${-r * 0.42})`} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
