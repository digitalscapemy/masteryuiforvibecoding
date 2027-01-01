import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const S = 132, NX = 5, NY = 4, D = 96, I = (x: number, y: number, z = 0) => [940 + (x - y) * 0.866, 420 + (x + y) * 0.5 - z];
const C = ['#e5484a', '#f2b93a', '#2f9a7a', '#4f86d6', '#f08ab0', '#f4ead6'];
const ORD = (() => { const o: [number, number][] = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const k = j % 2 ? NX - 1 - i : i; if (!(k === 0 && j > 0)) o.push([k, j]); } for (let j = NY - 1; j > 0; j--) o.push([0, j]); return o; })();
const N = ORD.length, M = 15;
const Ball: React.FC<{x: number; y: number; z: number; c: string; k: number; sq: number}> = ({x, y, z, c, k, sq}) => { const [a, b] = I(x, y, z + 44); return <g transform={`translate(${a} ${b}) scale(${1 + sq} ${1 - sq})`}><circle r={46} fill={c} /><path d="M20 41A46 46 0 0 0 34 -31A52 52 0 0 1 20 41Z" fill="#2a1030" opacity={0.28} />{k % 3 === 0 ? <path d="M-45 -8Q0 14 45 -8M-43 10Q0 32 43 10" stroke="#fff" strokeWidth={6} fill="none" opacity={0.85} /> : k % 3 === 1 ? <path d={star(2, 4, 22, 9)} fill="#fff" opacity={0.9} /> : seq(3).map((i) => <circle key={i} cx={-22 + i * 22} cy={6 + (i % 2) * 8} r={6} fill="#fff" opacity={0.9} />)}<ellipse cx={-17} cy={-21} rx={11} ry={7} fill="#fff" opacity={0.75} transform="rotate(-38 -17 -21)" /><rect x={-10} y={-57} width={20} height={14} rx={3} fill="#c9973a" /><circle cy={-61} r={6} fill="none" stroke="#c9973a" strokeWidth={4} /></g>; };
export const X0087OrnamentBox: React.FC = () => {
  const t = useT();

  const st = t * N, k0 = Math.floor(st + 1e-9), f = st - k0, e = ss(0.12, 0.88, f);
  const wall = (x0: number, y0: number, x1: number, y1: number, h: number, c: string, key: string) => <path key={key} d={poly([I(x0, y0, h), I(x1, y1, h), I(x1, y1, 0), I(x0, y0, 0)])} fill={c} />;
  const WX = NX * S, WY = NY * S, balls = seq(M).map((m) => { const a = ORD[mod(m + k0, N)], b = ORD[mod(m + k0 + 1, N)], x = (a[0] + (b[0] - a[0]) * e + 0.5) * S, y = (a[1] + (b[1] - a[1]) * e + 0.5) * S, h = Math.sin(e * Math.PI); return {x, y, z: 6 + h * 150, m, sq: 0.13 * (pulse(f, 0.06, 0.05) + pulse(f, 0.94, 0.05)) * 1.0, cell: [b[0], b[1]], h}; });
  return (
    <Svg bg="#cfe3df">
      <defs><RG id="b" c={['#eef6f2', '#d0e4df .6', '#a3c4be']} y={0.35} r={0.8} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d={poly([I(-60, WY + 90), I(WX + 130, WY + 90), I(WX + 130, -40), I(WX, -40), I(0, WY)])} fill="#5f8a84" opacity={0.28} />
      <path d={poly([I(-14, -14, 0), I(WX + 14, -14, 0), I(WX + 14, WY + 14, 0), I(-14, WY + 14, 0)])} fill="#a87848" />
      {wall(-14, -14, WX + 14, -14, D, '#e2b882', 'b1')}{wall(-14, -14, -14, WY + 14, D, '#c9985f', 'b2')}
      {seq(NY).map((j) => <React.Fragment key={j}>{seq(NX).map((i) => <g key={i}><path d={poly([I(i * S, j * S), I((i + 1) * S, j * S), I((i + 1) * S, (j + 1) * S), I(i * S, (j + 1) * S)])} fill={(i + j) % 2 ? '#f5e9d2' : '#ecdcbf'} /><path d={`M${I((i + 0.5) * S, (j + 0.5) * S)[0]} ${I((i + 0.5) * S, (j + 0.5) * S)[1]}m-46 0a46 26 0 1 0 92 0a46 26 0 1 0 -92 0`} fill="#b98a55" opacity={0.3} /></g>)}</React.Fragment>)}
      {seq(NX + NY - 1).map((s) => <g key={s}>{balls.filter((b) => Math.round(b.x / S - 0.5) + Math.round(b.y / S - 0.5) === s).sort((a, b) => a.x + a.y - b.x - b.y).map((b) => <Ball key={b.m} x={b.x} y={b.y} z={b.z} c={C[b.m % 6]} k={b.m} sq={b.sq} />)}
        {seq(NY).map((j) => { const i = s - j; if (i < 0 || i >= NX) return null; return <g key={j}>{i < NX - 1 && wall((i + 1) * S, j * S, (i + 1) * S, (j + 1) * S, D * 0.62, '#c9a068', 'x')}{j < NY - 1 && wall(i * S, (j + 1) * S, (i + 1) * S, (j + 1) * S, D * 0.62, '#e0bb86', 'y')}{i < NX - 1 && <path d={poly([I((i + 1) * S, j * S, D * 0.62), I((i + 1) * S, (j + 1) * S, D * 0.62)], false)} stroke="#f5dcae" strokeWidth={5} />}{j < NY - 1 && <path d={poly([I(i * S, (j + 1) * S, D * 0.62), I((i + 1) * S, (j + 1) * S, D * 0.62)], false)} stroke="#f8e6c4" strokeWidth={5} />}</g>; })}</g>)}
      {wall(-14, WY + 14, WX + 14, WY + 14, D, '#d9a970', 'f1')}{wall(WX + 14, -14, WX + 14, WY + 14, D, '#b98449', 'f2')}<path d={poly([I(-14, -14, D), I(WX + 14, -14, D), I(WX + 14, WY + 14, D), I(-14, WY + 14, D)])} fill="none" stroke="#f7e3bf" strokeWidth={9} strokeLinejoin="round" />
      <path d={poly([I(90, WY + 14, 74), I(260, WY + 14, 74), I(260, WY + 14, 24), I(90, WY + 14, 24)])} fill="#fff6e4" /><path d={poly([I(108, WY + 14, 58), I(230, WY + 14, 58)], false) + poly([I(108, WY + 14, 40), I(190, WY + 14, 40)], false)} stroke="#b98449" strokeWidth={5} /><path d={poly([I(WX + 14, WY * 0.42, 66), I(WX + 14, WY * 0.62, 66), I(WX + 14, WY * 0.62, 42), I(WX + 14, WY * 0.42, 42)])} fill="#6b4422" />
    </Svg>
  );
};
