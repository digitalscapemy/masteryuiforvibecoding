import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Exploded view peti sandaran rumah: tapak, papan litar, empat cakera, rangka, kipas dan sarung terpisah lalu bercantum. */
const OX = 700, OY = 610;
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const P = (p: number[][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z, w, d, h, c, o = 1}) => (
  <g strokeLinejoin="round" stroke={c[3] ?? 'none'} strokeWidth={c[3] ? 3 : 0} fillOpacity={o}><path d={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} /><path d={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[1]} /><path d={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c[2]} /></g>
);
const S = 300, WH = ['#ffffff', '#dfe8f0', '#b9c8d6'], BL = ['#7fb8f0', '#3f86d6', '#2560a8'], OR = ['#ffc27a', '#f58f32', '#cc6a16'];
const ell = (x: number, y: number, z: number, r: number) => { const [a, b] = I(x, y, z); return {cx: a, cy: b, rx: r * 1.225, ry: r * 0.707}; };

export const Y227NasExploded: React.FC = () => {
  const t = (useT() + 0.42) % 1, e0 = 0.5 - 0.5 * Math.cos(6.2832 * t), e = e0 * e0 * (3 - 2 * e0), ex = 0.12 + 0.88 * e;
  const z = {base: -330 + 170 * (1 - ex), pcb: -330 + 26 + 90 * ex + 170 * (1 - ex), drv: -330 + 44 + 220 * ex + 170 * (1 - ex), lid: -330 + 270 + 440 * ex + 170 * (1 - ex)};
  const side = 210 * ex;
  return (
    <AbsoluteFill style={{background: '#eaf2fa'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f9fcff" /><stop offset="0.6" stopColor="#dfeaf6" /><stop offset="1" stopColor="#b9cfe6" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1d3f66" stopOpacity="0.45" /><stop offset="1" stopColor="#1d3f66" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 15}, (_, i) => <g key={i} stroke="#a9c3de" strokeWidth={2} opacity={0.3}><path d={`M${I(-900 + i * 150, -900, -400)}L${I(-900 + i * 150, 1500, -400)}`} /><path d={`M${I(-900, -900 + i * 150, -400)}L${I(1500, -900 + i * 150, -400)}`} /></g>)}
        <g transform="translate(90 -34) scale(0.86)"><ellipse cx={I(S / 2, S / 2)[0]} cy={I(S / 2, S / 2, -350)[1]} rx={430} ry={190} fill="url(#sh)" />
        {/* garis paksi */}
        {[[14, S - 14], [S - 14, 14], [S - 14, S - 14]].map(([x, y], i) => <path key={i} d={`M${I(x, y, z.base)}L${I(x, y, z.lid)}`} stroke="#f58f32" strokeWidth={3} strokeDasharray="12 10" strokeDashoffset={-t * 22 * 6} opacity={0.75 * e} />)}
        {/* tapak */}
        <Box x={0} y={0} z={z.base} w={S} d={S} h={26} c={[...WH, '#8fa7be']} />{[[20, 20], [S - 50, 20], [20, S - 50], [S - 50, S - 50]].map(([x, y], i) => <Box key={i} x={x} y={y} z={z.base + 26} w={30} d={30} h={5} c={OR} />)}
        {/* papan litar */}
        <Box x={16} y={16} z={z.pcb} w={S - 32} d={S - 32} h={9} c={['#2f9d86', '#1f7a67', '#175c4e', '#0f4338']} />
        {[40, 70, 100, 210, 240].map((q) => <path key={q} d={`M${I(q, 30, z.pcb + 9)}L${I(q, 150, z.pcb + 9)}L${I(q + 28, 178, z.pcb + 9)}L${I(q + 28, 270, z.pcb + 9)}`} stroke="#8ff0d3" strokeWidth={3} fill="none" opacity={0.8} />)}
        <path d={`M${I(70, 30, z.pcb + 9)}L${I(70, 150, z.pcb + 9)}L${I(98, 178, z.pcb + 9)}L${I(98, 270, z.pcb + 9)}`} stroke="#fff" strokeWidth={6} strokeDasharray="16 60" strokeDashoffset={-t * 76 * 5} fill="none" strokeLinecap="round" />
        <Box x={126} y={96} z={z.pcb + 9} w={76} d={76} h={14} c={['#51606f', '#33414f', '#232f3b']} /><Box x={142} y={112} z={z.pcb + 23} w={44} d={44} h={5} c={['#c9d6e2', '#93a5b5', '#6f8293']} /><Box x={40} y={220} z={z.pcb + 9} w={84} d={18} h={26} c={BL} /><Box x={40} y={246} z={z.pcb + 9} w={84} d={18} h={26} c={BL} />
        {/* kipas tergelincir ke kiri belakang */}
        <g transform={`translate(${-side * 1.5} ${side * 0.2})`} opacity={1}>
          <Box x={-34} y={40} z={z.drv} w={28} d={220} h={190} c={['#5b6b7b', '#3a4856', '#2a3642']} />
        </g>
        {/* empat cakera */}
        {[0, 1, 2, 3].map((i) => { const y = 22 + i * 66, bz = z.drv + 12 * e * wave(t, 2, i * 0.25), sl = e * i * 12; return (
          <g key={i} transform={`translate(${-sl * 0.5} ${sl * 0.3})`}><Box x={24} y={y} z={bz} w={S - 48} d={50} h={190} c={['#f4f8fc', '#cdd9e5', '#a3b5c6', '#7f95aa']} />
            <path d={P([I(S - 24, y + 5, bz + 8), I(S - 24, y + 45, bz + 8), I(S - 24, y + 45, bz + 182), I(S - 24, y + 5, bz + 182)])} fill="#33414f" /><path d={P([I(S - 24, y + 15, bz + 40), I(S - 24, y + 35, bz + 40), I(S - 24, y + 35, bz + 140), I(S - 24, y + 15, bz + 140)])} fill="#f58f32" />
            <ellipse cx={I(S - 24, y + 25, bz + 164)[0]} cy={I(S - 24, y + 25, bz + 164)[1]} rx={6} ry={8} fill={wave(t, 5 + i, i * 0.3) > -0.2 ? '#6dffb0' : '#1c6b45'} /></g>); })}
        <g>{(() => { const y = 22 + 3 * 66 + 50, bz = z.drv + 12 * e * wave(t, 2, 0.75), q = (a: number, r: number) => I(150 + Math.cos(a) * r, y, bz + 95 + Math.sin(a) * r), ring = (r: number) => P(Array.from({length: 36}, (_, i) => q((i / 36) * 6.2832, r))); const sl = e * 36; return <g transform={`translate(${-sl * 0.5} ${sl * 0.3})`}><path d={ring(78)} fill="#e9f1f8" stroke="#8ea4b9" strokeWidth={3} /><path d={ring(56)} fill="none" stroke="#a9bccd" strokeWidth={3} /><path d={ring(36)} fill="none" stroke="#a9bccd" strokeWidth={3} /><path d={`M${q(6.2832 * t * 3, 20)}L${q(6.2832 * t * 3, 74)}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" /><path d={`M${q(6.2832 * t * 3 + 3.1416, 20)}L${q(6.2832 * t * 3 + 3.1416, 74)}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" /><path d={ring(18)} fill="#f58f32" /></g>; })()}</g>
        {/* bilah kipas pada muka kiri kipas */}
        <g transform={`translate(${-side * 1.5} ${side * 0.2})`}>{(() => { const f = (a: number, r: number) => I(-6, 150 + Math.cos(a) * r, z.drv + 95 + Math.sin(a) * r); return <g><path d={P(Array.from({length: 36}, (_, i) => f((i / 36) * 6.2832, 82)))} fill="#1c262f" />{Array.from({length: 7}, (_, i) => { const a = (i / 7) * 6.2832 + 6.2832 * t * 4; return <path key={i} d={`M${f(a, 16)}Q${f(a + 0.1, 60)} ${f(a + 0.25, 76)}L${f(a + 0.75, 72)}Q${f(a + 0.6, 40)} ${f(a + 0.7, 16)}Z`} fill={i % 2 ? '#f58f32' : '#ffae5c'} />; })}<path d={P(Array.from({length: 24}, (_, i) => f((i / 24) * 6.2832, 22)))} fill="#dfe8f0" /></g>; })()}</g>
        {/* sarung */}
        <g transform={`translate(0 ${0})`}>
          <Box x={0} y={0} z={z.lid - 170 * (1 - ex) * 0} w={S} d={S} h={64} c={['#4f97e3', '#2f74c2', '#1f5797', '#17406f']} />
          <path d={P([I(20, 20, z.lid + 64), I(S - 20, 20, z.lid + 64), I(S - 20, S - 20, z.lid + 64), I(20, S - 20, z.lid + 64)])} fill="none" stroke="#a8d2fa" strokeWidth={4} />
          {Array.from({length: 6}, (_, i) => <path key={i} d={`M${I(90 + i * 24, 90, z.lid + 64)}L${I(90 + i * 24, 210, z.lid + 64)}`} stroke="#17406f" strokeWidth={9} strokeLinecap="round" />)}
          <ellipse {...ell(S, 60, z.lid + 32, 8)} fill="#6dffb0" /><path d={`M${I(40, S, z.lid + 32)}L${I(190, S, z.lid + 32)}`} stroke="#a8d2fa" strokeWidth={8} strokeLinecap="round" />
        </g>
        {/* skru */}
        {[[14, S - 14], [S - 14, S - 14], [S - 14, 14]].map(([x, y], i) => { const [a, b] = I(x, y, z.lid + 64 + 10 + 90 * e + 8 * wave(t, 2, i * 0.3) * e); return <g key={i}><path d={`M${a - 5} ${b}h10v30l-5 8l-5 -8z`} fill="#93a5b5" /><path d={`M${a - 5} ${b + 8}l10 -4M${a - 5} ${b + 16}l10 -4M${a - 5} ${b + 24}l10 -4`} stroke="#5b6b7b" strokeWidth={2.5} /><ellipse cx={a} cy={b} rx={14} ry={8} fill="#f4f8fc" stroke="#7f95aa" strokeWidth={2.5} /><path d={`M${a - 7} ${b}h14`} stroke="#5b6b7b" strokeWidth={3} /></g>; })}
      </g></svg>
    </AbsoluteFill>
  );
};
