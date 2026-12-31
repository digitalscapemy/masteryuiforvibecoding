import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah kaca lutsinar di padang senja: batu melayang memutik retak jaring yang merebak, kemudian kaca pulih. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const iso = (x: number, y: number, z: number) => [1270 + (x - y) * 0.88, 800 + (x + y) * 0.4 - z] as const;
/** kotak isometrik: x,y tapak, z aras, w,d,h saiz; c = [atas, kiri, kanan] */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => <g>
  <path d={pth([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} />
  <path d={pth([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} />
  <path d={pth([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} />
</g>;
const uv = (a: readonly number[], b: readonly number[], c: readonly number[], d: readonly number[]) => (u: number, v: number) => [0, 1].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v);
const WEB = (cx: number, cy: number, seed: number) => { const r = mulberry32(seed), n = 13, ray = seq(n).map((i) => { const a = i / n * TAU + r() * 0.3; return seq(7).map((k) => { const q = k / 6 * (0.55 + r() * 0.12), b = a + (r() - 0.5) * 0.12; return [cx + Math.cos(b) * q, cy + Math.sin(b) * q * 1.15]; }); }); return {ray, ring: [1, 2, 3, 4, 5].map((k) => seq(n).map((i) => [ray[i][k], ray[(i + 1) % n][k]]).filter(() => r() > 0.16))}; };
const HT = [{w: 0, u: 0.46, v: 0.52, t: 0.2, s: 4}, {w: 1, u: 0.55, v: 0.45, t: 0.42, s: 9}], WB = HT.map((h) => WEB(h.u, h.v, h.s));
const GR = many(6, 150, (r, i) => ({x: i * 13 + r() * 10, h: 20 + r() * 64, p: r()}));

export const W258GlassHouse: React.FC = () => {
  const t = useT();
  const S = 230, Z = 300, RZ = 460, A = iso(-S, S, 0), B = iso(S, S, 0), C = iso(S, -S, 0), A1 = iso(-S, S, Z), B1 = iso(S, S, Z), C1 = iso(S, -S, Z), D1 = iso(-S, -S, Z), D = iso(-S, -S, 0), P1 = iso(0, S, RZ), P2 = iso(0, -S, RZ);
  const F = [uv(A, B, B1, A1), uv(B, C, C1, B1)], heal = 1 - ss(0.76, 0.92, t), sh = wave(t, 1) * 0.12;
  const bar = (p: (readonly number[])[], z = true) => <><path d={pth(p, z)} fill="none" stroke="#5a7a9a" strokeWidth={13} strokeLinejoin="round" /><path d={pth(p, z)} fill="none" stroke="#f4fbff" strokeWidth={7} strokeLinejoin="round" /></>;
  return (
    <AbsoluteFill style={{background: '#f7c9b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#8fb4e8', '#d9b8e6 .4', '#ffc9b0 .72', '#ffe3b8')}{L('gr', 1, '#a9cf8f', '#5f9a78')}{L('g1', 2, '#ffffff 0 .55', '#a9e3f5 .4 .22', '#d9b8f5 .7 .3', '#ffffff 1 .42')}{L('g2', 2, '#ffd9ec 0 .4', '#8fc8f0 .5 .3', '#ffffff 1 .3')}{L('g3', 2, '#ffffff 0 .6', '#b8f0e6 .5 .3', '#ffd0e0 1 .4')}{G('sd', '#2f5a5a 0 .4', '#2f5a5a 1 0')}{G('sn', '#fff8d9', '#ffe9b0 .3 .8', '#ffe9b0 1 0')}{G('lm', '#ffe39a 0 .85', '#ffe39a 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={620} cy={690} r={330} fill="url(#sn)" />{[[250, 200, 1.1], [820, 130, 0.8], [1700, 230, 0.9]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`} d="M-130 30C-170 30 -166 -22 -118 -20C-104 -72 -24 -76 -2 -38C34 -64 98 -40 90 -6C134 -8 134 30 96 30Z" fill="#fff" opacity={0.7} />)}
        <path d="M0 740Q260 650 620 710T1300 690T1920 720V1080H0Z" fill="#8fb8b0" /><path d="M0 790Q500 740 1000 780T1920 770V1080H0Z" fill="url(#gr)" /><ellipse cx={1270} cy={830} rx={520} ry={130} fill="url(#sd)" />
        <path d={pth([A, B, C, D])} fill="#fff" opacity={0.5} />
        <g><path d={pth([D, C, C1, D1])} fill="#d9f3ff" opacity={0.28} /><path d={pth([A, D, D1, A1])} fill="#fff" opacity={0.22} />{bar([D, D1], false)}
          <Box x={-130} y={-60} w={180} d={130} h={56} c={['#ff9a8a', '#e06a5f', '#c9564f']} /><Box x={-130} y={-80} z={50} w={180} d={34} h={56} c={['#ffb3a6', '#e87c70', '#d1625a']} /><Box x={110} y={-120} w={50} d={50} h={36} c={['#e3b07a', '#b87f4a', '#a06a3a']} />{(() => { const p = iso(135, -95, 36); return <g><path d={`M${p[0]} ${p[1]}V${p[1] - 110}`} stroke="#8a6a4a" strokeWidth={7} /><circle cx={p[0]} cy={p[1] - 130} r={120} fill="url(#lm)" opacity={0.75 + 0.15 * wave(t, 3)} /><path d={`M${p[0] - 36} ${p[1] - 104}L${p[0] - 20} ${p[1] - 156}H${p[0] + 20}L${p[0] + 36} ${p[1] - 104}Z`} fill="#fff3c8" /></g>; })()}</g>
        <path d={pth([A, B, B1, A1])} fill="url(#g1)" /><path d={pth([B, C, C1, B1])} fill="url(#g2)" /><path d={pth([A1, B1, P1])} fill="url(#g1)" /><path d={pth([B1, C1, P2, P1])} fill="url(#g3)" />
        {[0, 1].map((w) => <g key={w}><path d={pth([F[w](0.1 + sh, 0), F[w](0.28 + sh, 0), F[w](0.5 + sh, 1), F[w](0.32 + sh, 1)])} fill="#fff" opacity={0.35} /><path d={pth([F[w](0.36 + sh, 0), F[w](0.42 + sh, 0), F[w](0.64 + sh, 1), F[w](0.58 + sh, 1)])} fill="#fff" opacity={0.3} />{bar([F[w](0.5, 0), F[w](0.5, 1)], false)}{bar([F[w](0, 0.62), F[w](1, 0.62)], false)}</g>)}
        {bar([A, B, B1, A1])}{bar([B, C, C1, B1])}{bar([A1, B1, P1])}{bar([B1, C1, P2, P1])}
        {HT.map((h, i) => { const g = ss(h.t, h.t + 0.1, t) * heal, f = F[h.w]; return g > 0.01 ? <g key={i} strokeLinecap="round" fill="none"><path d={WB[i].ray.map((r) => pth(r.slice(0, 2 + Math.floor(g * 5)).map(([u, v]) => f(Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)))), false)).join('')} stroke="#fff" strokeWidth={4.5} opacity={heal} /><path d={WB[i].ring.slice(0, Math.ceil(g * 5)).flat().map((e) => pth(e.map(([u, v]) => f(Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)))), false)).join('')} stroke="#eaf7ff" strokeWidth={3} opacity={heal * 0.9} />{(() => { const p = f(h.u, h.v); return <circle cx={p[0]} cy={p[1]} r={15 * heal} fill="#4a6a8a" stroke="none" />; })()}</g> : null; })}
        {HT.map((h, i) => { const u = (t - h.t + 0.09) / 0.09, p = F[h.w](h.u, h.v), v = (t - h.t) / 0.13; return <g key={i}>{u > 0 && u < 1 && <g transform={`translate(${p[0] - (1 - u) * (i ? -620 : 900)} ${p[1] - (1 - u) * 60 - Math.sin(u * Math.PI) * 170}) rotate(${u * 420})`}><path d="M-26 -8L-10 -26L16 -22L28 2L14 24L-14 22Z" fill="#7a7f8a" /><path d="M-10 -26L16 -22L4 -4L-26 -8Z" fill="#a9b0ba" /></g>}{v > 0 && v < 1 && <g>{seq(12).map((k) => { const a = k * 2.4, q = v * (120 + (k % 4) * 40); return <path key={k} transform={`translate(${p[0] + Math.cos(a) * q} ${p[1] + Math.sin(a) * q + v * v * 260}) rotate(${k * 50 + v * 300}) scale(${1 - v})`} d="M-14 10L0 -18L12 8Z" fill="#fff" stroke="#a9d9f0" strokeWidth={2} />; })}<g transform={`translate(${p[0] + (i ? 1 : -1) * v * 110} ${p[1] + v * v * 330}) rotate(${-v * 200})`} opacity={1 - ss(0.8, 1, v)}><path d="M-26 -8L-10 -26L16 -22L28 2L14 24L-14 22Z" fill="#7a7f8a" /></g></g>}</g>; })}
        {GR.map((g, i) => <path key={i} d={`M${g.x} 1090Q${g.x} ${1090 - g.h} ${g.x + wave(t, 2, g.p * 0.2 - g.x / 1500) * 12} ${1070 - g.h}`} stroke={i % 2 ? '#4a8a6a' : '#7fb87a'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
