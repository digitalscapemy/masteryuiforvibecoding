import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kolaj: hirisan buah dan sayur sebagai gear yang saling mengunci dan berputar, enjin makanan. */
type G = {n: number; k: string; from: number; th: number};
const M = 13.2; // jejari = n * M
const DEF: G[] = [ // from = indeks gear rujukan, th = arah (darjah)
  {n: 36, k: 'orange', from: -1, th: 0}, {n: 18, k: 'kiwi', from: 0, th: -38}, {n: 12, k: 'tomato', from: 1, th: 38}, {n: 18, k: 'beet', from: 0, th: 47},
  {n: 12, k: 'lime', from: 0, th: 172}, {n: 9, k: 'carrot', from: 0, th: -112}, {n: 18, k: 'lemon', from: 0, th: 128}, {n: 12, k: 'cucumber', from: 3, th: -18}, {n: 9, k: 'radish', from: 6, th: 196},
];
const TEETH = 36;
const GEAR = (() => {
  const o: {x: number; y: number; r: number; n: number; k: string; ph: number; dir: number}[] = [];
  for (const d of DEF) {
    const r = d.n * M;
    if (d.from < 0) { o.push({x: 770, y: 560, r, n: d.n, k: d.k, ph: 0, dir: 1}); continue; }
    const a = o[d.from], th = (d.th / 360) * TAU, D = a.r + r + 3;
    o.push({x: a.x + Math.cos(th) * D, y: a.y + Math.sin(th) * D, r, n: d.n, k: d.k, dir: -a.dir, ph: th + Math.PI - (Math.PI - a.n * (th - a.ph)) / d.n});
  }
  return o;
})();
const cog = (r: number, n: number) => { const p: string[] = [], h = 17; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, s = TAU / n; for (const [u, q] of [[-0.3, r - h], [-0.17, r + h * 0.85], [0.17, r + h * 0.85], [0.3, r - h]] as const) p.push(`${(Math.cos(a + u * s) * q).toFixed(1)} ${(Math.sin(a + u * s) * q).toFixed(1)}`); } return `M${p.join('L')}Z`; };
const wedge = (r0: number, r1: number, a: number, hw: number) => { const c = Math.cos, s = Math.sin, b = 0.86; return `M${c(a) * r0} ${s(a) * r0}L${c(a - hw * b) * r1 * 0.9} ${s(a - hw * b) * r1 * 0.9}Q${c(a - hw) * r1 * 1.02} ${s(a - hw) * r1 * 1.02} ${c(a - hw * 0.6) * r1} ${s(a - hw * 0.6) * r1}A${r1} ${r1} 0 0 1 ${c(a + hw * 0.6) * r1} ${s(a + hw * 0.6) * r1}Q${c(a + hw) * r1 * 1.02} ${s(a + hw) * r1 * 1.02} ${c(a + hw * b) * r1 * 0.9} ${s(a + hw * b) * r1 * 0.9}Z`; };
const SKIN: Record<string, [string, string]> = {orange: ['#f47b16', '#ffe9c4'], lemon: ['#f5c211', '#fff7d2'], lime: ['#4f9e2f', '#eef7cf'], kiwi: ['#7a5230', '#a9cf4e'], tomato: ['#d42f22', '#f2684f'], beet: ['#5e1236', '#a81f5d'], carrot: ['#e2650f', '#ff9a3c'], cucumber: ['#2c7a3a', '#dff0b4'], radish: ['#d2264f', '#fff5f4']};
const Cit: React.FC<{r: number; n: number; a: string; b: string}> = ({r, n, a, b}) => <g>{Array.from({length: n}, (_, i) => { const q = (i / n) * TAU; return <g key={i}><path d={wedge(r * 0.09, r * 0.94, q, Math.PI / n - 0.025)} fill={a} />{[0.36, 0.56, 0.76].map((u, j) => <path key={j} d={`M${Math.cos(q + (j - 1) * 0.1) * r * u} ${Math.sin(q + (j - 1) * 0.1) * r * u}L${Math.cos(q + (j - 1) * 0.12) * r * (u + 0.13)} ${Math.sin(q + (j - 1) * 0.12) * r * (u + 0.13)}`} stroke={b} strokeWidth={r * 0.028} strokeLinecap="round" />)}</g>; })}<circle r={r * 0.07} fill="#fff8e4" /></g>;
const Slice: React.FC<{k: string; r: number}> = ({k, r}) => {
  const ring = (n: number, q: number, f: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n}) translate(${q} 0)`}>{f(i)}</g>);
  if (k === 'orange') return <Cit r={r} n={12} a="#ff9a2b" b="#ffc56a" />;
  if (k === 'lemon') return <Cit r={r} n={10} a="#ffdc4a" b="#fff3a6" />;
  if (k === 'lime') return <Cit r={r} n={9} a="#a4d24c" b="#d8f09a" />;
  if (k === 'kiwi') return <g><circle r={r * 0.96} fill="#8cbf3a" />{ring(36, r * 0.52, () => <path d={`M0 0L${r * 0.38} 0`} stroke="#c9e58a" strokeWidth={r * 0.02} />)}<circle r={r * 0.34} fill="#f4f7d0" />{ring(26, r * 0.47, (i) => <ellipse cx={(i % 2) * r * 0.08} rx={r * 0.055} ry={r * 0.026} fill="#22180f" />)}</g>;
  if (k === 'tomato') return <g><circle r={r * 0.95} fill="#ee5540" />{ring(5, r * 0.5, () => <g><path d={`M${-r * 0.24} 0C${-r * 0.1} ${-r * 0.36} ${r * 0.34} ${-r * 0.3} ${r * 0.34} 0C${r * 0.34} ${r * 0.3} ${-r * 0.1} ${r * 0.36} ${-r * 0.24} 0Z`} fill="#c62a1d" />{[[0, -0.14], [0.16, -0.08], [0.02, 0.12], [0.18, 0.1], [0.1, 0]].map(([x, y], j) => <ellipse key={j} cx={x * r} cy={y * r} rx={r * 0.045} ry={r * 0.028} fill="#ffd98a" />)}</g>)}</g>;
  if (k === 'beet') return <g><circle r={r * 0.95} fill="#b02464" />{[0.82, 0.66, 0.5, 0.34, 0.18].map((q, i) => <circle key={q} r={r * q} fill={i % 2 ? '#b02464' : '#e279a4'} />)}{ring(18, r * 0.2, () => <path d={`M0 0L${r * 0.66} 0`} stroke="#7c1244" strokeWidth={r * 0.012} opacity={0.6} />)}</g>;
  if (k === 'carrot') return <g><circle r={r * 0.94} fill="#ff9330" /><circle r={r * 0.5} fill="#ffc05e" />{ring(18, r * 0.5, () => <path d={`M0 0L${r * 0.34} 0`} stroke="#ffb757" strokeWidth={r * 0.035} strokeLinecap="round" />)}{ring(9, 0, () => <path d={`M${r * 0.1} 0L${r * 0.4} 0`} stroke="#e87d17" strokeWidth={r * 0.05} strokeLinecap="round" />)}</g>;
  if (k === 'cucumber') return <g><circle r={r * 0.95} fill="#cfe89a" /><circle r={r * 0.68} fill="#e8f6c4" />{ring(12, r * 0.42, () => <ellipse rx={r * 0.13} ry={r * 0.045} fill="#fbffe6" stroke="#a9cc6e" strokeWidth={2.5} />)}{ring(3, 0, () => <path d={`M0 0L${r * 0.6} 0`} stroke="#bcdc84" strokeWidth={r * 0.035} strokeLinecap="round" />)}</g>;
  return <g><circle r={r * 0.95} fill="#fffafa" />{ring(18, r * 0.24, () => <path d={`M0 0L${r * 0.6} 0`} stroke="#f7ccd5" strokeWidth={r * 0.03} strokeLinecap="round" />)}<circle r={r * 0.16} fill="#fbe3e7" /></g>;
};
const SC = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => [r() * W, r() * H, r() * 180, 20 + r() * 50] as const); })();

export const F464CitrusGears: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f6d9c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="10" cy="10" r="4" fill="#e88f7a" /></pattern></defs>
        <rect width={W} height={H} fill="#fbe8d3" />
        {/* kertas koyak */}
        <path d="M0 0H1180L1150 60L1172 130L1120 210L1138 300L1086 380L1100 470L1040 560L1062 650L1004 740L1020 830L960 920L976 1000L930 1080H0Z" fill="#6b3a2b" opacity={0.2} transform="translate(12 10)" /><path d="M0 0H1190L1160 60L1182 130L1130 210L1148 300L1096 380L1110 470L1050 560L1072 650L1014 740L1030 830L970 920L986 1000L940 1080H0Z" fill="#fff" /><path d="M0 0H1172L1142 60L1162 130L1112 210L1128 300L1078 380L1090 470L1032 560L1052 650L996 740L1010 830L952 920L966 1000L920 1080H0Z" fill="#f4b9a7" />
        <circle cx={330} cy={250} r={330} fill="url(#ht)" opacity={0.55} />
        <path d="M1500 1080L1540 1000L1620 1012L1700 930L1790 950L1920 850V1080Z" fill="#fff" /><path d="M1520 1080L1556 1012L1628 1024L1708 946L1794 964L1920 872V1080Z" fill="#7fb8a4" />
        {SC.map(([x, y, a, l], i) => <path key={i} d={`M${x} ${y}l${Math.cos(a) * l} ${Math.sin(a) * l}`} stroke="#8a4a38" strokeWidth={1.4} opacity={0.1} />)}
        {GEAR.map((g, i) => {
          const rot = ((g.ph + g.dir * ((TAU * TEETH) / g.n) * t) * 360) / TAU, [a, b] = SKIN[g.k];
          return (
            <g key={i} transform={`translate(${g.x} ${g.y})`}>
              <g transform={`translate(12 18) rotate(${rot})`}><path d={cog(g.r, g.n)} fill="#5a2418" opacity={0.3} /></g>
              <g transform={`rotate(${rot})`}><path d={cog(g.r, g.n)} fill={a} stroke="#fffdf6" strokeWidth={7} strokeLinejoin="round" /><path d={cog(g.r, g.n)} fill={a} /><circle r={g.r - 20} fill={b} /><Slice k={g.k} r={g.r - 26} /></g>
              <path d={`M${-g.r * 0.62} ${-g.r * 0.5}A${g.r * 0.8} ${g.r * 0.8} 0 0 1 ${-g.r * 0.05} ${-g.r * 0.8}`} stroke="#fff" strokeWidth={g.r * 0.045} fill="none" strokeLinecap="round" opacity={0.4} />
              <circle r={13} cx={3} cy={5} fill="#5a2418" opacity={0.4} /><circle r={13} fill="#d9b15a" /><circle r={13} fill="none" stroke="#8c6420" strokeWidth={2.5} /><path d="M-8 -3H8" stroke="#8c6420" strokeWidth={4} transform={`rotate(${rot})`} />
            </g>);
        })}
      </svg>
    </AbsoluteFill>
  );
};
