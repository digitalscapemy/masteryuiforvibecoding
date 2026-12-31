import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: kiub kaca beku tertutup mengira tanpa membuka isinya. Blok bermeterai masuk kiri, hasil bermeterai keluar kanan. */
const S = 66, I = (x: number, y: number, z = 0): [number, number] => [960 + (x - y) * 0.866 * S, 660 + (x + y) * 0.5 * S - z * S];
const pp = (a: [number, number][]) => 'M' + a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
type C3 = [string, string, string];
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: C3; o?: number}> = ({x, y, z, w, d, h, c, o = 1}) => <g strokeLinejoin="round" opacity={o}><path d={pp([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} /><path d={pp([I(x, y + d, z + h), I(x + w, y + d, z + h), I(x + w, y + d, z), I(x, y + d, z)])} fill={c[1]} stroke={c[1]} /><path d={pp([I(x + w, y, z + h), I(x + w, y + d, z + h), I(x + w, y + d, z), I(x + w, y, z)])} fill={c[2]} stroke={c[2]} /></g>;
const PC: C3 = ['#ffd9c4', '#ffb294', '#e88f70'], TQ: C3 = ['#b8f0e8', '#6fd3c9', '#43aca6'], WH: C3 = ['#ffffff', '#f3e2da', '#dfc6bc'], N = 8;
/** Gear pada satah muka: dilukis dalam ruang isometrik (paksi u = x atau y, v = z). */
const gear = (f: (u: number, v: number) => [number, number], cu: number, cv: number, r: number, n: number, a: number) => { const p: [number, number][] = []; for (let i = 0; i < n * 4; i++) { const q = a + (i / (n * 4)) * TAU, R = i % 4 < 2 ? r * 1.2 : r * 0.92; p.push(f(cu + R * Math.cos(q), cv + R * Math.sin(q))); } return pp(p); };
const circ = (f: (u: number, v: number) => [number, number], cu: number, cv: number, r: number) => pp(Array.from({length: 28}, (_, i) => f(cu + r * Math.cos((i / 28) * TAU), cv + r * Math.sin((i / 28) * TAU))));
export const Y470SealedCompute: React.FC = () => {
  const t = useT(), K = 3.6, fy = (u: number, v: number) => I(u, K / 2, v), fx = (u: number, v: number) => I(K / 2, u, v), A = TAU * t * 2;
  const items = Array.from({length: N}, (_, i) => { const u = ((t * 3 + i) / N) % 1; return {u, y: 15 - u * 32, i}; });
  const tok = (q: {y: number; i: number}) => { const out = q.y < 0, c = out ? TQ : PC, top = I(0, q.y + 0.5, 1.42); return <g key={q.i} opacity={Math.min(1, (q.y + 17) / 1.5)}><Box x={-0.5} y={q.y} z={0.42} w={1} d={1} h={1} c={c} /><path d={`M${I(-0.5, q.y + 1, 0.92)}L${I(0.5, q.y + 1, 0.92)}L${I(0.5, q.y, 0.92)}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.85} /><path d={pp([I(-0.14, q.y, 1.425), I(0.14, q.y, 1.425), I(0.14, q.y + 1, 1.425), I(-0.14, q.y + 1, 1.425)])} fill="#fff" opacity={0.85} /><ellipse cx={top[0]} cy={top[1]} rx={17} ry={10} fill={out ? '#2f8f8a' : '#d9674a'} /></g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#ffe9dd'}}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4ec" /><stop offset="0.55" stopColor="#ffe0d0" /><stop offset="1" stopColor="#bfe6e0" /></linearGradient>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.72" /><stop offset="1" stopColor="#d6f2ee" stopOpacity="0.5" /></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2f6f3" stopOpacity="0.66" /><stop offset="1" stopColor="#9fd8d2" stopOpacity="0.6" /></linearGradient><linearGradient id="g0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#eafaf7" stopOpacity="0.65" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 21}, (_, i) => <path key={i} d={`M${I(i * 1.6 - 16, -14)}L${I(i * 1.6 - 16, 16)}M${I(-16, i * 1.6 - 15)}L${I(16, i * 1.6 - 15)}`} stroke="#fff" strokeWidth={2.4} opacity={0.65} />)}
      {/* bayang */}
      <path d={pp([I(-2.6, -2.2), I(3.2, -2.2), I(3.2, 3.2), I(-2.6, 3.2)])} fill="#b5786a" opacity={0.2} />
      {/* sawat sepanjang y */}
      <Box x={-0.85} y={-21} z={0} w={1.7} d={18.8} h={0.4} c={WH} />{Array.from({length: 76}, (_, i) => { const y = 17 - ((i * 0.5 + 12 * t) % 38); return y < -1.9 && <path key={i} d={`M${I(-0.62, y, 0.405)}L${I(0.62, y, 0.405)}`} stroke="#e9cfc4" strokeWidth={6} />; })}
      {items.filter((q) => q.y < -1.4).sort((a, b) => a.y - b.y).map(tok)}
      <Box x={-2.1} y={-2.1} z={0} w={4.2} d={4.2} h={0.34} c={['#ffc4a8', '#ee9a7a', '#d07a5c']} />
      {/* dalam: teras + item kabur */}
      {(() => { const p = I(0, 0, 1.9); return <circle cx={p[0]} cy={p[1]} r={230 + 16 * wave(t, 4)} fill="url(#gl)" />; })()}
      {items.filter((q) => Math.abs(q.y + 0.5) < 1.7).map((q) => <g key={q.i} opacity={0.7}>{tok(q)}</g>)}
      <path d={gear(fy, -0.75, 2.2, 0.78, 10, A)} fill="#f0957a" opacity={0.75} /><path d={gear(fy, 0.72, 1.45, 0.62, 8, -A * 1.25 + 0.2)} fill="#5fc4bc" opacity={0.75} /><path d={gear(fx, 0.62, 2.35, 0.72, 10, -A)} fill="#e8805f" opacity={0.7} /><path d={gear(fx, -0.72, 1.5, 0.6, 8, A * 1.25)} fill="#43aca6" opacity={0.7} />{[[fy, -0.75, 2.2], [fy, 0.72, 1.45], [fx, 0.62, 2.35], [fx, -0.72, 1.5]].map(([f, u, v], i) => <path key={i} d={circ(f as typeof fy, u as number, v as number, 0.24)} fill="#fff" opacity={0.75} />)}
      {/* kiub beku */}
      <g strokeLinejoin="round"><path d={pp([I(-K / 2, K / 2, 0.34), I(K / 2, K / 2, 0.34), I(K / 2, K / 2, 0.34 + K), I(-K / 2, K / 2, 0.34 + K)])} fill="url(#g1)" stroke="#fff" strokeWidth={7} /><path d={pp([I(K / 2, -K / 2, 0.34), I(K / 2, K / 2, 0.34), I(K / 2, K / 2, 0.34 + K), I(K / 2, -K / 2, 0.34 + K)])} fill="url(#g2)" stroke="#fff" strokeWidth={7} /><path d={pp([I(-K / 2, -K / 2, 0.34 + K), I(K / 2, -K / 2, 0.34 + K), I(K / 2, K / 2, 0.34 + K), I(-K / 2, K / 2, 0.34 + K)])} fill="url(#g0)" stroke="#fff" strokeWidth={7} />
        <path d={pp([I(-1.5, K / 2, 3.6), I(-1.0, K / 2, 3.6), I(-1.35, K / 2, 0.7), I(-1.5, K / 2, 0.7)])} fill="#fff" opacity={0.5} /><path d={pp([I(K / 2, 0.9, 3.6), I(K / 2, 1.3, 3.6), I(K / 2, 1.3, 1.4), I(K / 2, 1.1, 1.1)])} fill="#fff" opacity={0.34} />
        {Array.from({length: 26}, (_, i) => { const u = -1.6 + ((i * 0.618) % 1) * 3.2, v = 0.6 + ((i * 0.377) % 1) * 3.1, p = i % 2 ? fy(u, v) : fx(u, v); return <circle key={i} cx={p[0]} cy={p[1]} r={2 + (i % 3)} fill="#fff" opacity={0.75} />; })}</g>
      {/* status di atas kiub */}
      <path d={pp([I(-1.1, -1.1, 3.95), I(1.1, -1.1, 3.95), I(1.1, 1.1, 3.95), I(-1.1, 1.1, 3.95)])} fill="#fff" stroke="#f0b49c" strokeWidth={5} />{Array.from({length: 16}, (_, i) => { const x = -0.86 + (i % 4) * 0.46, y = -0.86 + Math.floor(i / 4) * 0.46, on = wave(t, 5, -((i % 4) + Math.floor(i / 4)) * 0.12) > 0; return <path key={i} d={pp([I(x, y, 3.96), I(x + 0.36, y, 3.96), I(x + 0.36, y + 0.36, 3.96), I(x, y + 0.36, 3.96)])} fill={on ? '#5fc4bc' : '#ffd9c4'} />; })}
      {/* bukaan masuk dan sawat depan */}
      <path d={pp([I(-0.8, K / 2 + 0.02, 0.36), I(0.8, K / 2 + 0.02, 0.36), I(0.8, K / 2 + 0.02, 1.75), I(-0.8, K / 2 + 0.02, 1.75)])} fill="#e88f70" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />{Array.from({length: 8}, (_, i) => { const q = items.some((k) => k.y > 0.7 && k.y < 2.1), p = I(-0.7 + i * 0.2, K / 2 + 0.03, 1.72), b = I(-0.7 + i * 0.2 + (q ? 0.06 * wave(t, 20, i * 0.2) : 0), K / 2 + 0.03, 0.42); return <path key={i} d={`M${p}L${b}`} stroke="#ffd9c4" strokeWidth={9} strokeLinecap="round" />; })}
      <Box x={-0.85} y={K / 2 + 0.05} z={0} w={1.7} d={16} h={0.4} c={WH} />{Array.from({length: 76}, (_, i) => { const y = 17 - ((i * 0.5 + 12 * t) % 38); return y > K / 2 + 0.2 && <path key={i} d={`M${I(-0.62, y, 0.405)}L${I(0.62, y, 0.405)}`} stroke="#e9cfc4" strokeWidth={6} />; })}
      {items.filter((q) => q.y > 1.2).sort((a, b) => a.y - b.y).map((q) => <g key={q.i} opacity={Math.min(1, (q.y - 1.2) / 0.5)}>{tok(q)}</g>)}
    </svg>
  );
};
