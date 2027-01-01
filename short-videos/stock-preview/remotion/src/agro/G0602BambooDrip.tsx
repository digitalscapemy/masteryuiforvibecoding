import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Isometrik: saluran buluh bertangga membahagi air mata air ke anak pokok pada teres. */
const P = (x: number, y: number, z = 0) => [1000 + (x - y) * 0.68, 350 + (x + y) * 0.39 - z * 0.8];
const q = (a: number[][]) => pa(a.map((v) => P(v[0], v[1], v[2])));
const TR = [0, 1, 2, 3].map((i) => ({x0: -60 + i * 210, x1: 150 + i * 210, z: 330 - i * 110}));
const Bam: React.FC<{a: number[]; b: number[]; w: number; t: number; k: number}> = ({a, b, w, t, k}) => {
  const p = P(a[0], a[1], a[2]), s = P(b[0], b[1], b[2]), L = Math.hypot(s[0] - p[0], s[1] - p[1]), A = (Math.atan2(s[1] - p[1], s[0] - p[0]) * 180) / Math.PI, n = Math.round(L / 74);
  return <g transform={`translate(${p[0]} ${p[1]}) rotate(${A})`}>
    <rect x={-6} y={-w / 2 + 6} width={L + 12} height={w} rx={w / 2} fill="#2b4a1c" opacity={0.35} /><rect x={-6} y={-w / 2} width={L + 12} height={w} rx={w / 2} fill="#c79a3c" /><rect x={-6} y={-w / 2} width={L + 12} height={w * 0.3} rx={w * 0.15} fill="#f0cf73" />
    <rect x={2} y={-w * 0.2} width={L - 4} height={w * 0.46} rx={w * 0.2} fill="#2f8fb8" /><path d={`M6 0H${L - 4}`} stroke="#d5f6ff" strokeWidth={w * 0.13} strokeDasharray="26 34" strokeDashoffset={-t * 60 * k} strokeLinecap="round" />
    {R(n + 1, (i) => <rect key={i} x={(i * L) / n - 4} y={-w / 2 - 2} width={8} height={w + 4} rx={3} fill="#96702a" />)}</g>;
};
const Sh: React.FC<{x: number; y: number; z: number; s: number; t: number; p: number}> = ({x, y, z, s, t, p}) => { const v = P(x, y, z), g = 1 + 0.05 * wave(t, 2, p); return <g transform={`translate(${v[0]} ${v[1]}) scale(${s})`}>
  <ellipse cx={4} cy={3} rx={44} ry={19} fill="#3a2412" opacity={0.5} /><ellipse rx={38} ry={16} fill="#6b4424" /><ellipse rx={30} ry={11} fill="#4a2c16" />
  {[-62, -30, 4, 36, 66].map((a, i) => <path key={i} transform={`rotate(${a + 4 * wave(t, 2, p + i * 0.13)}) scale(${g})`} d={`M0 0C-16 -24 -14 ${-52 - (i % 2) * 14} 0 ${-76 - (i % 2) * 16}C14 ${-52 - (i % 2) * 14} 16 -24 0 0Z`} fill={i % 2 ? '#57b04a' : '#2f8a3e'} stroke="#1d5d2c" strokeWidth={2} />)}</g>; };
export const G0602BambooDrip: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#dff0cf">
      <defs><G id="bg" r c={['#f6fbe6', '#cfe6b4', '#9cc98c']} u="0.4 0.35 0.9" /><G id="gr" c={['#9bcf5f', '#6fae46']} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <ellipse cx={960} cy={840} rx={760} ry={160} fill="#5b8a4c" opacity={0.3} />
      {TR.map((s, i) => <g key={i}>
        <path d={q([[s.x0, 760, s.z], [s.x1, 760, s.z], [s.x1, 760, -130], [s.x0, 760, -130]])} fill="#8a5a30" />
        <path d={q([[s.x1, -60, s.z], [s.x1, 760, s.z], [s.x1, 760, s.z - 110 - (i === 3 ? 20 : 0)], [s.x1, -60, s.z - 110 - (i === 3 ? 20 : 0)]])} fill="#6d4323" />
        {R(13, (j) => <path key={j} d={q([[s.x1, -40 + j * 62, s.z - 14 - (j % 3) * 20], [s.x1, 0 + j * 62, s.z - 14 - (j % 3) * 20], [s.x1, 0 + j * 62, s.z - 32 - (j % 3) * 20], [s.x1, -40 + j * 62, s.z - 32 - (j % 3) * 20]])} fill="#93663c" />)}
        <path d={q([[s.x0, -60, s.z], [s.x1, -60, s.z], [s.x1, 760, s.z], [s.x0, 760, s.z]])} fill={i % 2 ? '#86bf52' : '#98cd62'} />
        {R(26, (j) => { const v = P(s.x0 + 14 + ((j * 67) % 180), -40 + ((j * 131) % 780), s.z); return <path key={j} d={`M${v[0]} ${v[1]}l-5 -13M${v[0]} ${v[1]}l1 -17M${v[0]} ${v[1]}l7 -12`} stroke="#4c8a34" strokeWidth={3} strokeLinecap="round" />; })}
      </g>)}
      {/* mata air pada puncak */}
      {(() => { const v = P(-20, 20, 332); return <g><ellipse cx={v[0]} cy={v[1]} rx={66} ry={34} fill="#5d6f74" /><ellipse cx={v[0]} cy={v[1] - 3} rx={52} ry={25} fill="#37a5c8" />{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <ellipse key={i} cx={v[0]} cy={v[1] - 3} rx={50 * u} ry={24 * u} fill="none" stroke="#e6fbff" strokeWidth={3} opacity={1 - u} />; })}{[[-62, 10], [-30, 32], [14, 34], [56, 18], [-66, -14], [44, -24]].map(([a, b], i) => <ellipse key={i} cx={v[0] + a} cy={v[1] + b} rx={22} ry={14} fill={i % 2 ? '#8fa0a2' : '#74868a'} />)}</g>; })()}
      {TR.map((s, i) => [110, 300, 490, 680].map((y, j) => <g key={`${i}${j}`}><Sh x={s.x0 + 148} y={y} z={s.z} s={0.76} t={t} p={i * 0.2 + j * 0.27} /></g>))}
      {/* tiang penyokong + batang utama + anak paip */}
      {TR.map((s, i) => { const z = s.z + 74, m = s.x0 + 50; return <g key={i}>
        {[60, 350, 640].map((y) => { const a = P(m, y, s.z), b = P(m, y, z); return <path key={y} d={`M${a[0] - 12} ${a[1] + 4}L${b[0] + 4} ${b[1]}M${a[0] + 12} ${a[1] + 2}L${b[0] - 4} ${b[1]}`} stroke="#8a6a2c" strokeWidth={8} strokeLinecap="round" />; })}
        {[110, 300, 490, 680].map((y, j) => { const e = P(m + 92, y, z - 16), g = P(m + 98, y, s.z + 6); return <g key={j}><Bam a={[m, y, z - 2]} b={[m + 88, y, z - 14]} w={17} t={t} k={9} />{R(3, (d) => { const u = fr(t * 8 + d / 3 + j * 0.2 + i * 0.1); return <ellipse key={d} cx={e[0] + 4} cy={mix(e[1], g[1], u * u)} rx={4.5} ry={7.5} fill="#4fc0e6" stroke="#eafcff" strokeWidth={1.6} opacity={u > 0.94 ? 0 : 1} />; })}<ellipse cx={g[0]} cy={g[1]} rx={8 + 16 * fr(t * 8 + j * 0.2 + i * 0.1)} ry={3 + 6 * fr(t * 8 + j * 0.2 + i * 0.1)} fill="none" stroke="#bff0ff" strokeWidth={2.5} opacity={1 - fr(t * 8 + j * 0.2 + i * 0.1)} /></g>; })}
        <Bam a={[m, -10, z + 8]} b={[m, 720, z - 8]} w={30} t={t} k={11} />
        {i < 3 && <Bam a={[m, 14, z + 4]} b={[m + 210, 2, z - 92]} w={26} t={t} k={12} />}</g>; })}
    </Sv>
  );
};
