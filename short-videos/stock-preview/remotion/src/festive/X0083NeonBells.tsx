import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 1310;
const BELL = 'M0 0C60 6 92 60 98 150C104 214 124 244 156 268H-156C-124 244 -104 214 -98 150C-92 60 -60 6 0 0Z';
const Tube: React.FC<{d: string; c: string; k: number; w?: number}> = ({d, c, k, w = 10}) => <g fill="none" strokeLinejoin="round" strokeLinecap="round">{k > 0.12 && [70, 46, 28, 16].map((q, i) => <path key={q} d={d} stroke={c} strokeWidth={w + q} opacity={k * (0.045 + i * 0.045)} />)}<path d={d} stroke={mix('#2f2833', c, 0.12 + 0.88 * k)} strokeWidth={w} /><path d={d} stroke="#ffffff" strokeWidth={w * 0.34} opacity={0.12 + 0.8 * k} /></g>;
export const X0083NeonBells: React.FC = () => {
  const t = useT();

  const sq = mod(t * 6 + 0.25), A = sq < 0.5 ? 1 : 0.08, B = 1.08 - A, fl = 0.9 + 0.1 * wave(t, 20);
  const bell = (x: number, a: number, k: number, cl2: number) => <g transform={`translate(${CX + x} 330) rotate(${a})`}><Tube d={BELL} c="#ffcf3a" k={k * fl} /><Tube d="M-110 214Q0 246 110 214" c="#ff8f2a" k={k * fl} w={7} /><Tube d={`M${cl2 - 26} 282A26 26 0 0 0 ${cl2 + 26} 282`} c="#ff8f2a" k={k * fl} /></g>;
  const wl = (s: number, k: number) => [0, 1, 2].map((i) => <Tube key={i} d={`M${CX + s * (330 + i * 52)} ${470 - i * 22}Q${CX + s * (366 + i * 58)} 540 ${CX + s * (330 + i * 52)} ${610 + i * 22}`} c="#42e0ff" k={k} w={7} />);
  return (
    <Svg bg="#17100f">
      <defs><RG id="g" c={['#ffb93a 0 .34', '#ff7a2a .5 .12', '#ff7a2a 1 0']} /><RG id="p" c={['#ff4fa0 0 .3', '#ff4fa0 1 0']} /><LG id="d" h c={['#0a0605 0 .7', '#0a0605 .5 .1', '#0a0605 1 .35']} /></defs>
      {seq(13).map((i) => <g key={i}><rect x={i * 150 - 10} width={147} height={H} fill={['#2a1b17', '#301f1a', '#261814', '#33211b'][i % 4]} />{seq(5).map((k) => <path key={k} d={`M${i * 150 + 10 + k * 27} 0C${i * 150 + 20 + k * 25} 360 ${i * 150 + 2 + k * 28} 700 ${i * 150 + 14 + k * 27} 1080`} stroke="#160d0a" strokeWidth={2.5} fill="none" opacity={0.7} />)}<path d={`M${i * 150 + 138} 0V1080`} stroke="#0c0605" strokeWidth={6} />{i % 3 === 1 && <ellipse cx={i * 150 + 66} cy={260 + i * 50} rx={16} ry={34} fill="none" stroke="#160d0a" strokeWidth={5} />}</g>)}
      <ellipse cx={CX} cy={500} rx={760} ry={600} fill="url(#g)" opacity={0.85 * fl} /><ellipse cx={CX} cy={270} rx={420} ry={260} fill="url(#p)" /><rect width={W} height={H} fill="url(#d)" />
      <g transform="translate(10 14)" opacity={0.55} fill="none" stroke="#050202" strokeWidth={15}><path d={BELL} transform={`translate(${CX - 120} 330) rotate(24)`} /><path d={BELL} transform={`translate(${CX + 120} 330) rotate(-24)`} /></g>
      {bell(-120, 10, B, -30)}{bell(120, -10, B, 30)}{bell(-120, 32, A, 34)}{bell(120, -32, A, -34)}
      {wl(-1, A)}{wl(1, A)}
      <Tube d={`M${CX} 306C${CX - 90} 190 ${CX - 250} 200 ${CX - 230} 290C${CX - 214} 364 ${CX - 90} 360 ${CX} 306C${CX + 90} 190 ${CX + 250} 200 ${CX + 230} 290C${CX + 214} 364 ${CX + 90} 360 ${CX} 306Z`} c="#ff4fa0" k={fl} /><Tube d={`M${CX - 26} 300A26 26 0 1 0 ${CX + 26} 300A26 26 0 1 0 ${CX - 26} 300`} c="#ff4fa0" k={fl} w={8} />
      {[[-300, 840, 0], [0, 900, 1], [300, 840, 2], [-440, 260, 3], [440, 260, 4]].map(([x, y, i]) => { const k = 0.15 + 0.85 * (0.5 + 0.5 * wave(t, 4, i / 5)); return <Tube key={i} d={star(CX + x, y, 34, 14)} c="#4dff9a" k={k} w={6} />; })}
      <path d={`M${CX} 930V1080`} stroke="#060303" strokeWidth={7} />{[[-180, 560], [180, 560], [0, 330]].map(([x, y], i) => <path key={i} d={`M${CX + x} ${y - 9}v20`} stroke="#8a808f" strokeWidth={7} strokeLinecap="round" />)}
    </Svg>
  );
};
