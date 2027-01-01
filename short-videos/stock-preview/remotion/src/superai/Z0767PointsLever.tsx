import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** suis landasan mengubah laluan kereta ke jalan selamat | bilah beralih, kereta lalu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Unjuran isometrik: x ke kanan bawah, y ke kiri bawah, z ke atas. */
const ISO = {x: W / 2, y: H / 2, s: 1};
const iso = (x: number, y: number, z = 0) => [ISO.x + (x - y) * 0.866 * ISO.s, ISO.y + ((x + y) * 0.5 - z) * ISO.s];
const ip = (p: number[][]) => pl(p.map((a) => iso(a[0], a[1], a[2] ?? 0)));
/** Kotak isometrik: sudut belakang (x,y,z), saiz w (x) d (y) h (z). */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; l?: string; r?: string; o?: number}> = ({x, y, z = 0, w, d, h, c, l, r, o}) => (
  <g opacity={o}>
    <path d={ip([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={l ?? sh(c, -0.16)} />
    <path d={ip([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={r ?? sh(c, -0.34)} />
    <path d={ip([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c} />
  </g>
);

ISO.x = 960; ISO.y = 540; ISO.s = 0.88;
const S0: React.FC = () => {
  const t = useT();
const A = (u: number) => [-620 + u * 620, 0], B = (u: number) => { const q = ss(0, 0.8, u); return [u * 620, -250 * q]; }, D = (u: number) => [u * 620, 0], tr = (f: (u: number) => number[], n: number, u1 = 1) => { const P = N(41).map((i) => f(i / 40 * u1)), nr = P.map((p, i) => { const q = P[Math.min(40, i + 1)], o = P[Math.max(0, i - 1)], dx = q[0] - o[0], dy = q[1] - o[1], L = Math.hypot(dx, dy); return [-dy / L, dx / L]; }), rl = (s: number, z: number) => pl(P.map((p, i) => iso(p[0] + nr[i][0] * s, p[1] + nr[i][1] * s, z)), false); return <g>{N(n).map((i) => { const j = Math.round((i + 0.5) / n * 40), a = iso(P[j][0] + nr[j][0] * 46, P[j][1] + nr[j][1] * 46, 1), b = iso(P[j][0] - nr[j][0] * 46, P[j][1] - nr[j][1] * 46, 1); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#8a5f3e" strokeWidth={13} />; })}{[-28, 28].map((s) => <g key={s}><path d={rl(s, 4)} stroke="#4a5564" strokeWidth={11} fill="none" /><path d={rl(s, 10)} stroke="#c9d3de" strokeWidth={5} fill="none" /></g>)}</g>; };
const cart = (k: number) => { const u = mod(t + k / 3), x = u * 2, P = x < 1 ? A(x) : B(x - 1), q = x < 1 ? A(x + 0.01) : B(x - 0.99), a = Math.atan2(q[1] - P[1], q[0] - P[0]), C = Math.cos(a), S1 = Math.sin(a), rt = (p: number, r: number, z: number) => iso(P[0] + p * C - r * S1, P[1] + p * S1 + r * C, z), w = 62, h = 36, f = (pts: number[][], c: string) => <path d={pl(pts.map((v) => rt(v[0], v[1], v[2])))} fill={c} />, c0 = ['#e8604c', '#3f9fe0', '#ffc53a'][k], op = Math.min(1, u * 14, (1 - u) * 14), e = rt(w, 0, 50); return {s: P[0] + P[1], el: <g key={k} opacity={op}>{f([[-w, h, 12], [w, h, 12], [w, h, 62], [-w, h, 62]], sh(c0, -0.16))}{f([[w, h, 12], [w, -h, 12], [w, -h, 62], [w, h, 62]], sh(c0, -0.34))}{f([[-w, -h, 62], [w, -h, 62], [w, h, 62], [-w, h, 62]], c0)}{f([[-w + 12, -h + 10, 62], [w - 12, -h + 10, 62], [w - 12, h - 10, 62], [-w + 12, h - 10, 62]], sh(c0, 0.3))}<Gl x={e[0]} y={e[1]} r={50} c="#fff3c0" /><circle cx={e[0]} cy={e[1]} r={9} fill="#fffbe8" /></g>}; };
const th = pulse(mod(t * 3), 0.9, 0.09), sg = iso(-30, 130, 0), tree = (x: number, y: number, s: number, i: number) => { const p = iso(x, y, 0); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><ellipse cx={12} cy={4} rx={38} ry={14} fill="#1f4a2a" opacity={0.3} /><rect x={-7} y={-28} width={14} height={30} fill="#8a5f3c" />{N(3).map((j) => <path key={j} d={`M${-46 + j * 9} ${-24 - j * 34}L${2 * wave(t, 2, i * 0.2)} ${-92 - j * 34}L${46 - j * 9} ${-24 - j * 34}Z`} fill={['#3f8f5a', '#4fa868', '#66bf7c'][j]} />)}</g>; }, cs = [0, 1, 2].map(cart).sort((a, b) => a.s - b.s);
return <>
  <Bg c={['#d7eef2', '#c0e3dc', '#a8d4c4']} /><Sd x={960} y={600} rx={960} ry={440} c="#1f4f46" o={0.35} /><Bx x={-640} y={-420} z={-44} w={1280} d={840} h={44} c="#a3d68f" l="#9a7350" r="#7f5b3c" />
  <path d={ip([[250, 420], [250, -60], [470, -90], [500, 420]])} fill="#5f9fc4" opacity={0} /><path d={ip([[330, -90], [460, -110], [480, 420], [300, 420]])} fill="#7a5638" /><path d={ip([[350, -70, -4], [446, -84, -4], [460, 420, -4], [322, 420, -4]])} fill="#3f9fd0" />{N(6).map((i) => { const y = mix(-50, 400, mod(i / 6 + t * 2)), p = iso(372 + (i % 2) * 34, y, -4); return <path key={i} d={`M${p[0]} ${p[1]}l-26 15`} stroke="#c9ecf7" strokeWidth={6} strokeLinecap="round" opacity={0.8} />; })}
  {tree(-520, -330, 1.1, 0)}{tree(-380, -250, 0.9, 1)}{tree(-180, -340, 1.15, 2)}{tree(40, -330, 0.85, 3)}{tree(540, -370, 0.8, 9)}
  {tr(D, 11, 0.5)}{tr((u) => [460 + u * 160, 0], 5)}{tr(B, 16)}{tr(A, 15)}
  {[[318, 0], [470, 0]].map(([x], i) => <g key={i}>{i ? null : <><Bx x={x - 40} y={-62} z={0} w={14} d={124} h={70} c="#ff5a4a" /><path d={ip([[x - 25.5, -62, 40], [x - 25.5, -20, 40], [x - 25.5, -20, 66], [x - 25.5, -62, 66]])} fill="#fff" /><path d={ip([[x - 25.5, 20, 40], [x - 25.5, 62, 40], [x - 25.5, 62, 66], [x - 25.5, 20, 66]])} fill="#fff" /></>}</g>)}{(() => { const p = iso(285, 0, 96); return <><Gl x={p[0]} y={p[1]} r={90} c="#ff5a4a" o={0.3 + 0.7 * pulse(mod(t * 6), 0.5, 0.16)} /><circle cx={p[0]} cy={p[1]} r={13} fill="#ff7a6a" /></>; })()}
  {(() => { const a = iso(-30, 28, 12), b = iso(70, 28 - 30 * (1 - 0), 12); return <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#ffcf4a" strokeWidth={8} strokeLinecap="round" />; })()}{cs.map((c) => c.el)}
  <g transform={`translate(${sg[0]} ${sg[1]})`}><ellipse cy={6} rx={56} ry={22} fill="#1f4a2a" opacity={0.3} /><path d="M-40 0L0 -20L40 0L0 22Z" fill="#5f6c7c" /><path d="M-40 0V12L0 34V22ZM40 0V12L0 34V22Z" fill="#46525f" /><g transform={`rotate(${34 - 12 * th})`}><path d="M0 0V-130" stroke="#d9e0e8" strokeWidth={13} strokeLinecap="round" /><circle cy={-138} r={23} fill="#3fbf7a" /><circle cx={-7} cy={-146} r={7} fill="#fff" opacity={0.7} /></g></g>{tree(-500, 300, 1.2, 4)}{tree(-280, 340, 1, 5)}{tree(160, 330, 1.15, 6)}{tree(560, 300, 1, 7)}{tree(580, 160, 0.8, 8)}
</>;
};

export const Z0767PointsLever: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
