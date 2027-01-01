// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const N = 8, O = [960, 520], GR = rg(N * N, (i) => [i % N, Math.floor(i / N)]).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
/** kekisi hablur berdetik berselang: hablur terbalik berselang-seli. */
export const Z0838TimeCrystal: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#123b6e'], [1, '#07182f']]} /><RG id="g" s={[[0, '#ffe29a', 0.75], [1, '#ffe29a', 0]]} /><LG id="fl" s={[[0, '#2a65a5', 0.5], [1, '#2a65a5', 0.12]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={`M${O[0]} ${O[1] - 360}L${O[0] + 900} ${O[1] + 120}L${O[0]} ${O[1] + 600}L${O[0] - 900} ${O[1] + 120}Z`} fill="url(#fl)" stroke="#6fb0ea" strokeWidth={3} strokeOpacity={0.5} />
        {GR.map(([i, j], n) => { if (i > j || true) { if (i + 1 < N) { const a = [O[0] + (i - j) * 98, O[1] - 300 + (i + j) * 55]; return <path key={`l${n}`} d={`M${a[0]} ${a[1] + 62}l98 55M${a[0]} ${a[1] + 62}l-98 55`} stroke="#8cc6f5" strokeWidth={3} opacity={0.35} />; } } return null; })}
        {GR.map(([i, j], n) => { const x = O[0] + (i - j) * 98, y = O[1] - 300 + (i + j) * 55, A = (i + j) % 2, d = Math.hypot(i - 3.5, j - 3.5) * 0.03, u = fr(t * 3 - d + A * 0.5 + 0.2) * 2, f = Math.floor(u), e = ss(0.0, 0.8, u - f), ph = (f + e) * Math.PI, cs = Math.cos(ph), up = cs, gold = 0.5 + 0.5 * cs, hh = 92 * Math.max(0.22, Math.abs(cs)), by = y - 52 - 26 * up, w = 46, c1 = mix('#8fd6ff', '#ffe08c', gold), c2 = mix('#3c8fd6', '#eba43a', gold), c3 = mix('#1f5aa6', '#b8661c', gold), c4 = mix('#14407e', '#8a4210', gold);
          return <g key={n}><ellipse cx={x} cy={y + 62} rx={34 - 8 * up} ry={17 - 4 * up} fill="#020a18" opacity={0.45} />{gold > 0.4 && <circle cx={x} cy={by} r={95} fill="url(#g)" opacity={(gold - 0.4) * 0.8} />}<g strokeLinejoin="round" strokeWidth={1}><path d={`M${x} ${by - hh}L${x - w} ${by}L${x} ${by + 20}Z`} fill={c1} stroke={c1} /><path d={`M${x} ${by - hh}L${x + w} ${by}L${x} ${by + 20}Z`} fill={c2} stroke={c2} /><path d={`M${x} ${by + hh}L${x - w} ${by}L${x} ${by + 20}Z`} fill={c3} stroke={c3} /><path d={`M${x} ${by + hh}L${x + w} ${by}L${x} ${by + 20}Z`} fill={c4} stroke={c4} /></g><path d={`M${x} ${by - hh}L${x - w} ${by}L${x} ${by + 20}`} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
