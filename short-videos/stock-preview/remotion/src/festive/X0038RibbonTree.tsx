import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960, N = 9;
export const X0038RibbonTree: React.FC = () => {
  const t = useT();

  const row = (i: number) => { const u = i / N, w = 24 + 380 * u ** 0.95, y = 236 + 640 * u + 5 * wave(t, 1, u), s = i % 2 ? -1 : 1, d = 10 * wave(t, 1, i * 0.13); return {x: CX + s * (w + d), y}; };
  const bands: React.ReactNode[] = [];
  for (let i = N - 1; i >= 0; i--) {
    const a = row(i), b = row(i + 1), th = 42 + i * 7, th2 = 42 + (i + 1) * 7, front = i % 2 === 0, dir = front ? 1 : -1, bw = (b.x - a.x), id = `r${i}`;
    const q = (o: number, e: number) => `C${a.x + bw * 0.3} ${a.y + o + (front ? 26 : -4)} ${b.x - bw * 0.3} ${b.y + e - (front ? 26 : -4)} ${b.x} ${b.y + e}`;
    const d = `M${a.x} ${a.y - th * 0.5}${q(-th * 0.5, -th2 * 0.5)}V${b.y + th2 * 0.5}C${b.x - bw * 0.3} ${b.y + th2 * 0.5 - (front ? 26 : -4)} ${a.x + bw * 0.3} ${a.y + th * 0.5 + (front ? 26 : -4)} ${a.x} ${a.y + th * 0.5}Z`;
    const c = front ? ['#5d0f22', '#a31f3d', '#f08a9a'] : ['#8a6434', '#d3ab6e', '#fff3d2'], hl = mod(t + i * 0.17) * 1.4 - 0.2, st = [0, 0.16, 0.34, 0.52, 0.7, 0.86, 1].map((o, k) => { const base = [0, 0.75, 0.35, 0.9, 0.4, 0.8, 0.05][k], g = Math.exp(-(((o - (dir > 0 ? hl : 1 - hl)) / 0.13) ** 2)); return <stop key={k} offset={o} stopColor={mix(mix(c[0], c[1], base), c[2], Math.min(1, g * 0.85 + (base > 0.7 ? 0.14 : 0)))} />; });
    bands.push(<g key={i}><defs><linearGradient id={id} x1={dir > 0 ? 0 : 1} x2={dir > 0 ? 1 : 0} y1="0" y2="0.2">{st}</linearGradient></defs><path d={d} transform="translate(0 16)" fill="#1a0610" opacity={0.22} /><path d={d} fill={`url(#${id})`} /><path d={`M${a.x} ${a.y - th * 0.5 + 3}${q(-th * 0.5 + 3, -th2 * 0.5 + 3)}`} stroke={c[2]} strokeWidth={2.4} fill="none" opacity={0.7} /><path d={`M${a.x} ${a.y + th * 0.5 - 3}${q(th * 0.5 - 3, th2 * 0.5 - 3)}`} stroke={c[0]} strokeWidth={3} fill="none" opacity={0.6} /><path d={`M${b.x} ${b.y - th2 * 0.5}Q${b.x + dir * (20 + i * 2)} ${b.y} ${b.x} ${b.y + th2 * 0.5}Q${b.x - dir * 16} ${b.y} ${b.x} ${b.y - th2 * 0.5}Z`} fill={mix(c[1], c[2], 0.35)} /></g>);
  }
  const e = row(N), f = 8 * wave(t, 1);
  return (
    <Svg bg="#f3dfd6">
      <defs><RG id="b" c={['#fff6ef', '#f4ded3 .55', '#d2a79b']} y={0.42} r={0.75} /><RG id="s" c={['#5a1a24 0 .4', '#5a1a24 1 0']} /><RG id="g" c={['#fff3cf 0 1', '#ffdf9a .3 .5', '#ffdf9a 1 0']} /><LG id="go" d c={['#fff2c4', '#e0ad4e .5', '#9a6a22']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={CX} cy={980} rx={480} ry={40} fill="url(#s)" />
      <path d={`M${e.x} ${e.y - 50}C${e.x - 140} ${e.y + 10} ${e.x - 190} ${e.y + 130 + f} ${e.x - 60} ${e.y + 96}C${e.x + 60} ${e.y + 60} ${e.x + 190} ${e.y + 120 - f} ${e.x + 330} ${e.y + 84}L${e.x + 350} ${e.y + 116 - f}L${e.x + 322} ${e.y + 138}C${e.x + 180} ${e.y + 176 - f} ${e.x + 60} ${e.y + 120} ${e.x - 50} ${e.y + 146}C${e.x - 260} ${e.y + 190 + f} ${e.x - 240} ${e.y + 40} ${e.x} ${e.y + 50}Z`} fill="#a31f3d" opacity={e.x < CX ? 1 : 1} />
      {bands}
      <circle cx={CX} cy={170} r={170} fill="url(#g)" opacity={0.9 + 0.1 * wave(t, 2)} /><g transform={`translate(${CX} 176) rotate(${6 * wave(t, 1)})`}>{seq(5).map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 0L-19 -26L0 -68Z" fill="#fff0c0" /><path d="M0 0L19 -26L0 -68Z" fill="#d79f3f" /></g>)}</g>
      {rg(3, 46, (r, i) => { const p = mod(r() - t), k = Math.sin(p * Math.PI); return <circle key={i} cx={CX + (r() - 0.5) * 1700 + 20 * wave(t, 1, r())} cy={120 + p * 860} r={2 + r() * 6} fill="url(#go)" opacity={k * (0.3 + 0.5 * r())} />; })}
    </Svg>
  );
};
