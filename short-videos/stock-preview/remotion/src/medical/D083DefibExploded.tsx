import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
/** Kotak isometrik: sudut x,y,z, saiz w (x), d (y), h (z); c = [atas, kiri, kanan]. */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z = 0, w, d, h, c, o}) => (
  <g opacity={o}>
    <path d={P([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} strokeWidth={0.7} />
    <path d={P([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} strokeWidth={0.7} />
    <path d={P([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} strokeWidth={0.7} />
  </g>
);

/** Defibrilator terurai kepada enam lapisan sepanjang paksi isometrik, kemudian bercantum. */
export const D083DefibExploded: React.FC = () => {
  const t = useT(), e = 0.5 - 0.5 * Math.cos(TAU * t), k = Math.pow(e, 1.2), w = 340, h = 270;
  const At: React.FC<{i: number; children: React.ReactNode}> = ({i, children}) => { const [a, b] = iso(0, i * 118 * k, 0); return <g transform={`translate(${a} ${b})`}>{children}</g>; };
  const fr = (y: number, x0: number, x1: number, z0: number, z1: number) => P([iso(x0, y, z0), iso(x1, y, z0), iso(x1, y, z1), iso(x0, y, z1)]);
  const on = (y: number, x: number, z: number, el: React.ReactNode) => <g transform={`translate(${iso(x, y, z).join(' ')}) skewY(30) scale(.87 1)`}>{el}</g>;
  const Y = ['#ffd75c', '#f7b733', '#d8951a'];
  return (
    <Sv bg="#2f3b46">
      <defs><R id="bg" cx={0.4} cy={0.45} r={0.9} s="0 #6e8595, .5 #3d4d5a, 1 #1a2229" /><R id="sh" s="0 #080c10 .7, 1 #080c10 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={800} cy={880} rx={300 + 330 * k} ry={110 + 50 * k} fill="url(#sh)" />
      <g transform={`translate(${760 + 235 * k} ${560 - 210 * k}) scale(1.22)`}>
        <path d={`M${iso(170, -40, 135).join(' ')}L${iso(170, 5 * 118 * k + 140, 135).join(' ')}`} stroke="#ffd75c" strokeWidth={3} strokeDasharray="10 9" opacity={0.7 * k} />
        <At i={0}><Bx x={0} y={0} w={w} d={46} h={h} c={Y} /><path d={fr(47, 18, w - 18, 18, h - 18)} fill="#7a5410" /><path d={fr(48, 24, w - 24, 24, h - 24)} fill="#a5751c" />{[[40, 40], [w - 40, 40], [40, h - 40], [w - 40, h - 40]].map(([x, z], i) => <g key={i}>{on(48, x, z, <><circle r={13} fill="#ffd75c" /><circle r={5} fill="#7a5410" /></>)}</g>)}</At>
        <At i={1}><Bx x={30} y={46} z={26} w={150} d={26} h={120} c={['#5a6b78', '#33414c', '#26313a']} />{N(4).map((i) => <path key={i} d={fr(73, 40 + i * 34, 66 + i * 34, 40, 132)} fill="#1fae7f" opacity={0.55 + 0.4 * pulse(mod(t * 4), i / 4, 0.15)} />)}<Bx x={196} y={46} z={26} w={114} d={26} h={210} c={['#8fa3b1', '#637785', '#4c5e6a']} />{N(9).map((i) => <path key={i} d={fr(73, 206, 300, 40 + i * 21, 50 + i * 21)} fill="#c98a4a" />)}<Bx x={40} y={46} z={166} w={120} d={24} h={76} c={['#ff8a6a', '#d9583a', '#b8442a']} /></At>
        <At i={2}><Bx x={22} y={72} z={20} w={w - 44} d={7} h={h - 40} c={['#3fc48f', '#1c8a60', '#146a49']} /><path d={N(11).map((i) => `M${iso(40 + i * 25, 80, 40).join(' ')}L${iso(40 + i * 25, 80, 90 + (i % 4) * 30).join(' ')}L${iso(70 + i * 22, 80, 120 + (i % 4) * 30).join(' ')}`).join('')} stroke="#a9f5cf" strokeWidth={2.500} fill="none" opacity={0.8} />{[[70, 150, 60, 50], [180, 170, 80, 60], [230, 60, 50, 40], [90, 60, 44, 40]].map(([x, z, a, b], i) => <Bx key={i} x={x} y={79} z={z} w={a} d={9} h={b} c={['#4c5a66', '#27313a', '#1a2229']} />)}{N(6).map((i) => <g key={i}>{on(81, 60 + i * 44, 36, <circle r={5} fill={['#ffd24f', '#6dffb8'][i % 2]} opacity={0.3 + 0.7 * pulse(mod(t * 5), i / 6, 0.12)} />)}</g>)}</At>
        <At i={3}><Bx x={30} y={80} z={104} w={200} d={12} h={140} c={['#93a5b2', '#1a2a35', '#54656f']} /><path d={fr(93, 40, 220, 114, 234)} fill="#0b1d24" />{on(93, 42, 176, <><path d={N(60).map((i) => { const x = i / 59, v = 42 * Math.exp(-(((mod(x * 3 - t * 6) - 0.5) / 0.04) ** 2)) - 12 * Math.exp(-(((mod(x * 3 - t * 6) - 0.57) / 0.03) ** 2)); return `${i ? 'L' : 'M'}${x * 176} ${-v}`; }).join('')} stroke="#6dffb8" strokeWidth={4} fill="none" /><path d={N(60).map((i) => `${i ? 'L' : 'M'}${(i / 59) * 176} ${36 - 9 * Math.sin(TAU * ((i / 59) * 2 - t * 4))}`).join('')} stroke="#5fd4ff" strokeWidth={4} fill="none" /></>)}</At>
        <At i={4}><path d={fr(94, 14, w - 14, 14, h - 14) + P([iso(38, 94, 112), iso(38, 94, 236), iso(222, 94, 236), iso(222, 94, 112)])} fillRule="evenodd" fill={Y[1]} stroke="#8a5c0f" strokeWidth={2} /><path d={P([iso(14, 94, h - 14), iso(w - 14, 94, h - 14), iso(w - 14, 84, h - 14), iso(14, 84, h - 14)])} fill={Y[0]} /><path d={P([iso(w - 14, 84, 14), iso(w - 14, 94, 14), iso(w - 14, 94, h - 14), iso(w - 14, 84, h - 14)])} fill={Y[2]} />{[[60, 60, '#2f3b46'], [120, 60, '#2f3b46'], [180, 60, '#2f3b46']].map(([x, z, c], i) => <g key={i}>{on(95, x as number, z as number, <rect x={-22} y={-14} width={44} height={28} rx={7} fill={c as string} />)}</g>)}</At>
        <At i={5}>{on(98, 276, 190, <><circle r={36} fill="#26313a" /><g transform={`rotate(${120 * wave(t, 1)})`}><circle r={29} fill="#54656f" /><path d="M0 -8V-27" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g></>)}{on(98, 276, 96, <><circle r={36} fill="#7a1c10" /><circle r={30} fill={mix('#e0483a', '#ff9a80', 0.5 + 0.5 * wave(t, 5))} /><path d="M6 -21L-14 4H-2L-6 21L14 -5H2Z" fill="#fff" /></>)}<path d={`M${iso(60, 100, h + 6).join(' ')}L${iso(60, 100, h + 54).join(' ')}L${iso(280, 100, h + 54).join(' ')}L${iso(280, 100, h + 6).join(' ')}`} stroke="#26313a" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${iso(60, 100, h + 58).join(' ')}L${iso(280, 100, h + 58).join(' ')}`} stroke="#6e8595" strokeWidth={5} strokeLinecap="round" /></At>
      </g>
    </Sv>
  );
};
