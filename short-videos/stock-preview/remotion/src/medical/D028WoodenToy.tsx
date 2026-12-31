import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Ambulans kayu bergolek mengelilingi landasan bulat atas meja; pandangan serong, unjuran dikira sendiri. */
const pj = (x: number, y: number, z = 0): [number, number] => [960 + (x - y) * 0.78, 590 + (x + y) * 0.42 - z * 0.92];
const GR = L(46, 3, (r) => [r() * W, r() * H, 200 + r() * 700, r()]);
export const D028WoodenToy: React.FC = () => {
  const t = useT(), RR = 330, a = TAU * t;
  const ell = (r: number, z = 0) => P(N(72).map((i) => pj(Math.cos((i / 72) * TAU) * r, Math.sin((i / 72) * TAU) * r, z)));
  const Block: React.FC<{cx: number; cy: number; z: number; w: number; d: number; h: number; q: number; c: string[]}> = ({cx, cy, z, w, d, h, q, c}) => {
    const co = Math.cos(q), si = Math.sin(q), p = (u: number, v: number, zz: number) => pj(cx + u * co - v * si, cy + u * si + v * co, zz), k = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];
    return <g>{k.map((_, i) => { const n = k[(i + 1) % 4], m = k[i], nx = n[1] - m[1], ny = -(n[0] - m[0]), l = Math.hypot(nx, ny), wx = (nx * co - ny * si) / l, wy = (nx * si + ny * co) / l; return wx + wy > 0 ? <path key={i} d={P([p(m[0], m[1], z), p(n[0], n[1], z), p(n[0], n[1], z + h), p(m[0], m[1], z + h)])} fill={mix(c[1], c[2], 0.5 + 0.5 * (wx - wy) * 0.7)} /> : null; })}<path d={P(k.map((m) => p(m[0], m[1], z + h)))} fill={c[0]} stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} /></g>;
  };
  const Tree: React.FC<{x: number; y: number; c: string; d: string}> = ({x, y, c, d}) => { const [px, py] = pj(x, y); return <g transform={`translate(${px} ${py})`}><ellipse cx={34} cy={10} rx={62} ry={20} fill="#5b3416" opacity={0.28} /><rect x={-10} y={-44} width={20} height={48} fill="#b57a42" /><path d="M0 -190L-58 -40Q0 -18 58 -40Z" fill={c} /><path d="M0 -190L58 -40Q30 -30 8 -29Z" fill={d} /></g>; };
  const vx = Math.cos(a) * RR, vy = Math.sin(a) * RR, q = a + Math.PI / 2, fw = (u: number, v = 0): [number, number] => [vx + Math.cos(q) * u - Math.sin(q) * v, vy + Math.sin(q) * u + Math.cos(q) * v];
  const Car = () => { const [bx, by] = fw(-22), [hx, hy] = fw(72), [sx, sy] = pj(vx + 26, vy + 4), wl = [[-62, 50], [62, 50], [-62, -50], [62, -50]].map(([u, v]) => ({p: fw(u, v), v})).sort((m, n) => m.p[0] + m.p[1] - n.p[0] - n.p[1]);
    const Wl = (o: {p: [number, number]}, i: number) => { const [x, y] = pj(o.p[0], o.p[1], 22), sk = Math.abs(Math.cos(q + Math.PI / 4)) * 0.6 + 0.4; return <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={27 * sk} ry={27} fill="#7b4a22" /><ellipse rx={20 * sk} ry={20} fill="#c98d50" /><g transform={`scale(${sk} 1) rotate(${t * 360 * 9})`}><circle cx={0} cy={-11} r={4} fill="#7b4a22" /><circle cx={0} cy={11} r={4} fill="#7b4a22" /></g></g>; };
    const nx = -Math.sin(q), ny = Math.cos(q), s = nx + ny > 0 ? 1 : -1, e = (u: number, z: number) => { const f = fw(-22 + u, s * 49.5); return pj(f[0], f[1], z); }, cw = 11, cz = 74;
    return <g><ellipse cx={sx} cy={sy + 6} rx={128} ry={56} fill="#5b3416" opacity={0.3} />{wl.slice(0, 2).map(Wl)}<Block cx={vx} cy={vy} z={18} w={186} d={92} h={18} q={q} c={['#e0a868', '#b57a42', '#d09553']} />{(() => { const A = <Block key="a" cx={bx} cy={by} z={36} w={132} d={98} h={88} q={q} c={['#fbf3e2', '#d8c6a4', '#f1e4c9']} />, B = <Block key="b" cx={hx} cy={hy} z={36} w={54} d={94} h={50} q={q} c={['#58b68e', '#2f8a66', '#46a37d']} />; return hx + hy > bx + by ? [A, B] : [B, A]; })()}
      <path d={P([e(-cw, cz - 34), e(cw, cz - 34), e(cw, cz - cw), e(34, cz - cw), e(34, cz + cw), e(cw, cz + cw), e(cw, cz + 34), e(-cw, cz + 34), e(-cw, cz + cw), e(-34, cz + cw), e(-34, cz - cw), e(-cw, cz - cw)])} fill="#2f8a66" />
      <Block cx={fw(12)[0]} cy={fw(12)[1]} z={124} w={22} d={64} h={16} q={q} c={[mix('#5a9fd8', '#d9f0ff', 0.5 + 0.5 * wave(t, 10)), '#2f6fa8', '#4588c4']} />{wl.slice(2).map(Wl)}</g>; };
  const items = [{k: 0, el: <Tree x={-60} y={-90} c="#6fb67a" d="#4b935c" />}, {k: -60, el: <Tree x={90} y={-120} c="#8cc68a" d="#5fa268" />}, {k: 40, el: <Tree x={-110} y={60} c="#5aa87a" d="#3c8660" />}, {k: vx + vy, el: <Car />}, {k: -900, el: <g><Block cx={-440} cy={-330} z={0} w={210} d={150} h={96} q={0} c={['#fdf6e6', '#c9a97a', '#ecd7b0']} /><Block cx={-440} cy={-330} z={96} w={236} d={176} h={22} q={0} c={['#e58a5c', '#bb6238', '#d17447']} /></g>}, {k: 860, el: <Tree x={520} y={330} c="#f0b85a" d="#cf9238" />}, {k: 700, el: <Tree x={210} y={560} c="#6fb67a" d="#4b935c" />}].sort((m, n) => m.k - n.k);
  return (
    <Sv bg="#e8c08a">
      <defs><G id="tb" d="0 0 1 1" s="0 #f3d5a3, 1 #d9a868" /><R id="v" r={0.78} s=".4 #6b3b14 0, 1 #6b3b14 .45" /><R id="lt" cx={0.3} cy={0.2} r={0.8} s="0 #fff6dc .6, 1 #fff6dc 0" /></defs>
      <rect width={W} height={H} fill="url(#tb)" />{N(6).map((i) => <path key={i} d={`M0 ${i * 200 - 10}H1920`} stroke="#a9713a" strokeWidth={5} opacity={0.5} />)}{GR.map((g, i) => <path key={i} d={`M${g[0] - 200} ${g[1]}q${g[2] * 0.3} ${-8 + g[3] * 16} ${g[2] * 0.6} 0t${g[2] * 0.4} 3`} stroke="#b57d42" strokeWidth={2 + g[3] * 3} fill="none" opacity={0.32} />)}<rect width={W} height={H} fill="url(#lt)" />
      <g transform="translate(14 26)"><path d={ell(430)} fill="#5b3416" opacity={0.3} /></g><path d={ell(430)} fill="#b57a42" /><path d={ell(430, 20)} fill="#efca92" /><path d={ell(392, 20)} fill="#c48b4d" /><path d={ell(386, 14)} fill="#dcaa6a" /><path d={ell(276, 14)} fill="#c48b4d" /><path d={ell(270, 20)} fill="#a5cf8e" /><path d={ell(256, 20)} fill="#b7dc9d" />
      {N(24).map((i) => { const q0 = (i / 24) * TAU; return <path key={i} d={P([[318, -0.03], [342, -0.03], [342, 0.05], [318, 0.05]].map(([r, d]) => pj(Math.cos(q0 + d) * r, Math.sin(q0 + d) * r, 14)))} fill="#f7e6c4" />; })}
      {items.map((m, i) => <g key={i}>{m.el}</g>)}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
