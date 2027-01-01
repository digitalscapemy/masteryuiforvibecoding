import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cat air: rhea mengembangkan sayap seperti rok tari di antara pampas grass. */
const PL = R(5, 30, (r, i) => [i * 66 - 20 + r() * 40, 420 + r() * 330, r(), r()]);
const WG = R(7, 64, (r, i) => [i / 64, r(), r()]);
const WSH = R(9, 22, (r) => [r() * W, r() * 560, 120 + r() * 260, r()]);
export const G0064RheaPampas: React.FC = () => {
  const t = useT(), sp = 0.5 - 0.5 * Math.cos(t * TAU * 2), sway = wave(t, 2) * 7, nk = wave(t, 2, 0.12) * 6, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.8) / 0.025);
  const plume = (x: number, h: number, q: number, z: number, f: number, k: number) => { const s = wave(t, 1, -x / 1900 + q * 0.1) * 46 * f + 20, y = 1100 - h, tx = x + s; return <g key={k}><path d={`M${x} 1100Q${x + s * 0.1} ${1100 - h * 0.6} ${tx} ${y}`} stroke="#8a8a4a" strokeWidth={6} fill="none" opacity={0.8} />{[-2, -1, 0, 1, 2].map((j) => <path key={j} d={`M${x + s * 0.5} ${y + 170}C${x + s * 0.6 + j * 22} ${y + 100} ${tx + j * 20 + s * 0.3} ${y + 20} ${tx + s * 0.5 + j * 9} ${y - 50 - Math.abs(j) * -14}C${tx + j * 8} ${y + 30} ${x + s * 0.6 + j * 6} ${y + 110} ${x + s * 0.5} ${y + 170}Z`} fill={z > 0.5 ? '#f0dcb0' : '#e2c38a'} stroke="#c9a05f" strokeWidth={2} opacity={0.6} />)}</g>; };
  return (
    <AbsoluteFill style={{background: '#f3efe4'}}><Svg>
      <defs>{lg('s', [[0, '#a9c0cf'], [0.5, '#ece2cf'], [1, '#e9c98a']])}{rg('w', [[0, '#fff', 0.8], [1, '#fff', 0]])}</defs><rect width={W} height={H} fill="url(#s)" opacity={0.85} />
      {WSH.map(([x, y, r, q], i) => <ellipse key={i} cx={x + wave(t, 1, q) * 26} cy={y} rx={r * 1.6} ry={r * 0.5} fill={q > 0.5 ? '#fff' : '#8fa9ba'} opacity={0.13} />)}<circle cx={1480} cy={250} r={110} fill="#f2b56a" opacity={0.75} /><circle cx={1480} cy={250} r={124} fill="none" stroke="#f2b56a" strokeWidth={7} opacity={0.4} />
      <path d="M0 700C300 670 700 690 1100 676S1700 690 1920 680V1100H0Z" fill="#d9b672" opacity={0.7} /><path d="M0 760C400 730 900 760 1920 736V1100H0Z" fill="#c9a35a" opacity={0.6} />
      {PL.slice(0, 15).map(([x, h, q, z], i) => plume(x * 2, h * 0.8, q, z, 0.6, i))}
      <g transform={`translate(${930 + sway} 960)`}>
        {[[-60, 0], [70, 1]].map(([x, i]) => { const l = Math.max(0, wave(t, 2, i * 0.5)) * 34; return <g key={x}><path d={`M${x} -330L${x + 22 - l * 0.4} ${-170 - l}L${x + 4} -6`} stroke="#8f7f6c" strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${x + 4} -8L${x + 64} 8M${x + 4} -8L${x + 36} 18M${x + 4} -8L${x - 22} 12`} stroke="#8f7f6c" strokeWidth={16} strokeLinecap="round" /></g>; })}
        <path d={sm([-260, -420, -190, -540, 0, -590, 190, -540, 250, -430, 150, -330, -20, -300, -190, -330])} fill="#8f8c88" opacity={0.95} stroke="#6b6763" strokeWidth={5} /><path d={sm([-200, -440, -60, -540, 100, -530, 60, -440, -80, -390])} fill="#b9b4ac" opacity={0.6} />
        {[-1, 1].map((s) => WG.map(([u, q, z], i) => { const A = (-10 + sp * 64 - u * 92 + wave(t, 6, u) * 3) * (Math.PI / 180), L = 210 + sp * 120 + q * 70, x0 = s * (80 + u * 90), y0 = -500 + u * 110, X = x0 + s * Math.cos(A) * L, Y = y0 - Math.sin(A) * L * 0.8 + 40; return <path key={s + '-' + i} d={`M${x0} ${y0}Q${x0 + s * Math.cos(A) * L * 0.5} ${y0 - Math.sin(A) * L * 0.55} ${X} ${Y}Q${x0 + s * Math.cos(A) * L * 0.5 + 12} ${y0 - Math.sin(A) * L * 0.4 + 26} ${x0} ${y0 + 18}Z`} fill={z > 0.66 ? '#f2eee6' : z > 0.3 ? '#a8a39c' : '#7f7b76'} stroke="#6b6763" strokeWidth={1.6} opacity={0.72} />; }))}
        <path d={sm([-190, -430, -80, -520, 90, -520, 190, -440, 90, -360, -80, -350])} fill="#9c9892" opacity={0.95} />{R(3, 46, (r, i) => <path key={i} d={`M${-150 + r() * 300} ${-490 + r() * 110}q${-8} 18 ${-4} 40`} stroke="#d9d4ca" strokeWidth={6} opacity={0.6} fill="none" strokeLinecap="round" />)}
        <g transform={`rotate(${nk} 60 -520)`}><path d={tube([60, -500, 130, -620, 80, -760, 120, -880], [56, 32, 25, 23])} fill="#8f8c88" stroke="#6b6763" strokeWidth={4} /><path d={sm([86, -880, 110, -926, 160, -930, 196, -900, 190, -866, 140, -850, 100, -852])} fill="#a8a39c" stroke="#6b6763" strokeWidth={4} /><path d={sm([180, -904, 236, -892, 270, -876, 236, -866, 184, -868])} fill="#c9a987" stroke="#8f7f6c" strokeWidth={4} /><path d="M190 -884L256 -876" stroke="#8f7f6c" strokeWidth={4} /><circle cx={152} cy={-896} r={13} fill="#2a2320" /><circle cx={148} cy={-900} r={4.5} fill="#fff" />{bl > 0.05 && <ellipse cx={152} cy={-896} rx={14} ry={14 * bl} fill="#a8a39c" />}<path d="M96 -760l-12 4M100 -720l-16 2M112 -680l-16 -2" stroke="#4a4642" strokeWidth={7} strokeLinecap="round" /></g>
      </g>
      {PL.map(([x, h, q, z], i) => (x > 560 && x < 1330 ? plume(x, h * 0.42, q, z, 0.7, i) : plume(x, h * 1.15, q, z, 1, i)))}
      {R(15, 24, (r, i) => { const u = (t + r()) % 1, q = r(); return <circle key={i} cx={u * 2200 - 140} cy={300 + r() * 600 + wave(t, 2, q) * 30} r={3 + r() * 4} fill="#fff6dd" opacity={0.9 * Math.sin(u * Math.PI)} />; })}
    </Svg></AbsoluteFill>
  );
};
