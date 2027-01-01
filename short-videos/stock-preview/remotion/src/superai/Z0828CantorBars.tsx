// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const LV = (() => { let L = [[0, 1]]; const o = [L]; for (let i = 0; i < 6; i++) { L = L.flatMap(([a, w]) => [[a, w / 3], [a + 2 * w / 3, w / 3]]); o.push(L); } return o; })(), X = 110, BW = 1120, YS = [110, 262, 400, 526, 642, 750, 850], HS = [118, 104, 92, 82, 74, 66, 58];
/** palang membelah tiga menjadi habuk Cantor: palang terbahagi turun. */
export const Z0828CantorBars: React.FC = () => {
  const t = useT();
  const o = (0.5 - 0.5 * Math.cos(TAU * t)) * 7.4 - 0.5;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f4efe4" /><rect x={1400} width={520} height={H} fill="#ece5d6" />
        {rg(4, (i) => <path key={i} d={`M${X + i * BW / 3} 60V1020`} stroke="#1b1a1a" strokeWidth={2} opacity={0.14} />)}
        {LV.map((L, i) => { const e = i ? ss(i - 1, i + 0.15, o) : 1, s = i ? ss(i - 0.55, i + 0.15, o) : 1; return e > 0.001 && L.map(([a, w], j) => { const par = i ? LV[i - 1][j >> 1] : [0, 1], x0 = X + par[0] * BW + (j % 2) * par[1] * BW / 2, w0 = par[1] * BW / 2, x = lp(x0, X + a * BW, s), ww = lp(w0, w * BW, s), y = i ? lp(YS[i - 1] + HS[i - 1] - HS[i], YS[i], e) : YS[0]; return <rect key={`${i}-${j}`} x={x} y={y} width={ww + 0.3} height={HS[i]} fill={i === 6 ? '#1b1a1a' : mix('#e0301e', '#8f1410', i / 6)} />; }); }).reverse()}
        {LV[6].map(([a, w], j) => { const k = fr(t * 2 + hs(j, 3)), v = ss(5.4, 6.4, o); return v > 0 && <rect key={j} x={X + a * BW + 30 * k * (hs(j, 5) - 0.5)} y={910 + 130 * k} width={5} height={5} fill="#1b1a1a" opacity={v * Math.sin(Math.PI * k)} />; })}
        <circle cx={1660} cy={820} r={130} fill="#e0301e" /><path d={`M1660 820V690A130 130 0 ${o > 3.2 ? 1 : 0} 1 ${1660 + 130 * Math.sin(TAU * cl((o + 0.5) / 7.4, 0.001, 0.999))} ${820 - 130 * Math.cos(TAU * cl((o + 0.5) / 7.4, 0.001, 0.999))}Z`} fill="#1b1a1a" />
      </svg>
    </AbsoluteFill>
  );
};
