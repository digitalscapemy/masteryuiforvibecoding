import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: karusel barang ansuran (kereta, sofa, telefon, peti ais, TV, basikal) berpusing mengelilingi kad gergasi. */
const O = {x: 1130, y: 590}, C = 0.866;
const pr = (x: number, y: number, z: number) => [O.x + (x - y) * C, O.y + (x + y) * 0.5 - z];
type V = number[];
/** Kotak diputar sekeliling paksi z di pusat (cx,cy); muka dipilih ikut normal supaya betul pada semua sudut. */
const Bx: React.FC<{c: V; a: number; o: V; s: V; col: string[]}> = ({c, a, o, s, col}) => {
  const ca = Math.cos(a), sa = Math.sin(a), T = (x: number, y: number) => [c[0] + x * ca - y * sa, c[1] + x * sa + y * ca];
  const q = [[o[0], o[1]], [o[0] + s[0], o[1]], [o[0] + s[0], o[1] + s[1]], [o[0], o[1] + s[1]]].map(([x, y]) => T(x, y)), z0 = o[2], z1 = o[2] + s[2], pt = (p: V[]) => p.map((v) => pr(v[0], v[1], v[2]).map((k) => k.toFixed(1)).join(',')).join(' ');
  const sides = [0, 1, 2, 3].map((i) => { const A = q[i], B = q[(i + 1) % 4], nx = B[1] - A[1], ny = -(B[0] - A[0]), l = Math.hypot(nx, ny); return {A, B, f: (nx + ny) / l, k: nx / l}; }).filter((f) => f.f > 0.001);
  return <g strokeLinejoin="round" strokeWidth={1.4}>{sides.map((f, i) => { const m = f.k > 0.2 ? Math.min(1, f.k) : 0; const c1 = m > 0.55 ? col[2] : col[1]; return <polygon key={i} points={pt([[...f.A, z0], [...f.B, z0], [...f.B, z1], [...f.A, z1]])} fill={c1} stroke={c1} />; })}<polygon points={pt(q.map((v) => [...v, z1]))} fill={col[0]} stroke={col[0]} /></g>;
};
const PU = ['#a98bff', '#7a56e0', '#5535b0'], PE = ['#ffb38a', '#f2835a', '#c95a38'], WH = ['#ffffff', '#e6def6', '#c4b5e6'], DK = ['#4b3a80', '#33265e', '#221843'], TE = ['#6fe0cf', '#33b3a5', '#1f8478'], YE = ['#ffe07a', '#f0b73a', '#c78a18'], PK = ['#ff9dbb', '#f0648f', '#bf3e68'];

const Item: React.FC<{k: number; c: V; a: number}> = ({k, c, a}) => {
  const B = (o: V, s: V, col: string[]) => <Bx c={c} a={a} o={o} s={s} col={col} />;
  if (k === 0) return <>{B([-74, -38, 12], [148, 76, 30], PK)}{B([-40, -32, 42], [80, 64, 28], WH)}{B([-44, -34, 68], [86, 68, 6], PK)}{B([60, -40, 8], [22, 14, 16], DK)}{B([60, 26, 8], [22, 14, 16], DK)}{B([-60, 32, 6], [28, 10, 24], DK)}{B([30, 32, 6], [28, 10, 24], DK)}</>;
  if (k === 1) return <>{B([-70, -40, 6], [140, 22, 74], TE)}{B([-70, -20, 6], [140, 62, 34], TE)}{B([-52, -18, 40], [50, 56, 12], WH)}{B([4, -18, 40], [50, 56, 12], WH)}{B([-86, -40, 6], [18, 82, 54], TE)}{B([68, -40, 6], [18, 82, 54], TE)}</>;
  if (k === 2) return <>{B([-34, -8, 6], [68, 16, 136], DK)}{B([-28, 8, 14], [56, 3, 120], PU)}{B([-20, 10, 96], [40, 3, 24], YE)}{B([-20, 10, 64], [40, 3, 22], WH)}{B([-20, 10, 34], [40, 3, 20], PE)}</>;
  if (k === 3) return <>{B([-40, -36, 6], [80, 72, 96], WH)}{B([-40, -36, 105], [80, 72, 54], WH)}{B([20, 36, 60], [8, 7, 34], DK)}{B([20, 36, 112], [8, 7, 24], DK)}</>;
  if (k === 4) return <>{B([-66, -26, 6], [132, 52, 34], YE)}{B([-10, -8, 40], [20, 16, 12], DK)}{B([-78, -8, 52], [156, 14, 88], DK)}{B([-70, 6, 60], [140, 3, 72], PE)}</>;
  return <>{B([-36, -36, 6], [72, 72, 84], PE)}{B([-28, -28, 90], [56, 56, 5], WH)}{B([-22, 36, 22], [44, 4, 42], WH)}{B([-14, 40, 28], [28, 3, 30], DK)}</>;
};

export const W146InstallmentRing: React.FC = () => {
  const t = useT(), rot = TAU * t, R = 330, bob = wave(t, 2) * 9;
  const el = (R1: number, z: number) => { const c = pr(0, 0, z); return {cx: c[0], cy: c[1], rx: R1 * C * 1.4142, ry: R1 * 0.7071}; };
  const its = Array.from({length: 6}, (_, i) => { const a = rot + (i / 6) * TAU; return {k: i, a, x: Math.cos(a) * R, y: Math.sin(a) * R}; }).sort((m, n) => m.x + m.y - n.x - n.y);
  const back = its.filter((q) => q.x + q.y < 0), front = its.filter((q) => q.x + q.y >= 0);
  const cable = (q: typeof its[number]) => { const A = pr(Math.cos(q.a) * 120, Math.sin(q.a) * 120, 76), B = pr(Math.cos(q.a) * 262, Math.sin(q.a) * 262, 64); return <g key={`c${q.k}`}><path d={`M${A.join(' ')}Q${(A[0] + B[0]) / 2} ${(A[1] + B[1]) / 2 + 26} ${B.join(' ')}`} stroke="#5535b0" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${A.join(' ')}Q${(A[0] + B[0]) / 2} ${(A[1] + B[1]) / 2 + 26} ${B.join(' ')}`} stroke="#ffe07a" strokeWidth={6} fill="none" strokeDasharray="3 15" strokeLinecap="round" strokeDashoffset={t * 18 * 10} /></g>; };
  const pad = (q: typeof its[number]) => { const e = pr(q.x, q.y, 56); return <g key={`p${q.k}`}><ellipse cx={e[0]} cy={e[1] + 8} rx={126} ry={72} fill="#5535b0" /><ellipse cx={e[0]} cy={e[1]} rx={126} ry={72} fill={q.k % 2 ? '#ffd9c2' : '#fff'} /><ellipse cx={e[0]} cy={e[1]} rx={104} ry={59} fill="none" stroke="#a98bff" strokeWidth={4} strokeDasharray="12 9" /></g>; };
  return (
    <AbsoluteFill style={{background: '#ffd6bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9d9" /><stop offset=".6" stopColor="#ffcbb0" /><stop offset="1" stopColor="#f5a68b" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g transform={`translate(${O.x} ${O.y}) scale(1.14) translate(${-O.x} ${-O.y - 30})`}>
        <ellipse {...el(500, -60)} fill="#b9563c" opacity={0.25} /><ellipse {...el(480, -40)} fill="#5535b0" /><path d={(() => { const a = el(480, -40), b = el(480, 10); return `M${a.cx - a.rx} ${a.cy}V${b.cy}H${a.cx + a.rx}V${a.cy}Z`; })()} fill="#5535b0" /><ellipse {...el(480, 10)} fill="#8a66ee" /><ellipse {...el(440, 10)} fill="#7a56e0" />
        <path d={(() => { const a = el(478, 0); return `M${a.cx - a.rx} ${a.cy + 14}A${a.rx} ${a.ry} 0 0 0 ${a.cx + a.rx} ${a.cy + 14}`; })()} stroke="#ffe07a" strokeWidth={12} fill="none" strokeDasharray="1 38" strokeLinecap="round" strokeDashoffset={-t * 39 * 6} />
        {/* cakera berputar */}
        <ellipse {...el(420, 36)} fill="#33265e" /><ellipse {...el(420, 50)} fill="#a98bff" />{Array.from({length: 24}, (_, i) => { const a = rot + (i / 24) * TAU, A = pr(Math.cos(a) * 200, Math.sin(a) * 200, 50), B = pr(Math.cos(a) * 412, Math.sin(a) * 412, 50); return <path key={i} d={`M${A.join(' ')}L${B.join(' ')}`} stroke="#8a66ee" strokeWidth={4} />; })}<ellipse {...el(170, 50)} fill="#7a56e0" />
        {back.map(pad)}{back.map(cable)}{back.map((q) => <g key={q.k} transform="translate(0 -52)"><Item k={q.k} c={[q.x, q.y]} a={q.a + Math.PI / 2} /></g>)}
        {/* alas + kad pusat */}
        <ellipse {...el(120, 58)} fill="#c78a18" /><path d={(() => { const a = el(120, 58), b = el(120, 86); return `M${a.cx - a.rx} ${a.cy}V${b.cy}H${a.cx + a.rx}V${a.cy}Z`; })()} fill="#f0b73a" /><ellipse {...el(120, 86)} fill="#ffe07a" /><ellipse {...el(70, 86)} fill="#c78a18" opacity={0.5} />
        {(() => { const z = 130 + bob, P = (u: number, v: number, d = 0) => pr(-150 + u * 300 + d, 8 - (0) + d, z + v * 190).join(','), Q = (a: number[][], d = 0) => a.map((q) => P(q[0], q[1], d)).join(' '); return <g strokeLinejoin="round"><polygon points={[pr(150, -10, z), pr(150, 10, z), pr(150, 10, z + 190), pr(150, -10, z + 190)].map((v) => v.join(',')).join(' ')} fill="#a83255" stroke="#a83255" strokeWidth={8} /><polygon points={[pr(-150, -10, z + 190), pr(150, -10, z + 190), pr(150, 10, z + 190), pr(-150, 10, z + 190)].map((v) => v.join(',')).join(' ')} fill="#ffb7cd" stroke="#ffb7cd" strokeWidth={8} /><polygon points={Q([[0, 0], [1, 0], [1, 1], [0, 1]])} fill="#f0648f" stroke="#f0648f" strokeWidth={8} /><polygon points={Q([[0, 0], [0.55, 0], [0.2, 1], [0, 1]])} fill="#ff86a9" opacity={0.7} /><polygon points={Q([[0, 0.68], [1, 0.68], [1, 0.86], [0, 0.86]])} fill="#33265e" /><polygon points={Q([[0.09, 0.36], [0.27, 0.36], [0.27, 0.56], [0.09, 0.56]])} fill="#ffe07a" />{[0, 1, 2, 3].map((i) => <polygon key={i} points={Q([[0.09 + i * 0.21, 0.16], [0.24 + i * 0.21, 0.16], [0.24 + i * 0.21, 0.23], [0.09 + i * 0.21, 0.23]])} fill="#fff" />)}</g>; })()}
        {front.map(cable)}{front.map(pad)}{front.map((q) => <g key={q.k} transform="translate(0 -52)"><Item k={q.k} c={[q.x, q.y]} a={q.a + Math.PI / 2} /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
