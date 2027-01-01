import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1180;
const BRN = rg(4, 190, (r, i) => { const u = (i / 190) ** 0.9, y = 330 + u * 560, s = i % 2 ? 1 : -1, L = (26 + u * 245) * (0.78 + r() * 0.34); return {y, s, L, d: 14 + L * 0.2 + r() * 12, u}; });
const FF = rg(8, 150, (r, i) => { const u = r() ** 0.7, s = r() * 2 - 1; return {x: CX + s * (20 + u * 235), y: 350 + u * 530, p: r() * 0.14, k: r(), g: i % 3}; });
const FREE = rg(12, 60, (r) => ({x: r() * W, y: 560 + r() * 430, p: r(), a: 20 + r() * 60, b: 12 + r() * 40, q: r()}));
const GR = rg(15, 330, (r, i) => ({x: (i / 330) * 1960 - 20 + r() * 8, h: 50 + r() * 120, l: (r() - 0.5) * 50, p: r() * 0.2, y: 1090}));
export const X0042FireflyTree: React.FC = () => {
  const t = useT();

  const sync = (g: number, p: number) => 0.12 + 0.88 * Math.max(...[0, 1 / 3, 2 / 3].map((q) => pulse(t, mod(q + g * 0.1 + p), 0.05)));
  const all = (sync(0, 0.05) + sync(1, 0.05) + sync(2, 0.05)) / 3;
  return (
    <Svg bg="#0a1430">
      <defs><LG id="s" c={['#060b22', '#122251 .5', '#2c4b7c .85', '#4f7c93']} /><RG id="f" c={['#f4ffb0 0 1', '#d6f25a .2 .7', '#a8d83a 1 0']} /><RG id="mw" c={['#a9b8ff 0 .25', '#a9b8ff 1 0']} /><LG id="m" c={['#9fc7cf 0 0', '#9fc7cf .5 .22', '#9fc7cf 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><g transform="rotate(-24 700 300)"><ellipse cx={760} cy={260} rx={1300} ry={170} fill="url(#mw)" /><ellipse cx={600} cy={240} rx={800} ry={80} fill="url(#mw)" /></g>
      {rg(1, 260, (r, i) => <circle key={i} cx={r() * W} cy={r() ** 1.3 * 760} r={0.7 + r() ** 3 * 2.4} fill={i % 5 ? '#fff' : '#ffe9c0'} opacity={0.25 + 0.65 * (0.5 + 0.5 * wave(t, 1 + (i % 4), r()))} />)}
      {(() => { const p = cl((mod(t + 0.3) - 0.5) / 0.07); return <path d={`M${300 + p * 380} ${120 + p * 130}l-130 -44`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.9} />; })()}
      <path d="M0 800C200 740 360 770 560 730C800 690 1000 780 1240 740C1500 700 1700 760 1920 720V1080H0Z" fill="#1c3a5c" /><path d={poly([[0, 850], ...seq(60).flatMap((i) => [[i * 33, 838 - Math.abs(Math.sin(i * 1.9)) * 30], [i * 33 + 14, 792 - Math.abs(Math.sin(i * 2.7)) * 46], [i * 33 + 28, 836 - Math.abs(Math.sin(i * 1.3)) * 20]]), [1990, 850], [1990, 1080], [0, 1080]])} fill="#122a46" /><rect y={760} width={W} height={200} fill="url(#m)" />
      <path d="M0 920C400 880 800 900 1200 888C1500 880 1750 905 1920 896V1080H0Z" fill="#0c1f33" />
      <circle cx={CX} cy={640} r={480} fill="url(#f)" opacity={0.07 + 0.16 * all} />
      <g transform={`rotate(${0.35 * wave(t, 1)} ${CX} 920)`}><path d={`M${CX - 4} 300L${CX - 13} 930H${CX + 13}L${CX + 4} 300Z`} fill="#050d1a" />{BRN.map((b, i) => { const sw = 2.4 * wave(t, 2, b.u * 0.3); return <path key={i} d={`M${CX} ${b.y - 8}Q${CX + b.s * b.L * 0.6} ${b.y + sw * 0.4} ${CX + b.s * b.L} ${b.y + b.d + sw}Q${CX + b.s * b.L * 0.5} ${b.y + b.d * 0.9} ${CX} ${b.y + 22}Z`} fill={i % 4 ? '#050d1a' : '#0a1a2c'} />; })}</g>
      {FF.map((f, i) => { const k = sync(f.g, f.p); return <g key={i}><circle cx={f.x + 3 * wave(t, 1, f.k)} cy={f.y + 2 * wave(t, 2, f.k)} r={20 + 16 * k} fill="url(#f)" opacity={k} /><circle cx={f.x + 3 * wave(t, 1, f.k)} cy={f.y + 2 * wave(t, 2, f.k)} r={2.6 + k} fill="#fbffd8" opacity={0.3 + 0.7 * k} /></g>; })}
      {FREE.map((f, i) => { const x = f.x + f.a * wave(t, 1, f.p) + 12 * wave(t, 3, f.q), y = f.y + f.b * wave(t, 2, f.q), k = 0.5 + 0.5 * wave(t, 3 + (i % 3), f.p); return <g key={i}><circle cx={x} cy={y} r={26} fill="url(#f)" opacity={k * 0.9} /><circle cx={x} cy={y} r={3} fill="#fbffd8" opacity={k} /></g>; })}
      {GR.map((g, i) => { const s = (wave(t, 1, g.p - g.x / 2400) + 0.4 * wave(t, 3, g.p)) * 9 + g.l; return <path key={i} d={`M${g.x - 4} ${g.y}Q${g.x + s * 0.3} ${g.y - g.h * 0.6} ${g.x + s} ${g.y - g.h}Q${g.x + 4 + s * 0.4} ${g.y - g.h * 0.5} ${g.x + 5} ${g.y}Z`} fill={['#040b16', '#081525', '#0b1c2e'][i % 3]} />; })}
    </Svg>
  );
};
