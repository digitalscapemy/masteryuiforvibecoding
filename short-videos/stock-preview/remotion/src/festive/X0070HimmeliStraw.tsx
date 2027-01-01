import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960, F = 2600;
type Oc = {x: number; y: number; z: number; w: number; u: number; d: number; s: number; p: number};
const OC: Oc[] = [{x: 0, y: 420, z: 0, w: 210, u: 190, d: 290, s: 1, p: 0}, ...[0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 2; return {x: Math.cos(a) * 210, z: Math.sin(a) * 210, y: 420 + 130, w: 84, u: 76, d: 118, s: -1, p: i * 0.2}; }), {x: 0, y: 420 + 290 + 80, z: 0, w: 92, u: 80, d: 130, s: -2, p: 0.1}, {x: 0, y: 420, z: 0, w: 96, u: 88, d: 130, s: -2, p: 0.3}];
export const X0070HimmeliStraw: React.FC = () => {
  const t = useT();

  const ry = (v: number[], a: number) => [v[0] * Math.cos(a) - v[2] * Math.sin(a), v[1], v[0] * Math.sin(a) + v[2] * Math.cos(a)], pr = (v: number[]) => { const k = F / (F + v[2]); return [CX + v[0] * k + 8 * wave(t, 1), 430 + (v[1] - 430) * k + v[2] * 0.1, v[2]]; }, G = TAU * t * 0.25 * 1;
  const E: {a: number[]; b: number[]; z: number; w: number}[] = [], add = (p: number[], q: number[], w: number) => { const a = pr(p), b = pr(q); E.push({a, b, z: (a[2] + b[2]) / 2, w}); };
  OC.forEach((o, i) => { const c = ry([o.x, o.y, o.z], G), sp = i === 0 ? 0 : TAU * t * 0.25 * o.s, v = [0, 1, 2, 3].map((k) => { const q = (k * Math.PI) / 2, l = ry([Math.cos(q) * o.w, 0, Math.sin(q) * o.w], G + sp); return [c[0] + l[0], c[1] + l[1], c[2] + l[2]]; }), T = [c[0], c[1] - o.u, c[2]], B = [c[0], c[1] + o.d, c[2]], w = i === 0 ? 10 : 6.5; v.forEach((p, k) => { add(p, v[(k + 1) % 4], w); add(p, T, w); add(p, B, w); }); if (i > 0 && i < 5) add([c[0], c[1] - 130, c[2]], T, 1.6); });
  add([0, 420 + 290, 0], [0, 420 + 290, 0], 1.6); add([0, 250, 0], [0, 332, 0], 1.6);
  return (
    <Svg bg="#dfe6ea">
      <defs><LG id="w" c={['#eef1f0', '#d3dade']} /><LG id="sk" c={['#a9c6dc', '#dfeaf0 .7', '#f4ece4']} /><RG id="f" c={['#fff 0 0', '#fff .6 0', '#fff 1 .85']} r={0.72} /></defs>
      <rect width={W} height={H} fill="url(#w)" /><rect x={430} y={60} width={1060} height={860} fill="#fbfbf8" /><rect x={470} y={100} width={980} height={780} fill="url(#sk)" />
      <path d="M470 720C640 660 800 700 960 680C1160 650 1300 700 1450 670V880H470Z" fill="#f8fbfd" />{[[560, 700, 0.9], [690, 690, 0.6], [1290, 690, 0.8], [1400, 684, 1], [1180, 680, 0.5]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -190L40 -110H22L60 -40H30L76 20H-76L-30 -40H-60L-22 -110H-40Z" fill="#8fa9b4" opacity={0.75} />)}
      {rg(3, 90, (r, i) => <circle key={i} cx={476 + r() * 968} cy={104 + mod(r() + t * (1 + (i % 2))) * 770} r={2 + r() * 4} fill="#fff" />)}
      <path d="M960 100V880M470 490H1450" stroke="#fbfbf8" strokeWidth={22} /><path d="M972 100V880M470 502H1450" stroke="#c3ccd1" strokeWidth={3} /><g>{[[470, 100], [972, 100], [470, 502], [972, 502]].map(([x, y], i) => <rect key={i} x={x} y={y} width={478} height={378} fill="url(#f)" opacity={0.9} />)}</g>
      <rect x={390} y={900} width={1140} height={34} rx={4} fill="#fdfdfb" /><rect x={390} y={930} width={1140} height={12} fill="#bcc6cb" />
      <path d={`M960 0L${pr([0, 250, 0])[0]} 250`} stroke="#8a7a58" strokeWidth={2.4} />
      <g transform="translate(26 34)" opacity={0.12}>{E.map((e, i) => <path key={i} d={`M${e.a[0]} ${e.a[1]}L${e.b[0]} ${e.b[1]}`} stroke="#4a5a62" strokeWidth={e.w} strokeLinecap="round" />)}</g>
      {E.sort((a, b) => b.z - a.z).map((e, i) => { const k = cl((220 - e.z) / 440); return <g key={i} strokeLinecap="round"><path d={`M${e.a[0]} ${e.a[1]}L${e.b[0]} ${e.b[1]}`} stroke={mix('#a8894a', '#c9a24f', k)} strokeWidth={e.w} />{e.w > 2 && <path d={`M${e.a[0] - 1.5} ${e.a[1] - 1.5}L${e.b[0] - 1.5} ${e.b[1] - 1.5}`} stroke={mix('#d9bd7c', '#fff0bf', k)} strokeWidth={e.w * 0.42} />}</g>; })}
      {[[560, 880], [1380, 880]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 22})`}><path d="M-34 0L-26 -60H26L34 0Z" fill={i ? '#c9785a' : '#8fa79c'} />{seq(7).map((k) => <path key={k} transform={`rotate(${(k - 3) * 15 + 2 * wave(t, 1, k * 0.1)} 0 -58)`} d="M0 -58C-12 -90 -8 -120 0 -138C8 -120 12 -90 0 -58Z" fill={k % 2 ? '#5f8a74' : '#7fa890'} />)}</g>)}
    </Svg>
  );
};
