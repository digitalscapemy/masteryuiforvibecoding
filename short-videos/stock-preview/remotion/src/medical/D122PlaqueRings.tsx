import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: tiga keratan arteri dari sihat ke sempit; plak kuning menebal dan menipis, sel merah mengecil laluannya. */
const R = mulberry32(122);
type B = {n: number; a: number[]; p: number[]};
const blob = (n: number, amp: number): B => ({n, a: Array.from({length: n}, () => (R() - 0.5) * amp), p: Array.from({length: n}, () => R())});
const path = (b: B, rx: number, ry: number, t: number, cx = 0, cy = 0, live = 1) => { const q = b.a.map((a, i) => { const an = (i / b.n) * TAU, k = 1 + a + 0.012 * live * wave(t, 1, b.p[i]); return [cx + Math.cos(an) * rx * k, cy + Math.sin(an) * ry * k]; }); const m = (i: number) => { const u = q[i % b.n], v = q[(i + 1) % b.n]; return `${((u[0] + v[0]) / 2).toFixed(1)} ${((u[1] + v[1]) / 2).toFixed(1)}`; }; return `M${m(0)}${q.map((_, i) => `Q${q[(i + 1) % b.n].map((v) => v.toFixed(1)).join(' ')} ${m(i + 1)}`).join('')}Z`; };
const SPL = Array.from({length: 46}, () => ({x: R() * W, y: 700 + R() * 360, r: 3 + R() ** 3 * 22, c: R(), b: blob(9, 0.25)}));
const RG = [0, 1, 2].map((i) => ({x: 350 + i * 610, y: 600 - (i === 1 ? 26 : 0), k: i / 2, W1: [blob(26, 0.05), blob(26, 0.06), blob(24, 0.07), blob(22, 0.05)], bl: blob(16, 0.18), L: blob(20, 0.09), pl: [blob(14, 0.2), blob(12, 0.24)]}));
const WASH = Array.from({length: 7}, (_, i) => ({x: 200 + i * 270, y: 560 + R() * 160, r: 260 + R() * 120, b: blob(18, 0.22)}));
const CEL = Array.from({length: 13}, () => ({a: R() * TAU, d: Math.sqrt(R()), r: R() * 360}));
export const D122PlaqueRings: React.FC = () => {
  const t = useT(), br = 0.5 - 0.5 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#fdf8f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="w1" cx="0.42" cy="0.38"><stop offset="0" stopColor="#f3a6a8" /><stop offset="0.72" stopColor="#e2777f" /><stop offset="0.93" stopColor="#cc5668" /><stop offset="1" stopColor="#b23f58" /></radialGradient>
          <radialGradient id="w2" cx="0.6" cy="0.6"><stop offset="0" stopColor="#ffd9cf" stopOpacity="0.95" /><stop offset="0.85" stopColor="#f7b2ab" stopOpacity="0.8" /><stop offset="1" stopColor="#d8737d" /></radialGradient>
          <radialGradient id="pq" cx="0.4" cy="0.4"><stop offset="0" stopColor="#fbe08e" /><stop offset="0.75" stopColor="#ecb949" /><stop offset="1" stopColor="#c98c28" /></radialGradient>
          <radialGradient id="lm" cx="0.45" cy="0.4"><stop offset="0" stopColor="#d43c50" /><stop offset="0.7" stopColor="#b3203c" /><stop offset="1" stopColor="#7e1230" /></radialGradient>
          <radialGradient id="ws"><stop offset="0" stopColor="#f9cfc4" stopOpacity="0.5" /><stop offset="0.85" stopColor="#f6c2bb" stopOpacity="0.28" /><stop offset="0.97" stopColor="#eea9a6" stopOpacity="0.34" /><stop offset="1" stopColor="#eea9a6" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#fdf8f0" />
        {WASH.map((w, i) => <path key={i} d={path(w.b, w.r * 1.2, w.r * 0.8, t, w.x, w.y, 2)} fill="url(#ws)" />)}
        {SPL.map((s, i) => <path key={i} d={path(s.b, s.r, s.r * 0.9, t, s.x, s.y)} fill={s.c > 0.6 ? '#e9b84e' : '#e2777f'} opacity={0.16 + 0.12 * wave(t, 1, s.c)} />)}
        {RG.map((g, i) => {
          const gr = g.k * (0.62 + 0.38 * br), lr = 156 * (1 - 0.6 * gr), ox = -26 * gr, oy = 22 * gr;
          return (
            <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${wave(t, 1, i / 3) * 2.4})`}>
              <path d={path(g.W1[0], 274, 268, t, 10, 16)} fill="#c9838a" opacity={0.22} />
              <path d={path(g.W1[0], 262, 256, t)} fill="url(#w1)" /><path d={path(g.W1[1], 246, 240, t, -3, -3)} fill="#f0929a" opacity={0.35} />
              {Array.from({length: 30}, (_, q) => { const a = (q / 30) * TAU, r1 = 206 + (q % 3) * 9; return <path key={q} d={`M${Math.cos(a) * r1} ${Math.sin(a) * r1 * 0.98}Q${Math.cos(a + 0.09) * (r1 + 12)} ${Math.sin(a + 0.09) * (r1 + 12)} ${Math.cos(a + 0.17) * r1} ${Math.sin(a + 0.17) * r1 * 0.98}`} stroke="#a93653" strokeWidth={4} opacity={0.35} fill="none" strokeLinecap="round" />; })}
              <path d={path(g.W1[2], 188, 183, t)} fill="url(#w2)" />
              {gr > 0.01 && <><path d={path(g.W1[3], 173, 168, t)} fill="url(#pq)" /><path d={path(g.pl[0], 62 * gr + 14, 46 * gr + 10, t, 86, -76)} fill="#fff0b6" opacity={0.6} /><path d={path(g.pl[1], 40 * gr + 8, 50 * gr + 8, t, 104, 62)} fill="#cf9330" opacity={0.4} />{Array.from({length: 16}, (_, q) => { const a = q * 2.4, r = lr + 18 + ((q * 37) % 100) / 100 * Math.max(0, 140 - lr); return <circle key={q} cx={ox * 0.5 + Math.cos(a) * r} cy={oy * 0.5 + Math.sin(a) * r} r={(4 + (q % 4) * 2) * gr} fill="#fff6cf" opacity={0.75} />; })}</>}
              <path d={path(g.L, lr + 7, lr + 5, t, ox, oy)} fill="#7e1230" opacity={0.5} /><path d={path(g.L, lr, lr - 2, t, ox, oy)} fill="url(#lm)" />
              {CEL.map((c, q) => { const r = Math.max(0, lr - 30) * c.d, a = c.a + TAU * t * (q % 2 ? 1 : 1), s = q >= Math.ceil(13 * (1 - 0.55 * g.k)) ? 0 : 1; return s ? <g key={q} transform={`translate(${ox + Math.cos(a) * r} ${oy + Math.sin(a) * r}) rotate(${c.r + 360 * t})`} opacity={0.9}><ellipse rx={23} ry={16} fill="#ff8a80" /><ellipse rx={20} ry={13} fill="#f0626a" /><ellipse rx={9} ry={5} fill="#b3203c" opacity={0.7} /></g> : null; })}
              <path d={`M-196 -130A236 230 0 0 1 -60 -224`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.4} />
            </g>
          );
        })}
        {[0, 1].map((i) => <g key={i} transform={`translate(${655 + i * 610} ${592 + wave(t, 2, i * 0.2) * 0})`} opacity={0.65}>{[0, 1, 2].map((q) => <circle key={q} cx={-20 + q * 20} r={5.5 + 3 * Math.max(0, wave(t, 5, -q * 0.12 - i * 0.2))} fill="#c94f62" />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
