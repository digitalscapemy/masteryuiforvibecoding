import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Paparan terurai masjid bumbung tumpang tiga Jawa: mustaka, tiga bumbung, empat saka guru, dinding dan tapak terangkat lalu duduk semula. */
const CX = 960, CY = 830;
const P = (x: number, y: number, z: number): [number, number] => [CX + (x - y) * 0.866, CY + (x + y) * 0.5 - z];
const pl = (...p: [number, number][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
const e = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (6 * k - 15) + 10); };
const TOPC = '#f4dfb6', L = '#d98d52', R = '#a95a34', TEAL = '#2f7f7a', TD = '#1d5557', CR = '#fbf0d8', WD = '#6b3a20', WL = '#a1623a';
const box = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, c: [string, string, string], k?: string) => (
  <g key={k}><path d={pl(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1))} fill={c[0]} /><path d={pl(P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0))} fill={c[1]} /><path d={pl(P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0))} fill={c[2]} /></g>
);
/** Bumbung limas terpancung: a = separuh lebar bawah, b = separuh lebar atas. */
const Roof: React.FC<{a: number; b: number; z: number; h: number; open: number}> = ({a, b, z, h, open}) => {
  const lerp = (u: number, v: number, k: number) => u + (v - u) * k, n = Math.round(h / 13);
  const A = (k: number) => lerp(a, b, Math.pow(k, 0.86)), S = Array.from({length: n + 1}, (_, i) => i / n);
  const m = Math.round(a / 9);
  return (
    <g>
      {/* rangka kayu bawah */}
      <path d={pl(P(-a, -a, z), P(a, -a, z), P(a, a, z), P(-a, a, z))} fill="#4a2817" /><path d={pl(P(-a + 16, -a + 16, z - 6), P(a - 16, -a + 16, z - 6), P(a - 16, a - 16, z - 6), P(-a + 16, a - 16, z - 6))} fill="#7a4526" />
      {box(-a, a - 10, a, a, z - 14, z, [WL, '#c98b57', '#7a4526'])}{box(a - 10, -a, a, a, z - 14, z, [WL, '#c98b57', '#7a4526'])}
      {S.slice(0, -1).map((k, i) => { const q0 = A(k), q1 = A(S[i + 1]), z0 = z + h * k, z1 = z + h * S[i + 1] + 3; return <g key={'b' + i}><path d={pl(P(-q0, -q0, z0), P(q0, -q0, z0), P(q1, -q1, z1), P(-q1, -q1, z1))} fill={i % 2 ? '#b8683e' : '#ae6038'} stroke="#8a4a2a" strokeWidth={1} /><path d={pl(P(-q0, -q0, z0), P(-q0, q0, z0), P(-q1, q1, z1), P(-q1, -q1, z1))} fill={i % 2 ? '#e4a066' : '#db9358'} stroke="#8a4a2a" strokeWidth={1} /></g>; })}
      {S.slice(0, -1).map((k, i) => { const k2 = S[i + 1], q0 = A(k), q1 = A(k2), z0 = z + h * k, z1 = z + h * k2 + 3; return (
        <g key={i}><path d={pl(P(-q0, q0, z0), P(q0, q0, z0), P(q1, q1, z1), P(-q1, q1, z1))} fill={i % 2 ? L : '#cf7f47'} /><path d={pl(P(q0, -q0, z0), P(q0, q0, z0), P(q1, q1, z1), P(q1, -q1, z1))} fill={i % 2 ? R : '#9a4f2e'} />
          <path d={Array.from({length: m}, (_, j) => { const u = Math.min(q1, Math.max(-q1, -q0 + ((j + (i % 2) * 0.5) * 2 * q0) / m)), p = P(u, q0, z0), q = P(u, q1, z1); return `M${p.join(' ')}L${q.join(' ')}`; }).join('')} stroke="#8a4a2a" strokeWidth={1.4} opacity={0.6} /><path d={Array.from({length: m}, (_, j) => { const u = Math.min(q1, Math.max(-q1, -q0 + ((j + (i % 2) * 0.5) * 2 * q0) / m)), p = P(q0, u, z0), q = P(q1, u, z1); return `M${p.join(' ')}L${q.join(' ')}`; }).join('')} stroke="#5f2c1a" strokeWidth={1.4} opacity={0.6} />
          <path d={`M${P(-q0, q0, z0).join(' ')}L${P(q0, q0, z0).join(' ')}L${P(q0, -q0, z0).join(' ')}`} stroke="#6b3320" strokeWidth={2} fill="none" opacity={0.55} /></g>); })}
      {b > 4 && <path d={pl(P(-b, -b, z + h), P(b, -b, z + h), P(b, b, z + h), P(-b, b, z + h))} fill={open > 0.02 ? '#5a3019' : L} />}
      {[[[-a, a], [-b, b]], [[a, a], [b, b]], [[a, -a], [b, -b]]].map(([p, q], i) => <path key={i} d={'M' + S.map((k) => P(Math.sign(p[0]) * A(k), Math.sign(p[1]) * A(k), z + h * k + 4).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke={CR} strokeWidth={6} fill="none" strokeLinecap="round" opacity={q ? 0.95 : 1} />)}
    </g>
  );
};
const rd = mulberry32(2);
const DOTS = Array.from({length: 60}, () => ({x: rd() * W, y: rd() * H, r: 1.5 + rd() * 2.5}));
const wall = (y: number, z: number, h: number, a: number) => [-1, 0, 1].map((i) => { const c = i * a * 0.62, q = (u: number, v: number) => P(c + u, y, z + v), q2 = (u: number, v: number) => P(y, c + u, z + v), H2 = h; const w = i === 0 ? 26 : 22, t = i === 0 ? H2 * 0.8 : H2 * 0.72, b = i === 0 ? 0 : H2 * 0.24; return [q, q2].map((f, k) => <g key={`${i}${k}`}><path d={pl(f(-w - 5, b - 2), f(-w - 5, t - 12), f(0, t + 14), f(w + 5, t - 12), f(w + 5, b - 2))} fill={CR} /><path d={pl(f(-w, b), f(-w, t - 14), f(0, t + 5), f(w, t - 14), f(w, b))} fill={i === 0 ? WD : k ? '#d89a3e' : '#ffd27a'} />{i !== 0 && <path d={`M${f(0, b).join(' ')}L${f(0, t).join(' ')}M${f(-w, (b + t) / 2).join(' ')}L${f(w, (b + t) / 2).join(' ')}`} stroke={WD} strokeWidth={3} />}{i === 0 && <path d={`M${f(0, 0).join(' ')}L${f(0, t).join(' ')}`} stroke="#d9a35c" strokeWidth={2.5} />}</g>); });

export const M116DemakExploded: React.FC = () => {
  const t = useT();
  const lift = (i: number) => e((t - 0.06 - (5 - i) * 0.025) / 0.24) - e((t - 0.6 - i * 0.03) / 0.22); // i 0 dinding .. 5 mustaka
  const f = wave(t, 2) * 3;
  const U = [0, 1, 2, 3, 4, 5].map((i) => lift(i));
  const z1 = 118 + U[1] * 122 + f * U[1], z2 = z1 + 76 + U[2] * 92, z3 = z2 + 72 + U[3] * 82, z4 = z3 + 96 + U[4] * 50;
  const gl = Math.max(U[0], U[3]);
  return (
    <AbsoluteFill style={{background: '#f2e2c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#fff6e0" /><stop offset="0.6" stopColor="#f5e3bf" /><stop offset="1" stopColor="#dcb986" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a3416" stopOpacity="0.45" /><stop offset="1" stopColor="#5a3416" stopOpacity="0" /></radialGradient>
          <pattern id="gd" width="86.6" height="50" patternUnits="userSpaceOnUse"><path d="M0 0L86.6 50M86.6 0L0 50" stroke="#b98a55" strokeWidth="1.2" opacity="0.22" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#gd)" />
        {DOTS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#b98a55" opacity={0.25} />)}
        <g transform="translate(106 26) scale(0.89)">
        <ellipse cx={CX} cy={CY + 40} rx={560} ry={230} fill="url(#sh)" />
        {/* tapak */}
        {box(-300, -300, 300, 300, -46, -24, ['#e6cfa4', '#c9a272', '#9c7148'])}{box(-262, -262, 262, 262, -24, 0, [TOPC, '#d9b684', '#ad8055'])}
        <path d={Array.from({length: 9}, (_, i) => { const u = -262 + (i + 1) * 52.4; return `M${P(u, -262, 0).join(' ')}L${P(u, 262, 0).join(' ')}M${P(-262, u, 0).join(' ')}L${P(262, u, 0).join(' ')}`; }).join('')} stroke="#c39a66" strokeWidth={1.6} opacity={0.6} />
        {box(-54, 262, 54, 312, -46, -16, [TOPC, '#d9b684', '#ad8055'])}{box(262, -54, 312, 54, -46, -16, [TOPC, '#d9b684', '#ad8055'])}
        {/* garis panduan */}
        {gl > 0.02 && [[-150, 150], [150, 150], [150, -150]].map(([x, y], i) => <path key={i} d={`M${P(x, y, 0).join(' ')}L${P(x, y, z1).join(' ')}`} stroke={TEAL} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" opacity={gl} />)}
        {/* tiang serambi + saka guru */}
        {[[-70, -70], [70, -70], [-70, 70], [70, 70]].map(([x, y]) => <g key={`${x}${y}`}>{box(x - 18, y - 18, x + 18, y + 18, 0, 16, ['#d8cbb0', '#b7a684', '#8d7a5c'])}{box(x - 12, y - 12, x + 12, y + 12, 16, 118 + Math.max(0, U[1] * 78), ['#d08c52', '#b87443', '#7a4526'])}{box(x - 14, y - 14, x + 14, y + 14, 56, 66, ['#f0c465', '#e3ac45', '#b57d2a'])}</g>)}
        {U[1] > 0.02 && <g opacity={Math.min(1, U[1] * 3)}>{box(-84, 62, 84, 78, 118 + U[1] * 70, 132 + U[1] * 70, ['#d08c52', '#b87443', '#7a4526'])}{box(62, -84, 78, 84, 118 + U[1] * 70, 132 + U[1] * 70, ['#d08c52', '#b87443', '#7a4526'])}</g>}
        {/* dinding depan bergerak keluar */}
        {(() => { const d = U[0] * 96, a = 190; return <g>
          <g transform={`translate(${-d * 0.866} ${d * 0.5})`}><path d={pl(P(-a, a, 0), P(a, a, 0), P(a, a, 116), P(-a, a, 116))} fill={CR} /><path d={pl(P(-a, a, 0), P(a, a, 0), P(a, a, 14), P(-a, a, 14))} fill={TEAL} /><path d={pl(P(-a, a, 102), P(a, a, 102), P(a, a, 116), P(-a, a, 116))} fill={TEAL} />{wall(a, 0, 104, a).map((q) => q[0])}</g>
          <g transform={`translate(${d * 0.866} ${d * 0.5})`}><path d={pl(P(a, -a, 0), P(a, a, 0), P(a, a, 116), P(a, -a, 116))} fill="#dcc39a" /><path d={pl(P(a, -a, 0), P(a, a, 0), P(a, a, 14), P(a, -a, 14))} fill={TD} /><path d={pl(P(a, -a, 102), P(a, a, 102), P(a, a, 116), P(a, -a, 116))} fill={TD} />{wall(a, 0, 104, a).map((q) => q[1])}</g>
        </g>; })()}
        <Roof a={256} b={150} z={z1} h={78} open={U[2]} />
        {box(-138, -138, 138, 138, z2 - 20, z2 - 2, [WD, TEAL, TD])}
        <Roof a={176} b={90} z={z2} h={74} open={U[3]} />
        {box(-80, -80, 80, 80, z3 - 20, z3 - 2, [WD, TEAL, TD])}
        <Roof a={112} b={3} z={z3} h={104} open={0} />
        {(() => { const [x, y] = P(0, 0, z4);  return <g transform={`translate(${x} ${y}) rotate(${wave(t, 1) * 2 * U[4]})`}><path d="M-20 10L-12 -8H12L20 10Q0 18 -20 10Z" fill="#b57d2a" /><path d="M-24 -10Q-30 -34 0 -40Q30 -34 24 -10Q0 0 -24 -10Z" fill="#f0c465" /><path d="M-8 -36Q-14 -60 0 -84Q14 -60 8 -36Z" fill="#e3ac45" /><path d="M-24 -10Q-26 -26 -8 -36Q-18 -22 -14 -6Z" fill="#fff0b8" /><circle cy={-88} r={5} fill="#f0c465" /></g>; })()}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
