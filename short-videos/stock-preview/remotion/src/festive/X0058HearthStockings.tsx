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

const FL = (x: number, w: number, h: number, t: number, p: number) => `M${x - w} 0C${x - w * 1.1} ${-h * 0.4} ${x - w * 0.3 + 14 * wave(t, 4, p)} ${-h * 0.55} ${x + 16 * wave(t, 5, p)} ${-h * (0.94 + 0.08 * wave(t, 7, p))}C${x + w * 0.5 + 12 * wave(t, 6, p)} ${-h * 0.56} ${x + w * 1.1} ${-h * 0.36} ${x + w} 0Z`;
const SO = [[640, '#b8302c', '#f6ecd8', 0], [830, '#2f6b4f', '#f6ecd8', 1], [1040, '#f1e4cb', '#b8302c', 2], [1250, '#b8302c', '#2f6b4f', 3]] as [number, string, string, number][];
export const X0058HearthStockings: React.FC = () => {
  const t = useT();

  const fl = 0.75 + 0.12 * wave(t, 5) + 0.08 * wave(t, 9, 0.3);
  return (
    <Svg bg="#3b4a45">
      <defs><LG id="w" c={['#46584f', '#35443e']} /><RG id="h" c={['#ffb25a 0 .7', '#ff8a3a .45 .25', '#ff8a3a 1 0']} /><LG id="m" c={['#c98a55', '#8a5430']} /><LG id="fb" c={['#1c0f0c', '#4a1c10 .7', '#8a3414']} /><RG id="c" c={['#ffe2a0 0 .9', '#ffc060 .4 .3', '#ffc060 1 0']} /><LG id="fo" c={['#ffd35a', '#ff8a2a .5', '#e0431c']} /></defs>
      <rect width={W} height={H} fill="url(#w)" />{seq(25).map((i) => <path key={i} d={`M${i * 80} 0V${H}`} stroke="#5a6f64" strokeWidth={3} opacity={0.5} />)}
      <rect x={480} y={330} width={960} height={640} fill="#8f4a36" />{seq(13).map((j) => seq(11).map((i) => { const x = 480 + i * 96 - (j % 2) * 48, a = Math.max(482, x + 3), b = Math.min(1438, x + 93); return b > a && <rect key={`${i}-${j}`} x={a} y={334 + j * 50} width={b - a} height={44} rx={3} fill={['#a85a42', '#9a4f3a', '#b5654b', '#8f4634'][(i * 3 + j * 5) % 4]} />; }))}
      <path d="M700 970V640Q700 540 960 540Q1220 540 1220 640V970Z" fill="#5a2c20" /><path d="M724 970V650Q724 566 960 566Q1196 566 1196 650V970Z" fill="url(#fb)" /><ellipse cx={960} cy={900} rx={260} ry={210} fill="url(#h)" opacity={fl} />
      <g transform="translate(0 942)">{[[880, 62, 150, 0], [1040, 58, 160, 0.4], [960, 84, 240, 0.2], [820, 36, 90, 0.7], [1100, 36, 96, 0.9]].map(([x, w, h, p], i) => <path key={i} d={FL(x, w, h, t, p)} fill="url(#fo)" opacity={0.9} />)}{[[920, 34, 110, 0.5], [1000, 36, 130, 0.1], [960, 26, 80, 0.3]].map(([x, w, h, p], i) => <path key={i} d={FL(x, w, h, t, p)} fill="#fff0a8" opacity={0.85} />)}</g>
      {[[800, 950, 300, 8], [820, 930, 290, -7], [850, 958, 220, 0]].map(([x, y, l, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect y={-17} width={l} height={34} rx={17} fill="#4a2a1a" /><path d={`M20 -6H${l - 30}M40 6H${l - 60}`} stroke="#ff7a2a" strokeWidth={4} strokeLinecap="round" opacity={0.3 + 0.5 * (0.5 + 0.5 * wave(t, 3, i * 0.3))} /><circle cx={l - 8} r={16} fill="#c98a55" /><circle cx={l - 8} r={8} fill="none" stroke="#8a5430" strokeWidth={3} /></g>)}
      {rg(6, 20, (r, i) => { const p = mod(r() + t * (2 + (i % 2))); return <circle key={i} cx={840 + r() * 240 + 26 * Math.sin(p * 9 + i)} cy={900 - p * 300} r={2 + r() * 2.5} fill="#ffc05a" opacity={1 - p} />; })}
      <path d="M430 970H1490V1006H430Z" fill="#7d7266" /><path d="M430 970H1490" stroke="#a89c8c" strokeWidth={5} /><rect y={1006} width={W} height={80} fill="#5f3b28" /><path d="M0 1030H1920M0 1056H1920" stroke="#472a1b" strokeWidth={3} />
      <rect x={420} y={286} width={1080} height={48} rx={6} fill="url(#m)" /><rect x={450} y={334} width={1020} height={20} fill="#6e4125" /><path d="M424 290H1496" stroke="#ecb884" strokeWidth={4} opacity={0.7} />
      {seq(150).map((i) => { const u = i / 149, x = 440 + u * 1040, y = 296 + Math.abs(Math.sin(u * Math.PI * 4)) * 42, k = i % 2 ? 1 : -1; return <path key={i} d={`M${x} ${y}l${k * 12 + 2 * wave(t, 1, u * 2)} ${22 - (i % 3) * 20}`} stroke={['#235a40', '#33775a', '#4f9673'][i % 3]} strokeWidth={9} strokeLinecap="round" />; })}{seq(26).map((i) => { const u = (i + 0.5) / 26, x = 440 + u * 1040, y = 300 + Math.abs(Math.sin(u * Math.PI * 4)) * 42, k = 0.5 + 0.5 * wave(t, 3, i * 0.25); return <g key={i}><circle cx={x} cy={y} r={28} fill="url(#c)" opacity={k} /><circle cx={x} cy={y} r={6} fill={i % 3 ? '#fff0b8' : '#e8453c'} /></g>; })}
      {SO.map(([x, c, d, i]) => { const a = 3.6 * wave(t, 1, i * 0.17) + 1.2 * wave(t, 2, i * 0.3); return <g key={i} transform={`translate(${x} 352) rotate(${a})`}><path d="M10 -14V6" stroke="#e8c98a" strokeWidth={5} /><path d="M-42 40V150C-42 178 -50 190 -62 214C-78 250 -30 280 6 256L50 214C62 200 62 190 62 170V40Z" fill="#000" opacity={0.28} transform="translate(12 12)" /><path d="M-42 40V150C-42 178 -50 190 -62 214C-78 250 -30 280 6 256L50 214C62 200 62 190 62 170V40Z" fill={c} /><path d="M-64 218C-76 250 -30 280 6 256C4 226 -30 204 -64 218ZM62 150C34 152 24 176 44 218L50 214C62 200 62 190 62 170Z" fill={d} />{i % 2 === 0 ? <path d="M10 76L18 96L40 98L24 112L28 134L10 122L-8 134L-4 112L-20 98L2 96Z" fill={d} /> : <path d="M-40 78L62 78M-40 104H62M-42 130H62" stroke={d} strokeWidth={10} />}<rect x={-54} y={4} width={128} height={50} rx={16} fill="#fffaf0" />{seq(7).map((k) => <circle key={k} cx={-46 + k * 19} cy={52} r={12} fill="#fffaf0" />)}</g>; })}
      {[[500, 110], [556, 76], [1420, 96], [1366, 130]].map(([x, h], i) => <g key={i} transform={`translate(${x} 286)`}><circle cy={-h - 18} r={70} fill="url(#c)" opacity={0.7 + 0.15 * wave(t, 5, i * 0.3)} /><rect x={-16} y={-h} width={32} height={h} rx={5} fill="#f6ecd8" /><path d={`M0 ${-h - 2}C-10 ${-h - 14} ${-4 + 3 * wave(t, 5, i * 0.2)} ${-h - 26} ${3 * wave(t, 4, i * 0.3)} ${-h - 40}C8 ${-h - 24} 10 ${-h - 14} 0 ${-h - 2}Z`} fill="#ffc053" /></g>)}
      {[[300, 1010, 150, 130, '#2f6b4f', '#e8c98a'], [180, 1020, 110, 90, '#b8302c', '#f6ecd8'], [1590, 1014, 160, 150, '#f1e4cb', '#b8302c'], [1740, 1022, 110, 96, '#33775a', '#f6ecd8']].map(([x, y, w, h, c, d], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-+w / 2} y={-+h} width={+w} height={+h} fill={c as string} /><rect x={-+w / 2 - 6} y={-+h - 20} width={+w + 12} height={28} fill={mix(c as string, '#ffffff', 0.12)} /><rect x={-9} y={-+h - 20} width={18} height={+h + 20} fill={d as string} /><path d={`M0 ${-+h - 20}C-50 ${-+h - 66} -60 ${-+h - 18} 0 ${-+h - 20}C60 ${-+h - 18} 50 ${-+h - 66} 0 ${-+h - 20}Z`} fill={d as string} /></g>)}
      <circle cx={960} cy={860} r={900} fill="url(#h)" opacity={0.28 * fl} />
    </Svg>
  );
};
