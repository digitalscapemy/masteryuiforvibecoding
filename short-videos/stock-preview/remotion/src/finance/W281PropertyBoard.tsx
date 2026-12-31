import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pelan bandar pesisir dari atas: bendera lot bertukar hijau ke merah, rumah kayu diangkat satu demi satu lalu dikembalikan. */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * u)).join(',')})`; };
const TAU = Math.PI * 2;
type P = [number, number];
/** satah bandar melengkung: u,v dalam unit lot */
const at = (u: number, v: number): P => {
  const x = 560 + u * 132 + Math.sin(v * 0.5 + 0.6) * 46, y = -150 + v * 122 + Math.sin(u * 0.42) * 58;
  const a = -0.2, dx = x - 1200, dy = y - 540;
  return [1200 + dx * Math.cos(a) - dy * Math.sin(a), 540 + dx * Math.sin(a) + dy * Math.cos(a)];
};
const coast = (y: number) => 640 + Math.sin(y / 210) * 70 + Math.sin(y / 83 + 1) * 22;
const poly = (p: P[]) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
type Lot = {d: string; c: P; a: number; g: string; park: boolean; ph: number; roof: number; s: number; trees: P[]; f: P};
const LAND = ['#dfe3b4', '#e9ddb0', '#d3dfb6', '#efe3c2', '#d9d8a6'];
const ROOFS = [['#d89a5c', '#b97a3f'], ['#c98350', '#a6643a'], ['#e3b274', '#c39052'], ['#b9774a', '#955a35']];
const LOTS: Lot[] = (() => {
  const r = mulberry32(281), o: Lot[] = [];
  for (let bu = -1; bu < 6; bu++) for (let bv = -1; bv < 5; bv++) {
    const w = 2, U = bu * 2.42, V = bv * 2.5, cut = 0.86 + r() * 0.28;
    const us = [0, cut, w], park = r() < 0.13;
    if (park) {
      const c = at(U + 1, V + 1);
      const trees = Array.from({length: 9}, () => at(U + 0.25 + r() * 1.5, V + 0.25 + r() * 1.5));
      if (c[0] > coast(c[1]) + 150) o.push({d: poly([at(U, V), at(U + 1, V), at(U + 2, V), at(U + 2, V + 1), at(U + 2, V + 2), at(U + 1, V + 2), at(U, V + 2), at(U, V + 1)]), c, a: 0, g: '#a9cf8c', park: true, ph: 0, roof: 0, s: 1, trees, f: c});
      continue;
    }
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const e = 0.03, a = U + us[i] + e, b = U + us[i + 1] - e, c0 = V + j + e, d0 = V + j + 1 - e;
      const c = at((a + b) / 2, (c0 + d0) / 2), q = at((a + b) / 2 + 0.2, (c0 + d0) / 2);
      if (c[0] < coast(c[1]) + 105) continue;
      const k = Math.floor(r() * 9);
      o.push({d: poly([at(a, c0), at(b, c0), at(b, d0), at(a, d0)]), c: at((a + b) / 2 - 0.06, (c0 + d0) / 2 + 0.06), a: (Math.atan2(q[1] - c[1], q[0] - c[0]) * 180) / Math.PI + (j ? 180 : 0), g: LAND[k % 5], park: false,
        ph: fr(((c[0] - 600) * 0.75 + (c[1]) * 0.5) / 1500 + r() * 0.16), roof: k % 4, s: 0.86 + r() * 0.16, trees: [at(a + 0.13, d0 - 0.13)], f: at(b - 0.2, c0 + 0.3)});
    }
  }
  return o;
})();
const road = (pts: P[]) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
const line = (f: (k: number) => P) => road(Array.from({length: 41}, (_, k) => f(k)));
const ROADS = [...[-1, 0, 1, 2, 3, 4, 5].map((b) => line((k) => at(b * 2.42 - 0.21, -3 + k * 0.4))), ...[-1, 0, 1, 2, 3, 4].map((b) => line((k) => at(-3 + k * 0.45, b * 2.5 - 0.25)))];
const shore = (off: number) => { let d = `M-60 -60L${coast(-60) + off} -60`; for (let y = -40; y <= H + 60; y += 20) d += `L${(coast(y) + off).toFixed(1)} ${y}`; return d + `L-60 ${H + 60}Z`; };

const House: React.FC<{r: number}> = ({r}) => { const [a, b] = ROOFS[r]; return <g>
  <path d="M-40 -27H40V0H-40Z" fill={a} /><path d="M-40 0H40V27H-40Z" fill={b} />
  <path d="M-40 -18H40M-40 -9H40" stroke="#fff" strokeWidth={1.5} opacity={0.22} /><path d="M-40 9H40M-40 18H40" stroke="#4a2812" strokeWidth={1.5} opacity={0.25} />
  <path d="M-40 0H40" stroke="#ffe9c8" strokeWidth={4} opacity={0.85} /><path d="M14 -21h13v13h-13z" fill="#7a4a2a" /><path d="M17 -18h7v7h-7z" fill="#3a2010" />
</g>; };

export const W281PropertyBoard: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f6efdd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#7fb9c9" /><stop offset="1" stopColor="#a9d6da" /></linearGradient>
          <radialGradient id="vg" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#3a2a18" stopOpacity={0} /><stop offset="1" stopColor="#3a2a18" stopOpacity={0.32} /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#cfc7b2" />
        {ROADS.map((d, i) => <path key={i} d={d} stroke="#faf6ea" strokeWidth={42} fill="none" />)}
        {ROADS.map((d, i) => <path key={i} d={d} stroke="#c9bf9f" strokeWidth={3} strokeDasharray="16 14" strokeDashoffset={(i % 2 ? 1 : -1) * t * 150} fill="none" />)}
        {LOTS.map((l, i) => {
          const c = fr(t - l.ph), red = ss(0.3, 0.36, c) * (1 - ss(0.9, 0.96, c));
          return <g key={i}><path d={l.d} fill={l.park ? l.g : mix(l.g, '#e8a08a', red * 0.75)} stroke="#8d8466" strokeWidth={2.5} strokeLinejoin="round" />
            {l.trees.map(([x, y], k) => <g key={k}><circle cx={x + 5} cy={y + 7} r={l.park ? 17 : 11} fill="#3a4a20" opacity={0.25} /><circle cx={x} cy={y} r={l.park ? 17 : 11} fill="#6fa35a" /><circle cx={x - 4} cy={y - 4} r={l.park ? 9 : 6} fill="#93c274" /></g>)}</g>;
        })}
        <path d={shore(26)} fill="#f0dfb2" /><path d={shore(0)} fill="url(#sea)" />
        {[0, 1, 2, 3].map((k) => { const u = fr(t * 2 + k / 4); return <path key={k} d={shore(-150 * (1 - u))} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5 * Math.sin(u * Math.PI)} />; })}
        {LOTS.map((l, i) => {
          if (l.park) return null;
          const c = fr(t - l.ph), up = ss(0.4, 0.54, c) * (1 - ss(0.78, 0.9, c)), op = 1 - ss(0.55, 1, up), k = l.s * (1 + up * 0.9);
          return <g key={i}>
            <path transform={`translate(${l.c[0]} ${l.c[1]}) rotate(${l.a}) scale(${l.s})`} d="M-40 -27H40V27H-40Z" fill="none" stroke="#8a4a38" strokeWidth={3} strokeDasharray="9 7" opacity={ss(0.1, 0.5, up)} />
            {op > 0.004 && <g><path transform={`translate(${l.c[0] + 8 + up * 70} ${l.c[1] + 10 + up * 90}) rotate(${l.a}) scale(${k})`} d="M-40 -27H40V27H-40Z" fill="#2a1a0c" opacity={(0.34 - up * 0.2) * op} />
              <g transform={`translate(${l.c[0]} ${l.c[1] - up * 40}) rotate(${l.a + up * 14}) scale(${k})`} opacity={op}><House r={l.roof} /></g></g>}
          </g>;
        })}
        {LOTS.map((l, i) => {
          if (l.park) return null;
          const c = fr(t - l.ph), red = ss(0.3, 0.36, c) * (1 - ss(0.9, 0.96, c)), [x, y] = l.f, w = (k: number) => Math.sin(TAU * (t * 6 + i * 0.37) - k) * 4;
          const pop = 1 + 0.35 * Math.sin(Math.PI * ss(0.29, 0.4, c)) + 0.35 * Math.sin(Math.PI * ss(0.89, 0.99, c));
          return <g key={i} transform={`translate(${x} ${y}) scale(${pop})`}>
            <path d="M0 0L20 14" stroke="#2a1a0c" strokeWidth={5} opacity={0.25} strokeLinecap="round" /><path d="M0 0V-44" stroke="#5a3a20" strokeWidth={4.5} strokeLinecap="round" />
            <path d={`M1 -44Q12 ${-46 + w(0.6)} 32 ${-36 + w(1.6)}Q14 ${-26 + w(0.8)} 1 -22Z`} fill={mix('#3fa066', '#d8402f', red)} /><circle r={4.5} fill="#5a3a20" />
          </g>;
        })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
