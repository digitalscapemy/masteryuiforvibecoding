import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mainan voxel isometrik: kotak sejuk oren membuka, rak vial naik antara pek ais, wap sejuk melimpah. */
const C = Math.cos(Math.PI / 6), OX = 1190, OY = 640, r = mulberry32(320);
const iso = (x: number, y: number, z = 0) => [OX + (x - y) * C, OY + (x + y) * 0.5 - z];
const P = (p: number[][]) => 'M' + p.map((q) => { const [a, b] = iso(q[0], q[1], q[2]); return `${a.toFixed(1)} ${b.toFixed(1)}`; }).join('L') + 'Z';
type Cc = [string, string, string];
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; h: number; c: Cc}> = ({x, y, z, a, b, h, c}) => (<g strokeLinejoin="round" strokeWidth={1}><path d={P([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[1]} stroke={c[1]} /><path d={P([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={c[2]} stroke={c[2]} /><path d={P([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[0]} stroke={c[0]} /></g>);
const OR: Cc = ['#ffb066', '#f58332', '#d9641c'], WH: Cc = ['#ffffff', '#dcecf8', '#b9d5ea'], IC: Cc = ['#d8f6ff', '#93d7f2', '#64b7e0'], DB: Cc = ['#4b7fc0', '#2f5f9e', '#22497e'], GR: Cc = ['#8ff0c4', '#49c795', '#2f9f75'];
const E = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const FOG = Array.from({length: 40}, () => ({p: r(), s: r(), side: r() < 0.5, o: r(), k: 1 + Math.floor(r() * 2)}));
const FL = Array.from({length: 34}, () => ({x: r() * W, p: r(), s: 6 + r() * 12, w: r()}));
const ISL = Array.from({length: 40}, (_, i) => ({x: -420 + (i % 8) * 110, y: -330 + Math.floor(i / 8) * 145, h: 26 + Math.floor(r() * 4) * 11})).sort((a, b) => a.x + a.y - b.x - b.y);

export const D320ColdBox: React.FC = () => {
  const t = useT(), op = E((t - 0.04) / 0.22) * (1 - E((t - 0.74) / 0.2)), up = E((t - 0.2) / 0.24) * (1 - E((t - 0.58) / 0.2));
  const L = 200, D = 160, Z = 50, HB = 230;
  // penutup: engsel di belakang (y=-D), putar ikut paksi x
  const a = op * 1.9, lid = (x: number, y: number, z: number) => { const yy = y + D, zz = z; return [x, -D + yy * Math.cos(a) - zz * Math.sin(a), Z + HB + yy * Math.sin(a) + zz * Math.cos(a)]; };
  const lf = (p: number[][]) => P(p.map((q) => lid(q[0], q[1], q[2])));
  const lidEl = (<g strokeLinejoin="round">{op > 0.01 && <path d={lf([[-L, -D, 0], [L, -D, 0], [L, D, 0], [-L, D, 0]])} fill="#cfe6f5" />}{op > 0.45 && <path d={lf([[-L + 34, -D + 34, 0], [L - 34, -D + 34, 0], [L - 34, D - 34, 0], [-L + 34, D - 34, 0]])} fill="#a8cfe8" />}
    {op < 0.55 && <path d={lf([[-L, D, 0], [L, D, 0], [L, D, 46], [-L, D, 46]])} fill={OR[1]} />}<path d={lf([[L, -D, 0], [L, D, 0], [L, D, 46], [L, -D, 46]])} fill={OR[2]} />{op < 0.55 && <><path d={lf([[-L, -D, 46], [L, -D, 46], [L, D, 46], [-L, D, 46]])} fill={OR[0]} /><path d={lf([[-60, -26, 46], [60, -26, 46], [60, 26, 46], [-60, 26, 46]])} fill="#fff" opacity={0.9} /></>}{op > 0.5 && <path d={lf([[-L, D, 0], [L, D, 0], [L, D, 46], [-L, D, 46]])} fill={OR[0]} />}</g>);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e3f5ff" /><stop offset="0.6" stopColor="#a5d5f3" /><stop offset="1" stopColor="#5f9fd4" /></linearGradient>
        <radialGradient id="f"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="s"><stop offset="0" stopColor="#22497e" stopOpacity="0.4" /><stop offset="1" stopColor="#22497e" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {FL.map((f, i) => { const q = (t + f.p) % 1; return <g key={i} transform={`translate(${f.x + 30 * wave(t, 1, f.w)} ${-40 + q * (H + 80)}) rotate(${q * 120})`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.75}>{[0, 60, 120].map((d) => <path key={d} d={`M${-f.s} 0H${f.s}`} transform={`rotate(${d})`} />)}</g>; })}
      <ellipse cx={OX} cy={OY + 230} rx={690} ry={220} fill="url(#s)" />
      <Box x={-450} y={-360} z={-70} a={900} b={760} h={70} c={IC} />
      {ISL.map((q, i) => (Math.abs(q.x + 55) < 290 && Math.abs(q.y + 55) < 270 ? null : <Box key={i} x={q.x} y={q.y} z={0} a={88} b={88} h={q.h} c={i % 5 === 0 ? WH : IC} />))}
      {/* badan kotak: dinding belakang, isi, dinding depan */}
      <Box x={-L} y={-D} z={0} a={2 * L} b={2 * D} h={Z} c={DB} />
      <path d={P([[-L, -D, Z], [L, -D, Z], [L, -D, Z + HB], [-L, -D, Z + HB]])} fill="#bcdcf0" /><path d={P([[-L, -D, Z], [-L, D, Z], [-L, D, Z + HB], [-L, -D, Z + HB]])} fill="#dbeefa" />
      {op > 0.3 && lidEl}
      {op > 0.02 && <g>
        <Box x={-L + 26} y={-D + 26} z={Z} a={2 * L - 52} b={40} h={196} c={IC} />
        <Box x={-L + 26} y={-D + 66} z={Z} a={44} b={2 * D - 92} h={196} c={IC} />
        <Box x={-110} y={-70} z={Z + 60 + up * 190} a={220} b={150} h={44} c={GR} />
        {[0, 1].map((j) => [0, 1, 2].map((i) => { const [px, py] = iso(-72 + i * 72, -38 + j * 74, Z + 104 + up * 190); return <g key={`${i}${j}`} transform={`translate(${px} ${py})`}><path d="M-23 -72V0A23 12 0 0 0 23 0V-72Q23 -86 12 -90V-100H-12V-90Q-23 -86 -23 -72Z" fill="#f2fdff" fillOpacity={0.85} stroke="#7fb9d8" strokeWidth={2.5} /><path d="M-20 -46V0A20 10 0 0 0 20 0V-46Z" fill="#4fb6e8" /><ellipse cy={-46} rx={20} ry={9} fill="#a5e3fb" /><path d="M-15 -118V-98A15 7 0 0 0 15 -98V-118Z" fill={i % 2 ? '#f58332' : '#22497e'} /><ellipse cy={-118} rx={15} ry={7} fill={i % 2 ? '#ffb066' : '#4b7fc0'} /><path d="M-15 -66V-8" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>; }))}
        <Box x={L - 70} y={-D + 66} z={Z} a={44} b={2 * D - 92} h={196} c={IC} />
      </g>}
      <path d={P([[-L, D, Z], [L, D, Z], [L, D, Z + HB], [-L, D, Z + HB]])} fill={OR[1]} /><path d={P([[L, -D, Z], [L, D, Z], [L, D, Z + HB], [L, -D, Z + HB]])} fill={OR[2]} />
      <path d={`${P([[-L, D, Z + HB], [L, D, Z + HB], [L - 26, D - 26, Z + HB], [-L + 26, D - 26, Z + HB]])}${P([[L, D, Z + HB], [L, -D, Z + HB], [L - 26, -D + 26, Z + HB], [L - 26, D - 26, Z + HB]])}`} fill="#fff" opacity={op > 0.02 ? 1 : 0} />
      <path d={P([[-120, D + 1, 100], [120, D + 1, 100], [120, D + 1, 230], [-120, D + 1, 230]])} fill="#fff" /><path d={P([[-16, D + 2, 120], [16, D + 2, 120], [16, D + 2, 210], [-16, D + 2, 210]])} fill="#2f9f75" /><path d={P([[-46, D + 2, 149], [46, D + 2, 149], [46, D + 2, 181], [-46, D + 2, 181]])} fill="#2f9f75" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={P([[L + 1, 70 - i * 34, 120], [L + 1, 92 - i * 34, 120], [L + 1, 92 - i * 34, 150 + 40 * (0.5 + 0.5 * wave(t, 2, i * 0.17))], [L + 1, 70 - i * 34, 150 + 40 * (0.5 + 0.5 * wave(t, 2, i * 0.17))]])} fill="#ffd7ad" />)}
      {op <= 0.3 && lidEl}
      {/* wap sejuk melimpah di bibir */}
      {FOG.map((f, i) => { const q = (t * f.k + f.p) % 1, s0 = -1 + 2 * f.s, x = f.side ? s0 * L : L + q * 90, y = f.side ? D + q * 90 : s0 * D, [px, py] = iso(x, y, Z + HB + 26 * Math.sin(q * 3.1) - q * q * 260); return <ellipse key={i} cx={px} cy={py} rx={50 + 90 * q} ry={30 + 44 * q} fill="url(#f)" opacity={op * Math.sin(Math.PI * q) * 0.85} />; })}
    </svg>
  );
};
