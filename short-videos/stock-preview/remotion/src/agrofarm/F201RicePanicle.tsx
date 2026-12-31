import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro tangkai padi masak menunduk, cahaya senja dari belakang kiri. */
type P = {x: number; y: number; a: number};
const chain = (x: number, y: number, a0: number, n: number, len: number, turn: (s: number) => number): P[] => {
  const o: P[] = [{x, y, a: a0}]; let a = a0;
  for (let i = 1; i <= n; i++) { a = a0 + turn(i / n); const q = o[i - 1]; o.push({x: q.x + Math.cos(a) * len / n, y: q.y + Math.sin(a) * len / n, a}); }
  return o;
};
const dOf = (p: P[]) => 'M' + p.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('L');
const ribbon = (p: P[], w: (s: number) => number) => {
  const l: string[] = [], r: string[] = [];
  p.forEach((q, i) => { const k = w(i / (p.length - 1)), nx = -Math.sin(q.a) * k, ny = Math.cos(q.a) * k; l.push(`${(q.x + nx).toFixed(1)} ${(q.y + ny).toFixed(1)}`); r.unshift(`${(q.x - nx).toFixed(1)} ${(q.y - ny).toFixed(1)}`); });
  return 'M' + l.join('L') + 'L' + r.join('L') + 'Z';
};
const BR = (() => { const r = mulberry32(8); return Array.from({length: 17}, (_, i) => ({s: 0.4 + i * 0.036, side: i % 2 ? 1 : -1, len: 330 - i * 9 + r() * 70, ph: r() * 0.2, n: 10 + Math.floor(r() * 3), c: r()})); })();
const BG = (() => { const r = mulberry32(31); return Array.from({length: 46}, (_, i) => ({x: r() * W, y: 520 + r() * 560, r: 14 + r() * 62, o: 0.1 + r() * 0.28, ph: r(), c: ['#ffd98a', '#ffb54f', '#e8c35c', '#fff0be'][i % 4]})); })();
const FAR = (() => { const r = mulberry32(77); return Array.from({length: 44}, (_, i) => ({x: i * 46 - 30 + r() * 30, h: 280 + r() * 260, b: (r() > 0.4 ? 1 : -1) * (0.5 + r() * 0.9), ph: r() * 0.2, c: ['#8f7a2b', '#a98a32', '#6f6a2a', '#c09a3d'][i % 4]})); })();

const Grain: React.FC<{q: P; off: number; s: number; k: number}> = ({q, off, s, k}) => (
  <g transform={`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${((q.a + off) * 180 / Math.PI).toFixed(1)}) scale(${s})`}>
    <path d="M0 0C10 -17 42 -20 66 -4C70 -1 70 2 66 4C44 17 12 14 0 0Z" fill={k > 0.55 ? 'url(#g1)' : 'url(#g2)'} />
    <path d="M4 -1C24 -10 46 -10 66 0M4 1C24 7 46 7 66 2" stroke="#8a5514" strokeWidth={1.3} fill="none" opacity={0.55} />
    <path d="M8 -8C22 -17 42 -17 58 -8" stroke="#fff3bf" strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.9} />
    <path d="M66 0L84 -3" stroke="#f3cf7d" strokeWidth={1.6} />
    <path d="M-3 -4C2 -9 9 -8 13 -5L10 4C5 6 0 5 -3 0Z" fill="#b98b35" />
  </g>
);

const Panicle: React.FC<{t: number}> = ({t}) => {
  const sw = wave(t, 1, 0) * 0.13 + wave(t, 2, 0.2) * 0.045;
  const st = chain(1880, 1180, -Math.PI * 0.6, 60, 1720, (s) => -0.12 * s - Math.max(0, s - 0.28) ** 1.35 * 3.7 + sw * s * s);
  return (
    <g>
      <path d={ribbon(st, (s) => 9 - s * 6)} fill="url(#stem)" />
      <path d={dOf(st)} stroke="#ffeaa0" strokeWidth={2} fill="none" opacity={0.7} transform="translate(-4 -3)" />
      {BR.map((b, i) => {
        const o = st[Math.round(b.s * 60)], lag = wave(t, 1, -0.09 - b.ph * 0.5) * 0.12 + wave(t, 2, b.ph) * 0.06;
        const grav = Math.PI * 0.5 + 0.1 - 0.02 * i, a0 = o.a + b.side * 0.42;
        let d = grav - a0; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU;
        const c = chain(o.x, o.y, a0, b.n * 2, b.len, (s) => d * Math.min(1, s * 1.5) * 0.92 + lag * (0.4 + s));
        return (
          <g key={i}>
            <path d={dOf(c)} stroke="#a98a37" strokeWidth={3.4} fill="none" strokeLinecap="round" />
            {c.map((q, j) => (j > 2 ? <Grain key={j} q={q} off={(j % 2 ? 0.36 : -0.36) + (j === c.length - 1 ? (j % 2 ? -0.3 : 0.3) : 0)} s={0.92 + ((i * 7 + j * 3) % 5) * 0.05} k={((i * 13 + j * 7) % 10) / 10} /> : null))}
          </g>
        );
      })}
    </g>
  );
};
const Leaf: React.FC<{x: number; a: number; len: number; b: number; w: number; t: number; ph: number; f: string}> = ({x, a, len, b, w, t, ph, f}) => {
  const p = chain(x, 1130, a, 34, len, (s) => b * s * s + (wave(t, 1, ph) * 0.09 + wave(t, 3, ph) * 0.025) * s);
  return <g><path d={ribbon(p, (s) => w * Math.sin(Math.PI * (0.16 + s * 0.84)) ** 0.8)} fill={f} /><path d={dOf(p)} stroke="#f7e58a" strokeWidth={1.8} opacity={0.5} fill="none" /></g>;
};

export const F201RicePanicle: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#6b6a2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9b765" /><stop offset="0.42" stopColor="#f6cf83" /><stop offset="0.62" stopColor="#c69a44" /><stop offset="1" stopColor="#4c4f1f" /></linearGradient>
          <radialGradient id="sg"><stop offset="0" stopColor="#fffbe2" /><stop offset="0.2" stopColor="#ffefb4" stopOpacity="0.85" /><stop offset="0.55" stopColor="#ffd37a" stopOpacity="0.35" /><stop offset="1" stopColor="#ffd37a" stopOpacity="0" /></radialGradient>
          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe594" /><stop offset="0.45" stopColor="#eeb648" /><stop offset="1" stopColor="#a8661b" /></linearGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9dc86" /><stop offset="0.5" stopColor="#d79c37" /><stop offset="1" stopColor="#855016" /></linearGradient>
          <linearGradient id="stem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cdb14c" /><stop offset="1" stopColor="#6e7c2c" /></linearGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9c252" /><stop offset="1" stopColor="#54691f" /></linearGradient>
          <linearGradient id="lf2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d8a2f" /><stop offset="1" stopColor="#33471a" /></linearGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <filter id="b1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={520} cy={400} r={760 + wave(t, 1) * 20} fill="url(#sg)" />
        <path d="M0 560C300 520 520 548 860 520C1200 494 1500 540 1920 505V700H0Z" fill="#b58f45" opacity={0.55} />
        <g filter="url(#b1)" opacity={0.85}>
          {FAR.map((f, i) => { const p = chain(f.x, 1100, -Math.PI / 2, 12, f.h, (s) => f.b * s * s + wave(t, 1, f.ph - f.x / 3000) * 0.1 * s); return <g key={i}><path d={ribbon(p, (s) => 8 - 6 * s)} fill={f.c} />{p.slice(7).map((q, j) => <ellipse key={j} cx={q.x} cy={q.y} rx={16} ry={9} transform={`rotate(${q.a * 57.3} ${q.x} ${q.y})`} fill="#dcab48" />)}</g>; })}
        </g>
        {BG.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.ph) * 14} cy={b.y + wave(t, 1, b.ph + 0.25) * 9} r={b.r} fill={b.c} opacity={b.o * (0.75 + 0.25 * wave(t, 2, b.ph))} />)}
        <Leaf x={1700} a={-1.95} len={1250} b={-0.9} w={30} t={t} ph={0.3} f="url(#lf2)" />
        <Leaf x={1500} a={-1.35} len={1150} b={1.1} w={26} t={t} ph={0.6} f="url(#lf)" />
        <Leaf x={1840} a={-1.7} len={1000} b={-1.5} w={34} t={t} ph={0.1} f="url(#lf)" />
        <Panicle t={t} />
        <Leaf x={1960} a={-2.2} len={900} b={-0.7} w={44} t={t} ph={0.8} f="url(#lf2)" />
        {Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 200), x = r() * 1500, y = 200 + r() * 760, u = (t + r()) % 1; return <circle key={i} cx={x + u * 140} cy={y - u * 90 + wave(u, 2, i) * 12} r={2 + r() * 3.5} fill="#fff4c9" opacity={Math.sin(Math.PI * u) * 0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
