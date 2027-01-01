// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const LR = rg(6, (k) => { const r = mulberry32(k * 17 + 3), n = 84, q = [0.3, 0.42, 0.55, 0.7, 0.86, 1.06][k], P = rg(n, (i) => { const a = i / n * TAU, up = Math.sin(a) < -0.35, j = up && i % 3 === 0 ? -0.05 - 0.15 * r() : 0.03 * r() + 0.05 * Math.sin(a * 3 + k * 2) + 0.03 * Math.sin(a * 7 + k); return [960 + 1010 * (q + j * 0.6) * Math.cos(a), 560 + 590 * (q + j) * Math.sin(a) + (Math.sin(a) > 0.5 ? -40 * q : 0)]; }); return pl(P); });
const CO = [['#bfeaf8', '#7cc4e6'], ['#8fd2ee', '#4f9fd0'], ['#5fb0dc', '#2f7ab4'], ['#3a86be', '#1f5890'], ['#22608f', '#123c68'], ['#123c62', '#081f3c']];
/** orb terapung menerangi gua ais: orb naik turun, cahaya dinding berubah. */
export const Z0894IceCaveOrb: React.FC = () => {
  const t = useT();
  const ox = 960 + 150 * wave(t, 1), oy = 590 + 46 * wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{CO.map((c, i) => <RG key={i} id={`c${i}`} u={[ox, oy, 380 + i * 190]} s={[[0, '#ffd9a0'], [0.3, mix(c[0], '#ffcf96', 0.4 - i * 0.03)], [0.7, c[0]], [1, c[1]]]} />)}<RG id="g" s={[[0, '#fff4d0', 1], [0.15, '#ffd27a', 0.8], [0.45, '#ff9e3c', 0.28], [1, '#ff9e3c', 0]]} /><LG id="fa" s={[[0, '#e6f8ff'], [1, '#a9dcf2']]} /></defs>
        <rect width={W} height={H} fill="url(#fa)" /><circle cx={960} cy={520} r={320} fill="#fff" opacity={0.5} />
        {CO.map((c, i) => { const p = (i - 1) * 0.14, dx = -(ox - 960) * p * 0.5, dy = -(oy - 590) * p * 0.6, big = 'M-400-400H2320V1480H-400Z'; return <g key={i} transform={`translate(${dx} ${dy})`}>{i === 2 && <g transform={`translate(${-dx} ${-dy})`}><ellipse cx={ox} cy={890} rx={260} ry={34} fill="#ffd9a0" opacity={0.4} /></g>}<path d={big + LR[i]} fillRule="evenodd" fill="#04203c" opacity={0.18} transform="translate(0 18)" /><path d={big + LR[i]} fillRule="evenodd" fill={`url(#c${i})`} /><path d={LR[i]} fill="none" stroke="#fff" strokeWidth={5 - i * 0.4} opacity={0.6 - i * 0.08} strokeLinejoin="round" />
          {rg(16, (j) => { const a = j / 16 * TAU + i, q = [0.38, 0.5, 0.64, 0.8, 0.98, 1.16][i], x = 960 + 1010 * q * Math.cos(a), y = 560 + 590 * q * Math.sin(a), l = 60 + 60 * hs(i, j); return <path key={j} d={`M${x} ${y}l${l * Math.cos(a + 1.2)} ${l * Math.sin(a + 1.2)}l${l * 0.5 * Math.cos(a)} ${l * 0.5 * Math.sin(a)}Z`} fill="#fff" opacity={0.1 + 0.08 * wave(t, 1, hs(j, i))} />; })}
          {i === 2 && <g transform={`translate(${-dx} ${-dy})`}><circle cx={ox} cy={oy} r={330 + 16 * wave(t, 3)} fill="url(#g)" /><circle cx={ox} cy={oy} r={42} fill="#fffbe8" /><circle cx={ox} cy={oy} r={62} fill="none" stroke="#fff0c0" strokeWidth={4} opacity={0.8} /><ellipse cx={ox} cy={oy} rx={88} ry={22} fill="none" stroke="#fff0c0" strokeWidth={4} transform={`rotate(${t * 360} ${ox} ${oy})`} /></g>}</g>; })}
        {rg(46, (i) => { const k = fr(t * (1 + (i % 2)) + hs(i, 1)), x = hs(i, 2) * W + 40 * wave(t, 1, hs(i, 3)), y = -20 + 1120 * k; return <circle key={i} cx={x} cy={y} r={2 + 4 * hs(i, 4)} fill="#fff" opacity={0.75 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
