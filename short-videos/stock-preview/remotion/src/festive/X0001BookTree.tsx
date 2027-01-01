import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const BK = ['#14523f', '#7c1f28', '#1d6a50', '#b98a3a', '#0f3f38', '#8d3b2a', '#2b7a5b', '#54202c', '#17594a', '#a8742f', '#1a4a5a', '#6f1d26'];
const TIERS = (() => { const r = mulberry32(4); let y = 930; return seq(12).map((i) => { const h = 62 - i * 2.2, w = 640 - i * 47; y -= h; return {y, h, w, dx: (r() - 0.5) * 34, c: BK[i % 12], flip: r() > 0.5, b: 2 + Math.floor(r() * 2)}; }); })();
const SHELF = rg(9, 150, (r, i) => ({x: (i % 50) * 40 - 20 + r() * 6, row: Math.floor(i / 50), w: 26 + r() * 14, h: 150 + r() * 80, c: ['#3a2a24', '#2d3530', '#4a2b24', '#26312f', '#4b3a26'][Math.floor(r() * 5)], a: r() > 0.93 ? 7 : 0}));
const CX = 1310;
const Page: React.FC<{a: number}> = ({a}) => { const x = Math.cos(a) * 128, y = -Math.sin(a) * 104, b = Math.sin(a) * 26; return <path d={`M0 0Q${x * 0.45 + b} ${y * 0.5 - 26} ${x} ${y - 12}L${x} ${y + 4}Q${x * 0.45 + b} ${y * 0.5 - 8} 0 14Z`} fill={mix('#fff4d8', '#d9bf8e', Math.abs(Math.sin(a)) * 0.6)} stroke="#b9975f" strokeWidth={1.2} />; };
export const X0001BookTree: React.FC = () => {
  const t = useT();

  const bulbs = TIERS.slice(0, 11).flatMap((b, i) => seq(9 - Math.floor(i * 0.55)).map((k, _, A) => { const u = (k + 0.5) / A.length, s = i % 2 ? 1 - u : u; return {x: CX + b.dx + (s - 0.5) * (b.w + 20), y: b.y + b.h * 0.35 + Math.sin(u * Math.PI) * 24, i: i * 3 + k}; }));
  return (
    <Svg bg="#1c1412">
      <defs>
        <RG id="w" c={['#ffcf7a .0 .75', '#e08a3a .45 .25', '#e08a3a 1 0']} /><RG id="g" c={['#fff6cf 0 1', '#ffc95a .25 .7', '#ffb040 1 0']} />
        <LG id="sh" h c={['#000 0 .55', '#fff .12 .18', '#000 .5 0', '#000 1 .5']} /><LG id="tb" c={['#8a5630', '#3c2115']} /><LG id="lf" h c={['#0c0807 0 .9', '#0c0807 .55 .35', '#0c0807 1 0']} />
      </defs>
      {[0, 1, 2].map((k) => <rect key={k} x={0} y={262 + k * 290} width={W} height={26} fill="#4b2f20" />)}
      {SHELF.map((b, i) => <g key={i} transform={`rotate(${b.a} ${b.x} ${262 + b.row * 290})`}><rect x={b.x} y={262 + b.row * 290 - b.h} width={b.w} height={b.h} fill={b.c} /><rect x={b.x} y={262 + b.row * 290 - b.h + 24} width={b.w} height={5} fill="#a98046" opacity={0.35} /></g>)}
      <rect width={W} height={H} fill="#120b0a" opacity={0.45} />
      <ellipse cx={CX} cy={560} rx={900} ry={640} fill="url(#w)" opacity={0.85 + 0.1 * wave(t, 2)} />
      <rect y={926} width={W} height={160} fill="url(#tb)" /><rect y={926} width={W} height={5} fill="#d79a5c" opacity={0.7} />
      <ellipse cx={CX} cy={940} rx={400} ry={22} fill="#1a0c08" opacity={0.7} />
      {TIERS.map((b, i) => {
        const x = CX + b.dx - b.w / 2;
        return <g key={i}>
          <rect x={x + 8} y={b.y + 7} width={b.w - 16} height={b.h - 14} fill="#ead6a8" /><path d={seq(4).map((k) => `M${x + 10} ${b.y + 14 + k * ((b.h - 26) / 3)}h${b.w - 20}`).join('')} stroke="#b89a66" strokeWidth={1.5} opacity={0.8} />
          <rect x={x} y={b.y} width={b.w} height={8} rx={3} fill={b.c} /><rect x={x} y={b.y + b.h - 8} width={b.w} height={8} rx={3} fill={b.c} />
          {i % 3 !== 1 && <><rect x={x} y={b.y} width={b.w} height={b.h} rx={9} fill={b.c} /><path d={`M${x + 50} ${b.y}v${b.h}M${x + 62} ${b.y}v${b.h}M${x + b.w - 50} ${b.y}v${b.h}M${x + b.w - 62} ${b.y}v${b.h}`} stroke="#e7bd66" strokeWidth={4} opacity={0.85} /><path d={poly([[CX + b.dx - 26, b.y + b.h / 2], [CX + b.dx, b.y + b.h / 2 - 11], [CX + b.dx + 26, b.y + b.h / 2], [CX + b.dx, b.y + b.h / 2 + 11]])} fill="#e7bd66" opacity={0.85} /></>}
          <rect x={x} y={b.y} width={b.w} height={b.h} rx={9} fill="url(#sh)" /><rect x={x + 6} y={b.y + b.h - 7} width={b.w - 12} height={7} fill="#000" opacity={0.3} />
        </g>;
      })}
      {bulbs.map((b, i) => { const k = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 2 + (b.i % 3), b.i * 0.17)); return <g key={i}><circle cx={b.x} cy={b.y} r={34} fill="url(#g)" opacity={k * 0.8} /><circle cx={b.x} cy={b.y} r={5.5} fill="#fff3c4" opacity={0.5 + k / 2} /></g>; })}
      <g transform={`translate(${CX} ${TIERS[11].y - 12})`}>
        <path d="M-134 6Q-60 -10 0 16Q60 -10 134 6L132 14Q60 0 0 26Q-60 0 -132 14Z" fill="#7c1f28" />
        <Page a={Math.PI} /><Page a={0} />{[0, 1 / 3, 2 / 3].map((p) => { const a = mod(t * 2 + p) * 1.5; return a < 1 && <Page key={p} a={ss(0, 1, a) * Math.PI} />; })}
        <circle cy={-130} r={120} fill="url(#g)" opacity={0.5 + 0.15 * wave(t, 2)} /><path d={star(0, -130, 46, 19)} fill="#ffe39a" stroke="#c98f2f" strokeWidth={3} strokeLinejoin="round" />
      </g>
      <rect width={1000} height={H} fill="url(#lf)" />
    </Svg>
  );
};
