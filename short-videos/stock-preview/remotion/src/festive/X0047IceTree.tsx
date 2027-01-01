import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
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

const CX = 630;
type Fa = {p: number[][]; n: number; k: number; x: number; y: number};
const FA: Fa[] = (() => { const r = mulberry32(31), o: Fa[] = []; ([[230, 440, 26, 150], [384, 630, 84, 242], [566, 860, 140, 350]] as number[][]).forEach(([y0, y1, w0, w1], t) => { const n = 4 + t, top = seq(n + 1).map((i) => { const v = (i / n) * 2 - 1; return [CX + v * w0, y0 + Math.abs(v) * 14]; }), mid = seq(n + 1).map((i) => { const v = (i / n) * 2 - 1; return [CX + v * (w0 + (w1 - w0) * 0.58) + (i > 0 && i < n ? (r() - 0.5) * 34 : 0), y0 + (y1 - y0) * (0.5 + r() * 0.14)]; }), bot = seq(n + 1).map((i) => { const v = (i / n) * 2 - 1; return [CX + v * w1, y1 - Math.abs(v) * 20 + (i % 2 ? 22 : 0)]; }); for (let i = 0; i < n; i++) for (const q of [[top[i], top[i + 1], mid[i]], [top[i + 1], mid[i + 1], mid[i]], [mid[i], mid[i + 1], bot[i]], [mid[i + 1], bot[i + 1], bot[i]]]) o.push({p: q, n: r(), k: r(), x: (q[0][0] + q[1][0] + q[2][0]) / 3, y: (q[0][1] + q[1][1] + q[2][1]) / 3}); }); return o; })();
const SP = ['#8af4ff', '#7ab8ff', '#a98aff', '#ff9ae8', '#8affd8'];
export const X0047IceTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#0d1236">
      <defs><LG id="s" c={['#0a0d2b', '#1a2161 .6', '#3b3f92']} /><RG id="g" c={['#8fe6ff 0 .75', '#7a7bff .45 .25', '#7a7bff 1 0']} /><LG id="fl" c={['#4a56a8', '#1c2260']} /><LG id="ic" c={['#dffaff 0 .85', '#7fb8ff .5 .5', '#b9a0ff 1 .7']} /><RG id="l" c={['#fff 0 .9', '#fff 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {rg(5, 14, (r, i) => { const x = i * 145 - 20, h = 150 + r() * 210; return <g key={i}><path d={`M${x} 860V${860 - h}${i % 3 === 0 ? `L${x + 62} ${800 - h}L${x + 124} ${860 - h}` : `H${x + 124}`}V860Z`} fill="#141a4c" />{seq(8).map((k) => r() > 0.4 && <rect key={k} x={x + 20 + (k % 3) * 34} y={884 - h + Math.floor(k / 3) * 48} width={15} height={22} fill="#ffcf85" opacity={0.3 + 0.3 * wave(t, 1, r())} />)}</g>; })}
      {seq(3).map((j) => seq(28).map((i) => { const u = i / 27, x = u * W, y = 250 + j * 60 + Math.sin(u * Math.PI * 3 + j) ** 2 * 60; return <circle key={`${j}${i}`} cx={x} cy={y} r={5} fill="#ffe0a0" opacity={0.25 + 0.4 * (0.5 + 0.5 * wave(t, 2, i * 0.25 + j * 0.3))} />; }))}
      <rect y={856} width={W} height={224} fill="url(#fl)" /><circle cx={CX} cy={580} r={620} fill="url(#g)" opacity={0.6 + 0.08 * wave(t, 1)} /><ellipse cx={CX} cy={986} rx={520} ry={52} fill="url(#g)" />
      <path d={`M${CX - 220} 900L${CX + 220} 900L${CX + 260} 985H${CX - 260}Z`} fill="#86b8f0" opacity={0.75} /><path d={`M${CX - 220} 900L${CX - 180} 872H${CX + 180}L${CX + 220} 900Z`} fill="#dffaff" opacity={0.85} /><path d={`M${CX - 80} 900L${CX - 100} 985M${CX + 60} 900L${CX + 90} 985M${CX - 180} 940H${CX + 200}`} stroke="#eafcff" strokeWidth={3} opacity={0.5} /><rect x={CX - 46} y={840} width={92} height={50} fill="url(#ic)" />
      {FA.map((f, i) => { const a = 0.5 + 0.5 * wave(t, 1, f.n + f.x / 2200), sp = pulse(t, mod(f.k * 0.3 + (f.x - CX) / 1400 + f.y / 2200), 0.06), h = mod(f.n * 2 + t + f.y / 1500) * 5, c0 = mix(SP[Math.floor(h)], SP[(Math.floor(h) + 1) % 5], h % 1); return <path key={i} d={poly(f.p)} fill={mix(mix('#24408f', c0, 0.3 + 0.5 * a), '#ffffff', Math.min(0.95, sp * 0.9 + f.k * 0.16))} opacity={0.88} stroke="#eafcff" strokeWidth={1.8} strokeOpacity={0.65} strokeLinejoin="round" />; })}
      {FA.filter((_, i) => i % 5 === 1).map((f, i) => { const k = pulse(t, mod(f.k * 0.3 + (f.x - CX) / 1400 + f.y / 2200), 0.05); return <g key={i} opacity={k} transform={`translate(${f.p[0][0]} ${f.p[0][1]})`}><circle r={60} fill="url(#l)" opacity={0.6} /><path d="M0 -60Q3 -3 60 0Q3 3 0 60Q-3 3 -60 0Q-3 -3 0 -60Z" fill="#fff" /></g>; })}
      <g transform={`translate(${CX} 176)`}><circle r={130} fill="url(#g)" /><path d={star(0, 0, 66, 28)} fill="url(#ic)" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />{seq(5).map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 0L17 -23L0 -66Z" fill="#fff" opacity={0.3 + 0.3 * wave(t, 1, i / 5)} />)}</g>
      <Snow t={t} n={150} s={3} r={[1.5, 5]} />
    </Svg>
  );
};
