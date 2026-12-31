import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Jalur pemantul kecemasan: tiga tingkat anak panah mengalir, kilauan retroreflektif menyapu. */
export const D025ChevronFlow: React.FC = () => {
  const t = useT();
  const rows = [[-40, 260, 1, '#ffd21f', '#1a2430'], [250, 250, -1, '#1668c9', '#ffd21f'], [530, 270, 1, '#1fa87c', '#f4f8f6'], [830, 290, -1, '#ff6a2b', '#ffe27a']] as const;
  return (
    <Sv bg="#10161e">
      <defs><G id="gl" s="0 #fff 0, .4 #fff .12, .5 #fff .85, .6 #fff .12, 1 #fff 0" /><G id="v" v s="0 #000 .4, .16 #000 0, .84 #000 0, 1 #000 .45" /><R id="cn" r={0.72} s=".35 #000 0, 1 #04070c .8" /></defs>
      <g transform="rotate(-9 960 540) translate(-140 -110) scale(1.15)">
        {rows.map(([y, h, s, a, b], i) => { const w = 210; return <g key={i}>
          <rect x={-300} y={y} width={2700} height={h} fill={a} />
          {N(9).map((k) => { const x = k * w * 2 - 700 + s * mod(t * 3) * w * 2 + (s < 0 ? w * 2 : 0), m = h / 2, d = s * m * 0.9; return <g key={k}><path d={P([[x, y], [x + w, y], [x + w + d, y + m], [x + w, y + h], [x, y + h], [x + d, y + m]])} fill={b} /><path d={P([[x, y], [x + 9, y], [x + 9 + d, y + m], [x + 9, y + h], [x, y + h], [x + d, y + m]])} fill="#000" opacity={0.16} /></g>; })}
          <rect x={-300} y={y} width={2700} height={h} fill="url(#v)" />
          <rect x={mod(t * 2 + i * 0.23) * 3700 - 1000} y={y} width={560} height={h} fill="url(#gl)" />
          <rect x={-300} y={y + h} width={2700} height={24} fill="#d3dde4" /><rect x={-300} y={y + h + 14} width={2700} height={10} fill="#7a8b98" />
          {N(18).map((k) => <g key={k}><circle cx={-240 + k * 150} cy={y + h + 12} r={7} fill="#5b6b78" /><circle cx={-242 + k * 150} cy={y + h + 10} r={3} fill="#fff" /></g>)}
        </g>; })}
      </g>
      <path d={N(30).map((i) => `M${i * 128 - 1100} 0l1080 1080M${i * 128 - 0} 0l-1080 1080`).join('')} stroke="#fff" strokeOpacity={0.09} strokeWidth={2} />
      <rect width={W} height={H} fill="url(#cn)" />
    </Sv>
  );
};
