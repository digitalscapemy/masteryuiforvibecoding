// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** baris teks palsu membesar mengikut peluncur | bar membesar, susun atur mengalir | halaman | depan | poster swiss | merah, putih | kanan */
export const U0460ScalingLines: React.FC = () => {
  const t = useT();
  const k = ss(0.08, 0.42, t) - ss(0.58, 0.92, t), s = mx(1, 2.5, k), X = 150, w = 900; let y = 150; const ws = [1, 0.86, 0.94, 0.7, 0.9, 0.98, 0.55, 0.88, 0.8, 0.96, 0.62, 0.9, 0.84, 0.5];
  const rows = []; rows.push([y, 0.62, 58 * (1 + 0.35 * k), '#e0281c']); y += 58 * (1 + 0.35 * k) + 34; ws.forEach((u, i) => { const h = 17 * s; rows.push([y, u, h, '#17171a']); y += h + 20 * mx(1, 1.9, k) + ([3, 6, 10].includes(i) ? 22 : 0); });
  return (
    <AbsoluteFill style={{background: '#f6f4ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="pg"><rect x={X - 60} y={80} width={w + 120} height={920} /></clipPath></defs>
        <rect width={W} height={H} fill="#e0281c" /><rect x={X - 60} y={80} width={w + 120} height={920} fill="#8f130b" opacity={0.5} transform="translate(22 24)" /><rect x={X - 60} y={80} width={w + 120} height={920} fill="#f6f4ef" />
        <g clipPath="url(#pg)">{rows.map(([yy, u, h, c], i) => <rect key={i} x={X} y={yy} width={w * u} height={h} fill={c} />)}<rect x={X - 60} y={900} width={w + 120} height={100} fill="#f6f4ef" /><path d={`M${X} 930H${X + w}`} stroke="#17171a" strokeWidth={6} /></g>
        <g transform="translate(1530 560)"><rect x={-5} y={-330} width={10} height={660} fill="#fff" opacity={0.5} />{A(7, (i) => <rect key={i} x={-34} y={-334 + i * 110} width={68} height={8} fill="#fff" opacity={0.5} />)}<rect x={-5} y={330 - 660 * k} width={10} height={660 * k} fill="#fff" /><circle cy={330 - 660 * k} r={70} fill="#fff" /><circle cy={330 - 660 * k} r={mx(14, 46, k)} fill="#17171a" /></g>
        <rect x={1700} y={226} width={120} height={28} fill="#fff" /><rect x={1700} y={884} width={44} height={11} fill="#fff" />
      </svg>
    </AbsoluteFill>
  );
};
