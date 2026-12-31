import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak walnut tatahan cengkerang: lapisan dan kepingan bintang terpisah ke atas lalu bercantum. */
const OX = 1240, OY = 700, S = 300;
const iso = (a: number, b: number, z = 0) => [OX + (a - b) * 0.866 * S, OY + (a + b) * 0.5 * S - z];
const pt = (a: number, b: number, z = 0) => iso(a, b, z).map((v) => v.toFixed(1)).join(' ');
const top = (z: number, a = 0, b = 0) => { const [x, y] = iso(a, b, z); return `matrix(0.866 0.5 -0.866 0.5 ${x} ${y})`; };
const Slab: React.FC<{w: number; d: number; z: number; h: number; t: string; l: string; r: string}> = ({w, d, z, h, t, l, r}) => (
  <g><path d={`M${pt(-w, d, z)}L${pt(w, d, z)}L${pt(w, d, z + h)}L${pt(-w, d, z + h)}Z`} fill={l} /><path d={`M${pt(w, d, z)}L${pt(w, -d, z)}L${pt(w, -d, z + h)}L${pt(w, d, z + h)}Z`} fill={r} /><path d={`M${pt(-w, -d, z + h)}L${pt(w, -d, z + h)}L${pt(w, d, z + h)}L${pt(-w, d, z + h)}Z`} fill={t} /><path d={`M${pt(-w, d, z + h)}L${pt(w, d, z + h)}L${pt(w, -d, z + h)}`} stroke="#fff" strokeOpacity={0.28} strokeWidth={2} fill="none" /></g>
);
const pol = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const KITE = `M${pol(0, 62)}L${pol(TAU / 16, 104)}L${pol(0, 176)}L${pol(-TAU / 16, 104)}Z`;
const DART = `M${pol(TAU / 16, 112)}L${pol(TAU / 11, 186)}L${pol(TAU / 16, 214)}L${pol(TAU / 29, 186)}Z`;
const SPK = (() => { const r = mulberry32(2); return Array.from({length: 40}, () => ({x: 700 + r() * 1100, y: 60 + r() * 940, p: r(), s: 2 + r() * 4})); })();

export const M159PearlInlayBox: React.FC = () => {
  const t = useT(), e0 = 0.5 + 0.5 * Math.cos(TAU * t), e = e0 * e0 * (3 - 2 * e0), sh = wave(t, 1), fl = wave(t, 1, 0.1) * 6;
  const pearl = (i: number) => `url(#p${i % 4})`;
  const zLid = 150 + e * 130, zIn = zLid + 34 + e * 130, zFr = zIn + e * 0;
  const Side: React.FC<{right?: boolean; z: number; h: number}> = ({right, z, h}) => <g>{Array.from({length: 7}, (_, i) => { const u = -0.78 + i * 0.26, m = z + h / 2, q = (du: number, dz: number) => right ? pt(1.0, -(u + du), m + dz) : pt(u + du, 1.0, m + dz); return <g key={i}><path d={`M${q(-0.11, 0)}L${q(0, 40)}L${q(0.11, 0)}L${q(0, -40)}Z`} fill={pearl(i)} /><path d={`M${q(-0.05, 0)}L${q(0, 18)}L${q(0.05, 0)}L${q(0, -18)}Z`} fill="#6b2f17" /></g>; })}<path d={right ? `M${pt(1, 0.96, z + 10)}L${pt(1, -0.96, z + 10)}M${pt(1, 0.96, z + h - 10)}L${pt(1, -0.96, z + h - 10)}` : `M${pt(-0.96, 1, z + 10)}L${pt(0.96, 1, z + 10)}M${pt(-0.96, 1, z + h - 10)}L${pt(0.96, 1, z + h - 10)}`} stroke="#efe6d6" strokeWidth={5} strokeDasharray="16 8" /></g>;
  return (
    <AbsoluteFill style={{background: '#233f3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.64" cy="0.45" r="0.8"><stop offset="0" stopColor="#4f8079" /><stop offset="0.55" stopColor="#2b514c" /><stop offset="1" stopColor="#142624" /></radialGradient>
          <radialGradient id="sd"><stop offset="0.2" stopColor="#04100e" stopOpacity="0.75" /><stop offset="1" stopColor="#04100e" stopOpacity="0" /></radialGradient>
          {[['#fdf8ee', '#bfe3da', '#f3cfdd'], ['#f6e9f2', '#c6d6f2', '#fdf6e4'], ['#e2f3ea', '#fbe9d2', '#cbd9f3'], ['#fffdf6', '#f0cbd6', '#bfe6e0']].map((c, i) => <linearGradient key={i} id={`p${i}`} x1={0.5 + sh * 0.5} y1="0" x2={0.5 - sh * 0.5} y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient>)}
          <linearGradient id="wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a35d33" /><stop offset="1" stopColor="#74391c" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#7d3f20" /><stop offset="1" stopColor="#5b2a13" /></linearGradient>
          <linearGradient id="wr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a200d" /><stop offset="1" stopColor="#35150a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={OX} cy={OY + 40} rx={560} ry={300} fill="url(#sd)" />
        <g transform="translate(1270 1010) scale(0.8) translate(-1240 -1010)">
        <g transform={`translate(0 ${20})`}>
          {[[-0.86, 0.86], [0.86, 0.86], [0.86, -0.86]].map(([a, b], i) => <g key={i}><path d={`M${pt(a - 0.08, b + 0.08, -40)}L${pt(a + 0.08, b + 0.08, -40)}L${pt(a + 0.08, b + 0.08, 0)}L${pt(a - 0.08, b + 0.08, 0)}Z`} fill="#c99a4a" /><path d={`M${pt(a + 0.08, b + 0.08, -40)}L${pt(a + 0.08, b - 0.08, -40)}L${pt(a + 0.08, b - 0.08, 0)}L${pt(a + 0.08, b + 0.08, 0)}Z`} fill="#8d6526" /></g>)}
          <Slab w={1} d={1} z={0} h={150} t="#5b2a13" l="url(#wl)" r="url(#wr)" /><Side z={0} h={150} /><Side right z={0} h={150} />
          {/* dalam baldu */}
          <path d={`M${pt(-0.88, -0.88, 150)}L${pt(0.88, -0.88, 150)}L${pt(0.88, 0.88, 150)}L${pt(-0.88, 0.88, 150)}Z`} fill="#4b0d1c" /><path d={`M${pt(-0.88, -0.88, 150)}L${pt(0.88, -0.88, 150)}L${pt(0.88, -0.88, 90)}L${pt(-0.88, -0.88, 90)}Z`} fill="#8c1f38" /><path d={`M${pt(-0.88, -0.88, 150)}L${pt(-0.88, 0.88, 150)}L${pt(-0.88, 0.88, 90)}L${pt(-0.88, -0.88, 90)}Z`} fill="#6d162b" />
          {/* bayang tudung */}
          <path d={`M${pt(-1, -1, 151)}L${pt(1, -1, 151)}L${pt(1, 1, 151)}L${pt(-1, 1, 151)}Z`} fill="#050201" opacity={0.35 * (1 - e * 0.6)} />
        </g>
        <g transform={`translate(0 ${20 - fl * e})`}>
          <Slab w={1.03} d={1.03} z={zLid} h={34} t="url(#wt)" l="url(#wl)" r="url(#wr)" />
          <g transform={top(zLid + 34)}><rect x={-296} y={-296} width={592} height={592} fill="none" stroke="#3a180a" strokeWidth={4} /><circle r={236} fill="#3a180a" opacity={0.5 + 0.3 * e} /><path d={Array.from({length: 8}, (_, i) => `M0 0L${pol(i * TAU / 8, 230)}`).join('')} stroke="#7d3f20" strokeWidth={3} /></g>
          <g transform={top(zLid + 35)} opacity={0.3 * (1 - e) + 0.12}><circle r={230} fill="#000" /></g>
        </g>
        {/* kepingan cengkerang */}
        <g transform={`translate(0 ${20 - fl * e * 1.6})`}>
          <g transform={top(zIn)}>
            {Array.from({length: 40}, (_, i) => { const s = Math.floor(i / 10), u = -252 + (i % 10) * 56, k = 1 + e * 0.12; return <rect key={i} transform={`rotate(${s * 90}) translate(${u * k} ${-268 * k})`} x={-21} y={-13} width={42} height={26} fill={i % 2 ? pearl(i) : '#1d120c'} />; })}
            {Array.from({length: 8}, (_, i) => { const a = (i * TAU) / 8, d = e * 62; return <g key={i}><g transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${i * 45})`}><path d={KITE} fill={pearl(i)} stroke="#8a5a34" strokeWidth={2} /></g><g transform={`translate(${Math.cos(a + TAU / 16) * d * 1.5} ${Math.sin(a + TAU / 16) * d * 1.5}) rotate(${i * 45})`}><path d={DART} fill={i % 2 ? '#c9973c' : '#b33a2c'} stroke="#3a180a" strokeWidth={2} /></g></g>; })}
          </g>
          <g transform={top(zIn + e * 90)}><path d={`M${Array.from({length: 16}, (_, i) => pol(i * TAU / 16, i % 2 ? 40 : 60)).join('L')}Z`} fill={pearl(2)} stroke="#8a5a34" strokeWidth={2} /><circle r={18} fill="#b33a2c" /></g>
        </g>
        </g>
        {SPK.map((s, i) => { const o = Math.max(0, wave(t, 2, s.p)); return <path key={i} transform={`translate(${s.x} ${s.y}) scale(${o * s.s * 0.35})`} d="M0 -10L2 -2L10 0L2 2L0 10L-2 2L-10 0L-2 -2Z" fill="#fff6e2" opacity={0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
