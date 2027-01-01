import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cat air: tali buah rambai berjuntai dari kanopi, cahaya matahari menembusi buah. */
const SS = R(6, 11, (r, i) => ({x: 110 + i * 172 + r() * 50, n: 7 + Math.floor(r() * 6), p: r(), z: 0.72 + r() * 0.5, s: r()})).sort((a, b) => a.z - b.z);
export const G0153RambaiStrings: React.FC = () => {
  const t = useT();
  const wash = (x: number, y: number, r: number, c: string, o: number, s: number, k: number | string) => <path key={k} d={sm(R(s, 12, (q, i) => { const a = (i / 12) * TAU, m = r * (0.8 + q() * 0.4); return [x + Math.cos(a) * m, y + Math.sin(a) * m * 0.7]; }).flat())} fill={c} opacity={o} />;
  return (
    <AbsoluteFill style={{background: '#fbf8ea'}}><Svg>
      <defs>{rg('r', [[0, '#fffbd0', 0.95], [0.45, '#f7e08a', 0.9], [0.85, '#e0b84a', 0.92], [1, '#c29a35', 0.95]], 0.42, 0.55, 0.62)}{rg('su', [[0, '#fff6b5', 0.95], [1, '#fff6b5', 0]])}</defs><rect width={W} height={H} fill="#fbf8ea" />
      {R(3, 22, (r, i) => wash(r() * W + wave(t, 1, r()) * 26, r() * 620, 130 + r() * 220, ['#a5cf8a', '#cfe3a5', '#7fb58a', '#e6eeb5'][i % 4], 0.28, 40 + i, i))}<circle cx={1240} cy={300} r={560} fill="url(#su)" opacity={0.75 + 0.15 * wave(t, 2)} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M1240 -60L${500 + i * 320 + wave(t, 1, i * 0.2) * 60} 1100H${640 + i * 320 + wave(t, 1, i * 0.2) * 60}Z`} fill="#fff8c9" opacity={0.2 + 0.08 * wave(t, 2, i * 0.2)} />)}
      <path d={tube([-60, 130, 300, 90, 760, 130, 1240, 70, 1700, 120, 2000, 60], [30, 27, 24, 24, 20, 17])} fill="#9a7a55" opacity={0.75} /><path d={tube([-60, 138, 300, 100, 760, 138, 1240, 80, 1700, 128, 2000, 68], [13, 11, 10, 10, 9, 8])} fill="#6b4f35" opacity={0.5} />
      {SS.map((s, k) => { const tp = 90 + Math.sin(s.x / 220) * 30, L = 74 * s.z; return <g key={k}>{(() => { const pts: number[][] = []; let x = s.x, y = tp; for (let i = 0; i <= s.n; i++) { pts.push([x, y]); const a = wave(t, 2, s.p - i * 0.05) * 0.075 * (1 + i * 0.16); x += Math.sin(a) * L; y += Math.cos(a) * L; } return <g><path d={sm(pts.flat(), false)} stroke="#8a9a4a" strokeWidth={6 * s.z} fill="none" />{pts.slice(1).map(([a, b], i) => { const e = 1 - Math.pow((i - s.n * 0.4) / s.n, 2) * 0.5; return [-1, 1].map((d) => { const gl = 0.5 + 0.5 * wave(t, 2, s.p + i * 0.08), r = 42 * s.z * e, X = a + d * 30 * s.z, Y = b + (d > 0 ? 18 : 0) * s.z; return <g key={i + '' + d} transform={`translate(${X.toFixed(1)} ${Y.toFixed(1)}) scale(${(r / 40).toFixed(3)})`}><path d={`M${-d * 26} -26Q${-d * 12} -40 0 -36`} stroke="#8a9a4a" strokeWidth={5} fill="none" /><path d={sm([-38, 2, -26, -30, 4, -40, 32, -26, 40, 6, 24, 34, -4, 42, -30, 28])} fill="url(#r)" /><path d={sm([-38, 2, -26, -30, 4, -40, 32, -26, 40, 6, 24, 34, -4, 42, -30, 28])} fill="none" stroke="#b58a2a" strokeWidth={2.6} opacity={0.6} /><path d="M0 -34Q-14 2 -2 38M6 -34Q22 0 8 36" stroke="#c99f3a" strokeWidth={2.4} opacity={0.4} fill="none" /><ellipse cx={-3} cy={6} rx={21} ry={23} fill="#fffce0" opacity={0.3 + gl * 0.45} /><ellipse cx={-16} cy={-16} rx={9} ry={6} transform="rotate(-40 -16 -16)" fill="#fff" opacity={0.9} /></g>; }); })}</g>; })()}</g>; })}
      {R(9, 34, (r, i) => { const x = r() * W, y = -20 + r() * 150, a = 20 + r() * 140, s = 0.7 + r() * 0.9; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, r()) * 4}) scale(${s})`}><path d="M0 0C50 -56 150 -56 220 0C150 50 50 50 0 0Z" fill={['#5f9a55', '#8aba5f', '#3f7f55', '#a5c96a'][i % 4]} opacity={0.72} /><path d="M10 6C60 46 150 44 212 2C150 20 60 22 10 6Z" fill="#2f6a45" opacity={0.28} /><path d="M0 0Q110 -8 210 0" stroke="#e9f2c5" strokeWidth={4} opacity={0.8} fill="none" /></g>; })}
      {R(14, 30, (r, i) => <circle key={i} cx={r() * W} cy={r() * H} r={2 + r() * 7} fill={['#a5cf8a', '#e0b84a', '#7fb58a'][i % 3]} opacity={0.3} />)}
    </Svg></AbsoluteFill>
  );
};
