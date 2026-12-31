import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, useT, wave} from '../lib';

/** Unjuran 3D dikira sendiri ke SVG (CSS 3D terlalu berat pada 4K): kiub ais lutsinar dengan beri beku berpusing terapung dalam ruang sejuk. Ruang teks kiri. */
type B = {x: number; y: number; z: number; k: number; s: number};
const CUBES = (() => { const r = mulberry32(23), P = [[1290, 520, 120, 300], [1640, 300, -120, 215], [1010, 210, -260, 170], [1690, 770, 0, 220], [1020, 850, -60, 205], [1370, 130, -420, 160], [1330, 950, -300, 170], [740, 560, -640, 150], [1860, 540, -520, 170], [700, 120, -820, 130], [660, 960, -760, 140]]; return P.map(([x, y, z, s], i) => ({x, y, z, s, a: r() * 360, b: r() * 360, d: i % 2 ? 1 : -1, p: r(), berries: Array.from({length: i === 0 ? 5 : 3}, (_, k): B => ({x: (r() - 0.5) * 0.46, y: (r() - 0.5) * 0.46, z: (r() - 0.5) * 0.46, k: (i + k) % 3, s: 0.24 + r() * 0.1})), cr: Array.from({length: 6}, () => [r() * 80, r() * 80, r() * 180, r()])})); })();
const Berry: React.FC<{k: number; q: number}> = ({k, q}) => (
  <g transform={`scale(${q / 120})`}>
    {k === 0 ? <g><circle r={48} fill="url(#ib)" /><path d="M8 -4L16 8L28 4L22 16L30 26L16 24L10 36L4 24L-10 26L-2 14L-8 4L4 8Z" fill="#141c44" opacity={0.9} /><ellipse cx={-18} cy={-22} rx={14} ry={8} transform="rotate(-35 -18 -22)" fill="#dbe6ff" opacity={0.7} /></g>
      : k === 1 ? <g>{Array.from({length: 24}, (_, i) => { const a = i * 2.4, d = Math.sqrt(i / 24) * 40; return <g key={i}><circle cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={13} fill="#8a0f38" /><circle cx={Math.cos(a) * d - 1.6} cy={Math.sin(a) * d - 2.4} r={10.4} fill="#e83a62" /><circle cx={Math.cos(a) * d - 4} cy={Math.sin(a) * d - 5} r={3} fill="#ffd4de" /></g>; })}</g>
        : <g><circle r={44} fill="url(#ir)" /><ellipse cx={-16} cy={-18} rx={13} ry={7} transform="rotate(-35 -16 -18)" fill="#ffe4e4" opacity={0.85} /><path d="M4 -42C10 -54 20 -58 30 -58" stroke="#5a8a3a" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-6 -42Q4 -34 14 -42" stroke="#5a1018" strokeWidth={4} fill="none" /></g>}
  </g>
);
type V = [number, number, number];
const D = Math.PI / 180, PX = 1190, PY = 518, FOV = 1700;
const rotX = ([x, y, z]: V, a: number): V => { const c = Math.cos(a * D), s = Math.sin(a * D); return [x, y * c - z * s, y * s + z * c]; };
const rotY = ([x, y, z]: V, a: number): V => { const c = Math.cos(a * D), s = Math.sin(a * D); return [x * c + z * s, y, -x * s + z * c]; };
const rotZ = ([x, y, z]: V, a: number): V => { const c = Math.cos(a * D), s = Math.sin(a * D); return [x * c - y * s, x * s + y * c, z]; };
const FACES = [[0, 0], [90, 0], [180, 0], [270, 0], [0, 90], [0, -90]];

export const F147BerryIceCubes: React.FC = () => {
  const t = useT(), r = mulberry32(4);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 68% 42%, #f4fcff 0%, #c9ebf8 34%, #86c4e2 72%, #4b8fbd 100%)', overflow: 'hidden'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><defs><radialGradient id="ib" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#8fa8ee" /><stop offset="0.5" stopColor="#3c4f9e" /><stop offset="1" stopColor="#151c4a" /></radialGradient><radialGradient id="ir" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ff8a84" /><stop offset="0.5" stopColor="#d3202f" /><stop offset="1" stopColor="#6a0a1c" /></radialGradient></defs></svg>
      {Array.from({length: 46}, (_, i) => { const x = r() * 1920, y = r() * 1080, k = 1 + Math.floor(r() * 2), p = r(), s = 3 + r() * 9, u = (p + t * k) % 1; return <div key={i} style={{position: 'absolute', left: x + wave(t, 1, p) * 24, top: 1100 - u * 1180, width: s, height: s, borderRadius: '50%', background: '#fff', opacity: 0.75 * Math.sin(Math.PI * u)}} />; })}
      <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        {CUBES.map((c, i) => ({c, i})).sort((a, b) => a.c.z - b.c.z).map(({c, i}) => {
          const rx = -26 + wave(t, 1, c.p) * 13, ry = c.b + c.d * 360 * t, rz = wave(t, 1, c.p) * 9, h = c.s / 2, cy = c.y + wave(t, 1, c.p + 0.3) * 20;
          const pj = (v: V): V => { const [x, y, z] = rotZ(rotX(rotY(v, ry), rx), rz), f = FOV / (FOV - z - c.z); return [PX + (c.x + x - PX) * f, PY + (cy + y - PY) * f, f]; };
          const faces = FACES.map(([a, e], k) => {
            const at = (u: number, w: number) => pj(rotY(rotX([(u - 0.5) * c.s, (w - 0.5) * c.s, h], e), a)), poly = (m: number) => [[m, m], [1 - m, m], [1 - m, 1 - m], [m, 1 - m]].map(([u, w]) => at(u, w));
            const q = poly(0.012), area = q.reduce((n, v, j) => { const o = q[(j + 1) % 4]; return n + v[0] * o[1] - o[0] * v[1]; }, 0);
            return {k, at, q, inner: poly(0.06), front: area > 0};
          });
          const pts = (q: V[]) => q.map((v) => `${v[0].toFixed(2)},${v[1].toFixed(2)}`).join(' ');
          const Face = ({k, at, q, inner}: (typeof faces)[number]) => {
            const g = `ice${i}-${k}`, w = c.s * q[0][2], [g0, g1] = k % 2 ? [q[1], q[3]] : [q[0], q[2]];
            return (
              <g key={k}>
                <linearGradient id={g} gradientUnits="userSpaceOnUse" x1={g0[0]} y1={g0[1]} x2={g1[0]} y2={g1[1]}><stop offset="0" stopColor="#fff" stopOpacity={0.62} /><stop offset="0.26" stopColor="#def4fd" stopOpacity={0.2} /><stop offset="0.58" stopColor="#96d0ec" stopOpacity={0.13} /><stop offset="1" stopColor="#fff" stopOpacity={0.4} /></linearGradient>
                <polygon points={pts(q)} fill={`url(#${g})`} stroke="#fff" strokeOpacity={0.85} strokeWidth={w * 0.022} strokeLinejoin="round" />
                <polygon points={pts(inner)} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={w * 0.09} strokeLinejoin="round" />
                {c.cr.slice(k % 3, (k % 3) + 3).map((z, j) => { const l = 0.08 + z[3] * 0.12, u = 0.16 + z[0] / 125, v = 0.16 + z[1] / 125, m = z[2] * D, A = at(u - Math.cos(m) * l * 0.7, v - Math.sin(m) * l * 0.7), B = at(u + Math.cos(m) * l * 0.7, v + Math.sin(m) * l * 0.7); return <line key={j} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="#fff" strokeOpacity={0.7} strokeWidth={w * 0.012} strokeLinecap="round" />; })}
                {(() => { const A = at(0.17, 0.16), B = at(0.54, 0.12); return <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="#fff" strokeOpacity={0.7} strokeWidth={w * 0.07} strokeLinecap="round" />; })()}
              </g>
            );
          };
          const berries = c.berries.map((b, k) => ({b, k, p: pj([b.x * c.s, b.y * c.s, b.z * c.s])})).sort((a, b) => a.p[2] - b.p[2]);
          return (
            <g key={i}>
              {faces.filter((f) => !f.front).map(Face)}
              {berries.map(({b, k, p}) => <g key={k} transform={`translate(${p[0]} ${p[1]})`}><Berry k={b.k} q={b.s * c.s * 1.22 * p[2]} /></g>)}
              {faces.filter((f) => f.front).map(Face)}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(228,246,253,.62) 0%, rgba(228,246,253,.3) 24%, rgba(228,246,253,0) 44%)'}} />
    </AbsoluteFill>
  );
};
