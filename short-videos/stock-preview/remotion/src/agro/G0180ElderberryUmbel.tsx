import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cyanotype: payung elderberry bercabang fraktal mengembang dan menguncup; biru prusia, putih. */
type Nd = {x: number; y: number; X: number; Y: number; d: number; a: number; l: number};
export const G0180ElderberryUmbel: React.FC = () => {
  const t = useT();
  const umb = (cx: number, cy: number, S: number, off: number, k: number, hang: number) => { const e = 0.55 + 0.45 * (0.5 - 0.5 * Math.cos((t + off) * TAU)), N: Nd[] = []; const go = (x: number, y: number, a: number, l: number, d: number) => { const X = x + Math.sin(a) * l, Y = y - Math.cos(a) * l; N.push({x, y, X, Y, d, a, l}); if (d === 3) return; const n = d === 0 ? 5 : 4; for (let i = 0; i < n; i++) { const s = (i - (n - 1) / 2) / ((n - 1) / 2); go(X, Y, a + s * (d === 0 ? 1.12 : 0.78) * e + Math.sin((t + i * 0.2 + d * 0.3) * TAU) * 0.025, l * (d === 0 ? 0.86 : 0.56) * (1 - Math.abs(s) * 0.05), d + 1); } }; go(0, 0, 0, 230, 0); return <g key={k} transform={`translate(${cx} ${cy}) rotate(${hang + wave(t, 1, off) * 2}) scale(${S})`}><path d={`M0 420Q-14 200 0 0`} stroke="#f2f9fd" strokeWidth={17} fill="none" strokeLinecap="round" />{N.map((n, i) => <path key={i} d={`M${n.x.toFixed(1)} ${n.y.toFixed(1)}L${n.X.toFixed(1)} ${n.Y.toFixed(1)}`} stroke="#eaf5fb" strokeWidth={[15, 10, 6, 3.4][n.d]} strokeLinecap="round" />)}{N.filter((n) => n.d === 3).map((n, i) => { const r = 19 + (i % 4) * 2.5; return <g key={i} transform={`translate(${n.X.toFixed(1)} ${n.Y.toFixed(1)})`}><circle r={r} fill="#f9fdff" /><circle cx={3} cy={4} r={r * 0.74} fill="#b9d9ea" /><circle cx={-5} cy={-6} r={r * 0.3} fill="#fff" /><circle r={3} fill="#3f7fa8" /></g>; })}</g>; };
  const lf = (x: number, y: number, a: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, k * 0.2) * 2.5}) scale(${s})`}><path d="M0 0Q150 -20 330 0" stroke="#eaf5fb" strokeWidth={8} fill="none" />{[[110, -62], [110, 62], [220, -56], [220, 56], [330, 0]].map(([X, r], i) => <g key={i} transform={`translate(${X} ${-10 + i * 2}) rotate(${r})`}><path d={`M0 0${Array.from({length: 9}, (_, j) => `L${20 + j * 20} ${-Math.sin((j + 1) / 10 * Math.PI) * 44 - 5}l6 8`).join('')}L216 0${Array.from({length: 9}, (_, j) => `L${194 - j * 20} ${Math.sin((9 - j) / 10 * Math.PI) * 44 + 5}l-10 -4`).join('')}Z`} fill="#dcedf6" opacity={0.86} /><path d="M0 0H200M40 0l24 -26M80 0l26 -32M120 0l24 -28M40 0l24 26M80 0l26 32M120 0l24 28" stroke="#1f5f95" strokeWidth={3.4} fill="none" opacity={0.7} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#0f3f7a'}}><Svg>
      <defs>{rg('b', [[0, '#1f6aa5'], [0.6, '#124a85'], [1, '#08264f']], 0.5, 0.55, 0.8)}</defs><rect width={W} height={H} fill="#eef4f6" /><path d={sm(R(5, 40, (r, i) => { const s = i / 40 * 4, q = s % 1, j = () => (r() - 0.5) * 24; return s < 1 ? [40 + q * 1840, 40 + j()] : s < 2 ? [1880 + j(), 40 + q * 1000] : s < 3 ? [1880 - q * 1840, 1040 + j()] : [40 + j(), 1040 - q * 1000]; }).flat())} fill="url(#b)" />{R(6, 130, (r, i) => <path key={i} d={`M${60 + r() * 1800} ${60 + r() * 960}h${20 + r() * 90}`} stroke="#fff" strokeWidth={1.8} opacity={0.07} />)}{R(7, 50, (r, i) => <circle key={i} cx={80 + r() * 1760} cy={80 + r() * 920} r={1.5 + r() * 4} fill="#fff" opacity={0.25 + 0.25 * wave(t, 2, r())} />)}
      {lf(960, 980, -12, 0.95, 1)}{lf(940, 980, 192, 0.95, 2)}{lf(420, 1000, -150, 0.66, 3)}{lf(1500, 1000, -28, 0.66, 4)}
      {umb(420, 880, 0.62, 0.3, 1, -9)}{umb(1510, 880, 0.64, 0.62, 2, 9)}{umb(960, 850, 0.86, 0, 3, 0)}
    </Svg></AbsoluteFill>
  );
};
