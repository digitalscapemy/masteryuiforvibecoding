import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');

/** Glob Van de Graaff mengangkat reben sutera dengan percikan statik, gaya ukiran. */
export const N0789StaticSphere: React.FC = () => {
  const t = useT();
  const ch = ss(-0.5, 0.5, wave(t, 1, 0.25)), cx = 1240, cy = 400, k = Math.floor(md(t) * 60), r = mulberry32(789 + k), R = 210, zap = ch > 0.75 && k % 4 < 2;
  const zg = (a: number[], b: number[], n: number, j: number) => 'M' + pt(Array.from({length: n + 1}, (_, i) => { const u = i / n, q = i && i < n ? j : 0; return [a[0] + (b[0] - a[0]) * u + (r() - 0.5) * q, a[1] + (b[1] - a[1]) * u + (r() - 0.5) * q]; }));
  return (
    <AbsoluteFill style={{background: '#f3e7cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><clipPath id="s"><circle cx={cx} cy={cy} r={R} /></clipPath><clipPath id="c"><rect x={cx - 62} y={590} width={124} height={330} /></clipPath></defs><rect width={W} height={H} fill="#f3e7cf" />{Array.from({length: 46}, (_, i) => <path key={i} d={`M0 ${i * 20 + 6}Q480 ${i * 20 + 6 + 5 * wave(t, 1, i * 0.05)} 960 ${i * 20 + 6}T1920 ${i * 20 + 6}`} stroke="#d9c39c" strokeWidth={2.2} fill="none" />)}
<path d="M0 930H1920V1080H0Z" fill="#8a5a34" /><path d="M0 930H1920" stroke="#3a2212" strokeWidth={9} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M0 ${948 + i * 9}Q600 ${940 + i * 9 + (i % 3) * 6} 1100 ${950 + i * 9}T1920 ${946 + i * 9}`} stroke="#4a2c16" strokeWidth={2.6} fill="none" />)}
<path d={`M${cx - 190} 930L${cx - 150} 856H${cx + 150}L${cx + 190} 930Z`} fill="#b87238" stroke="#3a2212" strokeWidth={8} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${cx + 20 + i * 7} 862L${cx + 30 + i * 7.6} 924`} stroke="#3a2212" strokeWidth={2.6} />)}
<rect x={cx - 66} y={580} width={132} height={280} fill="#efe0bc" stroke="#3a2212" strokeWidth={8} /><g clipPath="url(#c)">{Array.from({length: 16}, (_, i) => <path key={i} d={`M${cx - 34} ${560 + md(i * 24 - t * 24 * 20, 384)}h28M${cx + 8} ${560 + md(i * 24 + t * 24 * 20, 384)}h28`} stroke="#b87238" strokeWidth={7} />)}<path d={`M${cx - 36} 560V900M${cx - 4} 560V900M${cx + 6} 560V900M${cx + 38} 560V900`} stroke="#3a2212" strokeWidth={4} /></g>
{Array.from({length: 19}, (_, i) => { const a0 = -Math.PI + ((i + 0.5) / 19) * Math.PI, x = cx + Math.cos(a0) * R, y = cy + Math.sin(a0) * R, L = 330 + (i % 3) * 36, P = Array.from({length: 13}, (_, q) => { const u = q / 12, up = [x + Math.cos(a0) * L * u, y + Math.sin(a0) * L * u - 14 * u], dn = [x + Math.sign(Math.cos(a0) || 1) * 30 * Math.sin(Math.min(1, u * 3) * 1.57) * (1.3 - Math.abs(Math.cos(a0)) * 0.6) , 0]; const A = a0, dx = Math.cos(A) > 0 ? 1 : -1, sl = cx + dx * (R + 18 + i % 3 * 12), dw = [u < 0.35 ? x + (sl - x) * Math.sin((u / 0.35) * 1.57) : sl + (u - 0.35) * 20 * dx, u < 0.35 ? y + (cy - y) * (1 - Math.cos((u / 0.35) * 1.57)) : cy + (u - 0.35) * L * 0.95 * 1]; const w = Math.sin(TAU * (t * 3 - u + i * 0.3)) * 20 * u * (0.4 + 0.6 * ch); return [dw[0] + (up[0] - dw[0]) * ch - Math.sin(A) * w, dw[1] + (up[1] - dw[1]) * ch + Math.cos(A) * w + dn[1]]; }); return <g key={i}><path d={'M' + pt(P)} stroke="#3a2212" strokeWidth={21} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={'M' + pt(P)} stroke={['#c8452c', '#f0c46a', '#2f7a78'][i % 3]} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={'M' + pt(P)} stroke="#fff3d6" strokeWidth={2.6} fill="none" strokeDasharray="14 9" opacity={0.8} /></g>; })}
<circle cx={cx} cy={cy} r={R} fill="#d98b4a" stroke="#3a2212" strokeWidth={9} /><g clipPath="url(#s)">{Array.from({length: 34}, (_, i) => <path key={i} d={`M${cx - 200 + i * 9} ${cy + 230}Q${cx + 40 + i * 9} ${cy + 130} ${cx + 110 + i * 7} ${cy - 210 + i * 3}`} stroke="#3a2212" strokeWidth={1 + i * 0.16} fill="none" opacity={i * 0.03} />)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M${cx - 150 + i * 4} ${cy - 60 - i * 9}Q${cx - 110 + i * 4} ${cy - 130 - i * 6} ${cx - 30} ${cy - 160 - i * 4}`} stroke="#fff0d0" strokeWidth={5} fill="none" />)}<path d={`M${cx - 210} ${cy + 70}Q${cx} ${cy + 130} ${cx + 210} ${cy + 70}`} stroke="#3a2212" strokeWidth={6} fill="none" /></g>
<g><path d="M640 930V620" stroke="#3a2212" strokeWidth={26} /><path d="M640 930V620" stroke="#d98b4a" strokeWidth={14} /><path d="M560 930H720L690 890H590Z" fill="#b87238" stroke="#3a2212" strokeWidth={8} /><circle cx={640} cy={570} r={66} fill="#d98b4a" stroke="#3a2212" strokeWidth={8} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${620 + i * 7} ${626 - i * 2}Q${670 + i * 2} ${600 - i * 4} ${690 - i} ${560 - i * 2}`} stroke="#3a2212" strokeWidth={2.4} fill="none" />)}<path d="M600 556Q608 526 634 520" stroke="#fff0d0" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
{zap && [0, 1].map((i) => { const d = zg([702, 556], [cx - R + 2, cy + 20], 11, 84 - i * 30); return <g key={i}><path d={d} stroke="#3a2212" strokeWidth={13 - i * 6} fill="none" strokeLinejoin="round" /><path d={d} stroke="#fffbe8" strokeWidth={7 - i * 4} fill="none" strokeLinejoin="round" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
