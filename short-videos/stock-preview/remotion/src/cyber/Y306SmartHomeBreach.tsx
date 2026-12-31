import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Rumah pintar isometrik tanpa bumbung: penceroboh merah melompat dari bilik ke bilik melalui peranti. */
const S = 68, OX = 1215, OY = 330;
const p = (x: number, y: number, z = 0) => `${(OX + (x - y) * S * 0.866).toFixed(1)} ${(OY + (x + y) * S * 0.5 - z * S).toFixed(1)}`;
const xy = (x: number, y: number, z = 0) => [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z * S];
const F = (q: string[]) => 'M' + q.join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z = 0, w, d, h, c}) => (
  <g><path d={F([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={c[1]} /><path d={F([p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)])} fill={c[2]} /><path d={F([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={c[0]} /></g>
);
const WOOD: [string, string, string] = ['#d99a66', '#b8774a', '#935a38'], WHITE: [string, string, string] = ['#f7f4ff', '#c9c6e6', '#a29ecb'], DARK: [string, string, string] = ['#4b4d86', '#33356a', '#262853'], TEAL: [string, string, string] = ['#54c6bf', '#349b9c', '#247a80'], PINK: [string, string, string] = ['#ff9eb0', '#dd7390', '#b45576'], WALL: [string, string, string] = ['#e9e6ff', '#b9b5e2', '#8f8bc4'];
// bilik: x,y,w,d, fasa serangan, peranti
const ROOMS = [{x: 0, y: 0, w: 4, d: 3.6, k: 0.16, dv: [0.5, 1.9, 1.5]}, {x: 4.2, y: 0, w: 3.8, d: 3.6, k: 0.36, dv: [7.4, 0.5, 1.9]}, {x: 0, y: 3.8, w: 4, d: 3.8, k: 0.56, dv: [0.5, 5.2, 1.4]}, {x: 4.2, y: 3.8, w: 3.8, d: 3.8, k: 0.76, dv: [6.7, 4.4, 1.2]}];
const FLOORS = ['#f0c48b', '#dfe3f7', '#c9b3ea', '#a9d9d2'];
const Bush: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => { const [a, b] = xy(x, y); return <g transform={`translate(${a + wave(t, 2, x * 0.1) * 2} ${b}) scale(${s})`}><ellipse cy={6} rx={46} ry={18} fill="#0b2140" opacity={0.35} /><circle cy={-26} r={36} fill="#2f8f77" /><circle cx={-22} cy={-12} r={25} fill="#267a68" /><circle cx={16} cy={-38} r={22} fill="#4db893" /></g>; };

export const Y306SmartHomeBreach: React.FC = () => {
  const t = useT(), red = ROOMS.map((r) => Math.min(1, pulse(t, r.k, 0.13) * 1.25));
  const wall = (x: number, y: number, w: number, d: number) => <Box x={x} y={y} w={w} d={d} h={2.1} c={WALL} />;
  const Light: React.FC<{i: number}> = ({i}) => { const r = ROOMS[i]; return <><path d={F([p(r.x, r.y), p(r.x + r.w, r.y), p(r.x + r.w, r.y + r.d), p(r.x, r.y + r.d)])} fill={FLOORS[i]} /><path d={F([p(r.x, r.y), p(r.x + r.w, r.y), p(r.x + r.w, r.y + r.d), p(r.x, r.y + r.d)])} fill="#ff2747" opacity={red[i] * (0.72 + 0.12 * wave(t, 12))} />{[1, 2, 3].map((k) => <path key={k} d={`M${p(r.x + (r.w * k) / 4, r.y)}L${p(r.x + (r.w * k) / 4, r.y + r.d)}`} stroke="#5b4a86" strokeWidth={1.5} opacity={0.2} />)}</>; };
  const Dev: React.FC<{i: number}> = ({i}) => { const [x, y] = xy(...(ROOMS[i].dv as [number, number, number])), c = red[i] > 0.4 ? '#ff2747' : '#48f0c0'; return <g>{[0, 1].map((q) => { const k = (t * 4 + q / 2 + i * 0.2) % 1; return <ellipse key={q} cx={x} cy={y} rx={14 + k * 58} ry={(14 + k * 58) * 0.58} fill="none" stroke={c} strokeWidth={5} opacity={Math.sin(Math.PI * k) * 0.85} />; })}<circle cx={x} cy={y} r={10} fill={c} /><circle cx={x} cy={y} r={4} fill="#fff" /></g>; };
  const path = [[-3.4, 1.9, 0], [0.5, 1.9, 1.5], [7.4, 0.5, 1.9], [0.5, 5.2, 1.4], [6.7, 4.4, 1.2], [11, 6, 0]].map((q) => xy(q[0], q[1], q[2])), times = [0.02, 0.16, 0.36, 0.56, 0.76, 0.93];
  let seg = 0; while (seg < 4 && t > times[seg + 1]) seg++;
  const f = Math.min(1, Math.max(0, (t - times[seg]) / (times[seg + 1] - times[seg]))), hold = Math.max(0, (f - 0.45) / 0.55), e = hold * hold * (3 - 2 * hold), A = path[seg], B = path[seg + 1];
  const bx = A[0] + (B[0] - A[0]) * e, by = A[1] + (B[1] - A[1]) * e - Math.sin(Math.PI * e) * 150, vis = Math.min(1, Math.max(0, (t - 0.02) * 25), Math.max(0, (0.95 - t) * 25));
  return (
    <AbsoluteFill style={{background: '#1a2358'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.65" cy="0.5" r="0.8"><stop offset="0" stopColor="#4156a8" /><stop offset="0.6" stopColor="#263274" /><stop offset="1" stopColor="#141a45" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ff2747" stopOpacity="0.8" /><stop offset="1" stopColor="#ff2747" stopOpacity="0" /></radialGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3f9d80" /><stop offset="1" stopColor="#236a68" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % W} cy={(i * 211) % H} r={1.5 + (i % 3)} fill="#b9c8ff" opacity={0.25 + 0.2 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        <path d={F([p(-2.6, -2, -0.9), p(10.4, -2, -0.9), p(10.4, 9.8, -0.9), p(-2.6, 9.8, -0.9)])} fill="#0d1236" opacity={0.6} transform="translate(0 46)" />
        <Box x={-2} y={-1.4} z={-0.8} w={11.8} d={10.4} h={0.8} c={['url(#gr)', '#7a4f45', '#5c3a3c']} /><Box x={-2} y={-1.4} z={-0.14} w={11.8} d={10.4} h={0.14} c={['url(#gr)', '#2c7d68', '#1f5f56']} />
        <path d={F([p(5, 7.8), p(6.8, 7.8), p(6.8, 9), p(5, 9)])} fill="#cfd3ee" />
        <Bush x={-1.3} y={0} s={0.8} t={t} /><Bush x={-1.2} y={3.2} s={1} t={t} /><Bush x={-1.3} y={6} s={0.7} t={t} />
        <Box x={-0.2} y={-0.2} w={8.4} d={8} h={0.06} c={['#8f8bc4', '#6d69a8', '#57538f']} />
        {/* bilik belakang kiri: ruang tamu */}
        <Light i={0} />{wall(-0.2, -0.2, 8.4, 0.2)}{wall(-0.2, 0, 0.2, 7.8)}
        <Box x={0.05} y={0.9} z={0.9} w={0.08} d={1.9} h={1} c={['#22244d', '#22244d', red[0] > 0.4 ? '#ff5b70' : '#5fc7ff']} /><Box x={0.1} y={0.7} w={0.6} d={2.3} h={0.5} c={WOOD} />
        <Box x={2.6} y={0.7} w={1} d={2.3} h={0.45} c={TEAL} /><Box x={3.4} y={0.7} w={0.3} d={2.3} h={0.95} c={TEAL} /><Box x={1.4} y={1.3} w={0.8} d={1.1} h={0.35} c={WOOD} /><Dev i={0} />
        <Light i={1} />{wall(4, 0, 0.2, 1.4)}
        <Box x={4.4} y={0.05} w={2.4} d={0.8} h={0.9} c={WHITE} /><Box x={6.9} y={0.05} w={1} d={0.9} h={1.9} c={WHITE} /><Box x={5} y={0.1} z={0.9} w={0.6} d={0.4} h={0.3} c={DARK} /><Box x={5.2} y={1.9} w={1.8} d={0.9} h={0.75} c={WOOD} /><Box x={5.6} y={2.1} z={0.75} w={0.3} d={0.3} h={0.25} c={PINK} /><Dev i={1} />
        {wall(4, 2.6, 0.2, 1)}{wall(0, 3.6, 2.4, 0.2)}
        <Light i={2} />{wall(3.4, 3.6, 2, 0.2)}{wall(6.6, 3.6, 1.4, 0.2)}
        <Box x={0.05} y={4.8} w={0.7} d={0.8} h={0.6} c={WOOD} /><Box x={0.3} y={5.9} w={2.6} d={1.6} h={0.45} c={WHITE} /><Box x={0.1} y={5.9} w={0.25} d={1.6} h={1.1} c={WOOD} /><Box x={1.3} y={5.9} z={0.45} w={1.6} d={1.6} h={0.12} c={PINK} /><Box x={0.4} y={6.1} z={0.45} w={0.6} d={1.1} h={0.18} c={WHITE} /><Box x={0.25} y={5} z={0.6} w={0.25} d={0.3} h={0.6} c={DARK} /><Dev i={2} />
        {wall(4, 3.8, 0.2, 1.4)}
        <Light i={3} /><Box x={5.6} y={4.1} w={2.1} d={0.9} h={0.7} c={WOOD} /><Box x={6.3} y={4.2} z={0.7} w={0.9} d={0.12} h={0.65} c={DARK} /><path d={F([p(6.38, 4.33, 0.78), p(7.12, 4.33, 0.78), p(7.12, 4.33, 1.28), p(6.38, 4.33, 1.28)])} fill={red[3] > 0.4 ? '#ff5b70' : '#7fe0ff'} /><Box x={6.4} y={5.5} w={0.7} d={0.7} h={0.5} c={PINK} /><Box x={4.5} y={6.3} w={0.8} d={1} h={1.3} c={TEAL} /><Dev i={3} />
        {wall(4, 6.2, 0.2, 1.4)}
        <Box x={-0.2} y={7.6} w={5} d={0.2} h={0.5} c={WALL} /><Box x={6.9} y={7.6} w={1.3} d={0.2} h={0.5} c={WALL} /><Box x={8} y={0} w={0.2} d={7.8} h={0.5} c={WALL} />
        <Bush x={9} y={0.4} s={0.9} t={t} /><Bush x={9.1} y={4} s={0.75} t={t} /><Bush x={3} y={8.5} s={0.8} t={t} /><Bush x={8.7} y={8.3} s={1} t={t} />
        {/* penceroboh */}
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={bx - (B[0] - A[0]) * 0.018 * i * Math.sin(Math.PI * e)} cy={by - Math.abs(Math.sin(Math.PI * e)) * -i * 5} r={13 - i * 1.2} fill="#ff2747" opacity={vis * (0.5 - i * 0.05)} />)}
        <g transform={`translate(${bx} ${by}) scale(${vis})`}><circle r={74} fill="url(#gl)" /><path d="M0 -26L23 -13V13L0 26L-23 13V-13Z" fill="#ff2747" stroke="#ffd3d9" strokeWidth={4} transform={`rotate(${t * 720})`} /><circle r={7} fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
