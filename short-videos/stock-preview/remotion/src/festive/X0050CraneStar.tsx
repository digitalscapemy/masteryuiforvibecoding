import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const I = (x: number, y: number, z = 0) => [1230 + (x - y) * 0.693, 810 + (x + y) * 0.4 - z * 0.8];
const Bx: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={poly([I(x, y, z + h), I(x + a, y, z + h), I(x + a, y + b, z + h), I(x, y + b, z + h)])} fill={mix(c, '#ffffff', 0.35)} /><path d={poly([I(x, y + b, z + h), I(x + a, y + b, z + h), I(x + a, y + b, z), I(x, y + b, z)])} fill={c} /><path d={poly([I(x + a, y, z + h), I(x + a, y + b, z + h), I(x + a, y + b, z), I(x + a, y, z)])} fill={mix(c, '#16324a', 0.35)} /></g>;
const TI = [[190, 0], [160, 62], [130, 124], [100, 186], [70, 248], [42, 310]];
const lat = (p: number[][], q: number[][], n: number) => { const L = (a: number[], b: number[], u: number) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; let d = poly([p[0], p[1]], false) + poly([q[0], q[1]], false); for (let i = 0; i < n; i++) d += poly([L(p[0], p[1], i / n), L(q[0], q[1], (i + 0.5) / n), L(p[0], p[1], (i + 1) / n)], false); return d; };
export const X0050CraneStar: React.FC = () => {
  const t = useT();

  const dn = hold(t, 0.16, 0.42, 0.66, 0.9), tr = 1 - hold(t, 0.02, 0.22, 0.84, 0.99) * 1, TX = -250, TY = 250, TOP = 760, rel = ss(0.42, 0.46, t) - ss(0.6, 0.64, t);
  const u = 0.5 + 0.28 * tr, tip = [300, 200], px = TX + (0 - TX) * (1 + (u - 0.5) * 0.9) , py = TY + (0 - TY) * (1 + (u - 0.5) * 0.9), hz = 648 - dn * 128, on = rel > 0.02;
  const H0 = I(px, py, TOP + 10), HK = I(px, py, hz), ST = on ? I(0, 0, 430) : [HK[0], HK[1] + 72];
  return (
    <Svg bg="#bfe0ee">
      <defs><LG id="b" c={['#8ecbe6', '#cfe9f2 .6', '#eef7fa']} /><RG id="g" c={['#fff6cf 0 1', '#ffd45a .3 .5', '#ffd45a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{[[0.1, 170, 1], [0.5, 90, 0.8], [0.8, 260, 1.1]].map(([p, y, s], i) => <path key={i} transform={`translate(${mod(p + t) * 2500 - 290} ${y}) scale(${s})`} d="M-130 20C-150 -6 -110 -24 -84 -12C-70 -50 -10 -54 6 -22C30 -44 78 -34 80 -4C112 -12 140 4 128 20Z" fill="#fff" opacity={0.85} />)}
      <path d={poly([I(-620, -620), I(620, -620), I(620, 620), I(-620, 620)])} fill="#f4f9fb" /><path d={poly([I(-620, 620), I(620, 620), I(620, 620, -60), I(-620, 620, -60)])} fill="#b98d63" /><path d={poly([I(620, -620), I(620, 620), I(620, 620, -60), I(620, -620, -60)])} fill="#94694a" />
      <path d={poly([I(-300, -240), I(300, -240), I(300, 300), I(-300, 300)])} fill="#dfe9ee" /><path d={poly([I(-190, -140), I(330, -240), I(420, -120), I(210, 190), I(-190, 210)])} fill="#9fb9c6" opacity={0.35} />
      {[[-480, -420], [-340, -520], [440, -430], [500, -250], [-520, 420]].map(([x, y], i) => <g key={i}>{[[46, 34, 0], [34, 30, 34], [20, 30, 64]].map(([w, h, z], k) => <Bx key={k} x={x - w} y={y - w} z={z} a={w * 2} b={w * 2} h={h} c="#6fb08f" />)}</g>)}
      <Bx x={TX - 46} y={TY - 46} a={92} b={92} h={30} c="#8b98a3" />
      <g stroke="#f2b62e" strokeWidth={6} fill="none"><path d={lat([I(TX - 22, TY + 22, 30), I(TX - 22, TY + 22, TOP)], [I(TX + 22, TY + 22, 30), I(TX + 22, TY + 22, TOP)], 16)} /><path d={lat([I(TX + 22, TY - 22, 30), I(TX + 22, TY - 22, TOP)], [I(TX + 22, TY + 22, 30), I(TX + 22, TY + 22, TOP)], 16)} stroke="#c98a1a" /></g>
      {TI.map(([w, z], k) => <g key={k}><Bx x={-w} y={-w} z={z} a={w * 2} b={w * 2} h={62} c={k % 2 ? '#2f8f68' : '#257a58'} /><Bx x={-w - 5} y={-w - 5} z={z + 52} a={w * 2 + 10} b={w * 2 + 10} h={10} c="#dff0ee" />{seq(Math.max(1, 5 - k)).map((i, _, A) => { const q = -w + ((i + 0.5) / A.length) * 2 * w, on1 = 0.5 + 0.5 * wave(t, 3, i * 0.25 + k * 0.17), c = ['#ff6a5a', '#ffd45a', '#7fd6ff'][(i + k) % 3], a = I(q, w, z + 28), b = I(w, q, z + 28); return <g key={i}>{[a, b].map((v, j) => <g key={j}><circle cx={v[0]} cy={v[1]} r={26} fill="url(#g)" opacity={on1 * 0.7} /><circle cx={v[0]} cy={v[1]} r={11} fill={mix(mix(c, '#3a4a3a', 0.35), c, on1)} /></g>)}</g>; })}</g>)}
      <Bx x={-14} y={-14} z={372} a={28} b={28} h={20} c="#c98a1a" />
      <circle cx={ST[0]} cy={ST[1]} r={150} fill="url(#g)" opacity={0.35 + 0.6 * rel} /><path d={star(ST[0], ST[1], 52, 22)} fill="#ffd045" stroke="#d6952a" strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${H0[0] - 7} ${H0[1]}L${HK[0] - 7} ${HK[1]}M${H0[0] + 7} ${H0[1]}L${HK[0] + 7} ${HK[1]}`} stroke="#2f3b46" strokeWidth={3} /><rect x={HK[0] - 14} y={HK[1] - 6} width={28} height={22} rx={4} fill="#e5533f" /><path d={`M${HK[0]} ${HK[1] + 16}v6q12 0 12 9q0 9 -12 9`} stroke="#2f3b46" strokeWidth={5} fill="none" strokeLinecap="round" />
      {(() => { const A = I(TX, TY, TOP + 16), B = I(TX + 560, TY - 560, TOP + 16), C = I(TX - 200, TY + 200, TOP + 16), P = I(TX, TY, TOP + 130); return <g><path d={`M${P[0]} ${P[1]}L${A[0] + (B[0] - A[0]) * 0.7} ${A[1] + (B[1] - A[1]) * 0.7}M${P[0]} ${P[1]}L${C[0]} ${C[1]}`} stroke="#5d6a75" strokeWidth={4} /><g stroke="#f2b62e" strokeWidth={6} fill="none"><path d={lat([[C[0], C[1]], [B[0], B[1]]], [[C[0], C[1] + 30], [B[0], B[1] + 30]], 26)} /></g><path d={`M${A[0] - 20} ${A[1]}L${P[0]} ${P[1]}L${A[0] + 20} ${A[1]}`} stroke="#c98a1a" strokeWidth={7} fill="none" /><rect x={C[0] - 26} y={C[1] + 4} width={56} height={56} fill="#8b98a3" /><rect x={A[0] - 26} y={A[1] + 24} width={46} height={48} rx={5} fill="#e5533f" /><rect x={A[0] - 20} y={A[1] + 32} width={34} height={22} fill="#cfeaf5" /><rect x={H0[0] - 22} y={H0[1] - 2} width={44} height={16} fill="#2f3b46" />{[P, B].map((v, i) => <g key={i}><circle cx={v[0]} cy={v[1] - 6} r={34} fill="#ff5a4a" opacity={0.35 * pulse(mod(t * 5), 0.5, 0.18)} /><circle cx={v[0]} cy={v[1] - 6} r={8} fill={mix('#8f2a22', '#ff7a6a', pulse(mod(t * 5), 0.5, 0.18))} /></g>)}</g>; })()}
      <Bx x={250} y={330} a={150} b={70} h={26} c="#e5533f" /><Bx x={270} y={340} z={26} a={110} b={50} h={22} c="#2f8f68" />{seq(6).map((i) => <g key={i}>{(() => { const p = I(-330 + i * 110, 460); return <g transform={`translate(${p[0]} ${p[1]})`}><path d="M-13 0L-3 -34H3L13 0Z" fill="#ff8a3a" /><path d="M-9 -12H9L7 -20H-7Z" fill="#fff" /></g>; })()}</g>)}
      <Snow t={t} n={80} s={8} r={[2, 6]} />
    </Svg>
  );
};
