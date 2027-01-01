import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Gouache: sarang lebah skep jerami dalam relung dinding batu, lavender beralun, lebah ulang-alik. */
const ST = R(5, 150, (r) => r());
const LV = R(7, 110, (r, i) => [i * 18 - 20 + r() * 14, 120 + r() * 170, r(), r()]).sort((a, b) => a[1] - b[1]).reverse();
const BE = R(8, 20, (r, i) => [i % 3, r(), r(), r()]);
export const G0077StrawSkeps: React.FC = () => {
  const t = useT(), NX = [430, 960, 1490];
  const skep = (x: number, y: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={6} rx={170} ry={20} fill="#2a1c12" opacity={0.4} /><path d="M-150 0C-170 -120 -110 -250 0 -262C110 -250 170 -120 150 0Z" fill="url(#sk)" />{Array.from({length: 10}, (_, i) => { const y0 = -10 - i * 26, w0 = 154 * Math.sqrt(Math.max(0, 1 - ((i * 26) / 268) ** 2)); return <g key={i}><path d={`M${-w0} ${y0}Q0 ${y0 + 24} ${w0} ${y0}`} stroke="#8a5f24" strokeWidth={5} fill="none" opacity={0.7} /><path d={Array.from({length: 13}, (_, j) => { const u = (j / 12) * 2 - 1, X = u * w0; return `M${X} ${y0 + 12 * (1 - u * u) - 2}l7 -20`; }).join('')} stroke="#f7dc96" strokeWidth={4.5} opacity={0.65} /></g>; })}<path d="M-12 -262Q0 -296 12 -262" stroke="#a5752f" strokeWidth={13} fill="none" /><path d="M-34 0V-26A34 30 0 0 1 34 -26V0Z" fill="#2a1a0c" /><path d="M-190 0H190V24H-190Z" fill="#7a5233" /><path d="M-190 0H190" stroke="#b58a5a" strokeWidth={6} /></g>;
  return (
    <AbsoluteFill style={{background: '#bfb096'}}><Svg>
      <defs>{lg('sk', [[0, '#b0813a'], [0.35, '#efcb7a'], [0.65, '#d9a94f'], [1, '#7f5622']], 1, 0)}{lg('wl', [[0, '#cfc2a8'], [1, '#a59678']])}{rg('su', [[0, '#fff6d4', 0.7], [1, '#fff6d4', 0]])}</defs><rect width={W} height={H} fill="url(#wl)" />
      {Array.from({length: 13}, (_, j) => { let x = -60 - (j % 2) * 50, o: React.ReactNode[] = [], k = j * 11; while (x < W) { const w0 = 110 + ST[k % 150] * 110, q = ST[(k + 50) % 150]; o.push(<path key={x} d={sm([x + 6, j * 64 + 6, x + w0 * 0.5, j * 64 + 3, x + w0 - 5, j * 64 + 7, x + w0 - 4, j * 64 + 32, x + w0 - 7, j * 64 + 58, x + w0 * 0.5, j * 64 + 61, x + 6, j * 64 + 58, x + 3, j * 64 + 30], true, 0.09)} fill={mix(mix('#a3927a', '#d9ccb2', q), '#8a9a7a', ST[(k + 90) % 150] * 0.25)} />); x += w0; k++; } return <g key={j}>{o}</g>; })}
      {NX.map((x, i) => <g key={x}><path d={`M${x - 226} 740V440A226 226 0 0 1 ${x + 226} 440V740Z`} fill="#4a3a2a" /><path d={`M${x - 226} 740V440A226 226 0 0 1 ${x + 226} 440V740`} stroke="#e2d6bd" strokeWidth={34} fill="none" />{Array.from({length: 13}, (_, k) => { const a = Math.PI + (k / 12) * Math.PI; return <path key={k} d={`M${x + Math.cos(a) * 209} ${440 + Math.sin(a) * 209}L${x + Math.cos(a) * 243} ${440 + Math.sin(a) * 243}`} stroke="#8f7f66" strokeWidth={4} />; })}<path d={`M${x - 200} 720V440A200 200 0 0 1 ${x - 60} 250`} stroke="#2a1c12" strokeWidth={26} opacity={0.35} fill="none" />{skep(x, 716, 1 + (i === 1 ? 0.06 : 0), i)}</g>)}
      <rect width={W} height={H} fill="url(#su)" opacity={0.6} /><path d="M0 742H1920V800H0Z" fill="#b5a584" /><path d="M0 742H1920" stroke="#e9dfc6" strokeWidth={9} />
      {BE.map(([n, p, q, z], i) => { const k = 1 + (i % 2), u = (t * k + p) % 1, x0 = NX[n], x1 = x0 + (q - 0.5) * 760, y1 = 860 + z * 120, v = u < 0.5 ? u * 2 : 2 - u * 2, e = ease(v), x = x0 + (x1 - x0) * e + Math.sin(u * TAU * 5 + i) * 16, y = 706 + (y1 - 706) * e - Math.sin(e * Math.PI) * (160 + z * 170) + Math.cos(u * TAU * 6) * 10, d = (u < 0.5 ? 1 : -1) * Math.sign(x1 - x0), f = wave(t, 50, q); return <g key={i} transform={`translate(${x} ${y}) scale(${d * 1.1} 1.1)`}><ellipse cx={-3} cy={-13 - f * 3} rx={9} ry={15} fill="#fff" opacity={0.75} transform="rotate(-24)" /><ellipse rx={19} ry={12} fill="#e9a31f" /><path d="M-8 -11V11M2 -12V12" stroke="#2a1a0a" strokeWidth={6} /><circle cx={18} cy={-2} r={8} fill="#2a1a0a" /></g>; })}
      <path d="M0 900C400 870 1200 890 1920 870V1080H0Z" fill="#5f7a4a" />
      {LV.map(([x, h, q, z], i) => { const s = wave(t, 2, -x / 1500 + q * 0.1) * 18, y = 1090 - h; return <g key={i}><path d={`M${x} 1100Q${x + s * 0.3} ${1090 - h * 0.5} ${x + s} ${y}`} stroke={z > 0.5 ? '#6f8f5a' : '#4f6f45'} strokeWidth={5} fill="none" />{[0, 1, 2, 3, 4].map((j) => <ellipse key={j} cx={x + s * (1 - j * 0.05) + (j % 2 ? 5 : -5)} cy={y + j * 15 - 30} rx={11 - Math.abs(j - 2)} ry={11} fill={['#7a5fb5', '#9a7fd0', '#6a4fa5', '#b59ae0'][(i + j) % 4]} />)}</g>; })}
    </Svg></AbsoluteFill>
  );
};
