import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Domino bulat isometrik: gelombang jatuh berpusing keliling gelanggang, kemudian bangun semula. */
type V = [number, number, number];
const CX = 960, CY = 560, K = 1.0, N = 48, R = 470, BW = 74, BH = 132, BD = 17;
const P = ([x, y, z]: V): [number, number] => [CX + (x - y) * 0.866 * K, CY + (x + y) * 0.5 * K - z * K];
const VD: V = [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)], L: V = [-0.35, 0.55, 0.76];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const hsl = (h: number, s: number, l: number) => `hsl(${h.toFixed(1)} ${s}% ${l.toFixed(1)}%)`;
/** Sudut jatuh ikut umur sejak gelombang sampai. */
const fall = (u: number) => { const f = Math.min(1, u / 0.055); return 1.17 * (f < 1 ? f * f : 1) * (1 - sm((u - 0.42) / 0.16)) + (u > 0.055 && u < 0.2 ? -0.05 * Math.exp(-(u - 0.055) * 50) * Math.abs(Math.sin((u - 0.055) * 90)) : 0); };

export const M466DominoCircle: React.FC = () => {
  const t = useT();
  const boxes = Array.from({length: N}, (_, i) => {
    const a = (i / N) * TAU, u = (((t - i / N) % 1) + 1) % 1, th = fall(u), c = Math.cos(a), s = Math.sin(a);
    const T: V = [-s, c, 0], Rr: V = [c, s, 0], up: V = [T[0] * Math.sin(th), T[1] * Math.sin(th), Math.cos(th)], fw: V = [T[0] * Math.cos(th), T[1] * Math.cos(th), -Math.sin(th)];
    const o: V = [c * R + T[0] * BD * 0.5, s * R + T[1] * BD * 0.5, 0];
    const pt = (r: number, f: number, h: number): V => [o[0] + Rr[0] * r + fw[0] * f + up[0] * h, o[1] + Rr[1] * r + fw[1] * f + up[1] * h, o[2] + fw[2] * f + up[2] * h];
    const w = BW / 2, neg = (v: V): V => [-v[0], -v[1], -v[2]];
    const F: {n: V; p: V[]; k: number}[] = [
      {n: fw, k: 0, p: [pt(-w, 0, 0), pt(w, 0, 0), pt(w, 0, BH), pt(-w, 0, BH)]}, {n: neg(fw), k: 0, p: [pt(-w, -BD, 0), pt(w, -BD, 0), pt(w, -BD, BH), pt(-w, -BD, BH)]},
      {n: Rr, k: 1, p: [pt(w, 0, 0), pt(w, -BD, 0), pt(w, -BD, BH), pt(w, 0, BH)]}, {n: neg(Rr), k: 1, p: [pt(-w, 0, 0), pt(-w, -BD, 0), pt(-w, -BD, BH), pt(-w, 0, BH)]}, {n: up, k: 2, p: [pt(-w, 0, BH), pt(w, 0, BH), pt(w, -BD, BH), pt(-w, -BD, BH)]},
    ];
    const mid = pt(0, -BD / 2, BH * 0.4), hue = 168 + 190 * (0.5 - 0.5 * Math.cos(a));
    const sh = [pt(-w, 0, 0), pt(w, 0, 0), pt(w, 0, BH), pt(-w, 0, BH)].map((v): V => [v[0] + v[2] * 0.42, v[1] - v[2] * 0.2, 0]);
    return {i, d: mid[0] + mid[1], z: mid, F, hue, sh, pt, fw, up, Rr, w, hot: Math.exp(-((u - 0.03) ** 2) / 0.0012)};
  }).sort((p, q) => p.d - q.d);
  const pl = (v: V[]) => 'M' + v.map((q) => P(q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const ring = (r: number) => { const rx = r * 1.2247 * K, ry = r * 0.7071 * K; return {rx, ry}; };
  const tile = Array.from({length: 13 * 13}, (_, i) => [((i % 13) - 6) * 240, (Math.floor(i / 13) - 6) * 240]);
  const st = (r: number, q: number) => Array.from({length: 16}, (_, i): V => { const a = (i / 16) * TAU + TAU / 16, k = i % 2 ? r * q : r; return [Math.cos(a) * k, Math.sin(a) * k, 0]; });
  return (
    <AbsoluteFill style={{background: '#f4f2ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f1eee8" /><stop offset="1" stopColor="#d5cfc6" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g fill="none" stroke="#cfc7ba" strokeWidth={2} opacity={0.55}>{tile.map(([x, y], i) => <path key={i} d={pl(st(100, 0.77).map((v): V => [v[0] + x, v[1] + y, 0]))} />)}</g>
        <ellipse cx={CX} cy={CY} {...ring(R + 74)} fill="#fff" /><ellipse cx={CX} cy={CY} {...ring(R + 74)} fill="none" stroke="#d9c79c" strokeWidth={4} /><ellipse cx={CX} cy={CY} {...ring(R - 74)} fill="url(#bg)" /><ellipse cx={CX} cy={CY} {...ring(R - 74)} fill="none" stroke="#d9c79c" strokeWidth={4} />
        <g fill="#39404f" opacity={0.17}>{boxes.map((b) => <path key={b.i} d={pl(b.sh)} />)}</g>
        {boxes.map((b) => (
          <g key={b.i} strokeLinejoin="round">
            {b.F.filter((f) => dot(f.n, VD) > 0.001).map((f, j) => {
              const li = Math.max(0, dot(f.n, L)), l = 34 + li * 34 + b.hot * 8, q = pl(f.p);
              return <g key={j}><path d={q} fill={hsl(b.hue, 62, l)} stroke={hsl(b.hue, 60, l + 9)} strokeWidth={1.6} />
                {f.k === 0 && (() => { const mx = [0, 1, 2].map((k) => (f.p[0][k] + f.p[2][k]) / 2) as V; const d = st(25, 0.72).map((v): V => [mx[0] + b.Rr[0] * v[0] + b.up[0] * v[1], mx[1] + b.Rr[1] * v[0] + b.up[1] * v[1], mx[2] + b.Rr[2] * v[0] + b.up[2] * v[1]]); return <path d={pl(d)} fill="#fff6dc" opacity={0.92} />; })()}</g>;
            })}
          </g>
        ))}
        <g opacity={0.5 + 0.2 * wave(t, 2)}><path d={pl(st(120, 0.77))} fill="none" stroke="#d9c79c" strokeWidth={3} opacity={0.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
