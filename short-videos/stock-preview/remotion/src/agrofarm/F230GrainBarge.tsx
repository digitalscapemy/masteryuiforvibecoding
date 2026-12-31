import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik lembut: jeti sungai, silo bata, tali sawat condong menuang jagung ke palka tongkang. */
const S = 44;
type Q = [number, number];
const iso = (x: number, y: number, z = 0): Q => [1080 + (x - y) * S * 0.866, 550 + (x + y) * S * 0.5 - z * S];
const pt = (a: Q) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`, poly = (...p: Q[]) => 'M' + p.map(pt).join('L') + 'Z';
type C3 = [string, string, string];
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: C3}> = ({x, y, z, w, d, h, c}) => <g><path d={poly(iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={c[1]} /><path d={poly(iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h))} fill={c[2]} /><path d={poly(iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={c[0]} /></g>;
const Cyl: React.FC<{x: number; y: number; z: number; r: number; h: number; g: string; top: string}> = ({x, y, z, r, h, g, top}) => { const a = iso(x, y, z), b = iso(x, y, z + h), rx = r * S * 1.225, ry = rx * 0.577; return <g><path d={`M${a[0] - rx} ${a[1]}A${rx} ${ry} 0 0 0 ${a[0] + rx} ${a[1]}V${b[1]}H${b[0] - rx}Z`} fill={`url(#${g})`} /><ellipse cx={b[0]} cy={b[1]} rx={rx} ry={ry} fill={top} /></g>; };
const ROOF: React.FC<{x: number; y: number; z: number; r: number; h: number}> = ({x, y, z, r, h}) => { const b = iso(x, y, z), p = iso(x, y, z + h), rx = r * S * 1.225, ry = rx * 0.577; return <g><path d={`M${b[0] - rx} ${b[1]}A${rx} ${ry} 0 0 0 ${b[0] + rx} ${b[1]}L${p[0]} ${p[1]}Z`} fill="url(#rf)" />{[-0.6, -0.2, 0.25, 0.65].map((k) => <path key={k} d={`M${p[0]} ${p[1]}L${b[0] + rx * k} ${b[1] + ry * Math.sqrt(1 - k * k)}`} stroke="#fff" strokeWidth={2} opacity={0.3} />)}</g>; };
const STEEL: C3 = ['#f3f1ea', '#c9d3d6', '#a3b3ba'], RED: C3 = ['#ef7f5d', '#d2573c', '#a83e2c'], NV: C3 = ['#41719c', '#2c5478', '#1e3d5c'], CON: C3 = ['#e6dcc6', '#c7b99b', '#a89a7e'];

export const F230GrainBarge: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 0.07, roll = wave(t, 1, 0.3) * 0.35;
  const A: [number, number, number] = [-1.6, -4.2, 0.8], B: [number, number, number] = [-1.6, 4.55, 6.1];
  const P = (u: number, up = 0) => iso(A[0], A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + up);
  const end = P(1), hold = iso(-1.6, 5, 1.35 + bob);
  const Pile: React.FC<{x: number; w: number; h: number}> = ({x, w, h}) => { const p = [iso(x, 3.9, 1.5), iso(x + w, 3.9, 1.5), iso(x + w, 6.1, 1.5), iso(x, 6.1, 1.5)], a = iso(x + w * 0.35, 5, 1.5 + h), b = iso(x + w * 0.65, 5, 1.5 + h); return <g><path d={poly(p[0], p[1], b, a)} fill="#e0a23a" /><path d={poly(p[3], p[2], b, a)} fill="#ffd468" /><path d={poly(p[1], p[2], b)} fill="#c98a2a" /><path d={poly(p[0], p[3], a)} fill="#f4bb4a" />{Array.from({length: 60}, (_, i) => { const r = mulberry32(i + x * 9 + 100), u = r(), v = r(), q = iso(x + w * (0.08 + 0.84 * u), 5 + v * 1.0, 1.5 + h * (1 - v) * 0.92 * Math.min(1, Math.min(u, 1 - u) * 4)); return <ellipse key={i} cx={q[0]} cy={q[1]} rx={4.6} ry={3} fill={i % 3 ? '#fff0b0' : '#d9942c'} />; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#7fc4dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wt" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#9fdbe6" /><stop offset="0.55" stopColor="#5fb2d0" /><stop offset="1" stopColor="#3a86b3" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2a27c" /><stop offset="0.35" stopColor="#e07f5b" /><stop offset="1" stopColor="#9c4432" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#d9e2e4" /><stop offset="1" stopColor="#8fa3ad" /></linearGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5f96c2" /><stop offset="1" stopColor="#274b6d" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#123f5e" stopOpacity="0.5" /><stop offset="1" stopColor="#123f5e" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wt)" />
        {/* riak: garis iso mengalir tepat satu petak */}
        {Array.from({length: 120}, (_, i) => { const r = mulberry32(i + 7), y = 2.6 + r() * 19, x = ((r() * 44 + t * 44 * (1 + (i % 2) * 0)) % 44) - 22, l = 0.6 + r() * 1.8, e = Math.min(1, (22 - Math.abs(x)) / 4), a = iso(x, y), b = iso(x + l, y); return <path key={i} d={`M${pt(a)}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 - 7} ${pt(b)}`} stroke={i % 3 ? '#fff' : '#2f78a5'} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.42 * e} />; })}
        {/* daratan + jeti */}
        <path d={poly(iso(-30, -30, 0.5), iso(30, -30, 0.5), iso(30, 2.4, 0.5), iso(-30, 2.4, 0.5))} fill="#b9d08a" /><path d={poly(iso(-30, 2.4, 0.5), iso(30, 2.4, 0.5), iso(30, 2.4, -0.5), iso(-30, 2.4, -0.5))} fill="#8a7a5c" />
        <path d={poly(iso(-30, -0.4, 0.51), iso(30, -0.4, 0.51), iso(30, 2.4, 0.51), iso(-30, 2.4, 0.51))} fill="#e2d8c0" /><path d={poly(iso(-30, 2.05, 0.52), iso(30, 2.05, 0.52), iso(30, 2.4, 0.52), iso(-30, 2.4, 0.52))} fill="#f3c64e" />
        {Array.from({length: 30}, (_, i) => <path key={i} d={`M${pt(iso(-30 + i * 2, -0.4, 0.51))}L${pt(iso(-30 + i * 2, 2.05, 0.51))}`} stroke="#c4b696" strokeWidth={2.4} />)}{Array.from({length: 30}, (_, i) => <path key={i} d={`M${pt(iso(-30 + i * 2, 2.4, 0.5))}V${iso(-30 + i * 2, 2.4, -0.5)[1]}`} stroke="#5c5140" strokeWidth={6} />)}
        {[-13, -11.6, -14.6, 9.5, 11, 12.6, 8.2, 14.2].map((x, i) => { const y = -5 - (i * 37 % 5), a = iso(x, y, 0.5), w = wave(t, 1, i * 0.2) * 3; return <g key={i}><ellipse cx={a[0] + 14} cy={a[1] + 4} rx={42} ry={18} fill="#6f8f4c" opacity={0.6} /><rect x={a[0] - 6} y={a[1] - 34} width={12} height={36} fill="#7a5a3c" /><circle cx={a[0] + w * 0.5} cy={a[1] - 60} r={42} fill="#5f9a5a" /><circle cx={a[0] - 9 + w} cy={a[1] - 74} r={29} fill="#86bb68" /></g>; })}
        {/* silo bata + menara */}
        <ellipse cx={iso(2.6, -5)[0]} cy={iso(2.6, -5)[1]} rx={380} ry={170} fill="#5f7f42" opacity={0.35} />
        <Box x={-3.1} y={-8.2} z={0.5} w={2.4} d={2.4} h={10.5} c={RED} /><Box x={-3.3} y={-8.4} z={11} w={2.8} d={2.8} h={0.4} c={NV} />{[2.4, 4.6, 6.8, 9].map((z) => <path key={z} d={poly(iso(-2.6, -5.8, z), iso(-1.3, -5.8, z), iso(-1.3, -5.8, z + 1), iso(-2.6, -5.8, z + 1))} fill="#ffe6a0" opacity={0.95} />)}
        {[[1.6, -7.6], [5.2, -7.6]].map(([x, y], i) => <g key={i}><Cyl x={x} y={y} z={0.5} r={1.5} h={7.4} g="br" top="#c25c42" />{Array.from({length: 11}, (_, j) => { const b = iso(x, y, 1 + j * 0.62), rx = 1.5 * S * 1.225; return <path key={j} d={`M${b[0] - rx} ${b[1]}A${rx} ${rx * 0.577} 0 0 0 ${b[0] + rx} ${b[1]}`} stroke="#7a2f22" strokeWidth={1.6} fill="none" opacity={0.35} />; })}<ROOF x={x} y={y} z={7.9} r={1.64} h={1.3} /></g>)}
        {[[3.2, -3.6], [6.8, -3.6]].map(([x, y], i) => <g key={i}><Cyl x={x} y={y} z={0.5} r={1.5} h={5} g="st" top="#e6ecee" />{Array.from({length: 8}, (_, j) => { const b = iso(x, y, 0.9 + j * 0.58), rx = 1.5 * S * 1.225; return <path key={j} d={`M${b[0] - rx} ${b[1]}A${rx} ${rx * 0.577} 0 0 0 ${b[0] + rx} ${b[1]}`} stroke="#7c919b" strokeWidth={2} fill="none" opacity={0.4} />; })}<ROOF x={x} y={y} z={5.5} r={1.62} h={1.1} /></g>)}
        {(() => { const a = iso(-1.9, -7, 10.4), b = iso(5.2, -7.6, 9), c = iso(3.2, -3.6, 6.5); return <g stroke="#6b8090" strokeWidth={11} fill="none"><path d={`M${pt(a)}L${pt(b)}L${b[0]} ${b[1] + 20}M${(a[0] + b[0]) / 2 - 24} ${(a[1] + b[1]) / 2 - 14}L${pt(c)}`} /></g>; })()}
        <Box x={-3} y={-5.4} z={0.5} w={2.8} d={1.6} h={1.5} c={STEEL} /><Box x={-2.4} y={-4.4} z={0.5} w={1.6} d={0.9} h={0.9} c={NV} />
        {/* tongkang */}
        <g transform={`rotate(${roll} ${iso(0, 5)[0]} ${iso(0, 5)[1]})`}><g transform={`translate(0 ${-bob * S})`}>
          <path d={`M${pt(iso(-11.4, 7.4, -0.2))}L${pt(iso(9, 7.6, -0.2))}L${pt(iso(11.6, 5.4, -0.2))}L${pt(iso(9.6, 3, -0.2))}Z`} fill="url(#sh)" opacity={0} />
          <ellipse cx={iso(0, 7.3)[0]} cy={iso(0, 7.3)[1] + 26} rx={640} ry={90} transform={`rotate(29.9 ${iso(0, 7.3)[0]} ${iso(0, 7.3)[1] + 26})`} fill="url(#sh)" />
          <path d={poly(iso(-11, 7, 1.5), iso(9.4, 7, 1.5), iso(9.4, 7, -0.3), iso(-10.4, 7, -0.3))} fill={RED[1]} /><path d={poly(iso(-11, 7, 0.35), iso(9.4, 7, 0.35), iso(9.4, 7, -0.3), iso(-10.4, 7, -0.3))} fill="#5c2620" /><path d={poly(iso(9.4, 7, 1.5), iso(11.4, 5, 1.7), iso(11, 5, -0.3), iso(9.4, 7, -0.3))} fill="#c04b34" /><path d={poly(iso(11.4, 5, 1.7), iso(9.4, 3, 1.5), iso(9.4, 3, -0.3), iso(11, 5, -0.3))} fill={RED[2]} />
          <path d={`M${pt(iso(-11, 3, 1.5))}L${pt(iso(9.4, 3, 1.5))}L${pt(iso(11.4, 5, 1.7))}L${pt(iso(9.4, 7, 1.5))}L${pt(iso(-11, 7, 1.5))}Z`} fill="#f0ddc0" /><path d={`M${pt(iso(-11, 7, 1.18))}L${pt(iso(9.4, 7, 1.18))}`} stroke="#fff" strokeWidth={7} />
          {[[-7.2, 3.6], [-3.4, 3.6], [0.4, 3.6], [4.2, 3.6]].map(([x, w], i) => <g key={i}><path d={poly(iso(x - 0.14, 3.6, 1.62), iso(x + w - 0.1, 3.6, 1.62), iso(x + w - 0.1, 6.4, 1.62), iso(x - 0.14, 6.4, 1.62))} fill="#3b5a72" />{i < 3 ? <Pile x={x + 0.06} w={w - 0.4} h={[1.0, 0.55 + 0.1 * wave(t, 1), 0.8][i]} /> : <g><path d={poly(iso(x + 0.06, 3.8, 1.75), iso(x + w - 0.3, 3.8, 1.75), iso(x + w - 0.3, 6.2, 1.75), iso(x + 0.06, 6.2, 1.75))} fill="#6fa3c4" />{[0.6, 1.2, 1.8, 2.4].map((k) => <path key={k} d={`M${pt(iso(x + k, 3.8, 1.75))}L${pt(iso(x + k, 6.2, 1.75))}`} stroke="#4f83a6" strokeWidth={4} />)}</g>}</g>)}
          <Box x={-10.6} y={3.7} z={1.5} w={2.6} d={2.6} h={1.5} c={STEEL} /><Box x={-10.4} y={3.9} z={3} w={2.1} d={2.1} h={1.2} c={STEEL} /><path d={poly(iso(-10.2, 6, 3.4), iso(-8.5, 6, 3.4), iso(-8.5, 6, 4), iso(-10.2, 6, 4))} fill="#2c5478" /><path d={poly(iso(-8.3, 5.8, 3.4), iso(-8.3, 4.1, 3.4), iso(-8.3, 4.1, 4), iso(-8.3, 5.8, 4))} fill="#1e3d5c" /><Box x={-10.6} y={3.7} z={4.2} w={2.5} d={2.5} h={0.18} c={NV} /><Box x={-10.2} y={4.1} z={4.4} w={0.5} d={0.5} h={0.9} c={RED} />
          {[-10.6, 8.6].map((x) => <g key={x}><path d={`M${pt(iso(x, 3.05, 1.6))}Q${iso(x, 2.8, 0.7)[0]} ${iso(x, 2.8, 0.7)[1] + 14} ${pt(iso(x + 0.6, 2.2, 0.8))}`} stroke="#5c4a34" strokeWidth={5} fill="none" /></g>)}
        </g></g>
        {/* tali sawat condong */}
        {(() => { const m = iso(-1.6, 1.4, 0.5), n = P(0.64); return <path d={`M${m[0] - 22} ${m[1]}L${n[0]} ${n[1] + 10}L${m[0] + 22} ${m[1]}`} stroke="#4b6478" strokeWidth={9} fill="none" strokeLinejoin="round" />; })()}
        {(() => { const q = (u: number, dx: number, z: number) => iso(A[0] + dx, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + z); return <g><path d={poly(q(0, 0.4, 0), q(1, 0.4, 0), q(1, 0.4, -0.45), q(0, 0.4, -0.45))} fill="#2c5478" /><path d={poly(q(0, -0.4, 0), q(1, -0.4, 0), q(1, 0.4, 0), q(0, 0.4, 0))} fill="#41556a" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${pt(q(i / 18, 0.4, 0))}L${pt(q((i + 1) / 18, 0.4, -0.45))}`} stroke="#8fb4cf" strokeWidth={3} />)}{Array.from({length: 150}, (_, i) => { const r = mulberry32(i + 900), u = (r() + t * 5) % 1, p = q(u, (r() - 0.5) * 0.56, 0.05 + r() * 0.1); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={6} ry={4} fill={['#ffd468', '#f0ae3c', '#fff0b0'][i % 3]} />; })}<path d={`M${pt(q(0, 0.4, 0.04))}L${pt(q(1, 0.4, 0.04))}`} stroke="#f3c64e" strokeWidth={6} /></g>; })()}
        {/* curahan */}
        {Array.from({length: 90}, (_, i) => { const r = mulberry32(i + 1300), u = (t * 8 + r()) % 1, s = 4 + u * 12; return <ellipse key={i} cx={end[0] - 14 - u * 12 + (r() - 0.5) * s * 2} cy={end[1] + 6 + u * (0.4 + 0.6 * u) * (hold[1] - end[1] - 30)} rx={4.6} ry={5.5} fill={['#ffd468', '#e8a236', '#fff0b0'][i % 3]} />; })}
        {Array.from({length: 7}, (_, i) => { const u = (t * 3 + i / 7) % 1; return <circle key={i} cx={hold[0] - 14 + Math.cos(i * 2.4) * u * 70} cy={hold[1] - 40 - u * 30} r={16 + u * 30} fill="#ffeec0" opacity={0.3 * Math.sin(Math.PI * u)} />; })}
        {/* camar */}
        {[0, 1, 2].map((i) => { const a = TAU * (t + i / 3), x = 500 + Math.cos(a) * 190, y = 230 + Math.sin(a) * 66, f = Math.sin(TAU * (t * 9 + i * 0.3)) * 12; return <g key={i}><path d={`M${x - 26} ${y - f}Q${x - 10} ${y - 12} ${x} ${y}Q${x + 10} ${y - 12} ${x + 26} ${y - f}Q${x + 10} ${y - 3} ${x} ${y + 6}Q${x - 10} ${y - 3} ${x - 26} ${y - f}Z`} fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
