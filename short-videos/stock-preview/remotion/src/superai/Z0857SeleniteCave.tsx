// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const r = mulberry32(61), BM = rg(26, (i) => { const L = Math.floor(i / 9), side = i % 2 ? 1 : -1; return {L, x: 960 + side * (260 + r() * 820) * (0.75 + L * 0.2), y: r() < 0.45 ? -60 : 1120, a: 0, w: (46 + r() * 60) * (0.7 + L * 0.35), len: 700 + r() * 760, sl: side * (0.25 + r() * 0.75), p: r(), d: r()}; });
/** tiang hablur selenit gergasi di gua: cahaya menyusur tiang, kabus. */
export const Z0857SeleniteCave: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 500, 1100]} s={[[0, '#dff4fb'], [0.35, '#7fb6d2'], [0.75, '#2a5378'], [1, '#0c1f38']]} />{[0, 1, 2].map((i) => <LG key={i} id={`b${i}`} s={[[0, ['#a8cfe2', '#cfe6ef', '#f2fafb'][i]], [1, ['#5b8fb0', '#7fb0c9', '#9fc9dc'][i]]]} />)}<LG id="ms" s={[[0, '#eaf8ff', 0], [1, '#eaf8ff', 0.6]]} /><RG id="g" s={[[0, '#fff4cf', 0.95], [0.25, '#ffdf9a', 0.45], [1, '#ffdf9a', 0]]} /><RG id="v" u={[960, 540, 1150]} s={[[0.45, '#061426', 0], [1, '#061426', 0.7]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 0H1920V190L1720 130L1560 230L1380 90L1180 150L980 60L760 140L560 70L380 210L190 120L0 230Z" fill="#17324f" /><path d="M0 1080V850L210 900L390 820L640 930L900 880L1180 940L1420 850L1660 910L1920 830V1080Z" fill="#1c3b5a" />
        {[0, 1, 2].map((L) => <g key={L}>{BM.filter((b) => b.L === L).map((b, i) => { const s = b.y < 0 ? 1 : -1, ex = b.x - b.sl * b.len * 0.9, ey = b.y + s * b.len * 0.92, dx = ex - b.x, dy = ey - b.y, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = -uy, ny = ux, w = b.w, P = (k, q) => [b.x + dx * k + nx * q * w, b.y + dy * k + ny * q * w], T = [ex + ux * w * 1.1, ey + uy * w * 1.1];
          return <g key={i}><path d={pl([P(0, -0.5), P(1, -0.5), T, P(1, 0.5), P(0, 0.5)])} fill="#0f2c48" opacity={0.3} transform="translate(16 20)" /><path d={pl([P(0, -0.5), P(0.98, -0.5), T, P(1, -0.12), P(0, -0.12)])} fill={['#7fb0cb', '#a5cfe0', '#cfe9f2'][L]} /><path d={pl([P(0, -0.12), P(1, -0.12), T, P(1, 0.26), P(0, 0.26)])} fill={['#b5d8e6', '#dbeef4', '#fbfefe'][L]} /><path d={pl([P(0, 0.26), P(1, 0.26), T, P(0.97, 0.5), P(0, 0.5)])} fill={['#4f84a6', '#6fa4c1', '#8fbdd3'][L]} />
            {rg(5, (j) => <path key={j} d={pl([P(0.08 + j * 0.17, -0.4 + hs(j, i) * 0.6), P(0.2 + j * 0.17, -0.4 + hs(j, i) * 0.6)], 0)} stroke="#fff" strokeWidth={2.5} opacity={0.5} />)}
            {(() => { const k = fr(t + b.p) * 1.5 - 0.25, A = P(k - 0.22, 0), B = P(k + 0.22, 0), id = `q${L}-${i}`; return <g><LG id={id} u={[A[0], A[1], B[0], B[1]]} s={[[0, '#fff6d0', 0], [0.5, '#fffbe6', 0.95], [1, '#fff6d0', 0]]} /><path d={pl([P(0, -0.5), P(1, -0.5), T, P(1, 0.5), P(0, 0.5)])} fill={`url(#${id})`} /></g>; })()}<path d={pl([P(0, -0.12), P(1, -0.12), T], 0)} stroke="#fff" strokeWidth={3} fill="none" opacity={0.75} /></g>; })}
          {rg(5, (i) => <ellipse key={i} cx={fr(i / 5 + L * 0.13 + t * (L % 2 ? 1 : -1)) * 2900 - 500} cy={930 + L * 50 + (i % 2) * 24} rx={430} ry={70 + L * 14} fill="#eaf8ff" opacity={0.13} />)}</g>)}
        <rect y={760} width={W} height={320} fill="url(#ms)" opacity={0.55} /><rect width={W} height={H} fill="url(#v)" />
        <g transform={`translate(${960 + 120 * wave(t, 1)} ${700 + 26 * wave(t, 2)})`}><circle r={210} fill="url(#g)" /><ellipse rx={36} ry={25} fill="#22384f" /><ellipse cy={-5} rx={36} ry={18} fill="#4d6b86" /><circle cy={6} r={12} fill="#fff6d8" /><path d="M-36-10h-30M36-10h30" stroke="#22384f" strokeWidth={6} />{[-66, 66].map((x) => <ellipse key={x} cx={x} cy={-15} rx={28 * Math.abs(Math.cos(TAU * t * 30)) + 6} ry={4} fill="#cfe6f2" opacity={0.8} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
