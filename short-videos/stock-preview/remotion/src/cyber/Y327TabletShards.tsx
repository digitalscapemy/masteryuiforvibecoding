import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kaca berwarna: tablet dengan skrin retak; cahaya berwarna bergerak melalui serpihan dari titik hentaman. */
const X0 = 330, Y0 = 130, TW = 620, TH = 820, HX = 700, HY = 430;
const PAL = ['#1647b8', '#2b74e0', '#46b4ea', '#7b2fae', '#c4204f', '#e8a21c', '#f2c94a', '#0f8f86', '#58c98a', '#e4572e'];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lit = (h: string, k: number) => `rgb(${hex(h).map((v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))).join(',')})`;
type Sh = {p: [number, number][]; c: string; r: number; a: number; q: number};
const SHARDS: Sh[] = (() => {
  const r = mulberry32(202), n = 17, ang = Array.from({length: n}, (_, i) => ((i + (r() - 0.5) * 0.55) / n) * TAU), rad = [0, 62, 150, 270, 430, 640, 1000];
  const jit = rad.map((R, j) => ang.map(() => (j === 0 ? 0 : R * (1 + (r() - 0.5) * 0.3)))); const o: Sh[] = [];
  for (let j = 0; j < 6; j++) for (let i = 0; i < n; i++) { const k = (i + 1) % n, P = (jj: number, ii: number): [number, number] => [HX + Math.cos(ang[ii]) * jit[jj][ii], HY + Math.sin(ang[ii]) * jit[jj][ii]]; const q = j ? [P(j, i), P(j + 1, i), P(j + 1, k), P(j, k)] : [P(0, i), P(1, i), P(1, k)]; const y = q.reduce((s, v) => s + v[1], 0) / q.length; const base = y < 380 ? [0, 1, 2, 3] : y < 640 ? [1, 2, 7, 5, 3] : [7, 8, 5, 6, 9]; o.push({p: q as [number, number][], c: j < 1 ? '#fff0b8' : j < 2 ? ['#e8a21c', '#e4572e'][i % 2] : r() < 0.13 ? '#c4204f' : PAL[base[Math.floor(r() * base.length)]], r: j, a: ang[i], q: r()}); }
  return o;
})();
const BG = (() => { const r = mulberry32(71), nx = 13, ny = 8, g = Array.from({length: ny + 1}, (_, j) => Array.from({length: nx + 1}, (_, i) => [(i / nx) * W + (i % nx ? (r() - 0.5) * 80 : 0), (j / ny) * H + (j % ny ? (r() - 0.5) * 70 : 0)])); const o: {d: string; c: string; x: number; y: number; q: number}[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], d = g[j + 1][i]; o.push({d: `M${[a, b, c, d].map((v) => v.join(' ')).join('L')}Z`, c: ['#f4dfb2', '#eccb8c', '#f8ebcb', '#e2b978', '#f2d49a'][Math.floor(r() * 5)], x: (a[0] + c[0]) / 2, y: (a[1] + c[1]) / 2, q: r()}); } return o; })();

export const Y327TabletShards: React.FC = () => {
  const t = useT();
  const beam = (x: number, y: number) => Math.max(0, Math.cos(TAU * (t - (x * 0.7 + y * 0.5) / 1700))) ** 3;
  return (
    <AbsoluteFill style={{background: '#1a1511'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="sc"><rect x={X0 + 46} y={Y0 + 56} width={TW - 92} height={TH - 130} rx={8} /></clipPath><radialGradient id="v" cx="0.4" cy="0.42" r="0.85"><stop offset="0.35" stopColor="#1c0f05" stopOpacity="0" /><stop offset="1" stopColor="#1c0f05" stopOpacity="0.62" /></radialGradient><radialGradient id="ht"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffe28a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb43d" stopOpacity="0" /></radialGradient></defs>
        {BG.map((b, i) => <path key={i} d={b.d} fill={lit(b.c, beam(b.x, b.y) * 0.55 - 0.12 + 0.05 * wave(t, 2, b.q))} stroke="#1a1511" strokeWidth={9} strokeLinejoin="round" />)}
        {/* bingkai */}
        <rect x={X0} y={Y0} width={TW} height={TH} rx={56} fill="#1a1511" /><rect x={X0 + 12} y={Y0 + 12} width={TW - 24} height={TH - 24} rx={46} fill={lit('#5d6b86', 0.15 + 0.25 * beam(X0, 540))} />
        {[[X0 + 46, Y0 + 12, X0 + 46, Y0 + 56], [X0 + TW - 46, Y0 + 12, X0 + TW - 46, Y0 + 56], [X0 + 12, Y0 + 300, X0 + 46, Y0 + 300], [X0 + 12, Y0 + 580, X0 + 46, Y0 + 580], [X0 + TW - 46, Y0 + 250, X0 + TW - 12, Y0 + 250], [X0 + TW - 46, Y0 + 520, X0 + TW - 12, Y0 + 520], [X0 + 200, Y0 + TH - 74, X0 + 200, Y0 + TH - 12], [X0 + TW - 200, Y0 + TH - 74, X0 + TW - 200, Y0 + TH - 12]].map((l, i) => <path key={i} d={`M${l[0]} ${l[1]}L${l[2]} ${l[3]}`} stroke="#1a1511" strokeWidth={8} />)}
        <circle cx={X0 + TW / 2} cy={Y0 + 34} r={11} fill="#c4204f" stroke="#1a1511" strokeWidth={7} /><circle cx={X0 + TW / 2} cy={Y0 + TH - 43} r={23} fill={lit('#f2c94a', 0.3 + 0.3 * wave(t, 2))} stroke="#1a1511" strokeWidth={8} />
        <rect x={X0 + 40} y={Y0 + 50} width={TW - 80} height={TH - 118} rx={12} fill="#1a1511" />
        <g clipPath="url(#sc)">
          {SHARDS.map((s, i) => { const cx = s.p.reduce((a, v) => a + v[0], 0) / s.p.length, cy = s.p.reduce((a, v) => a + v[1], 0) / s.p.length, ring = Math.max(0, Math.cos(TAU * (2 * t - s.r * 0.13))) ** 4, k = beam(cx, cy) * 0.4 + ring * 0.4 - 0.16 + 0.06 * wave(t, 3, s.q), dx = Math.cos(s.a) * ring * 5, dy = Math.sin(s.a) * ring * 5; return <g key={i} transform={`translate(${dx} ${dy})`}><path d={`M${s.p.map((v) => v.join(' ')).join('L')}Z`} fill={lit(s.c, k)} stroke="#1a1511" strokeWidth={s.r < 2 ? 5.5 : 8} strokeLinejoin="round" /><path d={`M${s.p[0].join(' ')}L${s.p[1].join(' ')}L${(s.p[0][0] + s.p[s.p.length - 1][0]) / 2} ${(s.p[0][1] + s.p[s.p.length - 1][1]) / 2}Z`} fill="#fff" opacity={0.13} /></g>; })}
          <circle cx={HX} cy={HY} r={170 + 24 * wave(t, 2)} fill="url(#ht)" opacity={0.75} />
        </g>
        {/* serpihan terlepas di kanan */}
        {SHARDS.filter((s) => s.r === 2 && Math.cos(s.a) > 0.1).map((s, i) => { const k = 0.5 + 0.5 * wave(t, 1, i * 0.13), x = 1080 + i * 74 + k * 40, y = 260 + ((i * 197) % 560) + 26 * wave(t, 1, i * 0.21), cx = s.p.reduce((a, v) => a + v[0], 0) / 4, cy = s.p.reduce((a, v) => a + v[1], 0) / 4; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50 + 24 * wave(t, 1, i * 0.17)}) scale(0.95) translate(${-cx} ${-cy})`}><path d={`M${s.p.map((v) => v.join(' ')).join('L')}Z`} fill={lit(s.c, 0.15 + 0.35 * beam(x, y))} stroke="#1a1511" strokeWidth={9} strokeLinejoin="round" /></g>; })}
        <rect width={W} height={H} fill="url(#v)" /><rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke="#1a1511" strokeWidth={26} />
      </svg>
    </AbsoluteFill>
  );
};
