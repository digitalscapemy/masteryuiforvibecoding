import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0229PattypanSquash: React.FC = () => {
  const t = useT();
  const Sq = ({x, y, s, d, c, ph}: {x: number; y: number; s: number; d: number; c: string[]; ph: number}) => <g transform={`translate(${x + Math.cos(TAU * (t + ph)) * 26} ${y + Math.sin(TAU * (t + ph)) * 26}) scale(${s})`}><path d={sm(R(60).map((i) => pol(178 + 14 * Math.cos((i / 60) * TAU * 12), (i / 60) * TAU)), true)} transform="translate(22 26)" fill="#1b1b2b" />
    <g transform={`rotate(${d * t * 360})`}><path d={sm(R(60).map((i) => pol(178 + 14 * Math.cos((i / 60) * TAU * 12), (i / 60) * TAU)), true)} fill={c[0]} stroke="#1b1b2b" strokeWidth={9} />{R(12).map((i) => <g key={i} transform={`rotate(${i * 30})`}><path d="M0 -52C-20 -90 -24 -140 0 -176C24 -140 20 -90 0 -52Z" fill={i % 2 ? c[1] : c[2]} /><path d="M34 -66L46 -150" stroke="#1b1b2b" strokeWidth={4} strokeLinecap="round" opacity={0.35} /></g>)}<circle r={52} fill={c[1]} stroke="#1b1b2b" strokeWidth={7} /><path d="M-17 -6L-8 -22L8 -22L18 -6L14 14L-4 20L-18 10Z" fill="#8aa04a" stroke="#1b1b2b" strokeWidth={6} /></g>
    <path d="M-112 -72A134 134 0 0 1 -50 -122" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" /></g>;
  return (
    <Svg bg="#ffb3c8">
      <defs><pattern id="p" width={48} height={48} patternUnits="userSpaceOnUse"><circle cx={12} cy={12} r={6} fill="#1b1b2b" /><circle cx={36} cy={36} r={6} fill="#1b1b2b" /></pattern><pattern id="q" width={40} height={40} patternUnits="userSpaceOnUse" patternTransform={`translate(${t * 226.274} 0) rotate(45)`}><rect width={20} height={40} fill="#1b1b2b" /></pattern></defs>
      <path d="M0 0H900L620 560H0Z" fill="#5fd3c6" /><path d="M1920 1080H900L1240 420L1920 640Z" fill="#ffd94a" /><path d="M1300 0H1920V300Z" fill="url(#q)" /><path d="M0 760L420 1080H0Z" fill="url(#p)" />
      <circle cx={960} cy={120} r={120} fill="none" stroke="#6a4bd6" strokeWidth={34} strokeDasharray="60 34" strokeDashoffset={-t * 94 * 4} /><rect x={640} y={900} width={130} height={130} fill="#6a4bd6" transform={`rotate(${t * 90} 705 965)`} />
      {[[140, 620], [1120, 860], [1560, 960], [620, 90], [1820, 420]].map(([x, y], i) => <path key={i} d={`M${x} ${y}` + R(4).map(() => 'q20 -44 40 0t40 0').join('')} transform={`rotate(${i * 50 + wave(t, 1, i * 0.2) * 14} ${x + 160} ${y})`} stroke={['#ff5b4a', '#1b1b2b', '#fff', '#ff5b4a', '#6a4bd6'][i]} strokeWidth={15} strokeLinecap="round" fill="none" />)}
      {[[300, 900], [840, 620], [1420, 180], [1880, 900], [60, 380], [1040, 420]].map(([x, y], i) => <path key={i} d="M0 -38L34 26H-34Z" transform={`translate(${x} ${y}) rotate(${(i % 2 ? -1 : 1) * t * 360 + i * 40})`} fill={['#ffd94a', '#fff', '#ff5b4a', '#5fd3c6', '#ffd94a', '#6a4bd6'][i]} stroke="#1b1b2b" strokeWidth={7} />)}
      <Sq x={330} y={320} s={1.22} d={1} c={['#ffcf33', '#ffe98a', '#f5b400']} ph={0} /><Sq x={960} y={560} s={1.5} d={-1} c={['#fffbe8', '#ffffff', '#e6efd0']} ph={0.3} /><Sq x={1580} y={330} s={1.12} d={1} c={['#7cc45a', '#c8ee9a', '#55a044']} ph={0.55} /><Sq x={430} y={860} s={0.92} d={-1} c={['#c8ee9a', '#f5ffd8', '#7cc45a']} ph={0.7} /><Sq x={1480} y={850} s={1.18} d={-1} c={['#ffcf33', '#8fcf63', '#ffe98a']} ph={0.15} />
    </Svg>
  );
};
