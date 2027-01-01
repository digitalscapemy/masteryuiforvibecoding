import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Svg, clamp, mod, word} from './kit0104';
/** Klip kertas krom bersambung mengalir sepanjang garisan 2028 atas biru kobalt. */
const G = word({y: 262, h: 466, font: 'geo', gap: 44}), A = G.map((g) => g.pts(2)), K = ['#e9eef5', '#ffffff', '#cfd8e4'], clip = 'M-34 -12H22A12 12 0 0 1 22 12H-26A8.5 8.5 0 0 1 -26 -5H16A5 5 0 0 1 16 5H-14';
export const N0134PaperclipChain: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1d45c9'}}>
      <Svg>
        {Array.from({length: 33}, (_, i) => <path key={`v${i}`} d={`M${i * 60} 0V1080`} stroke="#2b55dc" strokeWidth={i % 4 ? 2 : 4} />)}{Array.from({length: 19}, (_, i) => <path key={`h${i}`} d={`M0 ${i * 60}H1920`} stroke="#2b55dc" strokeWidth={i % 4 ? 2 : 4} />)}
        {A.map((a, i) => { const L = a.length * 2, cl = G[i].ch !== '2', n = Math.round(L / 50) + (Math.round(L / 50) % 2), sp = L / n; return Array.from({length: n + (cl ? 0 : 1)}, (_, k) => { const s = cl ? mod((k + t * 2) * sp, L) : clamp(k * sp + 15 * wave(t, 1, k * 0.06) * Math.sin((k / n) * Math.PI), 0, L - 1), p = a[Math.min(a.length - 1, Math.floor(s / 2))], r = (p.a * 180) / Math.PI + (k % 2 ? 9 : -9) + 2.5 * wave(t, 2, p.u + i * 0.2), sh = 0.5 + 0.5 * wave(t, 1, -p.x / 1400); return <g key={`${i}${k}`}><path d={clip} transform={`translate(${p.x + 6} ${p.y + 10}) rotate(${r})`} stroke="#0c2070" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} /><g transform={`translate(${p.x} ${p.y}) rotate(${r})`} fill="none" strokeLinecap="round"><path d={clip} stroke="#5a6b8a" strokeWidth={7} /><path d={clip} stroke={K[k % 2]} strokeWidth={4.6} /><path d={clip} stroke="#fff" strokeWidth={2} strokeDasharray="30 46" strokeDashoffset={-sh * 76} /></g></g>; }); })}
        {[[150, 140, 30, '#ff5d5d'], [1770, 150, -35, '#ffd23f'], [160, 940, -20, '#5de0a8'], [1760, 950, 25, '#ff9d3c']].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${+r + 6 * wave(t, 1, i * 0.25)}) scale(2.3)`} fill="none" strokeLinecap="round"><path d={clip} stroke="#0c2070" strokeWidth={6} opacity={0.5} transform="translate(3 5)" /><path d={clip} stroke={String(c)} strokeWidth={6} /><path d="M-30 -13.4H18" stroke="#fff" strokeWidth={1.6} opacity={0.7} /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
