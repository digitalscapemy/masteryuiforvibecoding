import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: sudut (x,y,z), saiz (a,b,h). c = [atas, kiri, kanan]. */
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => { const P = (i: number, j: number, k: number) => iso(x + i * a, y + j * b, z + k * h); return <g><path d={poly([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)])} fill={c[0]} stroke={c[0]} /><path d={poly([P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)])} fill={c[1]} stroke={c[1]} /><path d={poly([P(1, 1, 1), P(1, 0, 1), P(1, 0, 0), P(1, 1, 0)])} fill={c[2]} stroke={c[2]} /></g>; };

export const X0563DragonPlaza: React.FC = () => {
  const t = useT(), N = 30, P = ar(N, (i) => { const u = i / (N - 1); return {x: 520 - u * 1040, y: Math.sin(u * TAU * 1.5 - TAU * t) * 120, z: 190 + Math.sin(u * TAU * 2 - TAU * 2 * t) * 46, i}; }), G = ['#2f9c62', '#1f7a4c', '#176040'];
  return (
    <Svg bg="#f6dcae">
      <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#fbe9c4'], [1, '#f0c88a']]} /></defs><Full f="url(#bg)" />
      <g transform="translate(960 640)">
        <path d={poly([iso(-640, -460, -30), iso(640, -460, -30), iso(640, 460, -30), iso(-640, 460, -30)])} fill="#b8783c" /><path d={poly([iso(-640, 460, 0), iso(640, 460, 0), iso(640, 460, -44), iso(-640, 460, -44)])} fill="#a05c30" /><path d={poly([iso(640, -460, 0), iso(640, 460, 0), iso(640, 460, -44), iso(640, -460, -44)])} fill="#8a4a28" />
        {ar(8, (j) => ar(11, (i) => { const x = -640 + i * 116.4, y = -460 + j * 115, k = 0.5 + 0.5 * wave(t, 1, (i + j) / 12); return <path key={i + '-' + j} d={poly([iso(x, y), iso(x + 116.4, y), iso(x + 116.4, y + 115), iso(x, y + 115)])} fill={mix((i + j) % 2 ? '#e8a868' : '#f2c088', '#fff0cc', k * 0.3)} stroke="#d99a5c" strokeWidth={2} />; }))}
        <g fill="none" stroke="#c8402c" strokeWidth={9}><path d={poly([iso(-600, -420), iso(600, -420), iso(600, 420), iso(-600, 420)])} /></g>
        {[[-580, 360], [580, -400]].map(([x, y], i) => <g key={i}><Box x={x - 40} y={y - 40} a={80} b={80} h={60} c={['#f2b84a', '#c8402c', '#a82c24']} /><Box x={x - 12} y={y - 12} z={60} a={24} b={24} h={130} c={['#f2b84a', '#8a3a24', '#6a2818']} /><Box x={x - 46} y={y - 46} z={190} a={92} b={92} h={84} c={['#ffdf8a', mix('#ff8a3c', '#ffc85c', 0.5 + 0.5 * wave(t, 3, i * 0.5)), '#e8602c']} /><Box x={x - 62} y={y - 62} z={274} a={124} b={124} h={18} c={['#2f9c62', '#1f7a4c', '#176040']} /></g>)}
        {P.map((p) => { const [a, b] = iso(p.x, p.y); return <ellipse key={p.i} cx={f1(a)} cy={f1(b)} rx={46} ry={23} fill="#8a4a20" opacity={0.28} />; })}{ar(7, (k) => { const p = P[2 + k * 4], [a, b] = iso(p.x, p.y), [c, d] = iso(p.x, p.y, p.z); return <path key={k} d={`M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`} stroke="#8a3a24" strokeWidth={11} strokeLinecap="round" />; })}
        {[...P].reverse().map((p) => { const s = p.i > 22 ? lerp(1, 0.42, (p.i - 22) / 7) : 1, w = 58 * s; return <g key={p.i}><Box x={p.x - 20} y={p.y - w} z={p.z - 30 * s} a={38} b={w * 2} h={76 * s} c={p.i % 2 ? [G[0], G[1], G[2]] : ['#48b87a', '#2f9c62', '#1f7a4c']} /><Box x={p.x - 9} y={p.y - 9} z={p.z + 46 * s} a={18} b={18} h={30 * s} c={['#ff8a5c', '#e8402c', '#b82820']} /><path d={poly([iso(p.x - 20, p.y + w, p.z - 30 * s), iso(p.x + 18, p.y + w, p.z - 30 * s), iso(p.x - 1, p.y + w, p.z - 56 * s)])} fill="#f2b84a" /><path d={poly([iso(p.x - 16, p.y + w, p.z + 26 * s), iso(p.x + 14, p.y + w, p.z + 26 * s), iso(p.x - 1, p.y + w, p.z + 2 * s)])} fill="#f2c85c" /></g>; })}
        {(() => { const p = P[0], h = {x: p.x + 20, y: p.y, z: p.z - 10 + wave(t, 2) * 6}, B2 = (x: number, y: number, z: number, a: number, b: number, hh: number, c: string[], k: any) => <Box key={k} x={h.x + x} y={h.y + y} z={h.z + z} a={a} b={b} h={hh} c={c} />, R = ['#ff8a5c', '#e8402c', '#b82820'], Y = ['#ffe29a', '#f2b84a', '#d08f2c'], GG = ['#48b87a', '#2f9c62', '#1f7a4c'], jw = 9 + 7 * wave(t, 4); return <g>{B2(-16, -86, 10, 26, 172, 100, R, 1)}{B2(6, -70, -34 - jw, 120, 140, 26, Y, 2)}{B2(14, -50, -10 - jw, 100, 100, 12 + jw, ['#7a1424', '#7a1424', '#5a0c1a'], 3)}{B2(6, -76, 0, 104, 152, 84, GG, 4)}{B2(-50, -60, 92, 70, 20, 70, Y, 5)}{B2(-50, 40, 92, 70, 20, 70, Y, 6)}{B2(110, -60, 0, 44, 120, 46, GG, 7)}{B2(54, -66, 84, 42, 42, 32, ['#fff', '#fff', '#f2e6d0'], 8)}{B2(54, 24, 84, 42, 42, 32, ['#fff', '#fff', '#f2e6d0'], 9)}{B2(88, -56, 90, 10, 22, 20, ['#1c1018', '#1c1018', '#1c1018'], 10)}{B2(88, 34, 90, 10, 22, 20, ['#1c1018', '#1c1018', '#1c1018'], 11)}{B2(140, -40, 46, 18, 24, 16, R, 12)}{B2(140, 16, 46, 18, 24, 16, R, 13)}{[-50, -20, 10, 40].map((y, i) => B2(146, y, -14, 7, 12, 15, ['#fff', '#fff', '#eee'], 20 + i))}</g>; })()}
        {ar(16, (i) => { const r = mulberry32(i + 3), x = -560 + r() * 1120, y = -400 + r() * 800, k = mod(r() + t), [a, b] = iso(x, y, 620 * (1 - k)); return <rect key={i} x={-8} y={-5} width={16} height={10} fill={['#e8402c', '#f2b84a', '#48b87a'][i % 3]} transform={`translate(${f1(a)} ${f1(b)}) rotate(${f1(k * 720 + i * 30)}) scale(1 ${f1(Math.cos(k * 30))})`} opacity={f1(Math.min(1, Math.sin(Math.PI * k) * 3))} />; })}
      </g>
    </Svg>
  );
};
