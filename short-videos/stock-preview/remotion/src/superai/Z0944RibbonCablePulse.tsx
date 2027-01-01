// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const NC = 12, CO = ['#8a4a2a', '#e23a36', '#f5822a', '#f7c82e', '#3fb55a', '#2f7ee0', '#8b55d0', '#9aa0aa', '#f2f0ea', '#3a3f4a', '#e85a9a', '#25b8b0'];
const CP = (() => { const P = [[-80, 300], [360, 250], [760, 360], [860, 660], [1120, 850], [1440, 700], [1560, 380], [1980, 300]], O = []; for (let i = 0; i < P.length - 1; i++) { const g = (k) => P[Math.max(0, Math.min(P.length - 1, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; for (let j = 0; j < 26; j++) { const u = j / 26, f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3); O.push([f(0), f(1)]); } } O.push(P[P.length - 1]); return O; })();
const NM = CP.map((p, i) => { const a = CP[Math.max(0, i - 1)], b = CP[Math.min(CP.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), WR = rg(NC, (k) => pl(CP.map((p, i) => [p[0] + NM[i][0] * (k - 5.5) * 22, p[1] + NM[i][1] * (k - 5.5) * 22]), 0));
/** kabel reben pelangi dengan denyut data: denyut berlari ikut lenturan. */
export const Z0944RibbonCablePulse: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#2b3038'], [0.5, '#1c2027'], [1, '#101318']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g stroke="#3b424d" strokeWidth={5} fill="none" opacity={0.6}>{rg(16, (i) => <path key={i} d={`M${i * 130 - 40} ${-20}v${120 + (i % 4) * 60}l${50 + (i % 3) * 26} ${50 + (i % 3) * 26}v${300 + (i % 5) * 70}l-60 60V1100`} />)}</g>{rg(60, (i) => <circle key={i} cx={hs(i, 1) * W} cy={hs(i, 2) * H} r={9} fill="#14171c" stroke="#4b5462" strokeWidth={5} />)}{[[180, 760, 300, 190], [1180, 120, 230, 230], [1640, 800, 210, 170]].map(([x, y, w, h], i) => <g key={i}>{rg(Math.floor(w / 24), (j) => <path key={j} d={`M${x + 14 + j * 24} ${y - 16}v${h + 32}`} stroke="#8a93a0" strokeWidth={7} />)}<rect x={x} y={y} width={w} height={h} rx={10} fill="#0c0e12" /><rect x={x} y={y} width={w} height={9} rx={4} fill="#333a45" /><circle cx={x + 24} cy={y + 30} r={8} fill="#333a45" /><rect x={x + 44} y={y + h - 50} width={w * 0.5} height={9} rx={4} fill="#333a45" /></g>)}
        <g fill="none"><path d={WR[6]} stroke="#000" strokeWidth={278} opacity={0.18} transform="translate(22 42)" /><path d={WR[6]} stroke="#000" strokeWidth={268} opacity={0.3} transform="translate(10 20)" />
          {WR.map((d, k) => <g key={k}><path d={d} stroke={mix(CO[k], '#000000', 0.42)} strokeWidth={23} /><path d={d} stroke={CO[k]} strokeWidth={16} /><path d={d} stroke="#fff" strokeWidth={3.4} opacity={0.4} transform="translate(-1.5 -4)" /></g>)}
          {WR.map((d, k) => { const P = [820, 1230, 615, 984, 820, 1230, 1640, 615, 984, 820, 1230, 615][k], n = [3, 2, 4, 3, 2, 3, 2, 4, 2, 3, 2, 4][k], dir = k % 4 === 3 ? -1 : 1, of = -dir * t * P * n + hs(k, 3) * P; return <g key={k} strokeLinecap="round"><path d={d} stroke={mix(CO[k], '#ffffff', 0.5)} strokeWidth={30} opacity={0.28} strokeDasharray={`90 ${P - 90}`} strokeDashoffset={of} /><path d={d} stroke="#fff" strokeWidth={9} strokeDasharray={`60 ${P - 60}`} strokeDashoffset={of - 15} /></g>; })}</g>
        {[[CP[20], NM[20], 0]].map(([p, n], i) => { const a = Math.atan2(n[1], n[0]) * 57.3 - 90; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${a})`}><rect x={-44} y={-160} width={96} height={328} rx={14} fill="#000" opacity={0.35} transform="translate(10 16)" /><rect x={-48} y={-162} width={96} height={324} rx={14} fill="#1b1e24" /><rect x={-48} y={-162} width={96} height={12} rx={6} fill="#4b5462" /><rect x={-26} y={-140} width={52} height={280} rx={8} fill="#0c0e12" />{rg(12, (k) => <rect key={k} x={-16} y={-132 + k * 22} width={32} height={11} rx={4} fill="#e0b65c" opacity={0.55 + 0.45 * Math.pow(0.5 + 0.5 * wave(t, 4, hs(k, 7)), 3)} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
