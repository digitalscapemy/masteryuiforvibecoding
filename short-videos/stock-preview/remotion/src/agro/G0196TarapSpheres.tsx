import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Bentuk bulat abstrak: tarap Borneo dibuka, bebola putih berombak dari tengah; kulit berbulu lembut; papan panjang. */
const TB = (() => { const o: {x: number; y: number; d: number; a: number; r: number}[] = []; for (let i = 0; i < 128; i++) { const a = i * 2.39996, q = Math.sqrt((i + 0.4) / 128); o.push({x: Math.cos(a) * q * 318, y: Math.sin(a) * q * 318, d: q, a, r: 31 - q * 3}); } return o; })();
export const G0196TarapSpheres: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#c9a574'}}><Svg>
      <defs>{rg('b', [[0, '#e3c598'], [1, '#a57f4f']], 0.36, 0.45, 0.85)}{rg('w', [[0, '#ffffff'], [0.55, '#f6f0e0'], [0.9, '#cdbf9f'], [1, '#e9dfc5']], 0.38, 0.34, 0.72)}{rg('rn', [[0, '#b5a04f'], [0.7, '#8a7a3a'], [1, '#5f5426']])}{rg('hl', [[0, '#8fae5a'], [1, '#4f6a35']])}</defs><rect width={W} height={H} fill="url(#b)" />{Array.from({length: 7}, (_, i) => <g key={i}><path d={`M0 ${i * 160 + 30}H1920`} stroke="#7a5a34" strokeWidth={7} opacity={0.5} /><path d={`M0 ${i * 160 + 84}q480 ${18 - i * 5} 960 0t960 0M0 ${i * 160 + 130}q380 ${-16 + i * 4} 800 4t1120 -4`} stroke="#8f6b40" strokeWidth={3.4} opacity={0.5} fill="none" /></g>)}
      {[[1420, 250, 110, 1], [1640, 480, 84, 2], [1380, 820, 96, 3], [1660, 860, 120, 4]].map(([x, y, r, k]) => <g key={k} transform={`translate(${x} ${y}) scale(${1 + wave(t, 2, k * 0.23) * 0.03})`}><circle cx={12} cy={18} r={r} fill="#5f4220" opacity={0.35} /><circle r={r} fill={k % 2 ? 'url(#hl)' : 'url(#rn)'} />{Array.from({length: Math.floor(r * 0.7)}, (_, i) => { const a = i * 2.39996, q = Math.sqrt((i + 0.4) / (r * 0.7)) * r * 0.9; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={r * 0.062} fill={k % 2 ? '#b5d07a' : '#d9c67a'} opacity={0.8} />; })}</g>)}
      <g transform="translate(660 540)"><circle cx={26} cy={36} r={462} fill="#4f3518" opacity={0.4} /><g transform={`rotate(${t * 9})`}>{Array.from({length: 160}, (_, i) => { const a = (i / 160) * TAU, l = 462 + (i % 4) * 9 + wave(t, 2, (i % 40) / 40) * 8; return <path key={i} d={`M${Math.cos(a - 0.018) * 420} ${Math.sin(a - 0.018) * 420}Q${Math.cos(a + 0.02) * l * 0.97} ${Math.sin(a + 0.02) * l * 0.97} ${Math.cos(a + 0.03) * l} ${Math.sin(a + 0.03) * l}L${Math.cos(a + 0.02) * 420} ${Math.sin(a + 0.02) * 420}Z`} fill={['#8a7a3a', '#a5944a', '#6f6430', '#bfae62'][i % 4]} />; })}</g><circle r={426} fill="url(#rn)" /><circle r={392} fill="#e9d79a" /><circle r={372} fill="#d9bf78" /><circle r={356} fill="#b58f4a" />
        {TB.map((b, i) => { const wv = wave(t, 2, -b.d * 1.2), s = 1 + wv * 0.13, lift = Math.max(0, wv) * 15; return {z: lift - b.d * 10, n: <g key={i} transform={`translate(${(b.x * (1 + wv * 0.016)).toFixed(1)} ${(b.y * (1 + wv * 0.016) - lift).toFixed(1)})`}><ellipse cx={4 + lift * 0.3} cy={8 + lift * 1.1} rx={b.r * s} ry={b.r * s * 0.94} fill="#6b4f20" opacity={0.35} /><circle r={b.r * s} fill="url(#w)" /><ellipse cx={-b.r * 0.34} cy={-b.r * 0.4} rx={b.r * 0.22} ry={b.r * 0.14} transform={`rotate(-36 ${-b.r * 0.34} ${-b.r * 0.4})`} fill="#fff" /></g>}; }).sort((a, b) => a.z - b.z).map((q) => q.n)}</g>
    </Svg></AbsoluteFill>
  );
};
