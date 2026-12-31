import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Rumah exploded view: bumbung, loteng, tingkat, lantai dan asas terpisah menegak kemudian bercantum semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const iso = (x: number, y: number, z: number) => [960 + (x - y) * 0.866, 670 + (x + y) * 0.5 - z] as const;
/** kotak isometrik: x,y tapak, z aras, w,d,h saiz; c = [atas, kiri, kanan] */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => <g>
  <path d={pth([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} />
  <path d={pth([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} />
  <path d={pth([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} />
</g>;
const A = 210, B = 150;
const wallL = ['#ffffff', '#f3efe8', '#ffb98a'], CO = '#ff8a4a';
const pl = (p: number[][]) => pth(p.map((q) => iso(q[0], q[1], q[2])));

export const W295ExplodedHome: React.FC = () => {
  const t = useT();
  const e = ss(0.06, 0.36, t) - ss(0.64, 0.92, t), z = (k: number) => k * e * 52 + wave(t, 1, k * 0.12) * 5 * e, base = -118;
  const Z = {f: base - e * 50, s: base + 14 - e * 22, g: base + 28 + e * 8, u: base + 138 + z(1), a: base + 242 + z(2), r: base + 254 + z(3), t: base + 254 + z(4)};
  const Walls = ({z0, h, up}: {z0: number; h: number; up: boolean}) => <g>
    <path d={pl([[-A, -B, z0], [A, -B, z0], [A, -B, z0 + h], [-A, -B, z0 + h]])} fill="#e3ddd3" /><path d={pl([[-A, -B, z0], [-A, B, z0], [-A, B, z0 + h], [-A, -B, z0 + h]])} fill="#efe9df" /><path d={pl([[-A, -B, z0], [A, -B, z0], [A, B, z0], [-A, B, z0]])} fill={up ? '#e9c79c' : '#d9b184'} />{seq(8).map((i) => <path key={i} d={pth([iso(-A + 26 + i * 52, -B, z0), iso(-A + 26 + i * 52, B, z0)], false)} stroke="#b98a5c" strokeWidth={2.4} opacity={0.6} />)}
    {up ? <g><Box x={-170} y={-120} z={z0} w={120} d={90} h={26} c={['#8fc4e8', '#5f9ac4', '#4a83ab']} /><Box x={-170} y={-120} z={z0 + 26} w={34} d={90} h={12} c={['#fff', '#e6ebf0', '#cfd8e0']} /><Box x={70} y={-130} z={z0} w={110} d={34} h={62} c={['#d99a5c', '#b87a40', '#9a6432']} /></g> : <g><Box x={-180} y={-126} z={z0} w={150} d={46} h={34} c={['#ff9a6a', '#e07a4a', '#c4633a']} /><Box x={-180} y={-126} z={z0 + 34} w={150} d={18} h={26} c={['#ffb08a', '#e88a5c', '#cc6e44']} /><Box x={40} y={-130} z={z0} w={140} d={40} h={46} c={['#fff', '#d9e3ea', '#bccad4']} /><Box x={-120} y={-30} z={z0} w={70} d={46} h={20} c={['#c98f58', '#a8713e', '#8f5c30']} /></g>}
    <path d={pl([[-A, B, z0], [A, B, z0], [A, B, z0 + h], [-A, B, z0 + h]])} fill="#ffffff" opacity={1 - e * 0.62} /><path d={pl([[A, -B, z0], [A, B, z0], [A, B, z0 + h], [A, -B, z0 + h]])} fill="#dfe7ed" opacity={1 - e * 0.62} />
    {(up ? [-150, -20, 110] : [-150, 90]).map((x) => <g key={x}><path d={pl([[x, B, z0 + h * 0.3], [x + 58, B, z0 + h * 0.3], [x + 58, B, z0 + h * 0.8], [x, B, z0 + h * 0.8]])} fill="#6fb4e0" stroke="#fff" strokeWidth={6} /><path d={pth([iso(x + 29, B, z0 + h * 0.3), iso(x + 29, B, z0 + h * 0.8)], false)} stroke="#fff" strokeWidth={4} /></g>)}{!up && <path d={pl([[-30, B, z0], [30, B, z0], [30, B, z0 + h * 0.78], [-30, B, z0 + h * 0.78]])} fill={CO} stroke="#fff" strokeWidth={5} />}
    {[-90, 40].map((y) => <path key={y} d={pl([[A, y, z0 + h * 0.3], [A, y + 54, z0 + h * 0.3], [A, y + 54, z0 + h * 0.8], [A, y, z0 + h * 0.8]])} fill="#5a9ac8" stroke="#fff" strokeWidth={5} />)}
    <path d={pl([[-A, B, z0 + h], [A, B, z0 + h], [A, -B, z0 + h], [-A, -B, z0 + h]])} fill="none" stroke="#c9d3da" strokeWidth={6} strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#eaf1f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#f7fafb', '#d6e4ec')}{G('sd', '#3a5a70 0 .35', '#3a5a70 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{seq(8).map((i) => <circle key={i} cx={960} cy={540} r={180 + i * 130} fill="none" stroke="#fff" strokeWidth={24} opacity={0.5 - i * 0.05} />)}
        <ellipse cx={960} cy={870 + e * 40} rx={430} ry={150} fill="url(#sd)" />
        <Box x={-A - 24} y={-B - 24} z={Z.f - 34} w={A * 2 + 48} d={B * 2 + 48} h={34} c={['#b9c4cc', '#93a1ab', '#7d8c97']} />{seq(5).map((i) => <path key={i} d={pth([iso(-A + i * 105, -B - 20, Z.f), iso(-A + i * 105, B + 20, Z.f)], false)} stroke="#7d8c97" strokeWidth={3} strokeDasharray="10 8" />)}
        <Box x={-A - 10} y={-B - 10} z={Z.s} w={A * 2 + 20} d={B * 2 + 20} h={14} c={['#e9d6b8', '#c9ae88', '#b0946c']} />
        <Walls z0={Z.g} h={110} up={false} /><Walls z0={Z.u} h={104} up />
        <Box x={-A - 6} y={-B - 6} z={Z.a} w={A * 2 + 12} d={B * 2 + 12} h={12} c={['#f3dcb8', '#d3b48a', '#b8986e']} />
        {(() => { const r = Z.r, h = 150; return <g>{seq(7).map((i) => { const x = -A + i * 70; return <path key={i} d={pth([iso(x, -B, r), iso(x, 0, r + h - 12), iso(x, B, r)], false)} stroke={i === 6 ? '#b87a40' : '#d99a5c'} strokeWidth={11} fill="none" strokeLinejoin="round" />; })}<path d={pth([iso(-A, 0, r + h - 12), iso(A, 0, r + h - 12)], false)} stroke="#b87a40" strokeWidth={11} />{[0.5].map((k) => <path key={k} d={pth([iso(-A, B * k, r + h * k - 8), iso(A, B * k, r + h * k - 8)], false)} stroke="#d99a5c" strokeWidth={8} />)}</g>; })()}
        {(() => { const r = Z.t, h = 156, o = 34; return <g><path d={pl([[A + 22, -B - o, r - 22], [A + 22, 0, r + h], [A + 22, B + o, r - 22]])} fill="#ffe3cf" opacity={1 - e * 0.5} /><path d={pl([[-A - 22, -B - o, r - 22], [A + 22, -B - o, r - 22], [A + 22, 0, r + h], [-A - 22, 0, r + h]])} fill="#c95a24" /><path d={pl([[-A - 22, B + o, r - 22], [A + 22, B + o, r - 22], [A + 22, 0, r + h], [-A - 22, 0, r + h]])} fill="#ff8a4a" />{seq(6).map((i) => { const k = (i + 0.6) / 6.4; return <path key={i} d={pth([iso(-A - 22, (B + o) * (1 - k), r - 22 + (h + 22) * k), iso(A + 22, (B + o) * (1 - k), r - 22 + (h + 22) * k)], false)} stroke="#e06a2c" strokeWidth={4.5} strokeDasharray="34 6" strokeDashoffset={i % 2 ? 20 : 0} />; })}<Box x={70} y={-46} z={r + 86} w={48} d={48} h={118} c={['#fff', '#d9e3ea', '#b9c8d3']} /><path d={pl([[-A - 22, B + o, r - 22], [A + 22, B + o, r - 22]])} stroke="#fff" strokeWidth={6} /></g>; })()}
        {e > 0.05 && <g opacity={e}>{[[-A, B], [A, B], [A, -B]].map(([x, y], i) => { const a = iso(x, y, Z.f), b = iso(x, y, Z.t - 10); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#5a9ac8" strokeWidth={3} strokeDasharray="12 10" strokeDashoffset={-t * 220} />; })}{[Z.f - 12, Z.s + 8, Z.g + 56, Z.u + 52, Z.a + 6, Z.r + 70, Z.t + 60].map((zz, i) => { const s = i % 2 ? -1 : 1, p = iso(s > 0 ? A + 24 : -A - 24, s > 0 ? -B : B, zz), q = 960 + s * (560 + (i % 3) * 40); return <g key={i}><path d={`M${p[0]} ${p[1]}L${p[0] + s * 60} ${p[1] - 26}H${q}`} stroke="#5a9ac8" strokeWidth={3} fill="none" /><circle cx={p[0]} cy={p[1]} r={7} fill="#5a9ac8" /><circle cx={q} cy={p[1] - 26} r={9} fill={CO} /></g>; })}</g>}
      </svg>
    </AbsoluteFill>
  );
};
