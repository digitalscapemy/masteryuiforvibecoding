import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const SP = [[250, 230, 150, '#c9302f', '#f0837a', 1, 0], [1660, 250, 170, '#1f7a5c', '#6fc2a0', -1, 1], [1720, 820, 140, '#d9a23a', '#ffe09a', 1, 2], [300, 840, 165, '#f5efe2', '#c9302f', -1, 3], [700, 110, 90, '#d9607f', '#ffc2cf', 1, 1], [1240, 985, 96, '#2f5a8a', '#9cc0e6', -1, 0]] as [number, number, number, string, string, number, number][];
const RB = [
  {c: '#c9302f', l: '#f0837a', w: 44, d: (t: number) => `M250 380C420 470 560 ${330 + 30 * wave(t, 1)} 640 ${470 + 20 * wave(t, 1, 0.2)}C700 ${590} 560 ${690 + 20 * wave(t, 1)} 480 ${610}`},
  {c: '#1f7a5c', l: '#6fc2a0', w: 50, d: (t: number) => `M1490 250C1330 ${260 + 24 * wave(t, 1)} 1360 ${420} 1260 ${400 + 26 * wave(t, 1, 0.3)}C1150 ${370} 1180 ${250 + 20 * wave(t, 1)} 1060 ${250}`},
  {c: '#d9a23a', l: '#ffe09a', w: 38, d: (t: number) => `M1720 680C1600 ${560 + 22 * wave(t, 1)} 1480 ${640} 1400 ${730 + 20 * wave(t, 1, 0.4)}C1330 ${810} 1250 ${740} 1290 ${660}`},
  {c: '#efe6d2', l: '#c9302f', w: 46, d: (t: number) => `M465 840C600 ${800 + 22 * wave(t, 1)} 640 ${940} 780 ${900 + 20 * wave(t, 1, 0.1)}C900 ${870} 860 ${770} 980 ${800}`},
];
export const X0061RibbonSpools: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#f7cfcb">
      <defs><RG id="b" c={['#ffe9e4', '#f8d0cb .6', '#e3a5a2']} r={0.75} /><RG id="h" c={['#5a2a2a 0 .5', '#5a2a2a .82 .3', '#5a2a2a 1 0']} /><LG id="sh" d c={['#fff 0 .35', '#fff .45 0', '#000 1 .25']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(12).map((i) => <path key={i} d={`M${i * 190 - 60} 0l-90 1080`} stroke="#fff" strokeWidth={2} opacity={0.25} />)}
      {RB.map((r, i) => <g key={i} fill="none" strokeLinecap="butt"><path d={r.d(t)} stroke="#7a3434" strokeWidth={r.w} opacity={0.2} transform="translate(10 16)" /><path d={r.d(t)} stroke={mix(r.c, '#2a0a10', 0.18)} strokeWidth={r.w} /><path d={r.d(t)} stroke={r.c} strokeWidth={r.w - 6} /><path d={r.d(t)} stroke={r.l} strokeWidth={r.w * 0.5} strokeDasharray="90 260" strokeDashoffset={-t * 700} opacity={0.6} /><path d={r.d(t)} stroke="#fff" strokeWidth={3} strokeDasharray="10 15" strokeDashoffset={-t * 250} opacity={0.75} /></g>)}
      {SP.map(([x, y, r, c, l, s, k], i) => <g key={i} transform={`translate(${x} ${y})`}><circle cx={14} cy={20} r={r * 1.1} fill="url(#h)" /><circle r={r} fill={mix(c, '#2a0a10', 0.28)} /><g transform={`rotate(${s * 360 * t})`}>{seq(9).map((j) => <circle key={j} r={r * (0.98 - j * 0.066)} fill={j % 2 ? c : mix(c, l, 0.5)} stroke={mix(c, '#2a0a10', 0.3)} strokeWidth={1.6} />)}<circle r={r * 0.38} fill="#f3e3c8" /><circle r={r * 0.38} fill="none" stroke="#c9a878" strokeWidth={4} />{seq(6).map((j) => k % 2 ? <circle key={j} cx={Math.cos(j * TAU / 6) * r * 0.25} cy={Math.sin(j * TAU / 6) * r * 0.25} r={r * 0.05} fill={c} /> : <path key={j} transform={`rotate(${j * 60})`} d={`M0 ${-r * 0.14}L${r * 0.05} ${-r * 0.3}H${-r * 0.05}Z`} fill={c} />)}<circle r={r * 0.11} fill="#7a4a3a" /><path d={`M${r * 0.5} 0A${r * 0.5} ${r * 0.5} 0 0 1 0 ${r * 0.5}M${r * 0.82} 0A${r * 0.82} ${r * 0.82} 0 0 1 ${r * 0.58} ${r * 0.58}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} /></g><circle r={r} fill="url(#sh)" /></g>)}
      {(() => { const o = 14 + 12 * wave(t, 2); return <g transform={`translate(${1010 + 8 * wave(t, 2)} 130) rotate(62)`}>{[1, -1].map((q) => <g key={q} transform={`rotate(${q * o})`}><path d="M-6 0L0 -190Q14 -190 12 0Z" fill={q > 0 ? '#dfe5ea' : '#b4bec6'} /><path d="M0 0L-10 60" stroke="#3a3f46" strokeWidth={16} /><ellipse cx={-22} cy={104} rx={30} ry={46} fill="none" stroke="#3a3f46" strokeWidth={15} transform="rotate(14 -22 104)" /></g>)}<circle r={9} fill="#7c868e" /></g>; })()}
      {[[1010, 720, 30], [820, 620, -20], [1090, 560, 70]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} opacity={0} />)}
      {[[560, 300, 15, '#1f7a5c'], [1480, 480, 40, '#c9302f'], [1060, 905, -30, '#d9a23a'], [150, 540, 60, '#2f5a8a'], [1790, 560, 20, '#d9607f'], [960, 60, 75, '#1f7a5c']].map(([x, y, a, c], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${+a + 8 * wave(t, 1, i * 0.2)})`} d="M-26 -9L26 -9L16 0L26 9L-26 9L-16 0Z" fill={c as string} />)}
    </Svg>
  );
};
