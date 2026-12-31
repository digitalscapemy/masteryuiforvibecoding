import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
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

/** Ambulans kotak terurai menegak: casis, enjin, lantai, dinding, bumbung, lampu; berpisah dan bercantum. */
export const D011AmbulanceExploded: React.FC = () => {
  const t = useT(), e = 0.5 - 0.5 * Math.cos(TAU * t), k = Math.pow(e, 1.3);
  const At: React.FC<{z: number; dx?: number; dy?: number; children: React.ReactNode}> = ({z, dx = 0, dy = 0, children}) => { const [a, b] = iso(dx * k, dy * k, z * k); return <g transform={`translate(${a} ${b})`}>{children}</g>; };
  const wheel = (x: number, y: number, dy: number) => { const [a, b] = iso(x, y + dy * k, 26); return <g key={`${x}${y}`} transform={`translate(${a} ${b}) skewY(30) scale(.87 1)`}><circle r={35} cx={-8} fill="#10181e" /><circle r={35} fill="#26323b" /><circle r={21} fill="#d5dfe4" /><g transform={`rotate(${t * 360})`}>{N(5).map((i) => <rect key={i} x={-3} y={-19} width={6} height={14} fill="#5c6c76" transform={`rotate(${i * 72})`} />)}</g><circle r={6} fill="#26323b" /></g>; };
  const wh = ['#ffffff', '#e9eff1', '#c4d0d6'], [lx, ly] = iso(170, 90, 0);
  return (
    <Sv bg="#f2a65e">
      <defs><R id="bg" cx={0.4} cy={0.42} r={0.8} s="0 #ffd9a3, .5 #f6b06a, 1 #dd7a3f" /><R id="sh" s="0 #7a3212 .5, 1 #7a3212 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={760} cy={850} rx={560 - 60 * k} ry={200} fill="url(#sh)" />
      <g transform={`translate(690 ${590 + 110 * k}) scale(1.22)`}>
        <path d={`M${lx} ${ly + 40}V${ly - 640 * k - 120}`} stroke="#fff" strokeWidth={3} strokeDasharray="8 12" opacity={0.7 * k} />
        {[40, 290].map((x) => wheel(x, 6, -90))}
        <At z={-20}><Bx x={0} y={28} z={24} w={350} d={16} h={14} c={['#6b7b86', '#4b5963', '#38444c']} /><Bx x={0} y={136} z={24} w={350} d={16} h={14} c={['#6b7b86', '#4b5963', '#38444c']} />{[20, 110, 200, 300].map((x) => <Bx key={x} x={x} y={42} z={26} w={16} d={96} h={10} c={['#7d8d98', '#566570', '#404d56']} />)}</At>
        <At z={60} dx={110}><Bx x={276} y={56} z={40} w={62} d={70} h={40} c={['#a9b8c1', '#7e8f9a', '#61717c']} /><Bx x={286} y={64} z={80} w={14} d={54} h={10} c={['#ef7440', '#c9552a', '#a9441f']} /><Bx x={312} y={64} z={80} w={14} d={54} h={10} c={['#ef7440', '#c9552a', '#a9441f']} /></At>
        {[40, 290].map((x) => wheel(x, 180, 90))}
        <At z={110}><Bx x={0} y={0} z={42} w={250} d={180} h={8} c={['#8fc9bb', '#4f9a89', '#3d8273']} /><Bx x={30} y={60} z={50} w={170} d={54} h={30} c={['#fdfefe', '#d9e4e8', '#b9c8ce']} /><Bx x={30} y={60} z={80} w={150} d={54} h={9} c={['#33b08d', '#1f8d6e', '#177459']} /><Bx x={34} y={66} z={89} w={34} d={42} h={8} c={['#fff', '#dfe8eb', '#c5d2d7']} /></At>
        <At z={110} dy={-150}><Bx x={0} y={0} z={50} w={250} d={8} h={130} c={wh} /></At>
        <At z={120} dx={-90}><Bx x={0} y={0} z={50} w={8} d={180} h={130} c={['#fff', '#e9eff1', '#dbe5e8']} />{[0, 1].map((i) => <path key={i} d={P([iso(9, 20 + i * 78, 110), iso(9, 82 + i * 78, 110), iso(9, 82 + i * 78, 160), iso(9, 20 + i * 78, 160)])} fill="#4b7f95" />)}</At>
        <At z={90} dx={150}><Bx x={250} y={0} z={46} w={100} d={180} h={40} c={wh} /><path d={P([iso(250, 180, 86), iso(330, 180, 86), iso(290, 180, 160), iso(250, 180, 160)])} fill="#e9eff1" /><path d={P([iso(262, 180, 92), iso(316, 180, 92), iso(284, 180, 150), iso(262, 180, 150)])} fill="#33566a" /><path d={P([iso(330, 0, 86), iso(330, 180, 86), iso(290, 180, 160), iso(290, 0, 160)])} fill="#3d6a82" /><path d={P([iso(326, 130, 92), iso(326, 165, 92), iso(292, 165, 154), iso(292, 146, 154)])} fill="#fff" opacity={0.25} /><path d={P([iso(250, 0, 160), iso(290, 0, 160), iso(290, 180, 160), iso(250, 180, 160)])} fill="#fff" /><Bx x={350} y={10} z={56} w={3} d={36} h={16} c={['#fff', '#ffe9a8', '#ffe9a8']} /><Bx x={350} y={134} z={56} w={3} d={36} h={16} c={['#fff', '#ffe9a8', '#ffe9a8']} /></At>
        <At z={110} dy={170}><Bx x={0} y={172} z={50} w={250} d={8} h={130} c={wh} /><path d={P([iso(0, 181, 74), iso(250, 181, 74), iso(250, 181, 92), iso(0, 181, 92)])} fill="#ef7440" /><g transform={`translate(${iso(120, 181, 134).join(' ')}) skewY(30) scale(.87 1)`}><path d={plus(0, 0, 30)} fill="#1f9d76" /></g><path d={P([iso(180, 181, 112), iso(230, 181, 112), iso(230, 181, 160), iso(180, 181, 160)])} fill="#33566a" /></At>
        <At z={330}><Bx x={0} y={0} z={180} w={250} d={180} h={14} c={['#ffffff', '#dfe8eb', '#c2ced4']} />{[50, 130].map((x) => <Bx key={x} x={x} y={60} z={194} w={46} d={56} h={8} c={['#c5d2d8', '#a5b5bd', '#8c9da6']} />)}</At>
        <At z={430}><Bx x={206} y={26} z={196} w={26} d={128} h={18} c={[mix('#59b8ff', '#d6f0ff', 0.5 + 0.5 * wave(t, 10)), '#2f86dc', '#1f6cba']} /></At>
      </g>
    </Sv>
  );
};
